'use client';

import { useEffect } from 'react';

/**
 * Dernier recours : remplace le layout racine, donc ni feuille de style globale, ni composant de components/ui, ni
 * fournisseur. Design 1a (point 6) : mêmes textes que la page d'erreur, couleurs de la charte écrites ici (clair, et
 * sombre selon le téléphone), bouton principal B en clair et A en sombre. SÉCURITÉ : le texte de l'exception reste au
 * journal (8.2 i), jamais à l'écran.
 */
const STYLE = `
body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;text-align:center;
font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;background:#FAF8F5;color:#44403C}
h1{margin:0 0 12px;font-size:24px;line-height:1.25;font-weight:800;color:#1C1917}
p{margin:0 0 24px;font-size:16px;line-height:1.5;color:#6F675F}
.actions{display:flex;flex-wrap:wrap;gap:12px;justify-content:center}
button,a{min-height:44px;display:inline-flex;align-items:center;padding:0 18px;border-radius:999px;font:inherit;font-size:14px;font-weight:600;cursor:pointer;text-decoration:none}
button{border:1px solid transparent;background:#F05A1A;color:#1A1A1A}
a{border:1px solid #E6DED2;background:#FFFFFF;color:#1C1917}
:focus-visible{outline:2px solid transparent;box-shadow:0 0 0 2px #FAF8F5,0 0 0 4px #F05A1A,0 0 0 6px #1C1917}
@media (prefers-color-scheme:dark){body{background:#171412;color:#EDE6DD}h1{color:#FAF6F0}p{color:#B8AEA4}
button{background:#F05A1A;color:#1A1A1A}a{background:#221E1A;border-color:#3B342C;color:#FAF6F0}
:focus-visible{box-shadow:0 0 0 2px #171412,0 0 0 4px #F05A1A,0 0 0 6px #171412}}
`;

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('[global-error]', error.digest ?? 'sans empreinte');
    // Lot « Préparation de la production » : le layout est remplacé, donc pas de rapporteur du layout ;
    // envoi direct (le serveur assainit et applique le quota). Aucun affichage supplémentaire.
    try {
      const body = JSON.stringify({
        name: (error.name || 'Erreur').slice(0, 80),
        message: (error.message || 'Erreur globale').slice(0, 500),
        path: window.location.pathname,
      });
      if (navigator.sendBeacon) navigator.sendBeacon('/api/client-error', new Blob([body], { type: 'application/json' }));
      else void fetch('/api/client-error', { method: 'POST', body, headers: { 'Content-Type': 'application/json' }, keepalive: true }).catch(() => undefined);
    } catch {
      // Le suivi des erreurs ne doit jamais gêner la page d'erreur.
    }
  }, [error]);

  return (
    <html lang="fr">
      <head>
        <style dangerouslySetInnerHTML={{ __html: STYLE }} />
      </head>
      <body>
        <main role="alert">
          <h1>Quelque chose s’est mal passé de notre côté.</h1>
          <p>Réessayez dans un instant. Si cela continue, revenez à l’accueil.</p>
          <div className="actions">
            <button type="button" onClick={() => reset()}>Réessayer</button>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- gabarit racine en panne : rechargement complet voulu */}
            <a href="/">Accueil</a>
            <a href="/aide">Aide et contact</a>
          </div>
        </main>
      </body>
    </html>
  );
}
