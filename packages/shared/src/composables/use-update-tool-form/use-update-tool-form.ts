import type { ToolDTO } from '#shared/api/avenir-esr'
import type { BaseApiException } from '#shared/exceptions'
import type { MaybeRefOrGetter } from 'vue'
import {
  invalidateGetLocalTool,
  invalidateGetLocalTools,
  invalidateGetNationalTool,
  invalidateGetNationalTools,
  useDeleteLocalToolBanner,
  useDeleteNationalToolBanner,
  useUpdateLocalTool,
  useUpdateNationalTool,
  useUploadLocalToolBanner,
  useUploadNationalToolBanner,
} from '#shared/api/avenir-esr'
import { useApiErrors } from '#shared/composables/use-api-errors/use-api-errors'
import { useToolFormValidators } from '#shared/composables/use-tool-form-validators/use-tool-form-validators'
import { useToasterStore } from '#shared/stores/toaster/toaster'
import { ToolFormDataBannerAction } from '#shared/types/forms.types'
import { useForm } from '@tanstack/vue-form'
import { useQueryClient } from '@tanstack/vue-query'
import { whenever } from '@vueuse/core'
import { ref, toValue } from 'vue'
import { useI18n } from 'vue-i18n'

export interface UpdateToolFormData {
  name: string
  bannerAction: ToolFormDataBannerAction
  description: string
  url: string
}

export interface UseUpdateToolFormOptions {
  id: MaybeRefOrGetter<string | undefined>
  isNational: MaybeRefOrGetter<boolean>
  tool: MaybeRefOrGetter<ToolDTO | undefined>
  onToolUpdated?: () => void
}

export function useUpdateToolForm ({ id, isNational, onToolUpdated, tool }: UseUpdateToolFormOptions) {
  const { t } = useI18n()
  const { getErrorMessage } = useApiErrors()
  const { addErrorMessage, addSuccessMessage, addWarningMessage } = useToasterStore()
  const queryClient = useQueryClient()
  const validators = useToolFormValidators()

  const i18nKey = 'global.composables.useUpdateToolForm'

  const bannerFile = ref<File | null>(null)

  function onError (error: BaseApiException) {
    addErrorMessage({
      title: t(`${i18nKey}.errors.update`),
      description: getErrorMessage(error),
    })
  }

  const { mutateAsync: updateNationalTool } = useUpdateNationalTool({
    mutation: {
      onError
    }
  })

  const { mutateAsync: updateLocalTool } = useUpdateLocalTool({
    mutation: {
      onError
    }
  })

  const { mutateAsync: uploadNationalToolBanner } = useUploadNationalToolBanner()

  const { mutateAsync: uploadLocalToolBanner } = useUploadLocalToolBanner()

  const { mutateAsync: deleteNationalToolBanner }
    = useDeleteNationalToolBanner()

  const { mutateAsync: deleteLocalToolBanner } = useDeleteLocalToolBanner()

  function uploadToolBanner (toolId: string, file: File) {
    const data = { file }

    return toValue(isNational)
      ? uploadNationalToolBanner({ toolId, data })
      : uploadLocalToolBanner({ toolId, data })
  }

  function getDefaultValues (): UpdateToolFormData {
    const currentTool = toValue(tool)

    return {
      name: currentTool?.name ?? '',
      bannerAction: ToolFormDataBannerAction.NONE,
      description: currentTool?.description ?? '',
      url: currentTool?.url ?? '',
    }
  }

  const form = useForm({
    defaultValues: getDefaultValues(),
    validators: {
      onChange: ({ value, formApi }) => {
        const isTouched = (field: keyof UpdateToolFormData) => formApi.getFieldMeta(field)?.isTouched ?? true

        return {
          fields: {
            name: isTouched('name') ? validators.validateName(value.name) : undefined,
            description: isTouched('description') ? validators.validateDescription(value.description) : undefined,
            url: isTouched('url') ? validators.validateUrl(value.url) : undefined,
          }
        }
      },
      onBlur: ({ formApi }) => {
        formApi.validate('change')
      },
    },
    onSubmit: ({ value }) => updateTool(value),
  })

  const isFormValid = form.useStore(state => state.isValid && !state.isValidating && state.isDirty)
  const isSubmitting = form.useStore(state => state.isSubmitting)

  async function updateTool ({ name, bannerAction, description, url }: UpdateToolFormData) {
    let tool: ToolDTO | undefined

    const toolId = toValue(id)

    if (!toolId) {
      return
    }

    const data = {
      name: name?.trim(),
      description: description?.trim(),
      url: url?.trim(),
    }

    const isNationalTool = toValue(isNational)

    if (isNationalTool) {
      tool = await updateNationalTool({ toolId, data }).catch(() => undefined)
    }
    else {
      tool = await updateLocalTool({ toolId, data }).catch(() => undefined)
    }

    if (!tool) {
      return
    }

    let isBannerUploaded = true

    if (bannerAction === ToolFormDataBannerAction.UPDATE && bannerFile.value) {
      isBannerUploaded = await uploadToolBanner(tool.id, bannerFile.value)
        .then(() => true)
        .catch(() => false)
    }
    else if (bannerAction === ToolFormDataBannerAction.DELETE) {
      isBannerUploaded = await (isNationalTool
        ? deleteNationalToolBanner({ toolId })
        : deleteLocalToolBanner({ toolId })
      ).then(() => true).catch(() => false)
    }

    await Promise.all([
      isNationalTool ? invalidateGetNationalTools(queryClient) : invalidateGetLocalTools(queryClient),
      isNationalTool ? invalidateGetNationalTool(queryClient, tool.id) : invalidateGetLocalTool(queryClient, tool.id)
    ])

    if (isBannerUploaded) {
      addSuccessMessage({
        timeout: 2000,
        description: t(`${i18nKey}.success`),
      })
    }
    else {
      addWarningMessage({
        title: t(`${i18nKey}.partialSuccess.title`),
        description: t(`${i18nKey}.partialSuccess.description`),
      })
    }

    bannerFile.value = null

    form.reset({
      name: data.name,
      bannerAction: ToolFormDataBannerAction.NONE,
      description: data.description,
      url: data.url,
    })
    onToolUpdated?.()
  }

  whenever(
    () => toValue(tool),
    () => form.reset(getDefaultValues()),
    { immediate: true }
  )

  return {
    form,
    bannerFile,
    isFormValid,
    isSubmitting,
  }
}

export type UpdateToolForm = ReturnType<typeof useUpdateToolForm>['form']
