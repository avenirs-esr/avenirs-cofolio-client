export const DeleteDeclaredExperiencesModalStub = defineComponent({
  name: 'DeleteDeclaredExperiencesModal',
  props: {
    opened: {
      type: Boolean,
      default: false,
    },
    totalCount: {
      type: Number,
      required: true,
    },
  },
  emits: ['confirm', 'close'],
  template: '<div class="delete-declared-experiences-modal-stub">Delete Declared Experiences Modal</div>',
})
