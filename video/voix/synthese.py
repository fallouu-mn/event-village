"""Voix de synthèse du film, sur GitHub Actions seulement : modèle libre Kokoro-82M (Apache-2.0), voix féminine française « ff_siwis »
(apprise sur le corpus SIWIS, CC BY 4.0 ; citation dans docs/video/rapport.md). Aucune voix imitée d'une personne.
  python synthese.py phrases.json kokoro-v1.0.onnx voices-v1.0.bin sortie/
Un fichier par phrase (01.wav…), calé dans le temps prévu. Une vraie voix remplacera ces fichiers sans toucher à l'image.
Plusieurs prises par phrase, comme en studio : une reconnaissance vocale écrit ce qu'elle entend, et la prise la mieux comprise est gardée."""
import difflib, json, os, re, sys
import numpy as np
import soundfile as sf
from faster_whisper import WhisperModel
from kokoro_onnx import Kokoro

phrases_f, modele, voix_f, sortie = sys.argv[1:5]
phrases = json.load(open(phrases_f, encoding="utf-8"))
os.makedirs(sortie, exist_ok=True)
k = Kokoro(modele, voix_f)
F = 24000
TIMBRE = np.asarray(k.get_voice_style("ff_siwis"))
w = WhisperModel("small", device="cpu", compute_type="int8")


def intonation(longueur):
    """Kokoro choisit l'intonation selon la longueur du texte : une phrase courte peut emprunter celle d'une phrase plus longue."""
    return TIMBRE if longueur is None else np.repeat(TIMBRE[longueur:longueur + 1], len(TIMBRE), axis=0)


def rogner(s):
    fort = np.where(np.abs(s) > 0.012 * np.abs(s).max())[0]
    s = s[max(0, fort[0] - int(0.015 * F)): min(len(s), fort[-1] + int(0.06 * F))].copy()
    n = int(0.008 * F)
    s[:n] *= np.linspace(0, 1, n); s[-3 * n:] *= np.linspace(1, 0, 3 * n)
    return s


def dire(texte, vitesse, longueur):
    s, f = k.create(texte, voice=intonation(longueur), speed=vitesse, lang="fr-fr")
    assert f == F
    return rogner(np.asarray(s, dtype=np.float32).flatten())


def poser(morceaux, places):
    """Trois morceaux posés sur trois instants ; None si l'un déborde sur le suivant."""
    if any(len(m) / F > b - a - 0.05 for m, a, b in zip(morceaux, places, places[1:])):
        return None
    x = np.zeros(int(places[-1] * F) + len(morceaux[-1]), np.float32)
    for m, a in zip(morceaux, places):
        x[int(a * F):int(a * F) + len(m)] += m
    return x


def couper(s, n):
    """Coupe une prise d'un seul souffle à ses n-1 plus longs silences."""
    pas = int(0.01 * F)
    e = np.array([np.abs(s[i:i + pas]).max() for i in range(0, len(s) - pas, pas)])
    creux, i = [], 0
    while i < len(e):
        j = i
        while j < len(e) and e[j] < 0.03 * e.max(): j += 1
        if j - i >= 6: creux.append((j - i, (i + j) // 2 * pas))
        i = max(j, i + 1)
    if len(creux) < n - 1: return None
    bornes = [0] + sorted(c for _, c in sorted(creux)[-(n - 1):]) + [len(s)]
    return [rogner(s[a:b]) for a, b in zip(bornes, bornes[1:])]


def sons(texte):
    return re.sub(r"[^a-zɑɔəɛœøɲʁʃʒɥɡŋ\u0303]", "", k.tokenizer.phonemize(texte, "fr-fr").lower())


def ecouter(s, debut):
    x = np.concatenate([np.zeros(F // 2, np.float32), s, np.zeros(F // 2, np.float32)])
    x = np.interp(np.arange(0, len(x) / F, 1 / 16000), np.arange(len(x)) / F, x).astype(np.float32)
    morceaux, _ = w.transcribe(x, language="fr", beam_size=5, word_timestamps=True, temperature=0)
    mots = [m for z in morceaux for m in (z.words or [])]
    return "".join(m.word for m in mots).strip(), [[m.word.strip(), round(debut + m.start - 0.5, 2)] for m in mots]


bilan = []
for i, p in enumerate(phrases):
    place = p["fin"] - p["debut"]
    libre = (phrases[i + 1]["debut"] if i + 1 < len(phrases) else p["fin"] + 1) - p["debut"] - 0.12
    attendu = sons(p["dit"])
    tentatives, meilleure = [], None
    for vitesse0, longueur in [(0.94, None), (0.9, 40), (0.98, None), (0.94, 70), (1.0, 40), (0.88, None), (0.94, 25), (1.04, 100)]:
        essais = []
        if p.get("morceaux"):
            unites = [u.strip() for u in re.split(r"[.,]", p["dit"]) if u.strip()]
            essais.append(("séparés", poser([dire(u + ".", vitesse0, longueur) for u in unites], p["morceaux"])))
            c = couper(dire(". ".join(unites) + ".", vitesse0, longueur), len(unites))
            essais.append(("d'un souffle", poser(c, p["morceaux"]) if c else None))
        else:
            v, s = vitesse0, dire(p["dit"], vitesse0, longueur)
            for _ in range(4):
                if len(s) / F <= min(place * 1.08, libre): break
                v = min(1.35, v * len(s) / F / place); s = dire(p["dit"], v, longueur)
            essais.append((f"x{v:.2f}", s))
        for nom, s in essais:
            if s is None or len(s) / F > libre: continue
            entendu, mots = ecouter(s, p["debut"])
            note = difflib.SequenceMatcher(None, attendu, sons(entendu), autojunk=False).ratio() if entendu else 0
            tentatives.append([nom, longueur, round(note, 3), entendu])
            if meilleure is None or note > meilleure[0] + 0.01: meilleure = (note, s, nom, entendu, mots)
        if meilleure and meilleure[0] >= 0.985: break
    if meilleure is None: raise SystemExit(f"phrase {p['n']} : aucune prise ne tient dans son temps")
    note, s, nom, entendu, mots = meilleure
    sf.write(os.path.join(sortie, f"{p['n']:02d}.wav"), s, F, subtype="PCM_16")
    d = len(s) / F
    bilan.append({**p, "duree": round(d, 2), "place": round(place, 2), "prise": nom, "note": round(note, 3), "entendu": entendu, "mots": mots, "prises": tentatives})
    print(f"{p['n']:02d} {d:.2f}/{place:.2f} s {nom} note {note:.2f} ({len(tentatives)} prises) | {p['texte']} | entendu : {entendu}", flush=True)
json.dump(bilan, open(os.path.join(sortie, "voix.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
