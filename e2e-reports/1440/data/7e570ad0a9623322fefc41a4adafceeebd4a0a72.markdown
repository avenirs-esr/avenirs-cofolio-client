# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/student/lifeProject/selfKnowledge/selfKnowledge.mobile.feature.spec.js >> Student Project Self-Knowledge Main Section Page >> Update Profile Drawer >> Student can open the update profile drawer
- Location: .features-gen/tests/student/lifeProject/selfKnowledge/selfKnowledge.mobile.feature.spec.js:29:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByTestId('display-update-profile-drawer-button')
    - locator resolved to <button type="button" data-tag="button" data-v-b9a2615d="" aria-disabled="false" aria-label="Modifier mon profil" data-testid="display-update-profile-drawer-button" class="av-button av-row av-align-center av-gap-xs av-button--md av-button--variant-outlined av-button--theme-primary av-px-xs av-py-xxs av-radius-md">…</button>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <div data-v-8cef07b2="" data-v-f1e9d758-s="" class="label-container av-row av-gap-xs av-align-center">…</div> from <div data-v-51e14fe1="" data-v-39ea5ccf="" class="av-col av-gap-xxs av-select">…</div> subtree intercepts pointer events
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <div data-v-8cef07b2="" data-v-f1e9d758-s="" class="label-container av-row av-gap-xs av-align-center">…</div> from <div data-v-51e14fe1="" data-v-39ea5ccf="" class="av-col av-gap-xxs av-select">…</div> subtree intercepts pointer events
    - retrying click action
      - waiting 100ms
    50 × waiting for element to be visible, enabled and stable
       - element is visible, enabled and stable
       - scrolling into view if needed
       - done scrolling
       - <div data-v-8cef07b2="" data-v-f1e9d758-s="" class="label-container av-row av-gap-xs av-align-center">…</div> from <div data-v-51e14fe1="" data-v-39ea5ccf="" class="av-col av-gap-xxs av-select">…</div> subtree intercepts pointer events
     - retrying click action
       - waiting 500ms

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
        - heading "Bâtir mon projet" [level=1] [ref=e48]
      - generic [ref=e50]:
        - generic [ref=e52]:
          - generic [ref=e53]: Accéder à
          - button "Me connaître" [expanded] [ref=e54] [cursor=pointer]:
            - generic [ref=e55]: Me connaître
          - generic [ref=e56]:
            - paragraph [ref=e57]: Utilisez la tabulation (ou les touches flèches) pour naviguer dans la liste des suggestions
            - list [ref=e58]:
              - listitem [ref=e59]:
                - generic [ref=e64]:
                  - radio "Ma carte mentale" [ref=e65] [cursor=pointer]
                  - generic [ref=e72] [cursor=pointer]: Ma carte mentale
              - listitem [ref=e73]:
                - generic [ref=e78]:
                  - radio "Me connaître" [checked] [active] [ref=e79] [cursor=pointer]
                  - generic [ref=e86] [cursor=pointer]: Me connaître
        - generic [ref=e88]:
          - generic [ref=e89]:
            - generic [ref=e93]: Me connaître
            - button "Modifier mon profil" [ref=e95] [cursor=pointer]:
              - generic [ref=e98]: Modifier mon profil
          - generic [ref=e99]:
            - generic [ref=e101]:
              - img "Bannière du profil" [ref=e102]
              - img "Photo de profil" [ref=e104]
            - generic [ref=e107]:
              - generic [ref=e108]: Jeanne Moulin
              - generic [ref=e109]: Je suis étudiante en chimie et écologie. Passionnée par l'innovation durable, je souhaite utiliser la science pour protéger l'environnement et bâtir un avenir plus respectueux de la planète.
          - button "Gérer mes catégories" [ref=e113] [cursor=pointer]:
            - generic [ref=e116]: Gérer mes catégories
          - generic [ref=e117]:
            - generic [ref=e118]:
              - generic [ref=e119]:
                - generic [ref=e120]:
                  - generic [ref=e124]: Mes points forts (10)
                  - button "Gérer mes éléments" [ref=e128] [cursor=pointer]:
                    - generic [ref=e131]: Gérer mes éléments
                - button "Réduire" [expanded] [ref=e134] [cursor=pointer]
              - generic [ref=e138]:
                - generic [ref=e139]: Identifier et valoriser mes qualités, talents et réussites marquantes.
                - generic [ref=e141]:
                  - navigation [ref=e142]:
                    - list [ref=e143]:
                      - listitem [ref=e144]: Page 1 sur 2
                      - listitem
                      - listitem [ref=e145]:
                        - generic [ref=e147]:
                          - link "Page précédente" [disabled]:
                            - /url: "#page-1"
                      - listitem [ref=e148]:
                        - link "Page suivante" [ref=e151] [cursor=pointer]:
                          - /url: "#page-2"
                      - listitem
                  - generic [ref=e154]:
                    - link "Créativité Je suis capable de trouver des solutions originales et innovantes aux problèmes ⭐ ⭐ ⭐ ⭐ 4/5" [ref=e155] [cursor=pointer]:
                      - /url: /cofolio/student/project/build-project/self-knowledge/STRENGTHS?elementId=6dfa48f4-f8bb-4c0e-b1bd-10f1d2d24d94
                      - generic [ref=e157]:
                        - generic [ref=e160]: Créativité
                        - generic [ref=e164]:
                          - generic [ref=e168]: Je suis capable de trouver des solutions originales et innovantes aux problèmes
                          - generic [ref=e171]:
                            - generic [ref=e172]: ⭐
                            - generic [ref=e173]: ⭐
                            - generic [ref=e174]: ⭐
                            - generic [ref=e175]: ⭐
                            - generic [ref=e176]: 4/5
                    - link "Esprit d'équipe Je travaille efficacement avec les autres et favorise la collaboration ⭐ 1/5" [ref=e177] [cursor=pointer]:
                      - /url: /cofolio/student/project/build-project/self-knowledge/STRENGTHS?elementId=9e02b191-26f6-4d49-bd4c-c6fc1e10a394
                      - generic [ref=e179]:
                        - generic [ref=e182]: Esprit d'équipe
                        - generic [ref=e186]:
                          - generic [ref=e190]: Je travaille efficacement avec les autres et favorise la collaboration
                          - generic [ref=e193]:
                            - generic [ref=e194]: ⭐
                            - generic [ref=e195]: 1/5
                    - link "Leadership Je sais prendre des initiatives et guider une équipe vers ses objectifs" [ref=e196] [cursor=pointer]:
                      - /url: /cofolio/student/project/build-project/self-knowledge/STRENGTHS?elementId=502a625e-e6cb-452e-9251-68406773c836
                      - generic [ref=e198]:
                        - generic [ref=e201]: Leadership
                        - generic [ref=e209]: Je sais prendre des initiatives et guider une équipe vers ses objectifs
                    - link "Persévérance Je continue mes efforts même face aux difficultés" [ref=e210] [cursor=pointer]:
                      - /url: /cofolio/student/project/build-project/self-knowledge/STRENGTHS?elementId=0afb0706-99df-4119-954f-bf235ad94703
                      - generic [ref=e212]:
                        - generic [ref=e215]: Persévérance
                        - generic [ref=e223]: Je continue mes efforts même face aux difficultés
                    - link "Communication Je m'exprime clairement et j'écoute activement les autres" [ref=e224] [cursor=pointer]:
                      - /url: /cofolio/student/project/build-project/self-knowledge/STRENGTHS?elementId=454e47ab-bb4b-4b63-814f-70a258768668
                      - generic [ref=e226]:
                        - generic [ref=e229]: Communication
                        - generic [ref=e237]: Je m'exprime clairement et j'écoute activement les autres
                    - link "Adaptabilité Je m'ajuste facilement aux changements et aux nouvelles situations" [ref=e238] [cursor=pointer]:
                      - /url: /cofolio/student/project/build-project/self-knowledge/STRENGTHS?elementId=2e717b45-d502-42aa-9aa4-34f1fc79fc33
                      - generic [ref=e240]:
                        - generic [ref=e243]: Adaptabilité
                        - generic [ref=e251]: Je m'ajuste facilement aux changements et aux nouvelles situations
            - generic [ref=e252]:
              - generic [ref=e253]:
                - generic [ref=e254]:
                  - generic [ref=e258]: Mes valeurs (10)
                  - button "Gérer mes éléments" [ref=e262] [cursor=pointer]:
                    - generic [ref=e265]: Gérer mes éléments
                - button "Réduire" [expanded] [ref=e268] [cursor=pointer]
              - generic [ref=e272]:
                - generic [ref=e273]: Préciser ce qui est important pour moi et ce qui guide mes décisions au quotidien.
                - generic [ref=e275]:
                  - navigation [ref=e276]:
                    - list [ref=e277]:
                      - listitem [ref=e278]: Page 1 sur 2
                      - listitem
                      - listitem [ref=e279]:
                        - generic [ref=e281]:
                          - link "Page précédente" [disabled]:
                            - /url: "#page-1"
                      - listitem [ref=e282]:
                        - link "Page suivante" [ref=e285] [cursor=pointer]:
                          - /url: "#page-2"
                      - listitem
                  - generic [ref=e288]:
                    - link "Respect Traiter les autres avec considération et dignité" [ref=e289] [cursor=pointer]:
                      - /url: /cofolio/student/project/build-project/self-knowledge/VALUES?elementId=d7cb1082-2169-4d14-bb98-9a8f324d56ee
                      - generic [ref=e291]:
                        - generic [ref=e294]: Respect
                        - generic [ref=e302]: Traiter les autres avec considération et dignité
                    - link "Honnêteté Agir avec intégrité et transparence dans toutes mes interactions ⭐ ⭐ ⭐ 3/5" [ref=e303] [cursor=pointer]:
                      - /url: /cofolio/student/project/build-project/self-knowledge/VALUES?elementId=3333d8fd-0924-4da3-bfd3-836cc0d0c392
                      - generic [ref=e305]:
                        - generic [ref=e308]: Honnêteté
                        - generic [ref=e312]:
                          - generic [ref=e316]: Agir avec intégrité et transparence dans toutes mes interactions
                          - generic [ref=e319]:
                            - generic [ref=e320]: ⭐
                            - generic [ref=e321]: ⭐
                            - generic [ref=e322]: ⭐
                            - generic [ref=e323]: 3/5
                    - link "Solidarité Soutenir et aider les autres dans le besoin" [ref=e324] [cursor=pointer]:
                      - /url: /cofolio/student/project/build-project/self-knowledge/VALUES?elementId=c5b72457-473d-4bd2-ba54-ecb645d2704d
                      - generic [ref=e326]:
                        - generic [ref=e329]: Solidarité
                        - generic [ref=e337]: Soutenir et aider les autres dans le besoin
                    - link "Justice Promouvoir l'équité et l'égalité des chances pour tous" [ref=e338] [cursor=pointer]:
                      - /url: /cofolio/student/project/build-project/self-knowledge/VALUES?elementId=84d6b656-1a2d-4079-8983-4780c67c0967
                      - generic [ref=e340]:
                        - generic [ref=e343]: Justice
                        - generic [ref=e351]: Promouvoir l'équité et l'égalité des chances pour tous
                    - link "Liberté Respecter l'autonomie et les choix de chacun ⭐ 1/5" [ref=e352] [cursor=pointer]:
                      - /url: /cofolio/student/project/build-project/self-knowledge/VALUES?elementId=1e911e22-5091-4625-ad92-b68fb619585e
                      - generic [ref=e354]:
                        - generic [ref=e357]: Liberté
                        - generic [ref=e361]:
                          - generic [ref=e365]: Respecter l'autonomie et les choix de chacun
                          - generic [ref=e368]:
                            - generic [ref=e369]: ⭐
                            - generic [ref=e370]: 1/5
                    - link "Engagement M'investir pleinement dans mes projets et responsabilités" [ref=e371] [cursor=pointer]:
                      - /url: /cofolio/student/project/build-project/self-knowledge/VALUES?elementId=a3bc397d-4b6a-44b1-954e-ad81d57632a3
                      - generic [ref=e373]:
                        - generic [ref=e376]: Engagement
                        - generic [ref=e384]: M'investir pleinement dans mes projets et responsabilités
            - generic [ref=e385]:
              - generic [ref=e386]:
                - generic [ref=e387]:
                  - generic [ref=e391]: Mes envies (10)
                  - button "Gérer mes éléments" [ref=e395] [cursor=pointer]:
                    - generic [ref=e398]: Gérer mes éléments
                - button "Réduire" [expanded] [ref=e401] [cursor=pointer]
              - generic [ref=e405]:
                - generic [ref=e406]: Clarifier ce que j'ai envie d'explorer, d'apprendre ou de vivre à court et moyen terme.
                - generic [ref=e408]:
                  - navigation [ref=e409]:
                    - list [ref=e410]:
                      - listitem [ref=e411]: Page 1 sur 2
                      - listitem
                      - listitem [ref=e412]:
                        - generic [ref=e414]:
                          - link "Page précédente" [disabled]:
                            - /url: "#page-1"
                      - listitem [ref=e415]:
                        - link "Page suivante" [ref=e418] [cursor=pointer]:
                          - /url: "#page-2"
                      - listitem
                  - generic [ref=e421]:
                    - link "Développer mes compétences techniques Approfondir mes connaissances dans mon domaine d'expertise" [ref=e422] [cursor=pointer]:
                      - /url: /cofolio/student/project/build-project/self-knowledge/ASPIRATIONS?elementId=8600e740-ded8-40ba-8798-7a828422d59d
                      - generic [ref=e424]:
                        - generic [ref=e427]: Développer mes compétences techniques
                        - generic [ref=e435]: Approfondir mes connaissances dans mon domaine d'expertise
                    - link "Manager une équipe Acquérir de l'expérience en gestion et leadership" [ref=e436] [cursor=pointer]:
                      - /url: /cofolio/student/project/build-project/self-knowledge/ASPIRATIONS?elementId=0e9776c4-2573-46f2-98fb-eb97bf23dbfc
                      - generic [ref=e438]:
                        - generic [ref=e441]: Manager une équipe
                        - generic [ref=e449]: Acquérir de l'expérience en gestion et leadership
                    - link "Voyager à l'étranger Découvrir de nouvelles cultures et élargir mes horizons" [ref=e450] [cursor=pointer]:
                      - /url: /cofolio/student/project/build-project/self-knowledge/ASPIRATIONS?elementId=f2c15282-291c-4d30-82ba-d507b26193a3
                      - generic [ref=e452]:
                        - generic [ref=e455]: Voyager à l'étranger
                        - generic [ref=e463]: Découvrir de nouvelles cultures et élargir mes horizons
                    - link "Créer mon entreprise Développer un projet entrepreneurial qui me passionne ⭐ ⭐ ⭐ ⭐ ⭐ 5/5" [ref=e464] [cursor=pointer]:
                      - /url: /cofolio/student/project/build-project/self-knowledge/ASPIRATIONS?elementId=b7d143a5-02d6-4fcf-9222-41b2c4d4e55b
                      - generic [ref=e466]:
                        - generic [ref=e469]: Créer mon entreprise
                        - generic [ref=e473]:
                          - generic [ref=e477]: Développer un projet entrepreneurial qui me passionne
                          - generic [ref=e480]:
                            - generic [ref=e481]: ⭐
                            - generic [ref=e482]: ⭐
                            - generic [ref=e483]: ⭐
                            - generic [ref=e484]: ⭐
                            - generic [ref=e485]: ⭐
                            - generic [ref=e486]: 5/5
                    - link "Continuer mes études Poursuivre ma formation académique dans un domaine qui m'intéresse" [ref=e487] [cursor=pointer]:
                      - /url: /cofolio/student/project/build-project/self-knowledge/ASPIRATIONS?elementId=15707ab5-d8a4-411e-8a28-5c0deda5aee4
                      - generic [ref=e489]:
                        - generic [ref=e492]: Continuer mes études
                        - generic [ref=e500]: Poursuivre ma formation académique dans un domaine qui m'intéresse
                    - link "Contribuer à des projets sociaux M'engager dans des initiatives à impact positif ⭐ ⭐ ⭐ ⭐ 4/5" [ref=e501] [cursor=pointer]:
                      - /url: /cofolio/student/project/build-project/self-knowledge/ASPIRATIONS?elementId=8d4aecd7-1f14-4b6e-8642-70edfd290033
                      - generic [ref=e503]:
                        - generic [ref=e506]: Contribuer à des projets sociaux
                        - generic [ref=e510]:
                          - generic [ref=e514]: M'engager dans des initiatives à impact positif
                          - generic [ref=e517]:
                            - generic [ref=e518]: ⭐
                            - generic [ref=e519]: ⭐
                            - generic [ref=e520]: ⭐
                            - generic [ref=e521]: ⭐
                            - generic [ref=e522]: 4/5
  - contentinfo [ref=e523]:
    - generic [ref=e525]:
      - generic [ref=e526]:
        - link "Logo ANR" [ref=e527] [cursor=pointer]:
          - /url: https://anr.fr/ProjetIA-21-DMAV-0001
          - img "Logo ANR" [ref=e528]
        - link "Logo France 2030" [ref=e529] [cursor=pointer]:
          - /url: https://www.info.gouv.fr/actualite/france-2030-attractivite-de-l-excellence-universitaire-francaise-le-gouvernement-investit-pres-de
          - img "Logo France 2030" [ref=e530]
      - generic [ref=e531]: Ce travail a bénéficié d'une aide de l'État gérée par l'Agence Nationale de la Recherche au titre du programme d'investissements d'avenir intégré à France 2030, portant la référence ANR-21-DMAV-0001
    - generic [ref=e532]:
      - generic [ref=e533]:
        - img "Logo Cofolio" [ref=e534]
        - generic [ref=e545]: Un ePortfolio pour l'Enseignement Supérieur et la Recherche
      - generic [ref=e546]:
        - generic [ref=e547]:
          - generic [ref=e548]: Informations légales
          - list [ref=e549]:
            - listitem [ref=e550]:
              - 'link "Accessibilité : partiellement conforme" [ref=e551] [cursor=pointer]':
                - /url: /cofolio/student/accessibility
            - listitem [ref=e552]:
              - link "Conditions générales d'utilisation" [ref=e553] [cursor=pointer]:
                - /url: /cofolio/student/cgu
            - listitem [ref=e554]:
              - link "Données personnelles" [ref=e555] [cursor=pointer]:
                - /url: /cofolio/student/personal-data
            - listitem [ref=e556]:
              - link "Gestion des cookies" [ref=e557] [cursor=pointer]:
                - /url: /cofolio/student/cookies
        - generic [ref=e558]:
          - generic [ref=e559]: Autres sites
          - list [ref=e560]:
            - listitem [ref=e561]:
              - link "Volet ESR du programme AVENIR(s) - Accueil" [ref=e562] [cursor=pointer]:
                - /url: https://avenirs-esr.fr/
                - text: avenirs-esr.fr
        - generic [ref=e563]:
          - generic [ref=e564]: Partenaires
          - generic [ref=e565]:
            - link "Volet ESR du programme AVENIR(s) - Accueil" [ref=e566] [cursor=pointer]:
              - /url: https://avenirs-esr.fr/
              - img "Logo Avenir(s) ESR" [ref=e567]
            - link "Communauté d'établissements français d'enseignement supérieur pour l'innovation numérique - Accueil" [ref=e568] [cursor=pointer]:
              - /url: https://www.esup-portail.org/
              - img "Logo Esup Portail" [ref=e570]
    - link "@ESUP-Portail. Tous droits réservés. - Accueil" [ref=e574] [cursor=pointer]:
      - /url: https://www.esup-portail.org/
      - text: "@ESUP-Portail. Tous droits réservés."
```

# Test source

```ts
  1   | import type { test } from '@e2e/framework/shared/fixtures/fixtures'
  2   | import type { Locator, Page } from '@playwright/test'
  3   | import { BasePage } from '@e2e/framework/shared/base/BasePage'
  4   | import { ProfileCard } from '@e2e/framework/shared/componentObjects/ProfileCard'
  5   | import { STUDENT_ROUTES } from '@e2e/framework/shared/constants/routes'
  6   | import { t } from '@e2e/framework/shared/utils/i18n'
  7   | import { waitForPageLoad } from '@e2e/framework/shared/utils/waits'
  8   | import { expect } from '@playwright/test'
  9   | import { Fixture, Given, Then, When } from 'playwright-bdd/decorators'
  10  | 
  11  | export
  12  | @Fixture<typeof test>('studentBuildProjectSelfKnowledgePage')
  13  | class StudentBuildProjectSelfKnowledgePage extends BasePage {
  14  |   constructor (public page: Page) {
  15  |     super(page)
  16  |   }
  17  | 
  18  |   private collapse (): Locator {
  19  |     return this.page.getByTestId('av-select-collapse')
  20  |   }
  21  | 
  22  |   getSectionNavigationSideNavigation () {
  23  |     return this.page.getByTestId('section-navigation-side-navigation')
  24  |   }
  25  | 
  26  |   getSectionNavigationSelectNavigation () {
  27  |     return this.page.getByTestId('section-navigation-select-navigation')
  28  |   }
  29  | 
  30  |   getSelfKnowledgeSideNavigationItem () {
  31  |     return this.page.getByTestId('collapsed-menu-SELF_KNOWLEDGE')
  32  |       .or(this.page.getByTestId('expanded-menu-SELF_KNOWLEDGE'))
  33  |   }
  34  | 
  35  |   async navigateToSelfKnowledgeSection () {
  36  |     const sideNavigation = this.getSectionNavigationSideNavigation()
  37  | 
  38  |     if (await sideNavigation.isVisible().catch(() => false)) {
  39  |       await this.getSelfKnowledgeSideNavigationItem().click()
  40  |       return
  41  |     }
  42  | 
  43  |     const select = this.getSectionNavigationSelectNavigation()
  44  | 
  45  |     await expect(select).toBeVisible()
  46  |     await select.click()
  47  | 
  48  |     const collapse = this.collapse()
  49  |     await expect(collapse).toBeVisible()
  50  | 
  51  |     const thematicLabel = collapse
  52  |       .locator('.av-row > span.av-text-text2')
  53  |       .getByText('Me connaître', { exact: true })
  54  | 
  55  |     await expect(thematicLabel).toBeVisible()
  56  |     await thematicLabel.click()
  57  |   }
  58  | 
  59  |   getUpdateProfileDrawer () {
  60  |     return this.page.getByTestId('update-profile-drawer').locator('.av-drawer')
  61  |   }
  62  | 
  63  |   getDisplayUpdateProfileDrawerButton () {
  64  |     return this.page.getByTestId('display-update-profile-drawer-button')
  65  |   }
  66  | 
  67  |   getProfileCard () {
  68  |     return new ProfileCard(this.page.getByTestId('profile-card'))
  69  |   }
  70  | 
  71  |   getSectionTitle () {
  72  |     return this.page.getByTestId('self-knowledge-section-title')
  73  |   }
  74  | 
  75  |   @Given('the student opens the project self knowledge main section page')
  76  |   async goto () {
  77  |     await this.page.goto(STUDENT_ROUTES.PROJECT.BUILD_PROJECT.SELF_KNOWLEDGE)
  78  |     await waitForPageLoad(this.page)
  79  | 
  80  |     await this.navigateToSelfKnowledgeSection()
  81  |     await waitForPageLoad(this.page)
  82  |   }
  83  | 
  84  |   @Then('the student project self knowledge main section page is displayed')
  85  |   async verifyPageLoaded () {
  86  |     await expect(this.page).toHaveURL(STUDENT_ROUTES.PROJECT.BUILD_PROJECT.SELF_KNOWLEDGE)
  87  |   }
  88  | 
  89  |   @Then('the self-knowledge section title is displayed')
  90  |   async verifySectionTitle () {
  91  |     await expect(this.getSectionTitle()).toBeVisible()
  92  |     await expect(this.getSectionTitle()).toHaveText(
  93  |       t('student.selfKnowledge.SelfKnowledgeMainSection.title'),
  94  |     )
  95  |   }
  96  | 
  97  |   @When('the user clicks the display update profile drawer button')
  98  |   async clickDisplayUpdateProfileDrawerButton () {
> 99  |     await this.getDisplayUpdateProfileDrawerButton().click()
      |                                                      ^ Error: locator.click: Test timeout of 30000ms exceeded.
  100 |     await expect(this.getUpdateProfileDrawer()).toBeVisible()
  101 |   }
  102 | 
  103 |   @Then('the update profile drawer is opened in the project self knowledge main section page')
  104 |   async verifyUpdateProfileDrawerOpened () {
  105 |     await expect(this.getUpdateProfileDrawer()).toBeVisible()
  106 |   }
  107 | 
  108 |   @When('the user clicks the exit button on the update profile drawer')
  109 |   async closeDrawer () {
  110 |     const updateProfileDrawer = this.getUpdateProfileDrawer()
  111 |     const exitButton = updateProfileDrawer.locator('.av-cancel-confirm-buttons-container button').first()
  112 |     await exitButton.click()
  113 |   }
  114 | 
  115 |   @Then('the update profile drawer is closed in the project self knowledge main section page')
  116 |   async verifyUpdateProfileDrawerClosed () {
  117 |     await expect(this.getUpdateProfileDrawer()).toBeHidden()
  118 |   }
  119 | 
  120 |   @Then('the self-knowledge profile card is visible')
  121 |   async verifyProfileCardVisible () {
  122 |     await this.getProfileCard().isVisible()
  123 |   }
  124 | 
  125 |   @Then('all profile content is readable on mobile')
  126 |   async verifyProfileCardContent () {
  127 |     await this.getProfileCard().verifyCardContent()
  128 |   }
  129 | 
  130 |   @Then('the self-knowledge profile card banner is visible')
  131 |   async verifyProfileCardBannerVisible () {
  132 |     await this.getProfileCard().verifyProfileBanner()
  133 |   }
  134 | 
  135 |   @Then('the self-knowledge profile card picture is visible')
  136 |   async verifyProfileCardPictureVisible () {
  137 |     await this.getProfileCard().verifyProfilePicture()
  138 |   }
  139 | 
  140 |   @Then('the self-knowledge profile card name is visible')
  141 |   async verifyProfileCardNameVisible () {
  142 |     await this.getProfileCard().verifyFullName()
  143 |   }
  144 | 
  145 |   @Then('the self-knowledge profile card bio is visible')
  146 |   async verifyProfileCardBioVisible () {
  147 |     await this.getProfileCard().verifyBio()
  148 |   }
  149 | 
  150 |   @Then('the profile card spans full width')
  151 |   async verifyProfileCardFullWidth () {
  152 |     await this.verifyLocatorIsFullWidth(this.getProfileCard().getRoot())
  153 |   }
  154 | 
  155 |   @Then('the update profile drawer card spans full width')
  156 |   async verifyUpdateProfileDrawerFullWidth () {
  157 |     await this.verifyLocatorIsFullWidth(this.getUpdateProfileDrawer())
  158 |   }
  159 | }
  160 | 
```