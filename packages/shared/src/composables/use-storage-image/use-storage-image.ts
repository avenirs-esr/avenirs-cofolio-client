import type { MaybeRefOrGetter } from 'vue'
import { useGetDefaultCoverPicture, useGetDefaultProfilePicture, useGetResourceByFileId, useGetResourceByFileId1 } from '@avenirs-esr/shared/api/avenir-esr'
import { computed, onBeforeUnmount, ref, toValue, watch } from 'vue'

/**
 * Récupère une image du storage et l'expose sous forme d'URL d'objet (blob).
 * Si aucun `fileId` n'est fourni, l'image par défaut correspondant à `defaultPicture` est utilisée.
 * Si `defaultPicture` est défini sur `'none'`, aucune image par défaut n'est utilisée.
 * L'URL d'objet précédente est révoquée à chaque changement et au démontage du composant.
 *
 * @param fileId - Identifiant du fichier (valeur, ref ou getter).
 * @param defaultPicture - Type d'image par défaut à charger quand `fileId` est absent.
 * @param scope - Portée de l'image à charger
 * @returns `url` : URL d'objet de l'image, `undefined` tant qu'aucune image n'est disponible.
 */
export function useStorageImage (
  fileId: MaybeRefOrGetter<string | undefined>,
  defaultPicture: 'profile' | 'cover' | 'none' = 'none',
  scope: 'public' | 'back-office' = 'public'
) {
  const hasFile = computed(() => !!toValue(fileId))
  const isDefaultEnabled = (kind: 'profile' | 'cover') => computed(() => !hasFile.value && defaultPicture === kind)

  const { data: publicFile } = useGetResourceByFileId(
    () => toValue(fileId) ?? '',
    { query: { enabled: computed(() => hasFile.value && scope === 'public') } },
  )
  const { data: backOfficeFile } = useGetResourceByFileId1(
    () => toValue(fileId) ?? '',
    { query: { enabled: computed(() => hasFile.value && scope === 'back-office') } },
  )

  const file = computed(() => scope === 'back-office' ? backOfficeFile.value : publicFile.value)

  const { data: defaultProfile } = useGetDefaultProfilePicture({ query: { enabled: isDefaultEnabled('profile') } })
  const { data: defaultCover } = useGetDefaultCoverPicture({ query: { enabled: isDefaultEnabled('cover') } })

  const blob = computed(() => {
    if (file.value) {
      return file.value
    }

    switch (defaultPicture) {
      case 'profile':
        return defaultProfile.value
      case 'cover':
        return defaultCover.value
      default:
        return undefined
    }
  })

  const url = ref<string>()

  const revoke = () => url.value && URL.revokeObjectURL(url.value)

  watch(blob, (newBlob) => {
    revoke()
    url.value = newBlob ? URL.createObjectURL(newBlob) : undefined
  }, { immediate: true })

  onBeforeUnmount(revoke)

  return { url }
}
