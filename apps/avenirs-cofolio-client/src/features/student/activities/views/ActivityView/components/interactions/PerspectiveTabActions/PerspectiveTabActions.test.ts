import type { DeclaredActivityDetailsDTO } from '@avenirs-esr/shared/api/avenir-esr'
import type { VueWrapper } from '@vue/test-utils'
import type { MyPerspectiveTabActionsProps } from '@/features/student/activities/views/ActivityView/components/interactions/PerspectiveTabActions/PerspectiveTabActions.vue'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { EDeclaredActivityStatus, EFeedbackStatus, getFinishUrl, getSubmitForAssessmentUrl } from '@avenirs-esr/shared/api/avenir-esr'
import { mountComponent } from '@avenirs-esr/shared/test-utils/unit'
import { http, HttpResponse } from 'msw'
import { beforeEach, expect, vi } from 'vitest'
import { mockedDeclaredActivityDetails, mockedFinishedDeclaredActivityDetails } from '@/__mocks__/fixtures/student/activities.fixtures'
import { askForFeedbackErrorHandler, finishDeclaredActivityErrorHandler } from '@/__mocks__/msw/handlers/student/activities.handlers'
import { server } from '@/__mocks__/msw/server'
import { FinishDeclaredActivityStub } from '@/features/student/activities/views/ActivityView/components/FinishDeclaredActivity/FinishDeclaredActivity.stub'
import PerspectiveTabActions from '@/features/student/activities/views/ActivityView/components/interactions/PerspectiveTabActions/PerspectiveTabActions.vue'
import { RequestFeedbackStub } from '@/features/student/activities/views/ActivityView/components/interactions/RequestFeedback/RequestFeedback.stub'

const mockAddSuccessMessage = vi.fn()
const mockAddErrorMessage = vi.fn()

vi.mock('@/store', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/store')>()
  return {
    ...actual,
    useToasterStore: () => ({
      addSuccessMessage: mockAddSuccessMessage,
      addErrorMessage: mockAddErrorMessage,
    }),
  }
})

BddTest().given('a perspective tab actions', () => {
  let wrapper: VueWrapper<InstanceType<typeof PerspectiveTabActions>>

  const stubs = {
    FinishDeclaredActivity: FinishDeclaredActivityStub,
    RequestFeedback: RequestFeedbackStub,
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  BddTest().when('the component is mounted', () => {
    const props: MyPerspectiveTabActionsProps = {
      declaredActivityDetails: mockedDeclaredActivityDetails,
    }

    beforeEach(() => {
      wrapper = mountComponent(PerspectiveTabActions, {
        props,
        global: { stubs },
      })
    })

    BddTest().then('it should render the main container', () => {
      expect(wrapper.find('[data-testid="perspective-tab-actions"]').exists()).toBe(true)
    })

    BddTest().then('it should render FinishDeclaredActivity', () => {
      expect(wrapper.findComponent(FinishDeclaredActivityStub).exists()).toBe(true)
    })

    BddTest().then('it should pass the correct props to FinishDeclaredActivity', () => {
      const finishDeclaredActivity = wrapper.findComponent(FinishDeclaredActivityStub)
      expect(finishDeclaredActivity.props('status')).toBe(mockedDeclaredActivityDetails.status)
    })

    BddTest().then('it should render RequestFeedback when status is IN_PROGRESS', () => {
      expect(wrapper.findComponent(RequestFeedbackStub).exists()).toBe(true)
    })

    BddTest().then('it should pass the correct props to RequestFeedback', () => {
      const requestFeedback = wrapper.findComponent(RequestFeedbackStub)
      expect(requestFeedback.props('remainingFeedbacks')).toBeDefined()
    })

    BddTest().then('it should not pass a disabled tooltip to RequestFeedback when feedback can be requested', () => {
      const requestFeedback = wrapper.findComponent(RequestFeedbackStub)
      expect(requestFeedback.props('disabledTooltip')).toBeUndefined()
    })

    BddTest().then('it should not render the actions hint', () => {
      expect(wrapper.find('[data-testid="actions-hint"]').exists()).toBe(false)
    })

    BddTest().and('the user finishes the declared activity successfully', () => {
      beforeEach(() => {
        wrapper.findComponent(FinishDeclaredActivityStub).vm.$emit('finished')
      })

      BddTest().then('it should add a success toaster message', async () => {
        await vi.waitFor(() => {
          expect(mockAddSuccessMessage).toHaveBeenCalledWith({
            timeout: 2000,
            description: 'Votre activité a été soumise avec succès. Vous serez notifié·e lorsque que votre membre du personnel référent vous aura répondu.',
          })
        })
      })

      BddTest().then('it should not add an error toaster message', async () => {
        await vi.waitFor(() => {
          expect(mockAddErrorMessage).not.toHaveBeenCalled()
        })
      })
    })

    BddTest().and('the user requests feedback successfully', () => {
      beforeEach(() => {
        wrapper.findComponent(RequestFeedbackStub).vm.$emit('requestFeedback')
      })

      BddTest().then('it should add a success toaster message', async () => {
        await vi.waitFor(() => {
          expect(mockAddSuccessMessage).toHaveBeenCalledWith({
            timeout: 2000,
            description: 'Votre activité a été soumise avec succès. Vous serez notifié·e lorsque que votre membre du personnel référent vous aura répondu.',
          })
        })
      })
    })
  })

  BddTest().when('the component is mounted with an activity that requires an assessment', () => {
    const submitForAssessmentSpy = vi.fn()
    const finishSpy = vi.fn()

    beforeEach(() => {
      server.use(
        http.put(`*${getSubmitForAssessmentUrl(':declaredActivityId')}`, () => {
          submitForAssessmentSpy()
          return new HttpResponse(null, { status: 200 })
        }),
        http.put(`*${getFinishUrl(':declaredActivityId')}`, () => {
          finishSpy()
          return new HttpResponse(null, { status: 200 })
        }),
      )
      wrapper = mountComponent(PerspectiveTabActions, {
        props: {
          declaredActivityDetails: {
            ...mockedDeclaredActivityDetails,
            activity: { ...mockedDeclaredActivityDetails.activity, assessment: { comment: true } },
          },
        },
        global: { stubs },
      })
    })

    BddTest().then('it should pass assessmentEnabled to FinishDeclaredActivity', () => {
      expect(wrapper.findComponent(FinishDeclaredActivityStub).props('assessmentEnabled')).toBe(true)
    })

    BddTest().and('the user finishes the declared activity', () => {
      beforeEach(() => {
        wrapper.findComponent(FinishDeclaredActivityStub).vm.$emit('finished')
      })

      BddTest().then('it should submit the activity for assessment instead of finishing it', async () => {
        await vi.waitFor(() => {
          expect(submitForAssessmentSpy).toHaveBeenCalledTimes(1)
        })
        expect(finishSpy).not.toHaveBeenCalled()
      })
    })
  })

  BddTest().when('the component is mounted with a finished activity', () => {
    beforeEach(() => {
      wrapper = mountComponent(PerspectiveTabActions, {
        props: { declaredActivityDetails: mockedFinishedDeclaredActivityDetails },
        global: { stubs },
      })
    })

    BddTest().then('it should not render RequestFeedback', () => {
      expect(wrapper.findComponent(RequestFeedbackStub).exists()).toBe(false)
    })

    BddTest().then('it should render the actions hint with finished date', () => {
      expect(wrapper.find('[data-testid="actions-hint"]').exists()).toBe(true)
    })
  })

  BddTest().when('finishing the declared activity fails', () => {
    beforeEach(() => {
      server.use(finishDeclaredActivityErrorHandler)
      wrapper = mountComponent(PerspectiveTabActions, {
        props: { declaredActivityDetails: mockedDeclaredActivityDetails },
        global: { stubs },
      })
    })

    BddTest().and('the user finishes the declared activity', () => {
      beforeEach(() => {
        wrapper.findComponent(FinishDeclaredActivityStub).vm.$emit('finished')
      })

      BddTest().then('it should add an error toaster message', async () => {
        await vi.waitFor(() => {
          expect(mockAddErrorMessage).toHaveBeenCalledWith({
            title: 'Une erreur est survenue lors de la finalisation de l\'activité. Veuillez réessayer plus tard.',
            description: expect.any(String),
          })
        })
      })

      BddTest().then('it should not add a success toaster message', async () => {
        await vi.waitFor(() => {
          expect(mockAddSuccessMessage).not.toHaveBeenCalled()
        })
      })
    })
  })

  BddTest().when('requesting feedback fails', () => {
    beforeEach(() => {
      server.use(askForFeedbackErrorHandler)
      wrapper = mountComponent(PerspectiveTabActions, {
        props: { declaredActivityDetails: mockedDeclaredActivityDetails },
        global: { stubs },
      })
    })

    BddTest().and('the user requests feedback', () => {
      beforeEach(() => {
        wrapper.findComponent(RequestFeedbackStub).vm.$emit('requestFeedback')
      })

      BddTest().then('it should add an error toaster message', async () => {
        await vi.waitFor(() => {
          expect(mockAddErrorMessage).toHaveBeenCalledWith({
            title: expect.any(String),
            description: expect.any(String),
          })
        })
      })
    })
  })

  BddTest().when('the component is mounted with a submitted activity', () => {
    const mockedSubmittedDeclaredActivityDetails: DeclaredActivityDetailsDTO = {
      ...mockedDeclaredActivityDetails,
      status: EDeclaredActivityStatus.SUBMITTED_FOR_FEEDBACK,
    }

    beforeEach(() => {
      wrapper = mountComponent(PerspectiveTabActions, {
        props: { declaredActivityDetails: mockedSubmittedDeclaredActivityDetails },
        global: { stubs },
      })
    })

    BddTest().then('it should render RequestFeedback', () => {
      expect(wrapper.findComponent(RequestFeedbackStub).exists()).toBe(true)
    })

    BddTest().then('it should render the actions hint', () => {
      expect(wrapper.find('[data-testid="actions-hint"]').exists()).toBe(true)
    })
  })

  BddTest().when('the component is mounted with a submitted activity and a NEW feedback', () => {
    const mockedSubmittedWithNewFeedback: DeclaredActivityDetailsDTO = {
      ...mockedDeclaredActivityDetails,
      status: EDeclaredActivityStatus.SUBMITTED_FOR_FEEDBACK,
      feedbacks: [{
        id: 'feedback-1',
        status: EFeedbackStatus.NEW,
        createdAt: '2024-01-15T10:00:00Z',
        updatedAt: '2024-01-16T10:00:00Z',
        staff: { id: 'staff-1', firstName: 'Staff', lastName: 'User', email: 'staff@test.com' },
        student: { id: 'student-1', firstName: 'Lucas', lastName: 'Tessier', email: 'lucas@test.com' },
      }],
    }

    beforeEach(() => {
      wrapper = mountComponent(PerspectiveTabActions, {
        props: { declaredActivityDetails: mockedSubmittedWithNewFeedback },
        global: { stubs },
      })
    })

    BddTest().then('it should render the actions hint with updatable-feedback type', () => {
      const hint = wrapper.find('[data-testid="actions-hint"]')
      expect(hint.exists()).toBe(true)
      expect(hint.attributes('data-type')).toBe('updatable-feedback')
    })

    BddTest().then('it should pass disabled false to RequestFeedback', () => {
      const requestFeedback = wrapper.findComponent(RequestFeedbackStub)
      expect(requestFeedback.props('disabled')).toBe(false)
    })
  })

  BddTest().when('the component is mounted with a submitted activity and an IN_PROCESS feedback', () => {
    const mockedSubmittedWithInProcessFeedback: DeclaredActivityDetailsDTO = {
      ...mockedDeclaredActivityDetails,
      status: EDeclaredActivityStatus.SUBMITTED_FOR_FEEDBACK,
      feedbacks: [{
        id: 'feedback-1',
        status: EFeedbackStatus.IN_PROCESS,
        createdAt: '2024-01-15T10:00:00Z',
        updatedAt: '2024-01-16T10:00:00Z',
        staff: { id: 'staff-1', firstName: 'Staff', lastName: 'User', email: 'staff@test.com' },
        student: { id: 'student-1', firstName: 'Lucas', lastName: 'Tessier', email: 'lucas@test.com' },
      }],
    }

    beforeEach(() => {
      wrapper = mountComponent(PerspectiveTabActions, {
        props: { declaredActivityDetails: mockedSubmittedWithInProcessFeedback },
        global: { stubs },
      })
    })

    BddTest().then('it should render RequestFeedback', () => {
      expect(wrapper.findComponent(RequestFeedbackStub).exists()).toBe(true)
    })

    BddTest().then('it should pass disabled true to RequestFeedback', () => {
      const requestFeedback = wrapper.findComponent(RequestFeedbackStub)
      expect(requestFeedback.props('disabled')).toBe(true)
    })

    BddTest().then('it should pass the IN_PROCESS feedback status to RequestFeedback', () => {
      const requestFeedback = wrapper.findComponent(RequestFeedbackStub)
      expect(requestFeedback.props('feedbackStatus')).toBe(EFeedbackStatus.IN_PROCESS)
    })
  })

  BddTest().when('the component is mounted with no remaining feedback request', () => {
    const mockedWithoutRemainingFeedback: DeclaredActivityDetailsDTO = {
      ...mockedDeclaredActivityDetails,
      activity: {
        ...mockedDeclaredActivityDetails.activity,
        feedbackAllowedIterations: 1,
      },
      feedbacks: [{
        id: 'feedback-1',
        status: EFeedbackStatus.SUBMITTED,
        createdAt: '2024-01-15T10:00:00Z',
        updatedAt: '2024-01-16T10:00:00Z',
        staff: { id: 'staff-1', firstName: 'Staff', lastName: 'User', email: 'staff@test.com' },
        student: { id: 'student-1', firstName: 'Lucas', lastName: 'Tessier', email: 'lucas@test.com' },
      }],
    }

    beforeEach(() => {
      wrapper = mountComponent(PerspectiveTabActions, {
        props: { declaredActivityDetails: mockedWithoutRemainingFeedback },
        global: { stubs },
      })
    })

    BddTest().then('it should pass disabled true to RequestFeedback', () => {
      const requestFeedback = wrapper.findComponent(RequestFeedbackStub)
      expect(requestFeedback.props('disabled')).toBe(true)
    })

    BddTest().then('it should pass the maximum feedback disabled tooltip to RequestFeedback', () => {
      const requestFeedback = wrapper.findComponent(RequestFeedbackStub)
      expect(requestFeedback.props('disabledTooltip')).toBe('Vous avez atteint le nombre maximum de demandes de feedback pour cette activité')
    })
  })

  BddTest().when('the component is mounted with an activity that allows no feedback', () => {
    const mockedWithoutFeedbackAllowed: DeclaredActivityDetailsDTO = {
      ...mockedDeclaredActivityDetails,
      status: EDeclaredActivityStatus.IN_PROGRESS,
      activity: {
        ...mockedDeclaredActivityDetails.activity,
        feedbackAllowedIterations: 0,
      },
      feedbacks: [],
    }

    beforeEach(() => {
      wrapper = mountComponent(PerspectiveTabActions, {
        props: { declaredActivityDetails: mockedWithoutFeedbackAllowed },
        global: { stubs },
      })
    })

    BddTest().then('it should not render RequestFeedback', () => {
      expect(wrapper.findComponent(RequestFeedbackStub).exists()).toBe(false)
    })

    BddTest().then('it should render the actions hint with no-feedback type', () => {
      const hint = wrapper.find('[data-testid="actions-hint"]')
      expect(hint.exists()).toBe(true)
      expect(hint.attributes('data-type')).toBe('no-feedback')
      expect(hint.text()).toContain('Aucun feedback n\'est paramétré pour cette activité')
    })
  })
})
