# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pouce-pro.responsive.spec.ts >> pouce · clair · administration >> point 8 — comptes, abonnements, mises en avant, à la une : « Gérer » par ligne, sections repliées
- Location: e2e/pouce-pro.responsive.spec.ts:300:13

# Error details

```
Error: Créer un compte : affichée

expect(locator).toBeVisible() failed

Locator: getByRole('button', { name: /^créer un compte$/i })
Expected: visible
Error: strict mode violation: getByRole('button', { name: /^créer un compte$/i }) resolved to 2 elements:
    1) <button data-ev-action="" class="relative inline-flex items-center justify-center font-semibold cursor-pointer select-none transition-[background-color,border-color,color,filter,transform] duration-fast ease-standard motion-safe:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background min-h-11 px-4 text-sm rounded-full gap-1.5 bg-primary text-primary-foreg…>…</button> aka getByRole('button', { name: 'Créer un compte' }).first()
    2) <button data-ev-action="" class="relative inline-flex items-center justify-center cursor-pointer select-none transition-[background-color,border-color,color,filter,transform] duration-fast ease-standard motion-safe:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background min-h-14 px-7 rounded-full gap-2.5 bg-primary hover:bg-primary-hover border border-tra…>…</button> aka getByRole('button', { name: 'Créer un compte' }).nth(1)

Call log:
  - Créer un compte : affichée getByRole('button', { name: /^créer un compte$/i }) with timeout 30000ms
  - waiting for getByRole('button', { name: /^créer un compte$/i })

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - banner [ref=e4]:
        - generic [ref=e5]:
          - generic [ref=e6]:
            - button "Ouvrir le menu" [ref=e7] [cursor=pointer]
            - link "Event Village, accueil" [ref=e17] [cursor=pointer]:
              - /url: /
          - generic [ref=e20]:
            - button "Ouvrir la recherche" [ref=e21] [cursor=pointer]
            - 'button "Mode d''affichage : passer en mode sombre" [ref=e26] [cursor=pointer]':
              - generic [ref=e27]: "Mode d'affichage :"
              - generic [ref=e28]: passer en mode sombre
            - button "Notifications, 65 non lues" [ref=e35] [cursor=pointer]:
              - generic [aria-hidden] [ref=e39]: "65"
            - link "Mon profil (Elhadji SuperAdmin)" [ref=e40] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e41]: ES
      - main [ref=e43]:
        - generic [ref=e45]:
          - generic [ref=e46]:
            - link "Accueil de l’administration" [ref=e48] [cursor=pointer]:
              - /url: /admin/dashboard
            - generic [ref=e53]:
              - generic [ref=e54]:
                - heading "Comptes et administrateurs" [level=1] [ref=e55]
                - paragraph [ref=e56]: Créez un compte, donnez ses permissions à un administrateur, suspendez ou supprimez un compte.
              - generic [ref=e57]:
                - button "Actualiser" [ref=e58] [cursor=pointer]
                - button "Créer un compte" [ref=e67] [cursor=pointer]
          - button "Créer un compte" [ref=e75] [cursor=pointer]
          - status [ref=e82]:
            - generic [ref=e87]:
              - paragraph [ref=e88]: 3 comptes d’administration sans adresse e-mail vérifiée
              - generic [ref=e89]: Un compte d’administration ne réinitialise son mot de passe que par le lien envoyé à son adresse e-mail. Demandez au titulaire d’ajouter et de vérifier son adresse depuis son profil (filtre Administrateur ou Super-administrateur, mention « E-mail non vérifié »).
          - generic [ref=e90]:
            - searchbox "Rechercher un compte" [ref=e92]
            - group "Filtrer par rôle" [ref=e93]:
              - button "Tous" [pressed] [ref=e94] [cursor=pointer]
              - button "Super-administrateur" [ref=e99] [cursor=pointer]
              - button "Administrateur" [ref=e101] [cursor=pointer]
              - button "Partenaire" [ref=e103] [cursor=pointer]
              - button "Contrôleur" [ref=e105] [cursor=pointer]
              - button "Client" [ref=e107] [cursor=pointer]
          - list "Comptes" [ref=e109]:
            - listitem [ref=e110]:
              - generic [ref=e111]:
                - generic [ref=e112]:
                  - paragraph [ref=e113]: Awa Sarr
                  - generic [ref=e114]: Client
                  - generic [ref=e116]: Actif
                - generic [ref=e118]:
                  - generic [ref=e119]:
                    - generic [ref=e122]: "Téléphone :"
                    - generic [ref=e123]: "+221775418359"
                  - generic [ref=e124]:
                    - generic [ref=e128]: "Email :"
                    - generic [ref=e129]: c1.l13c1-filleul-presta.775418359@recette.eventvillage.local
              - 'button "Gérer : Awa Sarr" [ref=e132] [cursor=pointer]':
                - generic [ref=e138]:
                  - text: Gérer
                  - generic [ref=e139]: ": Awa Sarr"
            - listitem [ref=e140]:
              - generic [ref=e141]:
                - generic [ref=e142]:
                  - paragraph [ref=e143]: Awa Sarr
                  - generic [ref=e144]: Client
                  - generic [ref=e146]: Actif
                - generic [ref=e148]:
                  - generic [ref=e149]:
                    - generic [ref=e152]: "Téléphone :"
                    - generic [ref=e153]: "+221777047895"
                  - generic [ref=e154]:
                    - generic [ref=e158]: "Email :"
                    - generic [ref=e159]: c1.l13c1-filleul-client.777047895@recette.eventvillage.local
              - 'button "Gérer : Awa Sarr" [ref=e162] [cursor=pointer]':
                - generic [ref=e168]:
                  - text: Gérer
                  - generic [ref=e169]: ": Awa Sarr"
            - listitem [ref=e170]:
              - generic [ref=e171]:
                - generic [ref=e172]:
                  - paragraph [ref=e173]: Awa Sarr
                  - generic [ref=e174]: Client
                  - generic [ref=e176]: Actif
                - generic [ref=e178]:
                  - generic [ref=e179]:
                    - generic [ref=e182]: "Téléphone :"
                    - generic [ref=e183]: "+221777631274"
                  - generic [ref=e184]:
                    - generic [ref=e188]: "Email :"
                    - generic [ref=e189]: c1.l12e1-e-daebe5.777631274@recette.eventvillage.local
              - 'button "Gérer : Awa Sarr" [ref=e192] [cursor=pointer]':
                - generic [ref=e198]:
                  - text: Gérer
                  - generic [ref=e199]: ": Awa Sarr"
            - listitem [ref=e200]:
              - generic [ref=e201]:
                - generic [ref=e202]:
                  - paragraph [ref=e203]: Awa Sarr
                  - generic [ref=e204]: Client
                  - generic [ref=e206]: Actif
                - generic [ref=e208]:
                  - generic [ref=e209]:
                    - generic [ref=e212]: "Téléphone :"
                    - generic [ref=e213]: "+221772879616"
                  - generic [ref=e214]:
                    - generic [ref=e218]: "Email :"
                    - generic [ref=e219]: c1.l12e1-d-daebe5.772879616@recette.eventvillage.local
              - 'button "Gérer : Awa Sarr" [ref=e222] [cursor=pointer]':
                - generic [ref=e228]:
                  - text: Gérer
                  - generic [ref=e229]: ": Awa Sarr"
            - listitem [ref=e230]:
              - generic [ref=e231]:
                - generic [ref=e232]:
                  - paragraph [ref=e233]: Awa Sarr
                  - generic [ref=e234]: Client
                  - generic [ref=e236]: Actif
                - generic [ref=e238]:
                  - generic [ref=e239]:
                    - generic [ref=e242]: "Téléphone :"
                    - generic [ref=e243]: "+221778101169"
                  - generic [ref=e244]:
                    - generic [ref=e248]: "Email :"
                    - generic [ref=e249]: c1.l12e1-c-daebe5.778101169@recette.eventvillage.local
              - 'button "Gérer : Awa Sarr" [ref=e252] [cursor=pointer]':
                - generic [ref=e258]:
                  - text: Gérer
                  - generic [ref=e259]: ": Awa Sarr"
            - listitem [ref=e260]:
              - generic [ref=e261]:
                - generic [ref=e262]:
                  - paragraph [ref=e263]: Awa Sarr
                  - generic [ref=e264]: Client
                  - generic [ref=e266]: Actif
                - generic [ref=e268]:
                  - generic [ref=e269]:
                    - generic [ref=e272]: "Téléphone :"
                    - generic [ref=e273]: "+221771400337"
                  - generic [ref=e274]:
                    - generic [ref=e278]: "Email :"
                    - generic [ref=e279]: c1.l12e1-b-daebe5.771400337@recette.eventvillage.local
              - 'button "Gérer : Awa Sarr" [ref=e282] [cursor=pointer]':
                - generic [ref=e288]:
                  - text: Gérer
                  - generic [ref=e289]: ": Awa Sarr"
            - listitem [ref=e290]:
              - generic [ref=e291]:
                - generic [ref=e292]:
                  - paragraph [ref=e293]: Awa Sarr
                  - generic [ref=e294]: Client
                  - generic [ref=e296]: Actif
                - generic [ref=e298]:
                  - generic [ref=e299]:
                    - generic [ref=e302]: "Téléphone :"
                    - generic [ref=e303]: "+221779738962"
                  - generic [ref=e304]:
                    - generic [ref=e308]: "Email :"
                    - generic [ref=e309]: c1.l12e1-a-daebe5.779738962@recette.eventvillage.local
              - 'button "Gérer : Awa Sarr" [ref=e312] [cursor=pointer]':
                - generic [ref=e318]:
                  - text: Gérer
                  - generic [ref=e319]: ": Awa Sarr"
            - listitem [ref=e320]:
              - generic [ref=e321]:
                - generic [ref=e322]:
                  - paragraph [ref=e323]: Awa Sarr
                  - generic [ref=e324]: Client
                  - generic [ref=e326]: Actif
                - generic [ref=e328]:
                  - generic [ref=e329]:
                    - generic [ref=e332]: "Téléphone :"
                    - generic [ref=e333]: "+221777785659"
                  - generic [ref=e334]:
                    - generic [ref=e338]: "Email :"
                    - generic [ref=e339]: c1.l12e1-livreur-daebe5.777785659@recette.eventvillage.local
              - 'button "Gérer : Awa Sarr" [ref=e342] [cursor=pointer]':
                - generic [ref=e348]:
                  - text: Gérer
                  - generic [ref=e349]: ": Awa Sarr"
            - listitem [ref=e350]:
              - generic [ref=e351]:
                - generic [ref=e352]:
                  - paragraph [ref=e353]: Awa Sarr
                  - generic [ref=e354]: Client
                  - generic [ref=e356]: Actif
                - generic [ref=e358]:
                  - generic [ref=e359]:
                    - generic [ref=e362]: "Téléphone :"
                    - generic [ref=e363]: "+221774506575"
                  - generic [ref=e364]:
                    - generic [ref=e368]: "Email :"
                    - generic [ref=e369]: c1.l12d-d-79f840.774506575@recette.eventvillage.local
              - 'button "Gérer : Awa Sarr" [ref=e372] [cursor=pointer]':
                - generic [ref=e378]:
                  - text: Gérer
                  - generic [ref=e379]: ": Awa Sarr"
            - listitem [ref=e380]:
              - generic [ref=e381]:
                - generic [ref=e382]:
                  - paragraph [ref=e383]: Awa Sarr
                  - generic [ref=e384]: Client
                  - generic [ref=e386]: Actif
                - generic [ref=e388]:
                  - generic [ref=e389]:
                    - generic [ref=e392]: "Téléphone :"
                    - generic [ref=e393]: "+221770720762"
                  - generic [ref=e394]:
                    - generic [ref=e398]: "Email :"
                    - generic [ref=e399]: c1.l12d-c-79f840.770720762@recette.eventvillage.local
              - 'button "Gérer : Awa Sarr" [ref=e402] [cursor=pointer]':
                - generic [ref=e408]:
                  - text: Gérer
                  - generic [ref=e409]: ": Awa Sarr"
            - listitem [ref=e410]:
              - generic [ref=e411]:
                - generic [ref=e412]:
                  - paragraph [ref=e413]: Awa Sarr
                  - generic [ref=e414]: Client
                  - generic [ref=e416]: Actif
                - generic [ref=e418]:
                  - generic [ref=e419]:
                    - generic [ref=e422]: "Téléphone :"
                    - generic [ref=e423]: "+221771014575"
                  - generic [ref=e424]:
                    - generic [ref=e428]: "Email :"
                    - generic [ref=e429]: c1.l12d-b-79f840.771014575@recette.eventvillage.local
              - 'button "Gérer : Awa Sarr" [ref=e432] [cursor=pointer]':
                - generic [ref=e438]:
                  - text: Gérer
                  - generic [ref=e439]: ": Awa Sarr"
            - listitem [ref=e440]:
              - generic [ref=e441]:
                - generic [ref=e442]:
                  - paragraph [ref=e443]: Awa Sarr
                  - generic [ref=e444]: Client
                  - generic [ref=e446]: Actif
                - generic [ref=e448]:
                  - generic [ref=e449]:
                    - generic [ref=e452]: "Téléphone :"
                    - generic [ref=e453]: "+221779468703"
                  - generic [ref=e454]:
                    - generic [ref=e458]: "Email :"
                    - generic [ref=e459]: c1.l12d-a-79f840.779468703@recette.eventvillage.local
              - 'button "Gérer : Awa Sarr" [ref=e462] [cursor=pointer]':
                - generic [ref=e468]:
                  - text: Gérer
                  - generic [ref=e469]: ": Awa Sarr"
            - listitem [ref=e470]:
              - generic [ref=e471]:
                - generic [ref=e472]:
                  - paragraph [ref=e473]: Awa Sarr
                  - generic [ref=e474]: Client
                  - generic [ref=e476]: Actif
                - generic [ref=e478]:
                  - generic [ref=e479]:
                    - generic [ref=e482]: "Téléphone :"
                    - generic [ref=e483]: "+221775624454"
                  - generic [ref=e484]:
                    - generic [ref=e488]: "Email :"
                    - generic [ref=e489]: c1.l12c-d-b65f45.775624454@recette.eventvillage.local
              - 'button "Gérer : Awa Sarr" [ref=e492] [cursor=pointer]':
                - generic [ref=e498]:
                  - text: Gérer
                  - generic [ref=e499]: ": Awa Sarr"
            - listitem [ref=e500]:
              - generic [ref=e501]:
                - generic [ref=e502]:
                  - paragraph [ref=e503]: Awa Sarr
                  - generic [ref=e504]: Client
                  - generic [ref=e506]: Actif
                - generic [ref=e508]:
                  - generic [ref=e509]:
                    - generic [ref=e512]: "Téléphone :"
                    - generic [ref=e513]: "+221778336499"
                  - generic [ref=e514]:
                    - generic [ref=e518]: "Email :"
                    - generic [ref=e519]: c1.l12c-c-b65f45.778336499@recette.eventvillage.local
              - 'button "Gérer : Awa Sarr" [ref=e522] [cursor=pointer]':
                - generic [ref=e528]:
                  - text: Gérer
                  - generic [ref=e529]: ": Awa Sarr"
            - listitem [ref=e530]:
              - generic [ref=e531]:
                - generic [ref=e532]:
                  - paragraph [ref=e533]: Awa Sarr
                  - generic [ref=e534]: Client
                  - generic [ref=e536]: Actif
                - generic [ref=e538]:
                  - generic [ref=e539]:
                    - generic [ref=e542]: "Téléphone :"
                    - generic [ref=e543]: "+221777727344"
                  - generic [ref=e544]:
                    - generic [ref=e548]: "Email :"
                    - generic [ref=e549]: c1.l12c-b-b65f45.777727344@recette.eventvillage.local
              - 'button "Gérer : Awa Sarr" [ref=e552] [cursor=pointer]':
                - generic [ref=e558]:
                  - text: Gérer
                  - generic [ref=e559]: ": Awa Sarr"
            - listitem [ref=e560]:
              - generic [ref=e561]:
                - generic [ref=e562]:
                  - paragraph [ref=e563]: Awa Sarr
                  - generic [ref=e564]: Client
                  - generic [ref=e566]: Actif
                - generic [ref=e568]:
                  - generic [ref=e569]:
                    - generic [ref=e572]: "Téléphone :"
                    - generic [ref=e573]: "+221775707623"
                  - generic [ref=e574]:
                    - generic [ref=e578]: "Email :"
                    - generic [ref=e579]: c1.l12c-a-b65f45.775707623@recette.eventvillage.local
              - 'button "Gérer : Awa Sarr" [ref=e582] [cursor=pointer]':
                - generic [ref=e588]:
                  - text: Gérer
                  - generic [ref=e589]: ": Awa Sarr"
            - listitem [ref=e590]:
              - generic [ref=e591]:
                - generic [ref=e592]:
                  - paragraph [ref=e593]: Awa Sarr
                  - generic [ref=e594]: Client
                  - generic [ref=e596]: Actif
                - generic [ref=e598]:
                  - generic [ref=e599]:
                    - generic [ref=e602]: "Téléphone :"
                    - generic [ref=e603]: "+221776521038"
                  - generic [ref=e604]:
                    - generic [ref=e608]: "Email :"
                    - generic [ref=e609]: c1.l12c-invite-b65f45.776521038@recette.eventvillage.local
              - 'button "Gérer : Awa Sarr" [ref=e612] [cursor=pointer]':
                - generic [ref=e618]:
                  - text: Gérer
                  - generic [ref=e619]: ": Awa Sarr"
            - listitem [ref=e620]:
              - generic [ref=e621]:
                - generic [ref=e622]:
                  - paragraph [ref=e623]: Awa Sarr
                  - generic [ref=e624]: Client
                  - generic [ref=e626]: Actif
                - generic [ref=e628]:
                  - generic [ref=e629]:
                    - generic [ref=e632]: "Téléphone :"
                    - generic [ref=e633]: "+221776665391"
                  - generic [ref=e634]:
                    - generic [ref=e638]: "Email :"
                    - generic [ref=e639]: c1.l12c-livreur-b65f45.776665391@recette.eventvillage.local
              - 'button "Gérer : Awa Sarr" [ref=e642] [cursor=pointer]':
                - generic [ref=e648]:
                  - text: Gérer
                  - generic [ref=e649]: ": Awa Sarr"
            - listitem [ref=e650]:
              - generic [ref=e651]:
                - generic [ref=e652]:
                  - paragraph [ref=e653]: Awa Sarr
                  - generic [ref=e654]: Client
                  - generic [ref=e656]: Actif
                - generic [ref=e658]:
                  - generic [ref=e659]:
                    - generic [ref=e662]: "Téléphone :"
                    - generic [ref=e663]: "+221777922053"
                  - generic [ref=e664]:
                    - generic [ref=e668]: "Email :"
                    - generic [ref=e669]: c1.l11cb-c4-2802e3.777922053@recette.eventvillage.local
              - 'button "Gérer : Awa Sarr" [ref=e672] [cursor=pointer]':
                - generic [ref=e678]:
                  - text: Gérer
                  - generic [ref=e679]: ": Awa Sarr"
            - listitem [ref=e680]:
              - generic [ref=e681]:
                - generic [ref=e682]:
                  - paragraph [ref=e683]: Awa Sarr
                  - generic [ref=e684]: Client
                  - generic [ref=e686]: Actif
                - generic [ref=e688]:
                  - generic [ref=e689]:
                    - generic [ref=e692]: "Téléphone :"
                    - generic [ref=e693]: "+221775468931"
                  - generic [ref=e694]:
                    - generic [ref=e698]: "Email :"
                    - generic [ref=e699]: c1.l11cb-c3-2802e3.775468931@recette.eventvillage.local
              - 'button "Gérer : Awa Sarr" [ref=e702] [cursor=pointer]':
                - generic [ref=e708]:
                  - text: Gérer
                  - generic [ref=e709]: ": Awa Sarr"
            - listitem [ref=e710]:
              - generic [ref=e711]:
                - generic [ref=e712]:
                  - paragraph [ref=e713]: Awa Sarr
                  - generic [ref=e714]: Client
                  - generic [ref=e716]: Actif
                - generic [ref=e718]:
                  - generic [ref=e719]:
                    - generic [ref=e722]: "Téléphone :"
                    - generic [ref=e723]: "+221777930061"
                  - generic [ref=e724]:
                    - generic [ref=e728]: "Email :"
                    - generic [ref=e729]: c1.l11cb-c2-2802e3.777930061@recette.eventvillage.local
              - 'button "Gérer : Awa Sarr" [ref=e732] [cursor=pointer]':
                - generic [ref=e738]:
                  - text: Gérer
                  - generic [ref=e739]: ": Awa Sarr"
            - listitem [ref=e740]:
              - generic [ref=e741]:
                - generic [ref=e742]:
                  - paragraph [ref=e743]: Ndiaga Diagne
                  - generic [ref=e744]: Contrôleur
                  - generic [ref=e746]: Actif
                - generic [ref=e748]:
                  - generic [ref=e749]:
                    - generic [ref=e752]: "Téléphone :"
                    - generic [ref=e753]: "+221763158506"
                  - generic [ref=e754]:
                    - generic [ref=e758]: "Email :"
                    - generic [ref=e759]: k2.l11cc-a5f9bf.763158506@recette.eventvillage.local
              - 'button "Gérer : Ndiaga Diagne" [ref=e762] [cursor=pointer]':
                - generic [ref=e768]:
                  - text: Gérer
                  - generic [ref=e769]: ": Ndiaga Diagne"
            - listitem [ref=e770]:
              - generic [ref=e771]:
                - generic [ref=e772]:
                  - paragraph [ref=e773]: Awa Sarr
                  - generic [ref=e774]: Client
                  - generic [ref=e776]: Actif
                - generic [ref=e778]:
                  - generic [ref=e779]:
                    - generic [ref=e782]: "Téléphone :"
                    - generic [ref=e783]: "+221773445225"
                  - generic [ref=e784]:
                    - generic [ref=e788]: "Email :"
                    - generic [ref=e789]: c1.l11cc-g-a5f9bf.773445225@recette.eventvillage.local
              - 'button "Gérer : Awa Sarr" [ref=e792] [cursor=pointer]':
                - generic [ref=e798]:
                  - text: Gérer
                  - generic [ref=e799]: ": Awa Sarr"
            - listitem [ref=e800]:
              - generic [ref=e801]:
                - generic [ref=e802]:
                  - paragraph [ref=e803]: Awa Sarr
                  - generic [ref=e804]: Client
                  - generic [ref=e806]: Actif
                - generic [ref=e808]:
                  - generic [ref=e809]:
                    - generic [ref=e812]: "Téléphone :"
                    - generic [ref=e813]: "+221772882975"
                  - generic [ref=e814]:
                    - generic [ref=e818]: "Email :"
                    - generic [ref=e819]: c1.l11cc-c-a5f9bf.772882975@recette.eventvillage.local
              - 'button "Gérer : Awa Sarr" [ref=e822] [cursor=pointer]':
                - generic [ref=e828]:
                  - text: Gérer
                  - generic [ref=e829]: ": Awa Sarr"
            - listitem [ref=e830]:
              - generic [ref=e831]:
                - generic [ref=e832]:
                  - paragraph [ref=e833]: Awa Sarr
                  - generic [ref=e834]: Client
                  - generic [ref=e836]: Actif
                - generic [ref=e838]:
                  - generic [ref=e839]:
                    - generic [ref=e842]: "Téléphone :"
                    - generic [ref=e843]: "+221772221767"
                  - generic [ref=e844]:
                    - generic [ref=e848]: "Email :"
                    - generic [ref=e849]: c1.l11cc-b-a5f9bf.772221767@recette.eventvillage.local
              - 'button "Gérer : Awa Sarr" [ref=e852] [cursor=pointer]':
                - generic [ref=e858]:
                  - text: Gérer
                  - generic [ref=e859]: ": Awa Sarr"
            - listitem [ref=e860]:
              - generic [ref=e861]:
                - generic [ref=e862]:
                  - paragraph [ref=e863]: Awa Sarr
                  - generic [ref=e864]: Client
                  - generic [ref=e866]: Actif
                - generic [ref=e868]:
                  - generic [ref=e869]:
                    - generic [ref=e872]: "Téléphone :"
                    - generic [ref=e873]: "+221772787106"
                  - generic [ref=e874]:
                    - generic [ref=e878]: "Email :"
                    - generic [ref=e879]: c1.l11cc-a-a5f9bf.772787106@recette.eventvillage.local
              - 'button "Gérer : Awa Sarr" [ref=e882] [cursor=pointer]':
                - generic [ref=e888]:
                  - text: Gérer
                  - generic [ref=e889]: ": Awa Sarr"
            - listitem [ref=e890]:
              - generic [ref=e891]:
                - generic [ref=e892]:
                  - paragraph [ref=e893]: Awa Sarr
                  - generic [ref=e894]: Client
                  - generic [ref=e896]: Actif
                - generic [ref=e898]:
                  - generic [ref=e899]:
                    - generic [ref=e902]: "Téléphone :"
                    - generic [ref=e903]: "+221779878399"
                  - generic [ref=e904]:
                    - generic [ref=e908]: "Email :"
                    - generic [ref=e909]: c1.l11cb-c1-2802e3.779878399@recette.eventvillage.local
              - 'button "Gérer : Awa Sarr" [ref=e912] [cursor=pointer]':
                - generic [ref=e918]:
                  - text: Gérer
                  - generic [ref=e919]: ": Awa Sarr"
            - listitem [ref=e920]:
              - generic [ref=e921]:
                - generic [ref=e922]:
                  - paragraph [ref=e923]: Awa Sarr
                  - generic [ref=e924]: Client
                  - generic [ref=e926]: Actif
                - generic [ref=e928]:
                  - generic [ref=e929]:
                    - generic [ref=e932]: "Téléphone :"
                    - generic [ref=e933]: "+221773314492"
                  - generic [ref=e934]:
                    - generic [ref=e938]: "Email :"
                    - generic [ref=e939]: c1.l11cb-p-2802e3.773314492@recette.eventvillage.local
              - 'button "Gérer : Awa Sarr" [ref=e942] [cursor=pointer]':
                - generic [ref=e948]:
                  - text: Gérer
                  - generic [ref=e949]: ": Awa Sarr"
            - listitem [ref=e950]:
              - generic [ref=e951]:
                - generic [ref=e952]:
                  - paragraph [ref=e953]: Awa Sarr
                  - generic [ref=e954]: Client
                  - generic [ref=e956]: Actif
                - generic [ref=e958]:
                  - generic [ref=e959]:
                    - generic [ref=e962]: "Téléphone :"
                    - generic [ref=e963]: "+221778653727"
                  - generic [ref=e964]:
                    - generic [ref=e968]: "Email :"
                    - generic [ref=e969]: c1.l11cb-b-2802e3.778653727@recette.eventvillage.local
              - 'button "Gérer : Awa Sarr" [ref=e972] [cursor=pointer]':
                - generic [ref=e978]:
                  - text: Gérer
                  - generic [ref=e979]: ": Awa Sarr"
            - listitem [ref=e980]:
              - generic [ref=e981]:
                - generic [ref=e982]:
                  - paragraph [ref=e983]: Awa Sarr
                  - generic [ref=e984]: Client
                  - generic [ref=e986]: Actif
                - generic [ref=e988]:
                  - generic [ref=e989]:
                    - generic [ref=e992]: "Téléphone :"
                    - generic [ref=e993]: "+221775274657"
                  - generic [ref=e994]:
                    - generic [ref=e998]: "Email :"
                    - generic [ref=e999]: c1.l11cb-g-2802e3.775274657@recette.eventvillage.local
              - 'button "Gérer : Awa Sarr" [ref=e1002] [cursor=pointer]':
                - generic [ref=e1008]:
                  - text: Gérer
                  - generic [ref=e1009]: ": Awa Sarr"
            - listitem [ref=e1010]:
              - generic [ref=e1011]:
                - generic [ref=e1012]:
                  - paragraph [ref=e1013]: Awa Sarr
                  - generic [ref=e1014]: Client
                  - generic [ref=e1016]: Actif
                - generic [ref=e1018]:
                  - generic [ref=e1019]:
                    - generic [ref=e1022]: "Téléphone :"
                    - generic [ref=e1023]: "+221774654450"
                  - generic [ref=e1024]:
                    - generic [ref=e1028]: "Email :"
                    - generic [ref=e1029]: c1.l11cb-a-2802e3.774654450@recette.eventvillage.local
              - 'button "Gérer : Awa Sarr" [ref=e1032] [cursor=pointer]':
                - generic [ref=e1038]:
                  - text: Gérer
                  - generic [ref=e1039]: ": Awa Sarr"
            - listitem [ref=e1040]:
              - generic [ref=e1041]:
                - generic [ref=e1042]:
                  - paragraph [ref=e1043]: Assane Badji
                  - generic [ref=e1044]: Client
                  - generic [ref=e1046]: Actif
                - generic [ref=e1048]:
                  - generic [ref=e1049]:
                    - generic [ref=e1052]: "Téléphone :"
                    - generic [ref=e1053]: "+221700000224"
                  - generic [ref=e1054]:
                    - generic [ref=e1058]: "Email :"
                    - generic [ref=e1059]: assane.badji.24@demo.eventvillage.local
              - 'button "Gérer : Assane Badji" [ref=e1062] [cursor=pointer]':
                - generic [ref=e1068]:
                  - text: Gérer
                  - generic [ref=e1069]: ": Assane Badji"
            - listitem [ref=e1070]:
              - generic [ref=e1071]:
                - generic [ref=e1072]:
                  - paragraph [ref=e1073]: Marième Niang
                  - generic [ref=e1074]: Client
                  - generic [ref=e1076]: Actif
                - generic [ref=e1078]:
                  - generic [ref=e1079]:
                    - generic [ref=e1082]: "Téléphone :"
                    - generic [ref=e1083]: "+221700000223"
                  - generic [ref=e1084]:
                    - generic [ref=e1088]: "Email :"
                    - generic [ref=e1089]: marieme.niang.23@demo.eventvillage.local
              - 'button "Gérer : Marième Niang" [ref=e1092] [cursor=pointer]':
                - generic [ref=e1098]:
                  - text: Gérer
                  - generic [ref=e1099]: ": Marième Niang"
            - listitem [ref=e1100]:
              - generic [ref=e1101]:
                - generic [ref=e1102]:
                  - paragraph [ref=e1103]: Omar Gaye
                  - generic [ref=e1104]: Client
                  - generic [ref=e1106]: Actif
                - generic [ref=e1108]:
                  - generic [ref=e1109]:
                    - generic [ref=e1112]: "Téléphone :"
                    - generic [ref=e1113]: "+221700000222"
                  - generic [ref=e1114]:
                    - generic [ref=e1118]: "Email :"
                    - generic [ref=e1119]: omar.gaye.22@demo.eventvillage.local
              - 'button "Gérer : Omar Gaye" [ref=e1122] [cursor=pointer]':
                - generic [ref=e1128]:
                  - text: Gérer
                  - generic [ref=e1129]: ": Omar Gaye"
            - listitem [ref=e1130]:
              - generic [ref=e1131]:
                - generic [ref=e1132]:
                  - paragraph [ref=e1133]: Dieynaba Tall
                  - generic [ref=e1134]: Client
                  - generic [ref=e1136]: Actif
                - generic [ref=e1138]:
                  - generic [ref=e1139]:
                    - generic [ref=e1142]: "Téléphone :"
                    - generic [ref=e1143]: "+221700000221"
                  - generic [ref=e1144]:
                    - generic [ref=e1148]: "Email :"
                    - generic [ref=e1149]: dieynaba.tall.21@demo.eventvillage.local
              - 'button "Gérer : Dieynaba Tall" [ref=e1152] [cursor=pointer]':
                - generic [ref=e1158]:
                  - text: Gérer
                  - generic [ref=e1159]: ": Dieynaba Tall"
            - listitem [ref=e1160]:
              - generic [ref=e1161]:
                - generic [ref=e1162]:
                  - paragraph [ref=e1163]: Saliou Touré
                  - generic [ref=e1164]: Client
                  - generic [ref=e1166]: Actif
                - generic [ref=e1168]:
                  - generic [ref=e1169]:
                    - generic [ref=e1172]: "Téléphone :"
                    - generic [ref=e1173]: "+221700000220"
                  - generic [ref=e1174]:
                    - generic [ref=e1178]: "Email :"
                    - generic [ref=e1179]: saliou.toure.20@demo.eventvillage.local
              - 'button "Gérer : Saliou Touré" [ref=e1182] [cursor=pointer]':
                - generic [ref=e1188]:
                  - text: Gérer
                  - generic [ref=e1189]: ": Saliou Touré"
            - listitem [ref=e1190]:
              - generic [ref=e1191]:
                - generic [ref=e1192]:
                  - paragraph [ref=e1193]: Bineta Kane
                  - generic [ref=e1194]: Client
                  - generic [ref=e1196]: Actif
                - generic [ref=e1198]:
                  - generic [ref=e1199]:
                    - generic [ref=e1202]: "Téléphone :"
                    - generic [ref=e1203]: "+221700000219"
                  - generic [ref=e1204]:
                    - generic [ref=e1208]: "Email :"
                    - generic [ref=e1209]: bineta.kane.19@demo.eventvillage.local
              - 'button "Gérer : Bineta Kane" [ref=e1212] [cursor=pointer]':
                - generic [ref=e1218]:
                  - text: Gérer
                  - generic [ref=e1219]: ": Bineta Kane"
            - listitem [ref=e1220]:
              - generic [ref=e1221]:
                - generic [ref=e1222]:
                  - paragraph [ref=e1223]: Modou Mboup
                  - generic [ref=e1224]: Client
                  - generic [ref=e1226]: Actif
                - generic [ref=e1228]:
                  - generic [ref=e1229]:
                    - generic [ref=e1232]: "Téléphone :"
                    - generic [ref=e1233]: "+221700000218"
                  - generic [ref=e1234]:
                    - generic [ref=e1238]: "Email :"
                    - generic [ref=e1239]: modou.mboup.18@demo.eventvillage.local
              - 'button "Gérer : Modou Mboup" [ref=e1242] [cursor=pointer]':
                - generic [ref=e1248]:
                  - text: Gérer
                  - generic [ref=e1249]: ": Modou Mboup"
            - listitem [ref=e1250]:
              - generic [ref=e1251]:
                - generic [ref=e1252]:
                  - paragraph [ref=e1253]: Yacine Dieng
                  - generic [ref=e1254]: Client
                  - generic [ref=e1256]: Actif
                - generic [ref=e1258]:
                  - generic [ref=e1259]:
                    - generic [ref=e1262]: "Téléphone :"
                    - generic [ref=e1263]: "+221700000217"
                  - generic [ref=e1264]:
                    - generic [ref=e1268]: "Email :"
                    - generic [ref=e1269]: yacine.dieng.17@demo.eventvillage.local
              - 'button "Gérer : Yacine Dieng" [ref=e1272] [cursor=pointer]':
                - generic [ref=e1278]:
                  - text: Gérer
                  - generic [ref=e1279]: ": Yacine Dieng"
            - listitem [ref=e1280]:
              - generic [ref=e1281]:
                - generic [ref=e1282]:
                  - paragraph [ref=e1283]: Ibou Mbengue
                  - generic [ref=e1284]: Client
                  - generic [ref=e1286]: Actif
                - generic [ref=e1288]:
                  - generic [ref=e1289]:
                    - generic [ref=e1292]: "Téléphone :"
                    - generic [ref=e1293]: "+221700000216"
                  - generic [ref=e1294]:
                    - generic [ref=e1298]: "Email :"
                    - generic [ref=e1299]: ibou.mbengue.16@demo.eventvillage.local
              - 'button "Gérer : Ibou Mbengue" [ref=e1302] [cursor=pointer]':
                - generic [ref=e1308]:
                  - text: Gérer
                  - generic [ref=e1309]: ": Ibou Mbengue"
            - listitem [ref=e1310]:
              - generic [ref=e1311]:
                - generic [ref=e1312]:
                  - paragraph [ref=e1313]: Astou Sow
                  - generic [ref=e1314]: Client
                  - generic [ref=e1316]: Actif
                - generic [ref=e1318]:
                  - generic [ref=e1319]:
                    - generic [ref=e1322]: "Téléphone :"
                    - generic [ref=e1323]: "+221700000215"
                  - generic [ref=e1324]:
                    - generic [ref=e1328]: "Email :"
                    - generic [ref=e1329]: astou.sow.15@demo.eventvillage.local
              - 'button "Gérer : Astou Sow" [ref=e1332] [cursor=pointer]':
                - generic [ref=e1338]:
                  - text: Gérer
                  - generic [ref=e1339]: ": Astou Sow"
            - listitem [ref=e1340]:
              - generic [ref=e1341]:
                - generic [ref=e1342]:
                  - paragraph [ref=e1343]: Mamadou Kébé
                  - generic [ref=e1344]: Client
                  - generic [ref=e1346]: Actif
                - generic [ref=e1348]:
                  - generic [ref=e1349]:
                    - generic [ref=e1352]: "Téléphone :"
                    - generic [ref=e1353]: "+221700000214"
                  - generic [ref=e1354]:
                    - generic [ref=e1358]: "Email :"
                    - generic [ref=e1359]: mamadou.kebe.14@demo.eventvillage.local
              - 'button "Gérer : Mamadou Kébé" [ref=e1362] [cursor=pointer]':
                - generic [ref=e1368]:
                  - text: Gérer
                  - generic [ref=e1369]: ": Mamadou Kébé"
            - listitem [ref=e1370]:
              - generic [ref=e1371]:
                - generic [ref=e1372]:
                  - paragraph [ref=e1373]: Fatoumata Camara
                  - generic [ref=e1374]: Client
                  - generic [ref=e1376]: Actif
                - generic [ref=e1378]:
                  - generic [ref=e1379]:
                    - generic [ref=e1382]: "Téléphone :"
                    - generic [ref=e1383]: "+221700000213"
                  - generic [ref=e1384]:
                    - generic [ref=e1388]: "Email :"
                    - generic [ref=e1389]: fatoumata.camara.13@demo.eventvillage.local
              - 'button "Gérer : Fatoumata Camara" [ref=e1392] [cursor=pointer]':
                - generic [ref=e1398]:
                  - text: Gérer
                  - generic [ref=e1399]: ": Fatoumata Camara"
            - listitem [ref=e1400]:
              - generic [ref=e1401]:
                - generic [ref=e1402]:
                  - paragraph [ref=e1403]: Adama Diouf
                  - generic [ref=e1404]: Client
                  - generic [ref=e1406]: Actif
                - generic [ref=e1408]:
                  - generic [ref=e1409]:
                    - generic [ref=e1412]: "Téléphone :"
                    - generic [ref=e1413]: "+221700000212"
                  - generic [ref=e1414]:
                    - generic [ref=e1418]: "Email :"
                    - generic [ref=e1419]: adama.diouf.12@demo.eventvillage.local
              - 'button "Gérer : Adama Diouf" [ref=e1422] [cursor=pointer]':
                - generic [ref=e1428]:
                  - text: Gérer
                  - generic [ref=e1429]: ": Adama Diouf"
            - listitem [ref=e1430]:
              - generic [ref=e1431]:
                - generic [ref=e1432]:
                  - paragraph [ref=e1433]: Rokhaya Ndao
                  - generic [ref=e1434]: Client
                  - generic [ref=e1436]: Actif
                - generic [ref=e1438]:
                  - generic [ref=e1439]:
                    - generic [ref=e1442]: "Téléphone :"
                    - generic [ref=e1443]: "+221700000211"
                  - generic [ref=e1444]:
                    - generic [ref=e1448]: "Email :"
                    - generic [ref=e1449]: rokhaya.ndao.11@demo.eventvillage.local
              - 'button "Gérer : Rokhaya Ndao" [ref=e1452] [cursor=pointer]':
                - generic [ref=e1458]:
                  - text: Gérer
                  - generic [ref=e1459]: ": Rokhaya Ndao"
            - listitem [ref=e1460]:
              - generic [ref=e1461]:
                - generic [ref=e1462]:
                  - paragraph [ref=e1463]: Pape Lo
                  - generic [ref=e1464]: Client
                  - generic [ref=e1466]: Actif
                - generic [ref=e1468]:
                  - generic [ref=e1469]:
                    - generic [ref=e1472]: "Téléphone :"
                    - generic [ref=e1473]: "+221700000210"
                  - generic [ref=e1474]:
                    - generic [ref=e1478]: "Email :"
                    - generic [ref=e1479]: pape.lo.10@demo.eventvillage.local
              - 'button "Gérer : Pape Lo" [ref=e1482] [cursor=pointer]':
                - generic [ref=e1488]:
                  - text: Gérer
                  - generic [ref=e1489]: ": Pape Lo"
            - listitem [ref=e1490]:
              - generic [ref=e1491]:
                - generic [ref=e1492]:
                  - paragraph [ref=e1493]: Coumba Ka
                  - generic [ref=e1494]: Client
                  - generic [ref=e1496]: Actif
                - generic [ref=e1498]:
                  - generic [ref=e1499]:
                    - generic [ref=e1502]: "Téléphone :"
                    - generic [ref=e1503]: "+221700000209"
                  - generic [ref=e1504]:
                    - generic [ref=e1508]: "Email :"
                    - generic [ref=e1509]: coumba.ka.09@demo.eventvillage.local
              - 'button "Gérer : Coumba Ka" [ref=e1512] [cursor=pointer]':
                - generic [ref=e1518]:
                  - text: Gérer
                  - generic [ref=e1519]: ": Coumba Ka"
            - listitem [ref=e1520]:
              - generic [ref=e1521]:
                - generic [ref=e1522]:
                  - paragraph [ref=e1523]: Alioune Fall
                  - generic [ref=e1524]: Client
                  - generic [ref=e1526]: Actif
                - generic [ref=e1528]:
                  - generic [ref=e1529]:
                    - generic [ref=e1532]: "Téléphone :"
                    - generic [ref=e1533]: "+221700000208"
                  - generic [ref=e1534]:
                    - generic [ref=e1538]: "Email :"
                    - generic [ref=e1539]: alioune.fall.08@demo.eventvillage.local
              - 'button "Gérer : Alioune Fall" [ref=e1542] [cursor=pointer]':
                - generic [ref=e1548]:
                  - text: Gérer
                  - generic [ref=e1549]: ": Alioune Fall"
            - listitem [ref=e1550]:
              - generic [ref=e1551]:
                - generic [ref=e1552]:
                  - paragraph [ref=e1553]: Mame Ndour
                  - generic [ref=e1554]: Client
                  - generic [ref=e1556]: Actif
                - generic [ref=e1558]:
                  - generic [ref=e1559]:
                    - generic [ref=e1562]: "Téléphone :"
                    - generic [ref=e1563]: "+221700000207"
                  - generic [ref=e1564]:
                    - generic [ref=e1568]: "Email :"
                    - generic [ref=e1569]: mame.ndour.07@demo.eventvillage.local
              - 'button "Gérer : Mame Ndour" [ref=e1572] [cursor=pointer]':
                - generic [ref=e1578]:
                  - text: Gérer
                  - generic [ref=e1579]: ": Mame Ndour"
            - listitem [ref=e1580]:
              - generic [ref=e1581]:
                - generic [ref=e1582]:
                  - paragraph [ref=e1583]: Babacar Diagne
                  - generic [ref=e1584]: Client
                  - generic [ref=e1586]: Actif
                - generic [ref=e1588]:
                  - generic [ref=e1589]:
                    - generic [ref=e1592]: "Téléphone :"
                    - generic [ref=e1593]: "+221700000206"
                  - generic [ref=e1594]:
                    - generic [ref=e1598]: "Email :"
                    - generic [ref=e1599]: babacar.diagne.06@demo.eventvillage.local
              - 'button "Gérer : Babacar Diagne" [ref=e1602] [cursor=pointer]':
                - generic [ref=e1608]:
                  - text: Gérer
                  - generic [ref=e1609]: ": Babacar Diagne"
            - listitem [ref=e1610]:
              - generic [ref=e1611]:
                - generic [ref=e1612]:
                  - paragraph [ref=e1613]: Ndeye Thiam
                  - generic [ref=e1614]: Client
                  - generic [ref=e1616]: Actif
                - generic [ref=e1618]:
                  - generic [ref=e1619]:
                    - generic [ref=e1622]: "Téléphone :"
                    - generic [ref=e1623]: "+221700000205"
                  - generic [ref=e1624]:
                    - generic [ref=e1628]: "Email :"
                    - generic [ref=e1629]: ndeye.thiam.05@demo.eventvillage.local
              - 'button "Gérer : Ndeye Thiam" [ref=e1632] [cursor=pointer]':
                - generic [ref=e1638]:
                  - text: Gérer
                  - generic [ref=e1639]: ": Ndeye Thiam"
            - listitem [ref=e1640]:
              - generic [ref=e1641]:
                - generic [ref=e1642]:
                  - paragraph [ref=e1643]: Cheikh Sarr
                  - generic [ref=e1644]: Client
                  - generic [ref=e1646]: Actif
                - generic [ref=e1648]:
                  - generic [ref=e1649]:
                    - generic [ref=e1652]: "Téléphone :"
                    - generic [ref=e1653]: "+221700000204"
                  - generic [ref=e1654]:
                    - generic [ref=e1658]: "Email :"
                    - generic [ref=e1659]: cheikh.sarr.04@demo.eventvillage.local
              - 'button "Gérer : Cheikh Sarr" [ref=e1662] [cursor=pointer]':
                - generic [ref=e1668]:
                  - text: Gérer
                  - generic [ref=e1669]: ": Cheikh Sarr"
            - listitem [ref=e1670]:
              - generic [ref=e1671]:
                - generic [ref=e1672]:
                  - paragraph [ref=e1673]: Aminata Sène
                  - generic [ref=e1674]: Client
                  - generic [ref=e1676]: Actif
                - generic [ref=e1678]:
                  - generic [ref=e1679]:
                    - generic [ref=e1682]: "Téléphone :"
                    - generic [ref=e1683]: "+221700000203"
                  - generic [ref=e1684]:
                    - generic [ref=e1688]: "Email :"
                    - generic [ref=e1689]: aminata.sene.03@demo.eventvillage.local
              - 'button "Gérer : Aminata Sène" [ref=e1692] [cursor=pointer]':
                - generic [ref=e1698]:
                  - text: Gérer
                  - generic [ref=e1699]: ": Aminata Sène"
            - listitem [ref=e1700]:
              - generic [ref=e1701]:
                - generic [ref=e1702]:
                  - paragraph [ref=e1703]: Moussa Sy
                  - generic [ref=e1704]: Client
                  - generic [ref=e1706]: Actif
                - generic [ref=e1708]:
                  - generic [ref=e1709]:
                    - generic [ref=e1712]: "Téléphone :"
                    - generic [ref=e1713]: "+221700000202"
                  - generic [ref=e1714]:
                    - generic [ref=e1718]: "Email :"
                    - generic [ref=e1719]: moussa.sy.02@demo.eventvillage.local
              - 'button "Gérer : Moussa Sy" [ref=e1722] [cursor=pointer]':
                - generic [ref=e1728]:
                  - text: Gérer
                  - generic [ref=e1729]: ": Moussa Sy"
            - listitem [ref=e1730]:
              - generic [ref=e1731]:
                - generic [ref=e1732]:
                  - paragraph [ref=e1733]: Awa Diop
                  - generic [ref=e1734]: Client
                  - generic [ref=e1736]: Actif
                - generic [ref=e1738]:
                  - generic [ref=e1739]:
                    - generic [ref=e1742]: "Téléphone :"
                    - generic [ref=e1743]: "+221700000201"
                  - generic [ref=e1744]:
                    - generic [ref=e1748]: "Email :"
                    - generic [ref=e1749]: awa.diop.01@demo.eventvillage.local
              - 'button "Gérer : Awa Diop" [ref=e1752] [cursor=pointer]':
                - generic [ref=e1758]:
                  - text: Gérer
                  - generic [ref=e1759]: ": Awa Diop"
            - listitem [ref=e1760]:
              - generic [ref=e1761]:
                - generic [ref=e1762]:
                  - paragraph [ref=e1763]: Awa Sow
                  - generic [ref=e1764]: Client
                  - generic [ref=e1766]: Actif
                - generic [ref=e1768]:
                  - generic [ref=e1769]:
                    - generic [ref=e1772]: "Téléphone :"
                    - generic [ref=e1773]: "+221700000111"
                  - generic [ref=e1774]:
                    - generic [ref=e1778]: "Email :"
                    - generic [ref=e1779]: awa.sow.mesure@demo.eventvillage.local
              - 'button "Gérer : Awa Sow" [ref=e1782] [cursor=pointer]':
                - generic [ref=e1788]:
                  - text: Gérer
                  - generic [ref=e1789]: ": Awa Sow"
            - listitem [ref=e1790]:
              - generic [ref=e1791]:
                - generic [ref=e1792]:
                  - paragraph [ref=e1793]: Mamadou Sall
                  - generic [ref=e1794]: Contrôleur
                  - generic [ref=e1796]: Actif
                - generic [ref=e1798]:
                  - generic [ref=e1799]:
                    - generic [ref=e1802]: "Téléphone :"
                    - generic [ref=e1803]: "+221700000110"
                  - generic [ref=e1804]:
                    - generic [ref=e1808]: "Email :"
                    - generic [ref=e1809]: mamadou.sall@demo.eventvillage.local
              - 'button "Gérer : Mamadou Sall" [ref=e1812] [cursor=pointer]':
                - generic [ref=e1818]:
                  - text: Gérer
                  - generic [ref=e1819]: ": Mamadou Sall"
            - listitem [ref=e1820]:
              - generic [ref=e1821]:
                - generic [ref=e1822]:
                  - paragraph [ref=e1823]: Ndèye Gning
                  - generic [ref=e1824]: Partenaire
                  - generic [ref=e1826]: Actif
                - generic [ref=e1828]:
                  - generic [ref=e1829]:
                    - generic [ref=e1832]: "Téléphone :"
                    - generic [ref=e1833]: "+221700000109"
                  - generic [ref=e1834]:
                    - generic [ref=e1838]: "Email :"
                    - generic [ref=e1839]: ndeye.gning@demo.eventvillage.local
              - 'button "Gérer : Ndèye Gning" [ref=e1842] [cursor=pointer]':
                - generic [ref=e1848]:
                  - text: Gérer
                  - generic [ref=e1849]: ": Ndèye Gning"
            - listitem [ref=e1850]:
              - generic [ref=e1851]:
                - generic [ref=e1852]:
                  - paragraph [ref=e1853]: Lamine Cissé
                  - generic [ref=e1854]: Contrôleur
                  - generic [ref=e1856]: Actif
                - generic [ref=e1858]:
                  - generic [ref=e1859]:
                    - generic [ref=e1862]: "Téléphone :"
                    - generic [ref=e1863]: "+221700000108"
                  - generic [ref=e1864]:
                    - generic [ref=e1868]: "Email :"
                    - generic [ref=e1869]: lamine.cisse@demo.eventvillage.local
              - 'button "Gérer : Lamine Cissé" [ref=e1872] [cursor=pointer]':
                - generic [ref=e1878]:
                  - text: Gérer
                  - generic [ref=e1879]: ": Lamine Cissé"
            - listitem [ref=e1880]:
              - generic [ref=e1881]:
                - generic [ref=e1882]:
                  - paragraph [ref=e1883]: Seynabou Ba
                  - generic [ref=e1884]: Contrôleur
                  - generic [ref=e1886]: Actif
                - generic [ref=e1888]:
                  - generic [ref=e1889]:
                    - generic [ref=e1892]: "Téléphone :"
                    - generic [ref=e1893]: "+221700000107"
                  - generic [ref=e1894]:
                    - generic [ref=e1898]: "Email :"
                    - generic [ref=e1899]: seynabou.ba@demo.eventvillage.local
              - 'button "Gérer : Seynabou Ba" [ref=e1902] [cursor=pointer]':
                - generic [ref=e1908]:
                  - text: Gérer
                  - generic [ref=e1909]: ": Seynabou Ba"
            - listitem [ref=e1910]:
              - generic [ref=e1911]:
                - generic [ref=e1912]:
                  - paragraph [ref=e1913]: Ibrahima Gueye
                  - generic [ref=e1914]: Contrôleur
                  - generic [ref=e1916]: Actif
                - generic [ref=e1918]:
                  - generic [ref=e1919]:
                    - generic [ref=e1922]: "Téléphone :"
                    - generic [ref=e1923]: "+221700000106"
                  - generic [ref=e1924]:
                    - generic [ref=e1928]: "Email :"
                    - generic [ref=e1929]: ibrahima.gueye@demo.eventvillage.local
              - 'button "Gérer : Ibrahima Gueye" [ref=e1932] [cursor=pointer]':
                - generic [ref=e1938]:
                  - text: Gérer
                  - generic [ref=e1939]: ": Ibrahima Gueye"
            - listitem [ref=e1940]:
              - generic [ref=e1941]:
                - generic [ref=e1942]:
                  - paragraph [ref=e1943]: Fatou Mbaye
                  - generic [ref=e1944]: Client
                  - generic [ref=e1946]: Actif
                - generic [ref=e1948]:
                  - generic [ref=e1949]:
                    - generic [ref=e1952]: "Téléphone :"
                    - generic [ref=e1953]: "+221700000105"
                  - generic [ref=e1954]:
                    - generic [ref=e1958]: "Email :"
                    - generic [ref=e1959]: fatou.mbaye@demo.eventvillage.local
              - 'button "Gérer : Fatou Mbaye" [ref=e1962] [cursor=pointer]':
                - generic [ref=e1968]:
                  - text: Gérer
                  - generic [ref=e1969]: ": Fatou Mbaye"
            - listitem [ref=e1970]:
              - generic [ref=e1971]:
                - generic [ref=e1972]:
                  - paragraph [ref=e1973]: Aïda Diallo
                  - generic [ref=e1974]: Administrateur
                  - generic [ref=e1976]: Actif
                  - generic [ref=e1978]: E-mail non vérifié
                - generic [ref=e1980]:
                  - generic [ref=e1981]:
                    - generic [ref=e1984]: "Téléphone :"
                    - generic [ref=e1985]: "+221700000104"
                  - generic [ref=e1986]:
                    - generic [ref=e1990]: "Email :"
                    - generic [ref=e1991]: aida.diallo@demo.eventvillage.local
              - 'button "Gérer : Aïda Diallo" [ref=e1994] [cursor=pointer]':
                - generic [ref=e2000]:
                  - text: Gérer
                  - generic [ref=e2001]: ": Aïda Diallo"
            - listitem [ref=e2002]:
              - generic [ref=e2003]:
                - generic [ref=e2004]:
                  - paragraph [ref=e2005]: Khady Sarr
                  - generic [ref=e2006]: Partenaire
                  - generic [ref=e2008]: Actif
                - generic [ref=e2010]:
                  - generic [ref=e2011]:
                    - generic [ref=e2014]: "Téléphone :"
                    - generic [ref=e2015]: "+221700000103"
                  - generic [ref=e2016]:
                    - generic [ref=e2020]: "Email :"
                    - generic [ref=e2021]: khady.sarr@demo.eventvillage.local
              - 'button "Gérer : Khady Sarr" [ref=e2024] [cursor=pointer]':
                - generic [ref=e2030]:
                  - text: Gérer
                  - generic [ref=e2031]: ": Khady Sarr"
            - listitem [ref=e2032]:
              - generic [ref=e2033]:
                - generic [ref=e2034]:
                  - paragraph [ref=e2035]: Ousmane Faye
                  - generic [ref=e2036]: Partenaire
                  - generic [ref=e2038]: Actif
                - generic [ref=e2040]:
                  - generic [ref=e2041]:
                    - generic [ref=e2044]: "Téléphone :"
                    - generic [ref=e2045]: "+221700000102"
                  - generic [ref=e2046]:
                    - generic [ref=e2050]: "Email :"
                    - generic [ref=e2051]: ousmane.faye@demo.eventvillage.local
              - 'button "Gérer : Ousmane Faye" [ref=e2054] [cursor=pointer]':
                - generic [ref=e2060]:
                  - text: Gérer
                  - generic [ref=e2061]: ": Ousmane Faye"
            - listitem [ref=e2062]:
              - generic [ref=e2063]:
                - generic [ref=e2064]:
                  - paragraph [ref=e2065]: Mariama Ndiaye
                  - generic [ref=e2066]: Partenaire
                  - generic [ref=e2068]: Actif
                - generic [ref=e2070]:
                  - generic [ref=e2071]:
                    - generic [ref=e2074]: "Téléphone :"
                    - generic [ref=e2075]: "+221700000101"
                  - generic [ref=e2076]:
                    - generic [ref=e2080]: "Email :"
                    - generic [ref=e2081]: mariama.ndiaye@demo.eventvillage.local
              - 'button "Gérer : Mariama Ndiaye" [ref=e2084] [cursor=pointer]':
                - generic [ref=e2090]:
                  - text: Gérer
                  - generic [ref=e2091]: ": Mariama Ndiaye"
            - listitem [ref=e2092]:
              - generic [ref=e2093]:
                - generic [ref=e2094]:
                  - paragraph [ref=e2095]: Fatou Suspendue
                  - generic [ref=e2096]: Client
                  - generic [ref=e2098]: Suspendu
                - generic [ref=e2100]:
                  - generic [ref=e2101]:
                    - generic [ref=e2104]: "Téléphone :"
                    - generic [ref=e2105]: "+221700000008"
                  - generic [ref=e2106]:
                    - generic [ref=e2110]: "Email :"
                    - generic [ref=e2111]: suspendu@test.eventvillage.local
              - 'button "Gérer : Fatou Suspendue" [ref=e2114] [cursor=pointer]':
                - generic [ref=e2120]:
                  - text: Gérer
                  - generic [ref=e2121]: ": Fatou Suspendue"
            - listitem [ref=e2122]:
              - generic [ref=e2123]:
                - generic [ref=e2124]:
                  - paragraph [ref=e2125]: Elhadji SuperAdmin
                  - generic [ref=e2126]: Super-administrateur
                  - generic [ref=e2128]: Actif
                  - generic [ref=e2130]: E-mail non vérifié
                - generic [ref=e2132]:
                  - generic [ref=e2133]:
                    - generic [ref=e2136]: "Téléphone :"
                    - generic [ref=e2137]: "+221700000007"
                  - generic [ref=e2138]:
                    - generic [ref=e2142]: "Email :"
                    - generic [ref=e2143]: superadmin@test.eventvillage.local
              - 'button "Gérer : Elhadji SuperAdmin" [ref=e2146] [cursor=pointer]':
                - generic [ref=e2152]:
                  - text: Gérer
                  - generic [ref=e2153]: ": Elhadji SuperAdmin"
            - listitem [ref=e2154]:
              - generic [ref=e2155]:
                - generic [ref=e2156]:
                  - paragraph [ref=e2157]: Dior Admin
                  - generic [ref=e2158]: Administrateur
                  - generic [ref=e2160]: Actif
                  - generic [ref=e2162]: E-mail non vérifié
                - generic [ref=e2164]:
                  - generic [ref=e2165]:
                    - generic [ref=e2168]: "Téléphone :"
                    - generic [ref=e2169]: "+221700000006"
                  - generic [ref=e2170]:
                    - generic [ref=e2174]: "Email :"
                    - generic [ref=e2175]: admin@test.eventvillage.local
              - 'button "Gérer : Dior Admin" [ref=e2178] [cursor=pointer]':
                - generic [ref=e2184]:
                  - text: Gérer
                  - generic [ref=e2185]: ": Dior Admin"
            - listitem [ref=e2186]:
              - generic [ref=e2187]:
                - generic [ref=e2188]:
                  - paragraph [ref=e2189]: Cheikh ControleurA
                  - generic [ref=e2190]: Contrôleur
                  - generic [ref=e2192]: Actif
                - generic [ref=e2194]:
                  - generic [ref=e2195]:
                    - generic [ref=e2198]: "Téléphone :"
                    - generic [ref=e2199]: "+221700000005"
                  - generic [ref=e2200]:
                    - generic [ref=e2204]: "Email :"
                    - generic [ref=e2205]: controller-a@test.eventvillage.local
              - 'button "Gérer : Cheikh ControleurA" [ref=e2208] [cursor=pointer]':
                - generic [ref=e2214]:
                  - text: Gérer
                  - generic [ref=e2215]: ": Cheikh ControleurA"
            - listitem [ref=e2216]:
              - generic [ref=e2217]:
                - generic [ref=e2218]:
                  - paragraph [ref=e2219]: Bassirou OrgaB
                  - generic [ref=e2220]: Partenaire
                  - generic [ref=e2222]: Actif
                - generic [ref=e2224]:
                  - generic [ref=e2225]:
                    - generic [ref=e2228]: "Téléphone :"
                    - generic [ref=e2229]: "+221700000004"
                  - generic [ref=e2230]:
                    - generic [ref=e2234]: "Email :"
                    - generic [ref=e2235]: partner-b@test.eventvillage.local
              - 'button "Gérer : Bassirou OrgaB" [ref=e2238] [cursor=pointer]':
                - generic [ref=e2244]:
                  - text: Gérer
                  - generic [ref=e2245]: ": Bassirou OrgaB"
            - listitem [ref=e2246]:
              - generic [ref=e2247]:
                - generic [ref=e2248]:
                  - paragraph [ref=e2249]: Aïssatou OrgaA
                  - generic [ref=e2250]: Partenaire
                  - generic [ref=e2252]: Actif
                - generic [ref=e2254]:
                  - generic [ref=e2255]:
                    - generic [ref=e2258]: "Téléphone :"
                    - generic [ref=e2259]: "+221700000003"
                  - generic [ref=e2260]:
                    - generic [ref=e2264]: "Email :"
                    - generic [ref=e2265]: partner-a@test.eventvillage.local
              - 'button "Gérer : Aïssatou OrgaA" [ref=e2268] [cursor=pointer]':
                - generic [ref=e2274]:
                  - text: Gérer
                  - generic [ref=e2275]: ": Aïssatou OrgaA"
            - listitem [ref=e2276]:
              - generic [ref=e2277]:
                - generic [ref=e2278]:
                  - paragraph [ref=e2279]: Birame ClientBis
                  - generic [ref=e2280]: Client
                  - generic [ref=e2282]: Actif
                - generic [ref=e2284]:
                  - generic [ref=e2285]:
                    - generic [ref=e2288]: "Téléphone :"
                    - generic [ref=e2289]: "+221700000002"
                  - generic [ref=e2290]:
                    - generic [ref=e2294]: "Email :"
                    - generic [ref=e2295]: client-bis@test.eventvillage.local
              - 'button "Gérer : Birame ClientBis" [ref=e2298] [cursor=pointer]':
                - generic [ref=e2304]:
                  - text: Gérer
                  - generic [ref=e2305]: ": Birame ClientBis"
            - listitem [ref=e2306]:
              - generic [ref=e2307]:
                - generic [ref=e2308]:
                  - paragraph [ref=e2309]: Awa Client
                  - generic [ref=e2310]: Client
                  - generic [ref=e2312]: Actif
                - generic [ref=e2314]:
                  - generic [ref=e2315]:
                    - generic [ref=e2318]: "Téléphone :"
                    - generic [ref=e2319]: "+221700000001"
                  - generic [ref=e2320]:
                    - generic [ref=e2324]: "Email :"
                    - generic [ref=e2325]: client@test.eventvillage.local
              - 'button "Gérer : Awa Client" [ref=e2328] [cursor=pointer]':
                - generic [ref=e2334]:
                  - text: Gérer
                  - generic [ref=e2335]: ": Awa Client"
    - navigation "Navigation rapide":
      - generic [ref=e2336]:
        - link "Accueil" [ref=e2337] [cursor=pointer]:
          - /url: /admin/dashboard
        - link "Validation" [ref=e2344] [cursor=pointer]:
          - /url: /admin/events
        - link "Comptes" [ref=e2348] [cursor=pointer]:
          - /url: /admin/users
        - link "Finance" [ref=e2355] [cursor=pointer]:
          - /url: /admin/finance
        - link "Audit" [ref=e2359] [cursor=pointer]:
          - /url: /admin/audit
  - alert [ref=e2363]
```

# Test source

```ts
  1   | /**
  2   |  * Lot « Pouce » (partenaires, équipe et administration) — nouvelle place de chaque action, au téléphone (390 px) et sur
  3   |  * ordinateur (1 440 px) : action principale dans la moitié basse de l'écran au téléphone, dans la page sur ordinateur ; le
  4   |  * reste sous « Plus » ou « Gérer » ; sections repliées ; formulaires longs enregistrés sans défiler ; caméra prête en un
  5   |  * geste. Aucune écriture : les menus et les fenêtres sont ouverts puis refermés.
  6   |  *
  7   |  * Commandes du restaurant et zones de livraison : e2e/lot12c.responsive.spec.ts (elles ont besoin de son établissement).
  8   |  * Captures (téléphone, menus ouverts) : .e2e-captures/captures-responsive/pouce-*.jpg ; les écrans eux-mêmes sont capturés à
  9   |  * 360, 768 et 1 440 px, en clair et en sombre, par e2e/responsive.spec.ts.
  10  |  */
  11  | import fs from 'node:fs';
  12  | import path from 'node:path';
  13  | import type { Locator, Page } from '@playwright/test';
  14  | import { test, expect, type ThemeKey } from './support/fixtures';
  15  | import { E2E_OUTPUT_DIR, readDemoIds } from './support/demo-ids';
  16  | import { installFakeCamera } from './support/fake-camera';
  17  | import { expectPilotage, expectScanMode, moreRow, openMore, openPilotage } from './support/pouce';
  18  | import { runResponsiveChecks } from './support/responsive-checks';
  19  | import { keepHomeOutOfServicesWindow } from './support/services-switch';
  20  | 
  21  | const SHOTS = path.join(E2E_OUTPUT_DIR, 'captures-responsive');
  22  | const PHONE = { width: 390, height: 844 };
  23  | const DESKTOP = { width: 1440, height: 900 };
  24  | const THEMES: ReadonlyArray<{ key: ThemeKey; colorScheme: 'light' | 'dark' }> = [
  25  |     { key: 'clair', colorScheme: 'light' },
  26  |     { key: 'sombre', colorScheme: 'dark' },
  27  | ];
  28  | 
  29  | async function settle(page: Page): Promise<void> {
  30  |     await page.evaluate(() => document.fonts.ready.then(() => true));
  31  |     await page.waitForTimeout(400); // fin des entrées (300 ms au plus)
  32  | }
  33  | 
  34  | async function shot(page: Page, name: string, width: number, theme: ThemeKey): Promise<void> {
  35  |     await settle(page);
  36  |     fs.mkdirSync(SHOTS, { recursive: true });
  37  |     await page.screenshot({ path: path.join(SHOTS, `pouce-${name}__${width}__${theme}.jpg`), type: 'jpeg', quality: 80, caret: 'hide', scale: 'css' });
  38  | }
  39  | 
  40  | /** À portée du pouce : sans défiler, dans la moitié basse de l'écran, 48 px de haut et plus. */
  41  | async function expectThumb(page: Page, action: Locator, what: string): Promise<void> {
> 42  |     await expect(action, `${what} : affichée`).toBeVisible({ timeout: 30_000 });
      |                                                ^ Error: Créer un compte : affichée
  43  |     await settle(page);
  44  |     const box = await action.boundingBox();
  45  |     const height = page.viewportSize()?.height ?? 0;
  46  |     expect(box, `${what} : a une place à l'écran`).not.toBeNull();
  47  |     const b = box as NonNullable<typeof box>;
  48  |     expect(b.y, `${what} : moitié basse de l'écran`).toBeGreaterThanOrEqual(height / 2);
  49  |     expect(b.y + b.height, `${what} : visible sans défiler`).toBeLessThanOrEqual(height);
  50  |     expect(b.height, `${what} : 48 px et plus`).toBeGreaterThanOrEqual(48);
  51  | }
  52  | 
  53  | /** Une seule barre fixe à la fois : la barre d'actions remplace « Navigation rapide ». */
  54  | async function expectOneBar(page: Page, what: string): Promise<void> {
  55  |     await expect(page.getByRole('navigation', { name: 'Navigation rapide' }), `${what} : « Navigation rapide » effacée`).toBeHidden();
  56  | }
  57  | 
  58  | async function closeSheet(page: Page, sheet: Locator): Promise<void> {
  59  |     await page.keyboard.press('Escape');
  60  |     await expect(sheet).toBeHidden();
  61  | }
  62  | 
  63  | async function noBlocking(page: Page, width: number, what: string): Promise<void> {
  64  |     const r = await runResponsiveChecks(page, { width, phone: width <= 390 });
  65  |     expect(r.blocking, `${what} (${width} px) : défauts bloquants\n${r.blocking.join('\n')}`).toEqual([]);
  66  | }
  67  | 
  68  | for (const theme of THEMES) {
  69  |     const phoneOnly = theme.key === 'sombre';
  70  |     const sizes = phoneOnly ? [PHONE] : [PHONE, DESKTOP];
  71  | 
  72  |     test.describe(`pouce · ${theme.key} · organisatrice`, () => {
  73  |         test.use({ colorScheme: theme.colorScheme, evTheme: theme.key, evRole: 'organisateur' });
  74  | 
  75  |         test('points 1 et 4 — Mes événements : « Créer » en bas, une action par carte, le reste sous « Plus »', async ({ page, servicesLock }) => {
  76  |             test.setTimeout(180_000);
  77  |             await servicesLock.enter('autres');
  78  |             const ev = readDemoIds().events.publie;
  79  |             for (const size of sizes) {
  80  |                 await page.setViewportSize(size);
  81  |                 await page.goto('/partner/events');
  82  |                 await expect(page.getByRole('heading', { level: 1, name: 'Mes événements' })).toBeVisible({ timeout: 30_000 });
  83  |                 const create = page.locator('[data-ev-flottant] a');
  84  |                 if (size === PHONE) {
  85  |                     await expectThumb(page, create, 'Créer un événement');
  86  |                     await expect(create).toHaveAttribute('href', '/partner/events/new');
  87  |                 } else {
  88  |                     await expect(create).toBeHidden();
  89  |                     await expect(page.getByRole('link', { name: 'Créer un événement', exact: true })).toBeInViewport();
  90  |                 }
  91  |                 const card = page.getByRole('article', { name: ev.title, exact: true }).first();
  92  |                 await expect(card).toBeVisible({ timeout: 30_000 });
  93  |                 // Une action principale et « Plus », rien d'autre
  94  |                 const buttons = card.locator('a[class*="min-h-12"], button').filter({ visible: true });
  95  |                 await expect(buttons, 'une action principale et « Plus »').toHaveCount(2);
  96  |                 const sheet = await openMore(page, { within: card });
  97  |                 await expect(moreRow(sheet, /^modifier$/i)).toBeVisible();
  98  |                 await expect(moreRow(sheet, /^annuler l[’']événement$/i)).toBeVisible();
  99  |                 await noBlocking(page, size.width, 'carte, menu ouvert');
  100 |                 await shot(page, 'evenement-plus', size.width, theme.key);
  101 |                 await closeSheet(page, sheet);
  102 |             }
  103 |         });
  104 | 
  105 |         test('point 1 — fiche d’un événement : barre basse, cinq onglets, anciennes adresses gardées', async ({ page, servicesLock }) => {
  106 |             test.setTimeout(180_000);
  107 |             await servicesLock.enter('autres');
  108 |             const { publie, ceSoir } = readDemoIds().events;
  109 |             for (const size of sizes) {
  110 |                 await page.setViewportSize(size);
  111 |                 await page.goto(`/partner/events/${publie.id}`);
  112 |                 await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible({ timeout: 30_000 });
  113 |                 await expect(page.getByRole('tab')).toHaveText([/^Aperçu/, /^Ventes/, /^Invitations/, /^Entrées/, /^Caisse/]);
  114 |                 const bar = page.getByRole('region', { name: 'Actions de l’événement' });
  115 |                 const scope = size === PHONE ? bar : page.locator('main, body').first();
  116 |                 if (size === PHONE) {
  117 |                     await expectThumb(page, bar.locator('a, button').first(), 'action principale de la fiche');
  118 |                     await expectOneBar(page, 'fiche d’un événement');
  119 |                 } else {
  120 |                     await expect(bar).toBeHidden();
  121 |                 }
  122 |                 const sheet = await openMore(page, { within: scope });
  123 |                 await expect(moreRow(sheet, /^annuler l[’']événement$/i)).toBeVisible();
  124 |                 await noBlocking(page, size.width, 'fiche, menu ouvert');
  125 |                 await shot(page, 'fiche-plus', size.width, theme.key);
  126 |                 await closeSheet(page, sheet);
  127 | 
  128 |                 for (const tab of ['infos', 'ventes', 'invitations', 'entrees', 'equipe', 'caisse', 'cloture'] as const) {
  129 |                     await page.goto(`/partner/events/${ceSoir.id}?tab=${tab}`);
  130 |                     await expectPilotage(page, tab);
  131 |                 }
  132 |                 await openPilotage(page, 'apercu');
  133 |             }
  134 |         });
  135 | 
  136 |         test('point 4 — Équipe : « Inviter » en bas au téléphone, en tête sur ordinateur', async ({ page, servicesLock }) => {
  137 |             test.setTimeout(120_000);
  138 |             await servicesLock.enter('autres');
  139 |             for (const size of sizes) {
  140 |                 await page.setViewportSize(size);
  141 |                 await page.goto('/partner/team');
  142 |                 const invite = page.getByRole('button', { name: /^inviter un contrôleur$/i });
```