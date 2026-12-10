# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/staff/activities/edit-national-activity.feature.spec.js >> Staff Edit National Activity Page >> Content tab elements >> The thematic select field is visible in the content tab
- Location: .features-gen/tests/staff/activities/edit-national-activity.feature.spec.js:130:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByTestId('thematic-select-form-field')
Expected: visible
Error: strict mode violation: getByTestId('thematic-select-form-field') resolved to 2 elements:
    1) <div data-v-6c4b497b="" class="av-select-group" data-testid="thematic-select-form-field">…</div> aka getByText('ThématiqueTransverse')
    2) <button type="button" data-tag="button" data-v-b9a2615d="" aria-expanded="false" aria-disabled="false" aria-label="Transverse" data-testid="thematic-select-form-field" id="select-97ec04c9-3f99-4a70-8da2-9f31587553f9" aria-controls="select-97ec04c9-3f99-4a70-8da2-9f31587553f9-collapse" class="av-select av-justify-between av-select--selected av-button av-row av-align-center av-gap-xs av-button--lg av-button--variant-outlined av-button--theme-primary av-px-sm av-py-xs av-radius-lg">…</button> aka getByRole('button', { name: 'Transverse' })

Call log:
  - Expect "toBeVisible" with timeout 10000ms
  - waiting for getByTestId('thematic-select-form-field')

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
    - generic [ref=e20]:
      - generic [ref=e21]:
        - link "Accueil - Cofolio Staff" [ref=e26] [cursor=pointer]:
          - /url: /cofolio/staff
          - img [ref=e27]
        - button "Changer d'univers" [ref=e29] [cursor=pointer]:
          - generic [ref=e32]: Changer d'univers
      - generic [ref=e34]:
        - list [ref=e37]:
          - listitem [ref=e38]:
            - button "Notifications (10)" [ref=e41] [cursor=pointer]:
              - generic [ref=e44]: Notifications (10)
          - listitem [ref=e45]:
            - button "M. Dupont" [ref=e48] [cursor=pointer]:
              - generic [ref=e51]: M. Dupont
        - navigation [ref=e54]:
          - button "FR" [ref=e57] [cursor=pointer]:
            - generic [ref=e60]: FR
    - navigation "Menu principal" [ref=e64]:
      - list [ref=e65]:
        - listitem [ref=e66]:
          - link "ACCUEIL" [ref=e67] [cursor=pointer]:
            - /url: /cofolio/staff
            - generic [ref=e70]: ACCUEIL
        - listitem [ref=e71]:
          - link "BIBLIOTHÈQUE DES ACTIVITÉS" [ref=e72] [cursor=pointer]:
            - /url: /cofolio/staff/activities
            - generic [ref=e75]: BIBLIOTHÈQUE DES ACTIVITÉS
        - listitem [ref=e76]:
          - button "SUIVI DES APPRENANT(E)S" [ref=e77] [cursor=pointer]:
            - generic [ref=e78]: SUIVI DES APPRENANT(E)S
        - listitem [ref=e79]:
          - button "ADMINISTRATION" [ref=e80] [cursor=pointer]:
            - generic [ref=e81]: ADMINISTRATION
  - main [ref=e82]:
    - generic [ref=e83]:
      - generic [ref=e85]:
        - navigation "Fil d'Ariane" [ref=e86]:
          - list [ref=e88]:
            - listitem [ref=e89]:
              - link "Accueil" [ref=e90] [cursor=pointer]:
                - /url: /cofolio/staff
            - listitem [ref=e91]:
              - link "Bibliothèque des activités" [ref=e92] [cursor=pointer]:
                - /url: /cofolio/staff/activities
            - listitem [ref=e93]:
              - generic: Activité nationale de test
            - listitem [ref=e94]:
              - generic: Créer mon activité
        - heading "Créer mon activité" [level=1] [ref=e97]
      - generic [ref=e100]:
        - navigation "15d9b4c9-c9c7-41e7-baa6-969a3ce82b68 navigation" [ref=e101]:
          - generic [ref=e102]:
            - button "Réduire le menu" [expanded] [ref=e106] [cursor=pointer]
            - menu [ref=e110]:
              - menuitem "Contenu de l'activité" [ref=e111]:
                - button "Contenu de l'activité" [ref=e112] [cursor=pointer]:
                  - generic [ref=e117]: Contenu de l'activité
              - menu [ref=e119]:
                - menuitem "Titre" [ref=e120]:
                  - button "Titre" [ref=e121] [cursor=pointer]:
                    - generic [ref=e123]: Titre
                - menuitem "Thématique" [ref=e124]:
                  - button "Thématique" [ref=e125] [cursor=pointer]:
                    - generic [ref=e127]: Thématique
                - menuitem "Consigne" [ref=e128]:
                  - button "Consigne" [ref=e129] [cursor=pointer]:
                    - generic [ref=e131]: Consigne
                - menuitem "Contexte(s) de réalisation conseillé(s)" [ref=e132]:
                  - button "Contexte(s) de réalisation conseillé(s)" [ref=e133] [cursor=pointer]:
                    - generic [ref=e135]: Contexte(s) de réalisation conseillé(s)
                - menuitem "Documents et liens utiles" [ref=e136]:
                  - button "Documents et liens utiles" [ref=e137] [cursor=pointer]:
                    - generic [ref=e139]: Documents et liens utiles
                - menuitem "Modalités" [ref=e140]:
                  - button "Modalités" [ref=e141] [cursor=pointer]:
                    - generic [ref=e143]: Modalités
                - menuitem "Sous-activités" [ref=e144]:
                  - button "Sous-activités" [ref=e145] [cursor=pointer]:
                    - generic [ref=e147]: Sous-activités
        - generic [ref=e149]:
          - tablist "Liste d’onglets" [ref=e150]:
            - tab "Renseigner le contenu" [selected] [ref=e151] [cursor=pointer]:
              - generic [ref=e154]: Renseigner le contenu
            - tab "Préparer la publication" [ref=e155] [cursor=pointer]:
              - generic [ref=e158]: Préparer la publication
          - tabpanel "Renseigner le contenu" [ref=e159]:
            - generic [ref=e160]:
              - generic [ref=e162]:
                - generic [ref=e168]: Titre de l'activité *
                - generic [ref=e171]:
                  - generic [ref=e172]:
                    - generic [ref=e174]: Titre de l'activité *
                    - textbox "Titre de l'activité" [ref=e175]: Activité nationale de test
                  - generic [ref=e176]: 26 / 80 caractères (espaces compris)
              - generic [ref=e178]:
                - generic [ref=e184]: Thématique *
                - generic [ref=e187]:
                  - generic [ref=e188]: Thématique
                  - button "Transverse" [ref=e189] [cursor=pointer]:
                    - generic [ref=e192]: Transverse
              - generic [ref=e195]:
                - generic [ref=e200]: Consigne *
                - button "Développer" [ref=e203] [cursor=pointer]
              - generic [ref=e208]:
                - generic [ref=e213]: Contexte(s) de réalisation conseillé(s) *
                - button "Développer" [ref=e216] [cursor=pointer]
              - generic [ref=e221]:
                - generic [ref=e226]: Documents et liens utiles
                - button "Développer" [ref=e229] [cursor=pointer]
              - generic [ref=e233]:
                - generic [ref=e234]:
                  - generic [ref=e239]: Modalités
                  - button "Réduire" [expanded] [ref=e242] [cursor=pointer]
                - generic [ref=e245]:
                  - generic [ref=e248]:
                    - generic [ref=e252]: Définir une période de réalisation
                    - checkbox "Non" [ref=e253] [cursor=pointer]
                    - generic [ref=e255] [cursor=pointer]:
                      - img [ref=e257]
                      - generic [ref=e260]: Non
                  - generic [ref=e262]:
                    - generic [ref=e264]:
                      - generic [ref=e268]: Prise de recul
                      - checkbox "Non" [ref=e269] [cursor=pointer]
                      - generic [ref=e271] [cursor=pointer]:
                        - img [ref=e273]
                        - generic [ref=e276]: Non
                    - generic [ref=e277]:
                      - status [ref=e278]:
                        - generic [ref=e282]: Après l'inscription d'un premier apprenant, ce paramètre ne pourra plus être modifié.
                      - generic [ref=e283]: Lorsque le paramètre est activé, les apprenants peuvent rédiger une prise de recul et associer des éléments dans le cadre de leur activité. En conservant le paramètre de demande de feedback, vous pourrez visualiser les prise de recul lorsqu'ils enverront leurs activités pour feedback.
                  - generic [ref=e284]:
                    - generic [ref=e286]:
                      - generic [ref=e290]: Association de traces
                      - checkbox "Oui" [checked] [disabled] [ref=e291] [cursor=pointer]
                      - generic [ref=e293]:
                        - img [ref=e295]
                        - generic [ref=e298]: Oui
                    - generic [ref=e300]:
                      - status [ref=e301]:
                        - generic [ref=e305]: Après l'inscription d'un premier apprenant, ce paramètre ne pourra plus être modifié.
                      - generic [ref=e306]: Lorsque le paramètre est désactivé, les apprenants ne peuvent pas associer de traces à leur activité.
                      - checkbox "Non Autoriser un nombre illimité d'associations de traces" [ref=e307] [cursor=pointer]
                      - generic [ref=e308] [cursor=pointer]:
                        - generic [ref=e309]:
                          - img [ref=e311]
                          - generic [ref=e314]: Non
                        - generic [ref=e315]: Autoriser un nombre illimité d'associations de traces
                      - generic [ref=e318]:
                        - generic [ref=e320]: Combien d'associations de traces maximum ?
                        - spinbutton "Combien d'associations de traces maximum ?" [ref=e321]: "3"
                  - generic [ref=e322]:
                    - generic [ref=e324]:
                      - generic [ref=e328]: Demande de feedback
                      - checkbox "Oui" [checked] [ref=e329] [cursor=pointer]
                      - generic [ref=e331] [cursor=pointer]:
                        - img [ref=e333]
                        - generic [ref=e336]: Oui
                    - generic [ref=e338]:
                      - status [ref=e339]:
                        - generic [ref=e343]: Après l'inscription d'un premier apprenant, ce paramètre ne pourra plus être modifié.
                      - generic [ref=e344]: Lorsque le paramètre est désactivé, les apprenants ne peuvent pas demander de feedback sur leur activité en passant par COFOLIO.
                      - checkbox "Non Autoriser un nombre illimité d'itérations de feedback" [ref=e345] [cursor=pointer]
                      - generic [ref=e346] [cursor=pointer]:
                        - generic [ref=e347]:
                          - img [ref=e349]
                          - generic [ref=e352]: Non
                        - generic [ref=e353]: Autoriser un nombre illimité d'itérations de feedback
                      - generic [ref=e356]:
                        - generic [ref=e358]: Combien d'itérations maximum ?
                        - spinbutton "Combien d'itérations maximum ?" [ref=e359]: "2"
                  - generic [ref=e360]:
                    - generic [ref=e362]:
                      - generic [ref=e366]: Évaluation de l'activité
                      - checkbox "Non" [ref=e367] [cursor=pointer]
                      - generic [ref=e369] [cursor=pointer]:
                        - img [ref=e371]
                        - generic [ref=e374]: Non
                    - generic [ref=e376]:
                      - status [ref=e377]:
                        - generic [ref=e381]: Après l'inscription d'un premier apprenant, ce paramètre ne pourra plus être modifié.
                      - generic [ref=e382]: Activez cette option pour permettre une évaluation finale des apprenants. Cette évaluation entraînera la clôture de l'activité.
              - generic [ref=e384]:
                - generic [ref=e385]:
                  - generic [ref=e386]:
                    - generic [ref=e390]: Sous-activités
                    - button "Gérer les sous-activités" [ref=e393] [cursor=pointer]:
                      - generic [ref=e396]: Gérer les sous-activités
                  - button "Réduire" [expanded] [ref=e399] [cursor=pointer]
                - generic [ref=e408]: Aucune sous-activité pour le moment
              - generic [ref=e409]:
                - generic [ref=e410]:
                  - link "Quitter" [ref=e411] [cursor=pointer]:
                    - /url: /cofolio/staff/activities
                    - generic [ref=e414]: Quitter
                  - button "Enregistrer pour plus tard" [disabled] [ref=e417]:
                    - generic [ref=e420]: Enregistrer pour plus tard
                  - button "Étape suivante" [ref=e422] [cursor=pointer]:
                    - generic [ref=e425]: Étape suivante
                - alert [ref=e427]:
                  - generic [ref=e431]: Veuillez renseigner un titre, une thématique, une consigne, un extrait, un/des contexte(s) de réalisation conseillé(s) et au moins une cible pour publier l'activité
  - contentinfo [ref=e432]:
    - generic [ref=e434]:
      - generic [ref=e435]:
        - link "Logo ANR" [ref=e436] [cursor=pointer]:
          - /url: https://anr.fr/ProjetIA-21-DMAV-0001
          - img "Logo ANR" [ref=e437]
        - link "Logo France 2030" [ref=e438] [cursor=pointer]:
          - /url: https://www.info.gouv.fr/actualite/france-2030-attractivite-de-l-excellence-universitaire-francaise-le-gouvernement-investit-pres-de
          - img "Logo France 2030" [ref=e439]
      - generic [ref=e440]: Ce travail a bénéficié d'une aide de l'État gérée par l'Agence Nationale de la Recherche au titre du programme d'investissements d'avenir intégré à France 2030, portant la référence ANR-21-DMAV-0001
    - generic [ref=e441]:
      - generic [ref=e442]:
        - img "Logo Cofolio" [ref=e443]
        - generic [ref=e454]: Un ePortfolio pour l'Enseignement Supérieur et la Recherche
      - generic [ref=e455]:
        - generic [ref=e456]:
          - generic [ref=e457]: Informations légales
          - list [ref=e458]:
            - listitem [ref=e459]:
              - 'link "Accessibilité : partiellement conforme" [ref=e460] [cursor=pointer]':
                - /url: /cofolio/staff/accessibility
            - listitem [ref=e461]:
              - link "Conditions générales d'utilisation" [ref=e462] [cursor=pointer]:
                - /url: /cofolio/staff/cgu
            - listitem [ref=e463]:
              - link "Données personnelles" [ref=e464] [cursor=pointer]:
                - /url: /cofolio/staff/personal-data
            - listitem [ref=e465]:
              - link "Gestion des cookies" [ref=e466] [cursor=pointer]:
                - /url: /cofolio/staff/cookies
        - generic [ref=e467]:
          - generic [ref=e468]: Autres sites
          - list [ref=e469]:
            - listitem [ref=e470]:
              - link "Volet ESR du programme AVENIR(s) - Accueil" [ref=e471] [cursor=pointer]:
                - /url: https://avenirs-esr.fr/
                - text: avenirs-esr.fr
        - generic [ref=e472]:
          - generic [ref=e473]: Partenaires
          - generic [ref=e474]:
            - link "Volet ESR du programme AVENIR(s) - Accueil" [ref=e475] [cursor=pointer]:
              - /url: https://avenirs-esr.fr/
              - img "Logo Avenir(s) ESR" [ref=e476]
            - link "Communauté d'établissements français d'enseignement supérieur pour l'innovation numérique - Accueil" [ref=e477] [cursor=pointer]:
              - /url: https://www.esup-portail.org/
              - img "Logo Esup Portail" [ref=e479]
    - link "@ESUP-Portail. Tous droits réservés. - Accueil" [ref=e483] [cursor=pointer]:
      - /url: https://www.esup-portail.org/
      - text: "@ESUP-Portail. Tous droits réservés."
```

# Test source

```ts
  52  |   private getActivityBannerFormField () {
  53  |     return this.page.getByTestId('activity-banner-form-field')
  54  |   }
  55  | 
  56  |   private getFeedbackCard () {
  57  |     return this.page.getByTestId('feedback-parameter-toggle')
  58  |   }
  59  | 
  60  |   private getFeedbackMainToggle () {
  61  |     return this.page.getByTestId('feedback-main-toggle-input')
  62  |   }
  63  | 
  64  |   private getFeedbackMainToggleLabel () {
  65  |     return this.page.getByTestId('feedback-main-toggle-label')
  66  |   }
  67  | 
  68  |   private getFeedbackInfinityToggle () {
  69  |     return this.page.getByTestId('feedback-infinity-toggle-input')
  70  |   }
  71  | 
  72  |   private getFeedbackInfinityToggleLabel () {
  73  |     return this.page.getByTestId('feedback-infinity-toggle-label')
  74  |   }
  75  | 
  76  |   private getFeedbackMaxInput () {
  77  |     return this.getFeedbackCard().getByTestId(
  78  |       'feedback-allowed-iterations-input',
  79  |     )
  80  |   }
  81  | 
  82  |   private getNationalToggle () {
  83  |     return this.page.getByTestId('activity-national-toggle-input')
  84  |   }
  85  | 
  86  |   private getNationalToggleLabel () {
  87  |     return this.page.getByTestId('activity-national-toggle-label')
  88  |   }
  89  | 
  90  |   private getSaveButton () {
  91  |     return this.page.getByTestId('save-button')
  92  |   }
  93  | 
  94  |   private getPublishButton () {
  95  |     return this.page.getByTestId('publish-button')
  96  |   }
  97  | 
  98  |   private getPublishConfirmationModal () {
  99  |     return this.page.getByTestId('publish-confirmation-modal')
  100 |   }
  101 | 
  102 |   private getPublishCancelButton () {
  103 |     return this.getPublishConfirmationModal().getByTestId('cancel-button')
  104 |   }
  105 | 
  106 |   private getPublishConfirmButton () {
  107 |     return this.getPublishConfirmationModal().getByTestId('confirm-button')
  108 |   }
  109 | 
  110 |   private async setToggleState (
  111 |     toggle: Locator,
  112 |     label: Locator,
  113 |     checked: boolean,
  114 |   ) {
  115 |     await expect(toggle).toBeAttached()
  116 | 
  117 |     const isChecked = await toggle.isChecked()
  118 | 
  119 |     if (isChecked === checked) {
  120 |       return
  121 |     }
  122 | 
  123 |     await clickOnElement(label)
  124 | 
  125 |     if (checked) {
  126 |       await expect(toggle).toBeChecked()
  127 |     }
  128 |     else {
  129 |       await expect(toggle).not.toBeChecked()
  130 |     }
  131 |   }
  132 | 
  133 |   private getSectionAccordion (sectionId: string) {
  134 |     return this.page.locator(`#${sectionId} [data-testid="av-card-title"]`).first()
  135 |   }
  136 | 
  137 |   async verifyContentTabActiveByDefault () {
  138 |     await expect(this.getContentTab()).toHaveAttribute('aria-selected', 'true')
  139 |     await expect(this.getContentTabPanel()).toBeVisible()
  140 |   }
  141 | 
  142 |   async clickPublicationTab () {
  143 |     await clickOnElement(this.getPublicationTab())
  144 |   }
  145 | 
  146 |   async verifyPublicationTabActive () {
  147 |     await expect(this.getPublicationTab()).toHaveAttribute('aria-selected', 'true')
  148 |     await expect(this.getPublicationTabPanel()).toBeVisible()
  149 |   }
  150 | 
  151 |   async verifyThematicSelectVisible () {
> 152 |     await expect(this.getThematicSelect()).toBeVisible()
      |                                            ^ Error: expect(locator).toBeVisible() failed
  153 |   }
  154 | 
  155 |   async verifyReflectionToggleVisible () {
  156 |     await expect(this.getReflectionToggle()).toBeVisible()
  157 |   }
  158 | 
  159 |   async verifyToggleVisible () {
  160 |     await expect(this.getTraceAllowedAssociationsToggle()).toBeVisible()
  161 |   }
  162 | 
  163 |   async verifyActivityConsignFormFieldCollapsed () {
  164 |     await expect(this.getActivityConsignFormField()).not.toBeVisible()
  165 |   }
  166 | 
  167 |   async verifyContextSectionCollapsed () {
  168 |     await expect(this.getContextSection()).not.toBeVisible()
  169 |   }
  170 | 
  171 |   async verifyContextSectionVisible () {
  172 |     await expect(this.getContextSection()).toBeVisible()
  173 |   }
  174 | 
  175 |   async verifySummarySectionVisible () {
  176 |     await expect(this.getSummarySection()).toBeVisible()
  177 |   }
  178 | 
  179 |   async verifyActivityBannerFormFieldVisible () {
  180 |     await expect(this.getActivityBannerFormField()).toBeVisible()
  181 |   }
  182 | 
  183 |   async verifyFeedbackCardVisible () {
  184 |     await expect(this.getFeedbackCard()).toBeVisible()
  185 |   }
  186 | 
  187 |   async ensureFeedbackEnabled () {
  188 |     await this.setToggleState(
  189 |       this.getFeedbackMainToggle(),
  190 |       this.getFeedbackMainToggleLabel(),
  191 |       true,
  192 |     )
  193 |   }
  194 | 
  195 |   async disableFeedback () {
  196 |     await this.setToggleState(
  197 |       this.getFeedbackMainToggle(),
  198 |       this.getFeedbackMainToggleLabel(),
  199 |       false,
  200 |     )
  201 | 
  202 |     await expect(this.getFeedbackInfinityToggle()).not.toBeAttached()
  203 |     await expect(this.getFeedbackMaxInput()).not.toBeAttached()
  204 |   }
  205 | 
  206 |   async enableInfinityFeedback () {
  207 |     await this.setToggleState(
  208 |       this.getFeedbackInfinityToggle(),
  209 |       this.getFeedbackInfinityToggleLabel(),
  210 |       true,
  211 |     )
  212 | 
  213 |     await expect(this.getFeedbackMaxInput()).not.toBeAttached()
  214 |   }
  215 | 
  216 |   async disableInfinityFeedback () {
  217 |     await this.setToggleState(
  218 |       this.getFeedbackInfinityToggle(),
  219 |       this.getFeedbackInfinityToggleLabel(),
  220 |       false,
  221 |     )
  222 | 
  223 |     await expect(this.getFeedbackMaxInput()).toBeVisible()
  224 |   }
  225 | 
  226 |   async verifyFeedbackMaxInputVisible () {
  227 |     await expect(this.getFeedbackMaxInput()).toBeVisible()
  228 |   }
  229 | 
  230 |   async verifyFeedbackMaxInputHidden () {
  231 |     await expect(this.getFeedbackMaxInput()).not.toBeAttached()
  232 |   }
  233 | 
  234 |   async clickSaveButton () {
  235 |     await clickOnElement(this.getSaveButton())
  236 |   }
  237 | 
  238 |   async setActivityNational () {
  239 |     await this.setToggleState(
  240 |       this.getNationalToggle(),
  241 |       this.getNationalToggleLabel(),
  242 |       true,
  243 |     )
  244 |   }
  245 | 
  246 |   async verifyPublishButtonVisible () {
  247 |     await expect(this.getPublishButton()).toBeVisible()
  248 |   }
  249 | 
  250 |   async verifyPublishButtonEnabled () {
  251 |     await expect(this.getPublishButton()).toBeEnabled()
  252 |   }
```