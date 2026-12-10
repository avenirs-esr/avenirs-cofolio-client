# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/student/lifeProject/activitiesCatalog/activitiesCatalog.mobile.feature.spec.js >> Student Project Activities Catalog Page >> Activities Navigation - Mobile >> Student can see the activities select navigation
- Location: .features-gen/tests/student/lifeProject/activitiesCatalog/activitiesCatalog.mobile.feature.spec.js:16:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByTestId('activities-select-navigation')
Expected: visible
Error: strict mode violation: getByTestId('activities-select-navigation') resolved to 2 elements:
    1) <div data-v-6c4b497b="" class="av-select-group" data-testid="activities-select-navigation">…</div> aka getByText('Accéder àIdentifier ses')
    2) <button type="button" data-tag="button" data-v-b9a2615d="" aria-expanded="false" aria-disabled="false" data-testid="activities-select-navigation" id="select-02f022a2-9593-46c9-a9fc-9ab8834eea3e" aria-label="Identifier ses motivations profondes" aria-controls="select-02f022a2-9593-46c9-a9fc-9ab8834eea3e-collapse" class="av-select av-justify-between av-select--selected av-button av-row av-align-center av-gap-xs av-button--lg av-button--variant-outlined av-button--theme-primary av-px-sm av-py-xs av-radiu…>…</button> aka getByRole('button', { name: 'Identifier ses motivations' })

Call log:
  - Expect "toBeVisible" with timeout 10000ms
  - waiting for getByTestId('activities-select-navigation')

```

# Page snapshot

```yaml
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
    - generic [ref=e21]:
      - generic [ref=e22]:
        - link "Accueil - Cofolio Apprenant" [ref=e26] [cursor=pointer]:
          - /url: /cofolio/student
          - img [ref=e27]
        - button "Menu" [ref=e32] [cursor=pointer]
      - button "Changer d'univers" [ref=e35] [cursor=pointer]:
        - generic [ref=e38]: Changer d'univers
  - main [ref=e39]:
    - generic [ref=e40]:
      - generic [ref=e42]:
        - navigation "Fil d'Ariane" [ref=e43]:
          - button "Voir le fil d'Ariane" [ref=e44] [cursor=pointer]:
            - generic [ref=e45]: Voir le fil d'Ariane
        - heading "Toutes les activités disponibles" [level=1] [ref=e48]
      - generic [ref=e49]:
        - generic [ref=e52]:
          - generic [ref=e53]: Accéder à
          - button "Identifier ses motivations profondes" [ref=e54] [cursor=pointer]:
            - generic [ref=e55]: Identifier ses motivations profondes
        - generic [ref=e56]:
          - generic [ref=e57]:
            - link "Précédent" [ref=e58] [cursor=pointer]:
              - /url: /cofolio/student/activities/catalog/OTHER/d6b1e9c5-8f2a-4a77-9c3e-1d7b5f2a6e88
              - generic [ref=e61]: Précédent
            - link "Suivant" [ref=e62] [cursor=pointer]:
              - /url: /cofolio/student/activities/catalog/SELF_KNOWLEDGE/3f7c9a2e-5d44-4b7a-9c6f-2a6e8e91b1a1
              - generic [ref=e65]: Suivant
          - generic [ref=e68]:
            - generic [ref=e71]:
              - generic [ref=e75]: "Activité “Connaissance de soi” : Définir ses valeurs"
              - status [ref=e77]:
                - generic [ref=e78]: Me connaître
            - generic [ref=e81]:
              - generic [ref=e82]:
                - generic [ref=e83]:
                  - generic [ref=e84]: Extrait de l'activité
                  - generic [ref=e85]: Activité faisant partie de la catégorie Connaissance de soi. Activité au cours de laquelle l'apprenant(e) détermine des valeurs auxquelles il/elle est attaché(e) et réfléchit à la façon dont ces valeurs s'incarnent dans ses comportements et ses pratiques quotidiennes. Cette activité constitue un préalable aux activités axées sur le projet de vie.
                - generic [ref=e86]:
                  - generic [ref=e87]: Contexte(s) de réalisation conseillé(s)
                  - generic [ref=e88]: "- À réaliser en amont d'un entretien avec un(e) conseiller/conseillère ou chargé(e) d'orientation et/ou d'insertion professionnelle - avant une autre activité si parcours d'activités Cofolio"
              - button "M'inscrire à l'activité" [ref=e90] [cursor=pointer]:
                - generic [ref=e93]: M'inscrire à l'activité
  - contentinfo [ref=e94]:
    - generic [ref=e96]:
      - generic [ref=e97]:
        - link "Logo ANR" [ref=e98] [cursor=pointer]:
          - /url: https://anr.fr/ProjetIA-21-DMAV-0001
          - img "Logo ANR" [ref=e99]
        - link "Logo France 2030" [ref=e100] [cursor=pointer]:
          - /url: https://www.info.gouv.fr/actualite/france-2030-attractivite-de-l-excellence-universitaire-francaise-le-gouvernement-investit-pres-de
          - img "Logo France 2030" [ref=e101]
      - generic [ref=e102]: Ce travail a bénéficié d'une aide de l'État gérée par l'Agence Nationale de la Recherche au titre du programme d'investissements d'avenir intégré à France 2030, portant la référence ANR-21-DMAV-0001
    - generic [ref=e103]:
      - generic [ref=e104]:
        - img "Logo Cofolio" [ref=e105]
        - generic [ref=e116]: Un ePortfolio pour l'Enseignement Supérieur et la Recherche
      - generic [ref=e117]:
        - generic [ref=e118]:
          - generic [ref=e119]: Informations légales
          - list [ref=e120]:
            - listitem [ref=e121]:
              - 'link "Accessibilité : partiellement conforme" [ref=e122] [cursor=pointer]':
                - /url: /cofolio/student/accessibility
            - listitem [ref=e123]:
              - link "Conditions générales d'utilisation" [ref=e124] [cursor=pointer]:
                - /url: /cofolio/student/cgu
            - listitem [ref=e125]:
              - link "Données personnelles" [ref=e126] [cursor=pointer]:
                - /url: /cofolio/student/personal-data
            - listitem [ref=e127]:
              - link "Gestion des cookies" [ref=e128] [cursor=pointer]:
                - /url: /cofolio/student/cookies
        - generic [ref=e129]:
          - generic [ref=e130]: Autres sites
          - list [ref=e131]:
            - listitem [ref=e132]:
              - link "Volet ESR du programme AVENIR(s) - Accueil" [ref=e133] [cursor=pointer]:
                - /url: https://avenirs-esr.fr/
                - text: avenirs-esr.fr
        - generic [ref=e134]:
          - generic [ref=e135]: Partenaires
          - generic [ref=e136]:
            - link "Volet ESR du programme AVENIR(s) - Accueil" [ref=e137] [cursor=pointer]:
              - /url: https://avenirs-esr.fr/
              - img "Logo Avenir(s) ESR" [ref=e138]
            - link "Communauté d'établissements français d'enseignement supérieur pour l'innovation numérique - Accueil" [ref=e139] [cursor=pointer]:
              - /url: https://www.esup-portail.org/
              - img "Logo Esup Portail" [ref=e141]
    - link "@ESUP-Portail. Tous droits réservés. - Accueil" [ref=e145] [cursor=pointer]:
      - /url: https://www.esup-portail.org/
      - text: "@ESUP-Portail. Tous droits réservés."
```

# Test source

```ts
  1   | import type { Locator, Page } from '@playwright/test'
  2   | import { BaseObject } from '@e2e/framework/shared/base/BaseObject'
  3   | import { clickOnElement } from '@e2e/framework/shared/utils/click'
  4   | import { expect } from '@playwright/test'
  5   | 
  6   | export class ActivitiesSelectNavigation extends BaseObject {
  7   |   private static readonly SELECT_TESTID = 'activities-select-navigation'
  8   |   private static readonly COLLAPSE_TESTID = 'av-select-collapse'
  9   |   private static readonly EXPECTED_ENABLED_OPTIONS = 32
  10  | 
  11  |   constructor (protected page: Page) {
  12  |     super(page.getByTestId(ActivitiesSelectNavigation.SELECT_TESTID), page)
  13  |   }
  14  | 
  15  |   private select (): Locator {
  16  |     return this.root
  17  |   }
  18  | 
  19  |   private trigger (): Locator {
  20  |     return this.select()
  21  |   }
  22  | 
  23  |   private collapse (): Locator {
  24  |     return this.page.getByTestId(ActivitiesSelectNavigation.COLLAPSE_TESTID)
  25  |   }
  26  | 
  27  |   private enabledOptions (): Locator {
  28  |     return this.collapse().locator(
  29  |       '[data-testid="av-select-option"] input[type="radio"]:enabled',
  30  |     )
  31  |   }
  32  | 
  33  |   private thematicLabels (): Locator {
  34  |     return this.collapse().getByTestId('av-select-group-label')
  35  |   }
  36  | 
  37  |   private thematicLabel (thematic: string): Locator {
  38  |     return this.collapse().locator(
  39  |       `[data-testid="av-select-group-label"][data-group-id="${thematic}"]`,
  40  |     )
  41  |   }
  42  | 
  43  |   private activitiesOfThematic (thematic: string): Locator {
  44  |     return this.collapse().locator(
  45  |       `[data-testid="av-select-option"][data-group-id="${thematic}"]`,
  46  |     )
  47  |   }
  48  | 
  49  |   private async thematicId (heading: Locator): Promise<string> {
  50  |     const id = await heading.getAttribute('data-group-id')
  51  | 
  52  |     expect(id, 'Thematic should have a data-group-id').toBeTruthy()
  53  | 
  54  |     return id!
  55  |   }
  56  | 
  57  |   private async openSelect () {
  58  |     await expect(this.collapse()).not.toBeVisible()
  59  |     await expect(this.trigger()).toBeVisible()
  60  |     await clickOnElement(this.trigger())
  61  |     await expect(this.collapse()).toBeVisible()
  62  |   }
  63  | 
  64  |   private async closeSelect () {
  65  |     await expect(this.collapse()).toBeVisible()
  66  |     await clickOnElement(this.trigger())
  67  |     await expect(this.collapse()).not.toBeVisible()
  68  |   }
  69  | 
  70  |   private async thematicHeading (thematic: string): Promise<Locator> {
  71  |     const heading = this.thematicLabel(thematic)
  72  | 
  73  |     await expect(heading, `Missing thematic: ${thematic}`).toHaveCount(1)
  74  | 
  75  |     return heading
  76  |   }
  77  | 
  78  |   async verifyVisible () {
> 79  |     await expect(this.select()).toBeVisible()
      |                                 ^ Error: expect(locator).toBeVisible() failed
  80  |     await expect(this.trigger()).toBeVisible()
  81  |   }
  82  | 
  83  |   async verifyHidden () {
  84  |     await expect(this.select()).toBeHidden()
  85  |   }
  86  | 
  87  |   async verifyHasThematics () {
  88  |     await this.openSelect()
  89  | 
  90  |     await expect(this.enabledOptions()).toHaveCount(
  91  |       ActivitiesSelectNavigation.EXPECTED_ENABLED_OPTIONS,
  92  |     )
  93  | 
  94  |     await this.closeSelect()
  95  |   }
  96  | 
  97  |   async verifyFirstThematicIs (expected: string) {
  98  |     await this.openSelect()
  99  | 
  100 |     const first = this.thematicLabels().first()
  101 | 
  102 |     await expect(first).toBeVisible()
  103 |     await expect(first).toHaveText(expected)
  104 | 
  105 |     await this.closeSelect()
  106 |   }
  107 | 
  108 |   async verifyFirstThematicHasAtLeastOneActivity () {
  109 |     await this.openSelect()
  110 | 
  111 |     const firstThematic = this.thematicLabels().first()
  112 | 
  113 |     await expect(firstThematic).toBeVisible()
  114 | 
  115 |     const thematicId = await this.thematicId(firstThematic)
  116 |     const firstActivity = this.activitiesOfThematic(thematicId).first()
  117 | 
  118 |     await expect(
  119 |       firstActivity,
  120 |       'Expected at least 1 activity in the first thematic',
  121 |     ).toBeVisible()
  122 | 
  123 |     await this.closeSelect()
  124 |   }
  125 | 
  126 |   async verifyFirstActivityTitleOfFirstThematic (expectedTitle: string) {
  127 |     await this.openSelect()
  128 | 
  129 |     const firstThematic = this.thematicLabels().first()
  130 | 
  131 |     await expect(firstThematic).toBeVisible()
  132 | 
  133 |     const thematicId = await this.thematicId(firstThematic)
  134 |     const firstActivity = this.activitiesOfThematic(thematicId).first()
  135 | 
  136 |     await expect(firstActivity).toBeVisible()
  137 |     await expect(firstActivity).toContainText(expectedTitle)
  138 | 
  139 |     await this.closeSelect()
  140 |   }
  141 | 
  142 |   async verifyLastActivityTitleOfFirstThematic (expectedTitle: string) {
  143 |     await this.openSelect()
  144 | 
  145 |     const firstThematic = this.thematicLabels().first()
  146 | 
  147 |     await expect(firstThematic).toBeVisible()
  148 | 
  149 |     const thematicId = await this.thematicId(firstThematic)
  150 |     const lastActivity = this.activitiesOfThematic(thematicId).last()
  151 | 
  152 |     await expect(
  153 |       lastActivity,
  154 |       'Expected at least 1 activity in the first thematic',
  155 |     ).toBeVisible()
  156 | 
  157 |     await expect(lastActivity).toContainText(expectedTitle)
  158 | 
  159 |     await this.closeSelect()
  160 |   }
  161 | 
  162 |   async selectSecondActivityOfThematic (thematic: string) {
  163 |     await this.openSelect()
  164 | 
  165 |     await this.thematicHeading(thematic)
  166 | 
  167 |     const activities = this.activitiesOfThematic(thematic)
  168 |     const secondActivity = activities.nth(1)
  169 | 
  170 |     await expect(
  171 |       secondActivity,
  172 |       `Thematic ${thematic} should have at least 2 activities`,
  173 |     ).toBeVisible()
  174 | 
  175 |     const radio = secondActivity.locator('input[type="radio"]')
  176 |     const id = await radio.getAttribute('id')
  177 | 
  178 |     expect(
  179 |       id,
```