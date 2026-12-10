# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/student/lifeProject/declaredSkillDetails/declaredSkillDetails.feature.spec.js >> Student Life Project Declared Skill Detail Page >> Delete associated activities modal >> Student can see the delete activities modal content
- Location: .features-gen/tests/student/lifeProject/declaredSkillDetails/declaredSkillDetails.feature.spec.js:64:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByTestId('dissociate-elements-type-select')
Expected: visible
Error: strict mode violation: getByTestId('dissociate-elements-type-select') resolved to 2 elements:
    1) <div data-v-6c4b497b="" class="av-select-group" data-testid="dissociate-elements-type-select">…</div> aka getByText('Rechercher dans :Trace')
    2) <button type="button" data-tag="button" data-v-b9a2615d="" aria-label="Trace" aria-expanded="false" aria-disabled="false" data-testid="dissociate-elements-type-select" id="select-866c4c9f-3c0f-4283-8a01-ebaf8b0be655" aria-controls="select-866c4c9f-3c0f-4283-8a01-ebaf8b0be655-collapse" class="av-select av-justify-between av-select--selected av-button av-row av-align-center av-gap-xs av-button--lg av-button--variant-outlined av-button--theme-primary av-px-sm av-py-xs av-radius-lg">…</button> aka getByRole('button', { name: 'Trace', exact: true })

Call log:
  - Expect "toBeVisible" with timeout 10000ms
  - waiting for getByTestId('dissociate-elements-type-select')

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e2]:
    - navigation "Accès rapide":
      - list [ref=e3]:
        - listitem [ref=e4]:
          - link "Aller au contenu principal" [ref=e5] [cursor=pointer]:
            - /url: "#main"
            - generic [ref=e6]: Aller au contenu principal
        - listitem [ref=e7]:
          - link "Aller au pied de page" [ref=e8] [cursor=pointer]:
            - /url: "#footer"
            - generic [ref=e9]: Aller au pied de page
    - banner [ref=e10]:
      - generic [ref=e16]:
        - text: "Une maintenance est prévue le 15 novembre de 18h à 20h : le service sera"
        - strong [ref=e17]: indisponible
        - text: pendant cette période.
      - generic [ref=e20]:
        - generic [ref=e21]:
          - link "Accueil - Cofolio Apprenant" [ref=e26] [cursor=pointer]:
            - /url: /cofolio/student
            - img [ref=e27]
          - button "Changer d'univers" [ref=e29] [cursor=pointer]:
            - generic [ref=e32]: Changer d'univers
        - generic [ref=e34]:
          - list [ref=e37]:
            - listitem [ref=e38]:
              - button "Notifications" [ref=e41] [cursor=pointer]:
                - generic [ref=e44]: Notifications
            - listitem [ref=e45]:
              - button "J. Moulin" [ref=e48] [cursor=pointer]:
                - generic [ref=e51]: J. Moulin
          - navigation [ref=e54]:
            - button "FR" [ref=e57] [cursor=pointer]:
              - generic [ref=e60]: FR
      - navigation "Menu principal" [ref=e64]:
        - list [ref=e65]:
          - listitem [ref=e66]:
            - link "ACCUEIL" [ref=e67] [cursor=pointer]:
              - /url: /cofolio/student
              - generic [ref=e70]: ACCUEIL
          - listitem [ref=e71]:
            - link "MES ACTIVITÉS" [ref=e72] [cursor=pointer]:
              - /url: /cofolio/student/activities
              - generic [ref=e75]: MES ACTIVITÉS
          - listitem [ref=e76]:
            - link "MES COMPÉTENCES" [ref=e77] [cursor=pointer]:
              - /url: /cofolio/student/skills
              - generic [ref=e80]: MES COMPÉTENCES
          - listitem [ref=e81]:
            - button "MON PROJET DE VIE" [ref=e82] [cursor=pointer]:
              - generic [ref=e83]: MON PROJET DE VIE
          - listitem [ref=e84]:
            - button "MES OUTILS" [ref=e85] [cursor=pointer]:
              - generic [ref=e86]: MES OUTILS
    - main [ref=e87]:
      - generic [ref=e88]:
        - generic [ref=e90]:
          - navigation "Fil d'Ariane" [ref=e91]:
            - list [ref=e93]:
              - listitem [ref=e94]:
                - link "Accueil" [ref=e95] [cursor=pointer]:
                  - /url: /cofolio/student
              - listitem [ref=e96]:
                - link "Mes compétences" [ref=e97] [cursor=pointer]:
                  - /url: /cofolio/student/skills
              - listitem [ref=e98]:
                - generic: Compétence déclarée Conduire un projet de bout en bout
          - generic [ref=e99]:
            - heading "Détail Conduire un projet de bout en bout" [level=1] [ref=e101]:
              - text: Détail
              - generic [ref=e102]: Conduire un projet de bout en bout
            - button "Gérer ma compétence" [active] [ref=e106] [cursor=pointer]:
              - generic [ref=e109]: Gérer ma compétence
        - generic [ref=e110]:
          - tablist "Liste d’onglets" [ref=e111]:
            - tab "Ma compétence déclarée" [ref=e112] [cursor=pointer]:
              - generic [ref=e115]: Ma compétence déclarée
            - tab "Mes associations (7)" [selected] [ref=e116] [cursor=pointer]:
              - generic [ref=e119]: Mes associations (7)
          - tabpanel "Mes associations (7)" [ref=e120]:
            - generic [ref=e123]:
              - generic [ref=e125]:
                - generic [ref=e130]: Mes traces associées (2)
                - button "Développer" [ref=e133] [cursor=pointer]
              - generic [ref=e137]:
                - generic [ref=e142]: Mon activité déclarée associée (1)
                - button "Développer" [ref=e145] [cursor=pointer]
              - generic [ref=e149]:
                - generic [ref=e154]: Mes expériences déclarées associées (2)
                - button "Développer" [ref=e157] [cursor=pointer]
              - generic [ref=e161]:
                - generic [ref=e166]: Mes formations déclarées associées (2)
                - button "Développer" [ref=e169] [cursor=pointer]
    - contentinfo [ref=e172]:
      - generic [ref=e174]:
        - generic [ref=e175]:
          - link "Logo ANR" [ref=e176] [cursor=pointer]:
            - /url: https://anr.fr/ProjetIA-21-DMAV-0001
            - img "Logo ANR" [ref=e177]
          - link "Logo France 2030" [ref=e178] [cursor=pointer]:
            - /url: https://www.info.gouv.fr/actualite/france-2030-attractivite-de-l-excellence-universitaire-francaise-le-gouvernement-investit-pres-de
            - img "Logo France 2030" [ref=e179]
        - generic [ref=e180]: Ce travail a bénéficié d'une aide de l'État gérée par l'Agence Nationale de la Recherche au titre du programme d'investissements d'avenir intégré à France 2030, portant la référence ANR-21-DMAV-0001
      - generic [ref=e181]:
        - generic [ref=e182]:
          - img "Logo Cofolio" [ref=e183]
          - generic [ref=e194]: Un ePortfolio pour l'Enseignement Supérieur et la Recherche
        - generic [ref=e195]:
          - generic [ref=e196]:
            - generic [ref=e197]: Informations légales
            - list [ref=e198]:
              - listitem [ref=e199]:
                - 'link "Accessibilité : partiellement conforme" [ref=e200] [cursor=pointer]':
                  - /url: /cofolio/student/accessibility
              - listitem [ref=e201]:
                - link "Conditions générales d'utilisation" [ref=e202] [cursor=pointer]:
                  - /url: /cofolio/student/cgu
              - listitem [ref=e203]:
                - link "Données personnelles" [ref=e204] [cursor=pointer]:
                  - /url: /cofolio/student/personal-data
              - listitem [ref=e205]:
                - link "Gestion des cookies" [ref=e206] [cursor=pointer]:
                  - /url: /cofolio/student/cookies
          - generic [ref=e207]:
            - generic [ref=e208]: Autres sites
            - list [ref=e209]:
              - listitem [ref=e210]:
                - link "Volet ESR du programme AVENIR(s) - Accueil" [ref=e211] [cursor=pointer]:
                  - /url: https://avenirs-esr.fr/
                  - text: avenirs-esr.fr
          - generic [ref=e212]:
            - generic [ref=e213]: Partenaires
            - generic [ref=e214]:
              - link "Volet ESR du programme AVENIR(s) - Accueil" [ref=e215] [cursor=pointer]:
                - /url: https://avenirs-esr.fr/
                - img "Logo Avenir(s) ESR" [ref=e216]
              - link "Communauté d'établissements français d'enseignement supérieur pour l'innovation numérique - Accueil" [ref=e217] [cursor=pointer]:
                - /url: https://www.esup-portail.org/
                - img "Logo Esup Portail" [ref=e219]
      - link "@ESUP-Portail. Tous droits réservés. - Accueil" [ref=e223] [cursor=pointer]:
        - /url: https://www.esup-portail.org/
        - text: "@ESUP-Portail. Tous droits réservés."
  - dialog "Quel(s) élément(s) souhaitez-vous dissocier ?" [ref=e224]:
    - generic [ref=e226]:
      - generic [ref=e227]:
        - generic [ref=e229]: Quel(s) élément(s) souhaitez-vous dissocier ?
        - generic [ref=e230]:
          - generic [ref=e233]:
            - generic [ref=e234]: "Rechercher dans :"
            - button "Trace" [ref=e235] [cursor=pointer]:
              - generic [ref=e236]: Trace
          - generic [ref=e239]:
            - generic [ref=e242] [cursor=pointer]:
              - generic [ref=e247]: "Trace #1 associée à l'activité"
              - 'button "Sélectionner Trace #1 associée à l''activité" [ref=e252]'
            - generic [ref=e258] [cursor=pointer]:
              - generic [ref=e263]: "Trace #2 associée à l'activité"
              - 'button "Sélectionner Trace #2 associée à l''activité" [ref=e268]'
      - generic [ref=e273]:
        - button "Annuler" [ref=e274] [cursor=pointer]:
          - generic [ref=e277]: Annuler
        - button "Dissocier 0 éléments" [disabled] [ref=e280]:
          - generic [ref=e283]: Dissocier 0 éléments
```

# Test source

```ts
  1 | import type { Locator } from '@playwright/test'
  2 | import { expect } from '@playwright/test'
  3 | 
  4 | export async function clickOnElement (element: Locator) {
> 5 |   await expect(element).toBeVisible()
    |                         ^ Error: expect(locator).toBeVisible() failed
  6 |   await expect(element).toBeEnabled()
  7 |   await element.click()
  8 | }
  9 | 
```