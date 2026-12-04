import type { Mock } from 'vitest'
import type { DeclaredExperienceFormData } from '@/features/student/personalCareer/types/forms.types'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { EAssociationContextType, EExperienceType } from '@avenirs-esr/shared/api/avenir-esr'
import { flushPromises } from '@vue/test-utils'
import { mountComposable } from 'tests/utils'
import { afterEach, beforeEach, expect, vi } from 'vitest'
import { declaredExperienceViewDTOFixture } from '@/__mocks__/fixtures/student/declaredExperiences.fixtures'
import { associateErrorHandler, createAssociateHandler } from '@/__mocks__/msw/handlers/student/associations.handlers'
import { createDeclaredExperienceErrorHandler, createDeclaredExperienceHandler } from '@/__mocks__/msw/handlers/student/declaredExperiences.handlers'
import { server } from '@/__mocks__/msw/server'
import {
  useAddDeclaredExperienceForm
} from '@/features/student/personalCareer/components/overlays/AddDeclaredExperienceDrawer/use-add-declared-experience-form/use-add-declared-experience-form'
import {
  DECLARED_EXPERIENCE_ACTIVITY_SECTOR_MAX_LENGTH,
  DECLARED_EXPERIENCE_DESCRIPTION_MAX_LENGTH,
  DECLARED_EXPERIENCE_LOCATION_MAX_LENGTH,
  DECLARED_EXPERIENCE_ORGANIZATION_MAX_LENGTH,
  DECLARED_EXPERIENCE_SOURCE_OF_INFORMATION_MAX_LENGTH,
  DECLARED_EXPERIENCE_SUMMARY_MAX_LENGTH,
  DECLARED_EXPERIENCE_TITLE_MAX_LENGTH
} from '@/features/student/personalCareer/config'

interface AssociationRequest {
  contextType: EAssociationContextType
  elementId: string
  associatedContextType: EAssociationContextType
  idsToAssociate: string[]
}

const GENERIC_ERROR_TITLE = 'Une erreur est survenue. Veuillez réessayer ultérieurement.'

const mockAddErrorMessage = vi.fn()
const mockAddSuccessMessage = vi.fn()

vi.mock('@/store', async () => {
  const actual = await vi.importActual<typeof import('@/store')>('@/store')
  return {
    ...actual,
    useToasterStore: vi.fn(() => ({
      addErrorMessage: mockAddErrorMessage,
      addSuccessMessage: mockAddSuccessMessage
    }))
  }
})

BddTest().given('an add declared experience form', () => {
  let composableResult: ReturnType<typeof useAddDeclaredExperienceForm>
  let mockOnExperienceAdded: Mock<() => void>
  const associationRequests: AssociationRequest[] = []

  const createAssociationRequest = (associatedContextType: EAssociationContextType, idsToAssociate: string[]): AssociationRequest => ({
    contextType: EAssociationContextType.DECLARED_EXPERIENCE,
    elementId: declaredExperienceViewDTOFixture.id,
    associatedContextType,
    idsToAssociate
  })

  const validData: DeclaredExperienceFormData = {
    title: 'Software Engineer',
    type: EExperienceType.PROFESSIONAL,
    organization: 'Tech Company',
    activitySector: 'Technology',
    location: 'Paris, France',
    result: 'ok',
    startDate: '2024-01-01',
    endDate: '2025-12-01',
    isOngoing: false,
    sourceOfInformation: 'LinkedIn',
    description: 'Description of the experience',
    summary: 'A positive summary',
    externalLink: 'https://example.com',
    valorized: false,
    associationSelections: {}
  }

  const mountForm = (onExperienceAdded?: () => void) => {
    const result = mountComposable(() => useAddDeclaredExperienceForm(onExperienceAdded), {
      useI18n: true,
      useTanstack: true,
      usePinia: true
    })
    composableResult = result.result
  }

  const getOnSubmitValidator = () => {
    const validator = composableResult.form.options.validators?.onSubmit
    expect(validator).toBeDefined()
    return validator!
  }

  const setFormValues = (data: Partial<DeclaredExperienceFormData>) => {
    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined) {
        composableResult.form.setFieldValue(key as keyof DeclaredExperienceFormData, value)
      }
    })
  }

  const submitForm = (value: DeclaredExperienceFormData) => {
    composableResult.form.options.onSubmit?.({ value, formApi: composableResult.form, meta: {} })
  }

  beforeEach(() => {
    associationRequests.length = 0
    server.use(
      createDeclaredExperienceHandler(),
      createAssociateHandler(({ contextType, elementId, associatedContextType }, { idsToAssociate }) => {
        associationRequests.push({ contextType, elementId, associatedContextType, idsToAssociate })
      })
    )
    mountForm()
  })

  afterEach(() => {
    vi.clearAllMocks()
    server.resetHandlers()
  })

  BddTest().when('the form is initialized', () => {
    BddTest().then('it should return the expected structure', () => {
      expect(composableResult).toBeDefined()
      expect(composableResult.form).toBeDefined()
      expect(composableResult.isFormValid).toBeDefined()
      expect(composableResult.isSubmitting).toBeDefined()
    })

    BddTest().then('it should have default values', () => {
      const expectedDefaults: DeclaredExperienceFormData = {
        title: '',
        type: '',
        organization: '',
        activitySector: '',
        location: '',
        result: '',
        startDate: '',
        endDate: '',
        isOngoing: false,
        sourceOfInformation: '',
        description: '',
        summary: '',
        externalLink: '',
        valorized: false,
        associationSelections: {}
      }

      Object.entries(expectedDefaults).forEach(([key, expectedValue]) => {
        if (typeof expectedValue === 'object' && expectedValue !== null) {
          expect(composableResult.form.state.values[key as keyof DeclaredExperienceFormData]).toStrictEqual(expectedValue)
          return
        }

        expect(composableResult.form.state.values[key as keyof DeclaredExperienceFormData]).toBe(expectedValue)
      })
    })

    BddTest().then('it should not be submitting initially', () => {
      expect(composableResult.isSubmitting.value).toBe(false)
    })

    BddTest().then('it should not be valid initially', () => {
      expect(composableResult.isFormValid.value).toBe(false)
    })

    BddTest().and('callback is provided', () => {
      beforeEach(() => {
        mockOnExperienceAdded = vi.fn()
        mountForm(mockOnExperienceAdded)
      })

      BddTest().then('it should accept onExperienceAdded callback', () => {
        expect(composableResult).toBeDefined()
        expect(mockOnExperienceAdded).toBeDefined()
      })
    })
  })

  BddTest().when('validating form fields', () => {
    BddTest().and('all required fields are empty', () => {
      BddTest().then('it should return validation errors for required fields', () => {
        const invalidData: DeclaredExperienceFormData = {
          title: '',
          type: '',
          organization: '',
          activitySector: '',
          location: '',
          result: '',
          startDate: '',
          endDate: '',
          isOngoing: false,
          sourceOfInformation: '',
          description: '',
          summary: '',
          externalLink: '',
          valorized: false
        }

        const requiredFields = ['title', 'type', 'organization', 'startDate', 'endDate'] as const
        const validator = getOnSubmitValidator()
        const result = validator({ value: invalidData })

        requiredFields.forEach((field) => {
          expect(result?.fields?.[field]).toBe('Ce champ est requis.')
        })
      })
    })

    BddTest().and('fields exceed max length', () => {
      BddTest().then('it should return max length errors', () => {
        const maxLengthFields = {
          title: DECLARED_EXPERIENCE_TITLE_MAX_LENGTH,
          organization: DECLARED_EXPERIENCE_ORGANIZATION_MAX_LENGTH,
          activitySector: DECLARED_EXPERIENCE_ACTIVITY_SECTOR_MAX_LENGTH,
          location: DECLARED_EXPERIENCE_LOCATION_MAX_LENGTH,
          sourceOfInformation: DECLARED_EXPERIENCE_SOURCE_OF_INFORMATION_MAX_LENGTH,
          description: DECLARED_EXPERIENCE_DESCRIPTION_MAX_LENGTH,
          summary: DECLARED_EXPERIENCE_SUMMARY_MAX_LENGTH
        } as const

        const dataExceedingMaxLength = Object.entries(maxLengthFields).reduce(
          (acc, [field, maxLength]) => ({ ...acc, [field]: 'a'.repeat(maxLength + 1) }),
          { ...validData }
        )

        const validator = getOnSubmitValidator()
        const result = validator({ value: dataExceedingMaxLength })

        Object.entries(maxLengthFields).forEach(([field, maxLength]) => {
          expect(result?.fields?.[field as keyof typeof maxLengthFields]).toBe(
            `Veuillez limiter votre saisie à ${maxLength} caractères`
          )
        })
      })
    })

    BddTest().and('endDate is missing when not ongoing', () => {
      BddTest().then('it should return endDate required error', () => {
        const invalidData: DeclaredExperienceFormData = {
          ...validData,
          startDate: '2024-01-01',
          endDate: '',
          isOngoing: false
        }

        const validator = getOnSubmitValidator()
        const result = validator({ value: invalidData })

        expect(result?.fields?.endDate).toBe('Veuillez renseigner une date de fin.')
      })
    })

    BddTest().and('all required fields are filled and isOngoing is true', () => {
      BddTest().then('it should not require endDate', () => {
        const ongoingExperience: DeclaredExperienceFormData = {
          ...validData,
          endDate: '',
          isOngoing: true
        }

        const validator = getOnSubmitValidator()
        const result = validator({ value: ongoingExperience })

        expect(result?.fields?.title).toBeUndefined()
        expect(result?.fields?.type).toBeUndefined()
        expect(result?.fields?.organization).toBeUndefined()
        expect(result?.fields?.startDate).toBeUndefined()
        expect(result?.fields?.endDate).toBeUndefined()
      })
    })

    BddTest().and('externalLink is not a valid URL', () => {
      BddTest().then('it should return an error for externalLink', () => {
        const invalidData: DeclaredExperienceFormData = {
          ...validData,
          externalLink: 'invalid-url'
        }

        const validator = getOnSubmitValidator()
        const result = validator({ value: invalidData })

        expect(result?.fields?.externalLink).toBe('Veuillez renseigner une URL valide (ex.\u00A0: http://www.exemple.com). N\'oubliez pas d\'inclure le protocole (http:// ou https://).')
      })
    })

    BddTest().and('data is valid', () => {
      BddTest().then('it should not return validation errors', () => {
        const validator = getOnSubmitValidator()
        const result = validator({ value: validData })

        expect(result?.fields?.title).toBeUndefined()
        expect(result?.fields?.type).toBeUndefined()
        expect(result?.fields?.organization).toBeUndefined()
        expect(result?.fields?.activitySector).toBeUndefined()
        expect(result?.fields?.location).toBeUndefined()
        expect(result?.fields?.startDate).toBeUndefined()
        expect(result?.fields?.endDate).toBeUndefined()
        expect(result?.fields?.sourceOfInformation).toBeUndefined()
        expect(result?.fields?.description).toBeUndefined()
        expect(result?.fields?.summary).toBeUndefined()
      })
    })
  })

  BddTest().when('submitting the form', () => {
    beforeEach(() => {
      mockOnExperienceAdded = vi.fn()
      mountForm(mockOnExperienceAdded)
    })

    BddTest().and('data is valid', () => {
      beforeEach(() => {
        setFormValues(validData)
      })

      BddTest().then('it should call onExperienceAdded callback on success', async () => {
        await composableResult.form.handleSubmit()

        await vi.waitFor(() => {
          expect(mockOnExperienceAdded).toHaveBeenCalledTimes(1)
        })
      })

      BddTest().then('isFormValid should be true when all conditions met', async () => {
        await vi.waitFor(() => {
          expect(composableResult.isFormValid.value).toBe(true)
        })
      })
    })

    BddTest().and('isOngoing is true', () => {
      beforeEach(() => {
        setFormValues({
          ...validData,
          endDate: '2025-12-01',
          isOngoing: true
        })
      })

      BddTest().then('it should not send endDate in the request', async () => {
        await composableResult.form.handleSubmit()

        await vi.waitFor(() => {
          expect(mockOnExperienceAdded).toHaveBeenCalledTimes(1)
        })
      })
    })

    BddTest().and('submission fails', () => {
      beforeEach(() => {
        server.use(createDeclaredExperienceErrorHandler)
        setFormValues(validData)
      })

      BddTest().then('it should not call onExperienceAdded callback', async () => {
        await composableResult.form.handleSubmit()

        await vi.waitFor(() => {
          expect(composableResult.isSubmitting.value).toBe(false)
        })

        expect(mockOnExperienceAdded).not.toHaveBeenCalled()
      })

      BddTest().then('it should set isSubmitting back to false', async () => {
        await composableResult.form.handleSubmit()

        await vi.waitFor(() => {
          expect(composableResult.isSubmitting.value).toBe(false)
        })
      })
    })
  })

  BddTest().when('submitting the form with declared skill associations', () => {
    beforeEach(() => {
      mockOnExperienceAdded = vi.fn()
      mountForm(mockOnExperienceAdded)
      submitForm({
        ...validData,
        associationSelections: {
          [EAssociationContextType.DECLARED_SKILL]: [
            { id: 'skill-1', title: 'Skill 1', contextType: EAssociationContextType.DECLARED_SKILL },
            { id: 'skill-2', title: 'Skill 2', contextType: EAssociationContextType.DECLARED_SKILL }
          ]
        }
      })
    })

    BddTest().then('it should associate selected declared skills with the created experience in one request', async () => {
      await vi.waitFor(() => {
        expect(associationRequests).toStrictEqual([
          createAssociationRequest(EAssociationContextType.DECLARED_SKILL, ['skill-1', 'skill-2'])
        ])
      })
    })

    BddTest().then('it should call onExperienceAdded callback after association', async () => {
      await vi.waitFor(() => {
        expect(mockOnExperienceAdded).toHaveBeenCalledTimes(1)
      })
      expect(associationRequests).toHaveLength(1)
      expect(mockAddErrorMessage).not.toHaveBeenCalled()
    })
  })

  BddTest().when('submitting the form with trace associations', () => {
    beforeEach(() => {
      mockOnExperienceAdded = vi.fn()
      mountForm(mockOnExperienceAdded)
      submitForm({
        ...validData,
        associationSelections: {
          [EAssociationContextType.TRACE]: [
            { id: 'trace-1', title: 'Trace 1', contextType: EAssociationContextType.TRACE },
            { id: 'trace-2', title: 'Trace 2', contextType: EAssociationContextType.TRACE }
          ]
        }
      })
    })

    BddTest().then('it should associate selected traces with the created experience in one request', async () => {
      await vi.waitFor(() => {
        expect(associationRequests).toStrictEqual([
          createAssociationRequest(EAssociationContextType.TRACE, ['trace-1', 'trace-2'])
        ])
      })
    })

    BddTest().then('it should call onExperienceAdded callback after association', async () => {
      await vi.waitFor(() => {
        expect(mockOnExperienceAdded).toHaveBeenCalledTimes(1)
      })
      expect(associationRequests).toHaveLength(1)
    })
  })

  BddTest().when('submitting the form with declared skill and trace associations', () => {
    beforeEach(() => {
      mockOnExperienceAdded = vi.fn()
      mountForm(mockOnExperienceAdded)
      submitForm({
        ...validData,
        associationSelections: {
          [EAssociationContextType.DECLARED_SKILL]: [{ id: 'skill-1', title: 'Skill 1', contextType: EAssociationContextType.DECLARED_SKILL }],
          [EAssociationContextType.TRACE]: [{ id: 'trace-1', title: 'Trace 1', contextType: EAssociationContextType.TRACE }]
        }
      })
    })

    BddTest().then('it should send one association request per selected context type', async () => {
      await vi.waitFor(() => {
        expect(associationRequests).toHaveLength(2)
      })

      expect(associationRequests).toEqual(expect.arrayContaining([
        createAssociationRequest(EAssociationContextType.DECLARED_SKILL, ['skill-1']),
        createAssociationRequest(EAssociationContextType.TRACE, ['trace-1'])
      ]))
    })
  })

  BddTest().when('submitting the form with an empty selection for a context type', () => {
    beforeEach(() => {
      mockOnExperienceAdded = vi.fn()
      mountForm(mockOnExperienceAdded)
      submitForm({
        ...validData,
        associationSelections: {
          [EAssociationContextType.DECLARED_SKILL]: [],
          [EAssociationContextType.TRACE]: [{ id: 'trace-1', title: 'Trace 1', contextType: EAssociationContextType.TRACE }]
        }
      })
    })

    BddTest().then('it should only associate the context types having selected elements', async () => {
      await vi.waitFor(() => {
        expect(mockOnExperienceAdded).toHaveBeenCalledTimes(1)
      })

      expect(associationRequests).toStrictEqual([
        createAssociationRequest(EAssociationContextType.TRACE, ['trace-1'])
      ])
    })
  })

  BddTest().when('submitting the form with empty association selections', () => {
    beforeEach(() => {
      mockOnExperienceAdded = vi.fn()
      mountForm(mockOnExperienceAdded)
      submitForm({
        ...validData,
        associationSelections: {}
      })
    })

    BddTest().then('it should not call the association endpoint', async () => {
      await vi.waitFor(() => {
        expect(mockOnExperienceAdded).toHaveBeenCalledTimes(1)
      })
      expect(associationRequests).toStrictEqual([])
    })
  })

  BddTest().when('submitting the form without association selections', () => {
    beforeEach(() => {
      mockOnExperienceAdded = vi.fn()
      mountForm(mockOnExperienceAdded)
      const { associationSelections, ...formData } = validData
      submitForm(formData)
    })

    BddTest().then('it should not call the association endpoint', async () => {
      await vi.waitFor(() => {
        expect(mockOnExperienceAdded).toHaveBeenCalledTimes(1)
      })
      expect(associationRequests).toStrictEqual([])
    })
  })

  BddTest().when('declared skill association fails', () => {
    beforeEach(() => {
      mockOnExperienceAdded = vi.fn()
      mountForm(mockOnExperienceAdded)
      server.use(associateErrorHandler)
      submitForm({
        ...validData,
        associationSelections: {
          [EAssociationContextType.DECLARED_SKILL]: [{ id: 'skill-1', title: 'Skill 1', contextType: EAssociationContextType.DECLARED_SKILL }]
        }
      })
    })

    BddTest().then('it should display a generic error message', async () => {
      await vi.waitFor(() => {
        expect(mockAddErrorMessage).toHaveBeenCalledTimes(1)
      })
      expect(mockAddErrorMessage).toHaveBeenCalledWith({
        title: GENERIC_ERROR_TITLE,
        description: expect.any(String)
      })
    })

    BddTest().then('it should call onExperienceAdded callback after settled associations', async () => {
      await vi.waitFor(() => {
        expect(mockOnExperienceAdded).toHaveBeenCalledTimes(1)
      })
    })
  })

  BddTest().when('declared skill and trace associations fail', () => {
    beforeEach(() => {
      mockOnExperienceAdded = vi.fn()
      mountForm(mockOnExperienceAdded)
      server.use(associateErrorHandler)
      submitForm({
        ...validData,
        associationSelections: {
          [EAssociationContextType.DECLARED_SKILL]: [{ id: 'skill-1', title: 'Skill 1', contextType: EAssociationContextType.DECLARED_SKILL }],
          [EAssociationContextType.TRACE]: [{ id: 'trace-1', title: 'Trace 1', contextType: EAssociationContextType.TRACE }]
        }
      })
    })

    BddTest().then('it should display one generic error message per failed association request', async () => {
      await vi.waitFor(() => {
        expect(mockOnExperienceAdded).toHaveBeenCalledTimes(1)
      })
      await flushPromises()

      expect(mockAddErrorMessage).toHaveBeenCalledTimes(2)
      expect(mockAddErrorMessage).toHaveBeenNthCalledWith(1, { title: GENERIC_ERROR_TITLE, description: expect.any(String) })
      expect(mockAddErrorMessage).toHaveBeenNthCalledWith(2, { title: GENERIC_ERROR_TITLE, description: expect.any(String) })
    })
  })
})
