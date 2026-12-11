export const AssociatedElementSummaryCardStub = defineComponent({
  name: 'AssociatedElementSummaryCard',
  template: '<div data-testid="associated-element-summary-card-stub"><slot /></div>',
  props: {
    activityTitle: {
      type: String,
      required: true,
    },
    associations: {
      type: Object,
      required: true,
    },
    subActivities: {
      type: Array,
      required: true,
    },
  },
})
