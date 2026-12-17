import type { VueWrapper } from '@vue/test-utils'
import type { ActivityTargetCompactCardProps } from '@/features/staff/activities/components/cards/ActivityTargetCompactCard/ActivityTargetCompactCard.vue'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { EGroupType } from '@avenirs-esr/shared/api/avenir-esr'
import { mount } from '@vue/test-utils'
import { beforeEach, expect } from 'vitest'
import ActivityTargetCompactCard from '@/features/staff/activities/components/cards/ActivityTargetCompactCard/ActivityTargetCompactCard.vue'

const TYPE_TEST_ID = 'activity-target-compact-card-type'
const TITLE_TEST_ID = 'activity-target-compact-card-title'

BddTest().given('an ActivityTargetCompactCard component', () => {
  let wrapper: VueWrapper<InstanceType<typeof ActivityTargetCompactCard>>

  const mountWith = (props: ActivityTargetCompactCardProps) => {
    wrapper = mount(ActivityTargetCompactCard, { props })
  }

  const findByTestId = (testid: string) => wrapper.find(`[data-testid="${testid}"]`)
  const getType = () => findByTestId(TYPE_TEST_ID)
  const getTitle = () => findByTestId(TITLE_TEST_ID)

  BddTest().when('the component is mounted', () => {
    const props: ActivityTargetCompactCardProps = {
      title: 'BUT Informatique',
      type: EGroupType.PROGRAM,
    }

    beforeEach(() => {
      mountWith(props)
    })

    BddTest().then('it should display the translated type above the title', () => {
      expect(getType().text()).toBeTruthy()
      expect(getTitle().text()).toBe(props.title)
    })

    BddTest().then('it should expose the full title as a tooltip', () => {
      expect(getTitle().attributes('title')).toBe(props.title)
    })
  })
})
