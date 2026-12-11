import type { test } from '@e2e/framework/shared/fixtures/fixtures'
import type { Locator, Page } from '@playwright/test'
import { BasePage } from '@e2e/framework/shared/base/BasePage'
import { STAFF_ROUTES } from '@e2e/framework/shared/constants/routes'
import { t } from '@e2e/framework/shared/utils/i18n'
import { waitForPageLoad } from '@e2e/framework/shared/utils/waits'
import { EditActivityResources } from '@e2e/framework/staff/activities/componentObjects/EditActivityResources'
import { EditActivitySideNavigation } from '@e2e/framework/staff/activities/componentObjects/EditActivitySideNavigation'
import { EditActivityTabs } from '@e2e/framework/staff/activities/componentObjects/EditActivityTabs'
import { expect } from '@playwright/test'
import { Fixture, Given, Then, When } from 'playwright-bdd/decorators'

export
@Fixture<typeof test>('staffEditNationalActivityPage')
class StaffEditNationalActivityPage extends BasePage {
  constructor (public page: Page) {
    super(page)
  }

  private tabs () { return new EditActivityTabs(this.page) }
  private sideNav () { return new EditActivitySideNavigation(this.page) }
  private resources () { return new EditActivityResources(this.page) }

  private getActivityContentTab () {
    return this.page.getByTestId('activity-content-tab')
  }

  private getTitleFormField () {
    return this.page.getByTestId('activity-title-form-field')
  }

  private getThematicSelectFormField () {
    return this.page.getByTestId('thematic-select-form-field')
  }

  private getReflectionParameterToggle () {
    return this.page.getByTestId('reflection-parameter-toggle')
  }

  private getTraceAllowedAssociationsToggle () {
    return this.page.getByTestId('trace-allowed-associations-toggle')
  }

  private getFeedbackParameterToggle () {
    return this.page.getByTestId('feedback-parameter-toggle')
  }

  private getFirstInteractiveElement (locator: Locator) {
    return locator.locator('input, textarea, button, [role="button"], [role="switch"]').first()
  }

  @Given('the staff navigates to the first activity edit page')
  async navigateToEditNationalActivity () {
    const activityLocator = await this.page
      .locator('[data-testid="activity-table-title"][data-activity-status="DRAFT"], [data-testid="activity-card-title"][data-activity-status="DRAFT"]')
      .first()

    await expect(activityLocator).toBeVisible()

    const activityId = await activityLocator.getAttribute('data-activity-id')

    if (!activityId) {
      throw new Error('No draft activity found')
    }

    const url = STAFF_ROUTES.ACTIVITIES_EDIT_NATIONAL_ACTIVITY
      .replace(':id', activityId)
      .concat('?mode=add')

    await this.page.goto(url)
    await waitForPageLoad(this.page)
    await expect(this.page.getByTestId('activity-title-form-field')).toBeVisible()
  }

  @Then('the edit national activity page is displayed')
  async verifyPageLoaded () {
    const expectedPattern = STAFF_ROUTES.ACTIVITIES_EDIT_NATIONAL_ACTIVITY
      .replace(':id', '[^/]+')

    await expect(this.page).toHaveURL(new RegExp(expectedPattern))
  }

  @Then('the staff edit published activity page is displayed')
  async verifyEditPublishedActivityPageDisplayed () {
    await this.verifyPageLoaded()
    await expect(this.getActivityContentTab()).toBeVisible()
  }

  @Then('the editable activity content fields are enabled')
  async verifyEditableActivityContentFieldsEnabled () {
    await expect(this.getTitleFormField()).toBeVisible()

    await expect(this.getThematicSelectFormField()).toBeVisible()
  }

  @Then('the activity modalities fields are disabled')
  async verifyActivityModalitiesFieldsDisabled () {
    await expect(this.getReflectionParameterToggle()).toBeVisible()
    await expect(this.getFirstInteractiveElement(this.getReflectionParameterToggle())).toBeDisabled()

    await expect(this.getTraceAllowedAssociationsToggle()).toBeVisible()
    await expect(this.getFirstInteractiveElement(this.getTraceAllowedAssociationsToggle())).toBeDisabled()

    await expect(this.getFeedbackParameterToggle()).toBeVisible()
    await expect(this.getFirstInteractiveElement(this.getFeedbackParameterToggle())).toBeDisabled()
  }

  @Then('the activity modalities disabled information messages are visible')
  async verifyActivityModalitiesDisabledInformationMessagesVisible () {
    const disabledMessage = t(
      'staff.activities.views.EditNationalActivityView.informations.disabled',
    )
    await expect(this.getReflectionParameterToggle()).toContainText(disabledMessage)
    await expect(this.getTraceAllowedAssociationsToggle()).toContainText(disabledMessage)
    await expect(this.getFeedbackParameterToggle()).toContainText(disabledMessage)
  }

  @Then('the content tab is active by default')
  async verifyContentTabActiveByDefault () {
    await this.tabs().verifyContentTabActiveByDefault()
  }

  @Then('the side navigation menu is visible')
  async verifySideNavigationVisible () {
    await this.sideNav().verifyVisible()
  }

  @Then('the side navigation menu is expanded by default')
  async verifySideNavigationExpandedByDefault () {
    await this.sideNav().verifyExpandedByDefault()
  }

  @Then('the side navigation menu has content header')
  async verifySideNavigationHasContentHeader () {
    await this.sideNav().verifyHasHeader('CONTENT')
  }

  @Then('the side navigation menu has {string} content section')
  async verifySideNavigationHasContentSection (sectionId: string) {
    await this.sideNav().verifyHasSection('CONTENT', sectionId)
  }

  @Given('the staff navigates to the publication tab')
  async navigateToPublicationTab () {
    await this.tabs().clickPublicationTab()
  }

  @Then('the side navigation menu has publication header')
  async verifySideNavigationHasPublicationHeader () {
    await this.sideNav().verifyHasHeader('PUBLICATION')
  }

  @Then('the side navigation menu has {string} publication section')
  async verifySideNavigationHasPublicationSection (sectionId: string) {
    await this.sideNav().verifyHasSection('PUBLICATION', sectionId)
  }

  @Then('the publication tab is active')
  async verifyPublicationTabActive () {
    await this.tabs().verifyPublicationTabActive()
  }

  @When('the staff toggles the {string} section accordion')
  async togglesSectionAccordion (sectionId: string) {
    await this.tabs().toggleSectionAccordion(sectionId)
  }

  @Then('the section accordion {string} is collapsed')
  async verifySectionAccordionCollapsed (sectionId: string) {
    await this.tabs().verifySectionAccordionCollapsed(sectionId)
  }

  @Then('the section accordion {string} is visible')
  async verifySectionAccordionVisible (sectionId: string) {
    await this.tabs().verifySectionAccordionVisible(sectionId)
  }

  @When('the staff clicks on the content {string} section in the side navigation menu')
  async clickContentSectionInSideNav (sectionId: string) {
    await this.sideNav().clickMenuSection('CONTENT', sectionId)
  }

  @Then('the content {string} section is active in the side navigation menu')
  async verifyContentSectionActiveInSideNav (sectionId: string) {
    await this.sideNav().verifyMenuSectionIsActive('CONTENT', sectionId)
  }

  @Then('the content {string} section is not active in the side navigation menu')
  async verifyContentSectionNotActiveInSideNav (sectionId: string) {
    await this.sideNav().verifyMenuSectionIsNotActive('CONTENT', sectionId)
  }

  @When('the staff clicks on the publication {string} section in the side navigation menu')
  async clickPublicationSectionInSideNav (sectionId: string) {
    await this.sideNav().clickMenuSection('PUBLICATION', sectionId)
  }

  @Then('the publication {string} section is active in the side navigation menu')
  async verifyPublicationSectionActiveInSideNav (sectionId: string) {
    await this.sideNav().verifyMenuSectionIsActive('PUBLICATION', sectionId)
  }

  @Then('the publication {string} section is not active in the side navigation menu')
  async verifyPublicationSectionNotActiveInSideNav (sectionId: string) {
    await this.sideNav().verifyMenuSectionIsNotActive('PUBLICATION', sectionId)
  }

  @When('the staff collapses the side navigation menu')
  async collapseSideNavigation () {
    await this.sideNav().collapse()
  }

  @Then('the side navigation menu is collapsed')
  async verifySideNavigationCollapsed () {
    await this.sideNav().verifyCollapsed()
  }

  @Then('the side navigation menu is not visible')
  async verifySideNavigationMenuIsNotVisible () {
    await this.sideNav().verifyHidden()
  }

  @Then('the thematic select field is visible')
  async verifyThematicSelectVisible () {
    await this.tabs().verifyThematicSelectVisible()
  }

  @Then('the context of realization section is collapsed by default')
  async verifyContextSectionCollapsedByDefault () {
    await this.tabs().verifyContextSectionCollapsed()
  }

  @Then('the context of realization section is visible')
  async verifyContextSectionVisible () {
    await this.tabs().verifyContextSectionVisible()
  }

  @When('the staff clicks on the add resource button')
  async clickAddResourceButton () {
    await this.resources().clickAddResourceButton()
  }

  @Then('the add resource modal file form is visible')
  async verifyAddResourceModalFileFormVisible () {
    await this.resources().verifyAddResourceModalFileFormVisible()
  }

  @When('the staff uploads the file {string} in the add resource modal')
  async uploadFileInAddResourceModal (fileName: string) {
    await this.resources().uploadAddResourceModalFiles(fileName)
  }

  @When('the staff uploads the files {string} in the add resource modal')
  async uploadFilesInAddResourceModal (fileNames: string) {
    await this.resources().uploadAddResourceModalFiles(
      fileNames.split(',').map(n => n.trim()),
    )
  }

  @Then('the add resource modal resource name input is visible')
  async verifyResourceNameInputVisible () {
    await this.resources().verifyResourceNameInputVisible()
  }

  @Then('the add resource modal resource name input is hidden')
  async verifyResourceNameInputHidden () {
    await this.resources().verifyResourceNameInputHidden()
  }

  @Then('the add resource modal file form is hidden')
  async verifyAddResourceModalFileFormHidden () {
    await this.resources().verifyAddResourceModalFileFormHidden()
  }

  @Then('the add resource modal link form is visible')
  async verifyAddResourceModalLinkFormVisible () {
    await this.resources().verifyAddResourceModalLinkFormVisible()
  }

  @Then('the add resource modal link form is hidden')
  async verifyAddResourceModalLinkFormHidden () {
    await this.resources().verifyAddResourceModalLinkFormHidden()
  }

  @When('the staff selects {string} as the resource type in the add resource modal')
  async selectResourceTypeInAddResourceModal (type: 'file' | 'link') {
    await this.resources().selectAddResourceModalType(type)
  }

  @Then('the summary section is visible')
  async verifySummarySectionVisible () {
    await this.tabs().verifySummarySectionVisible()
  }

  @Then('the activity banner form field is visible')
  async verifyActivityBannerFormFieldVisible () {
    await this.tabs().verifyActivityBannerFormFieldVisible()
  }

  @Then('the reflection parameter is visible')
  async verifyReflectionParameterVisible () {
    await this.tabs().verifyReflectionToggleVisible()
  }

  @Then('the trace association parameter is visible')
  async verifyTraceAssociationParameterVisible () {
    await this.tabs().verifyToggleVisible()
  }

  @Then('the feedback request parameter is visible')
  async verifyFeedbackRequestParameterVisible () {
    await this.tabs().verifyFeedbackCardVisible()
  }

  @When('the staff ensures the feedback request is enabled')
  async ensureFeedbackRequestEnabled () {
    await this.tabs().ensureFeedbackEnabled()
  }

  @When('the staff disables the feedback request')
  async disableFeedbackRequest () {
    await this.tabs().disableFeedback()
  }

  @When('the staff ensures unlimited feedback interactions is disabled')
  async ensureUnlimitedFeedbackInteractionsDisabled () {
    await this.tabs().disableInfinityFeedback()
  }

  @When('the staff enables unlimited feedback interactions')
  async enableUnlimitedFeedbackInteractions () {
    await this.tabs().enableInfinityFeedback()
  }

  @When('the staff disables unlimited feedback interactions')
  async disableUnlimitedFeedbackInteractions () {
    await this.tabs().disableInfinityFeedback()
  }

  @Then('the feedback max iterations input is visible')
  async verifyFeedbackMaxIterationsInputVisible () {
    await this.tabs().verifyFeedbackMaxInputVisible()
  }

  @Then('the feedback max iterations input is hidden')
  async verifyFeedbackMaxIterationsInputHidden () {
    await this.tabs().verifyFeedbackMaxInputHidden()
  }

  @Then('the consign section is collapsed by default')
  async verifyConsignFormFieldCollapsed () {
    await this.tabs().verifyActivityConsignFormFieldCollapsed()
  }

  @Given('the staff sets the activity as national')
  async setActivityNational () {
    await this.tabs().setActivityNational()
  }

  @Then('the publish button is visible and enabled')
  async verifyPublishButtonVisibleAndEnabled () {
    await this.tabs().verifyPublishButtonVisible()
    await this.tabs().verifyPublishButtonEnabled()
  }

  @When('the staff clicks on the publish button')
  async clickPublishButton () {
    await this.tabs().clickPublishButton()
  }

  @Then('the publish confirmation modal is visible')
  async verifyPublishConfirmationModalVisible () {
    await this.tabs().verifyPublishConfirmationModalVisible()
  }

  @Then('the confirm and cancel buttons are visible')
  async verifyConfirmAndCancelButtonsVisible () {
    await this.tabs().verifyPublishConfirmButtonVisible()
    await this.tabs().verifyPublishCancelButtonVisible()
  }

  @When('the staff clicks on the cancel button in the confirmation modal')
  async clickPublishCancelButton () {
    await this.tabs().clickPublishCancelButton()
  }

  @Then('the confirmation modal is closed')
  async verifyPublishConfirmationModalClosed () {
    await this.tabs().verifyPublishConfirmationModalNotVisible()
  }

  @Then('the activity modalities fields are enabled')
  async verifyActivityModalitiesFieldsEnabled () {
    await expect(this.getReflectionParameterToggle()).toBeVisible()
    await expect(
      this.getFirstInteractiveElement(this.getReflectionParameterToggle()),
    ).toBeEnabled()

    await expect(this.getTraceAllowedAssociationsToggle()).toBeVisible()
    await expect(
      this.getFirstInteractiveElement(this.getTraceAllowedAssociationsToggle()),
    ).toBeEnabled()

    await expect(this.getFeedbackParameterToggle()).toBeVisible()
    await expect(
      this.getFirstInteractiveElement(this.getFeedbackParameterToggle()),
    ).toBeEnabled()
  }

  @Then('the activity modalities future disabled information messages are visible')
  async verifyFutureDisabledInformationMessagesVisible () {
    const message = t(
      'staff.activities.views.EditNationalActivityView.informations.willBeDisabled',
    )

    await expect(this.getReflectionParameterToggle()).toContainText(message)
    await expect(this.getTraceAllowedAssociationsToggle()).toContainText(message)
    await expect(this.getFeedbackParameterToggle()).toContainText(message)
  }

  @When('the staff selects the resource {string}')
  async selectResource (resourceLabel: string) {
    await this.resources().selectResource(resourceLabel)
  }

  @Then('the delete resources button is disabled')
  async verifyDeleteResourcesButtonDisabled () {
    await this.resources().verifyDeleteButtonDisabled()
  }

  @Then('the delete resources button is enabled')
  async verifyDeleteResourcesButtonEnabled () {
    await this.resources().verifyDeleteButtonEnabled()
  }

  @When('the staff clicks on the delete resources button')
  async clickDeleteResourcesButton () {
    await this.resources().clickDeleteButton()
  }

  @Then('the delete resources confirmation modal is visible')
  async verifyDeleteResourcesConfirmationModalVisible () {
    await this.resources().verifyConfirmationModalVisible()
  }

  @Then('the delete resources confirmation modal is hidden')
  async verifyDeleteResourcesConfirmationModalHidden () {
    await this.resources().verifyConfirmationModalHidden()
  }

  @Then('the delete resources confirmation modal shows the singular confirmation message')
  async verifySingularConfirmationMessage () {
    await this.resources().verifySingularConfirmationMessage()
  }

  @Then('the delete resources confirmation modal shows the plural confirmation message')
  async verifyPluralConfirmationMessage () {
    await this.resources().verifyPluralConfirmationMessage()
  }

  @Then('the delete resources confirmation modal lists the resource {string}')
  async verifyModalListsResource (resourceLabel: string) {
    await this.resources().verifyModalListsResource(resourceLabel)
  }

  @When('the staff clicks on the cancel button in the delete resources confirmation modal')
  async clickCancelDeleteResources () {
    await this.resources().clickCancelButton()
  }

  @When('the staff confirms the deletion in the delete resources confirmation modal')
  async confirmDeleteResources () {
    await this.resources().clickConfirmButton()
  }

  @Then('the resource {string} is still listed')
  async verifyResourceStillListed (resourceLabel: string) {
    await this.resources().verifyResourceListed(resourceLabel)
  }

  @Then('the resource {string} is no longer listed')
  async verifyResourceNoLongerListed (resourceLabel: string) {
    await this.resources().verifyResourceNotListed(resourceLabel)
  }

  @Then('the staff save the activity')
  async saveActivity () {
    await this.tabs().clickSaveButton()
    await waitForPageLoad(this.page)
  }

  @When('the staff republishes the activity')
  async republishActivity () {
    await this.tabs().clickPublicationTab()
    await this.tabs().verifyPublicationTabActive()

    await this.tabs().setActivityNational()
    await this.tabs().verifyPublishButtonVisible()
    await this.tabs().verifyPublishButtonEnabled()
    await this.tabs().clickPublishButton()

    await this.tabs().verifyPublishConfirmationModalVisible()
    await this.tabs().verifyPublishConfirmButtonVisible()
    await this.tabs().clickPublishConfirmButton()

    await waitForPageLoad(this.page)
  }
}
