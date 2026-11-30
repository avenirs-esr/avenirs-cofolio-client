import type { RichTextEditorProps } from '#shared/ui/components/interactions/inputs/RichTextEditor/RichTextEditor.vue'
import type { VueWrapper } from '@vue/test-utils'
import RichTextEditor from '#shared/ui/components/interactions/inputs/RichTextEditor/RichTextEditor.vue'
import { AvMessageStub, AvRichTextEditorStub, BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { mount } from '@vue/test-utils'
import { beforeEach, expect } from 'vitest'

BddTest().given('a rich text editor', () => {
  let wrapper: VueWrapper<InstanceType<typeof RichTextEditor>>

  const stubs = {
    AvRichTextEditor: AvRichTextEditorStub,
    AvMessage: AvMessageStub,
  }

  const getAvMessage = () => wrapper.findComponent(AvMessageStub)

  BddTest().and('default configuration', () => {
    BddTest().when('the component is mounted without props', () => {
      beforeEach(() => {
        wrapper = mount(RichTextEditor, { global: { stubs } })
      })

      BddTest().then('it should render an AvRichTextEditor', () => {
        expect(wrapper.findComponent(AvRichTextEditorStub).exists()).toBe(true)
      })

      BddTest().then('it should use default allowed headers levels', () => {
        expect(wrapper.findComponent(AvRichTextEditorStub).props('allowedHeadersLevels')).toEqual([4, 5, 6])
      })

      BddTest().then('it should not render an AvMessage', () => {
        expect(getAvMessage().exists()).toBe(false)
      })

      BddTest().then('it should not render the maxlength caption', () => {
        expect(wrapper.find('.b2-regular').exists()).toBe(false)
      })
    })
  })

  BddTest().and('editor configuration', () => {
    BddTest().when('the component is mounted with props and attributes', () => {
      const props: RichTextEditorProps = {
        maxlength: 100,
        allowedHeadersLevels: [2, 3],
      }

      beforeEach(() => {
        wrapper = mount(RichTextEditor, {
          props: {
            ...props,
            disabled: true,
            placeholder: 'Write something',
          },
          global: { stubs },
        })
      })

      BddTest().then('it should pass the component props to AvRichTextEditor', () => {
        expect(wrapper.findComponent(AvRichTextEditorStub).props()).toMatchObject({
          maxlength: 100,
          allowedHeadersLevels: [2, 3],
        })
      })

      BddTest().then('it should not pass errorMessage to AvRichTextEditor', () => {
        expect(wrapper.findComponent(AvRichTextEditorStub).props()).not.toHaveProperty('errorMessage')
      })
    })
  })

  BddTest().and('editor models', () => {
    BddTest().when('the component is mounted', () => {
      beforeEach(() => {
        wrapper = mount(RichTextEditor, { global: { stubs } })
      })

      BddTest().then('it should initialize modelValue and charCount', () => {
        expect(wrapper.findComponent(AvRichTextEditorStub).props()).toMatchObject({
          modelValue: undefined,
          charCount: undefined,
        })
      })

      BddTest().then('it should update content on input', async () => {
        await wrapper.find('input').setValue('Hello, world!')

        expect(wrapper.emitted('update:modelValue')).toBeTruthy()
        expect(wrapper.emitted('update:charCount')).toBeTruthy()
      })

      BddTest().then('it should expose the updated char count', async () => {
        await wrapper.find('input').setValue('Hello, world!')

        expect(wrapper.find('[data-test="char-count"]').text()).toBe('13')
      })
    })
  })

  BddTest().and('maxlength configuration', () => {
    BddTest().when('the component is mounted with maxlength', () => {
      beforeEach(() => {
        wrapper = mount(RichTextEditor, {
          props: { maxlength: 10 },
          global: { stubs },
        })
      })

      BddTest().then('it should pass maxlength to AvRichTextEditor', () => {
        expect(wrapper.findComponent(AvRichTextEditorStub).props('maxlength')).toBe(10)
      })
    })

    BddTest().when('the component is mounted without maxlength', () => {
      beforeEach(() => {
        wrapper = mount(RichTextEditor, { global: { stubs } })
      })

      BddTest().then('it should pass undefined maxlength to AvRichTextEditor', () => {
        expect(wrapper.findComponent(AvRichTextEditorStub).props('maxlength')).toBeUndefined()
      })
    })
  })

  BddTest().and('error messages', () => {
    BddTest().when('the component is mounted with a single error message', () => {
      beforeEach(() => {
        wrapper = mount(RichTextEditor, {
          props: { errorMessage: 'An error occurred' },
          global: { stubs },
        })
      })

      BddTest().then('it should display the error message', () => {
        expect(getAvMessage().text()).toBe('An error occurred')
      })

      BddTest().then('it should render AvMessage with error type', () => {
        expect(getAvMessage().props('type')).toBe('error')
      })
    })

    BddTest().when('the component is mounted with multiple error messages', () => {
      beforeEach(() => {
        wrapper = mount(RichTextEditor, {
          props: {
            errorMessage: ['First error', 'Second error'],
          },
          global: { stubs },
        })
      })

      BddTest().then('it should display all error messages', () => {
        expect(getAvMessage().text()).toContain('First error')
        expect(getAvMessage().text()).toContain('Second error')
      })
    })

    BddTest().when('the component is mounted without error messages', () => {
      beforeEach(() => {
        wrapper = mount(RichTextEditor, {
          props: { errorMessage: undefined },
          global: { stubs },
        })
      })

      BddTest().then('it should not render AvMessage', () => {
        expect(getAvMessage().exists()).toBe(false)
      })
    })

    BddTest().when('the component is mounted with an empty error array', () => {
      beforeEach(() => {
        wrapper = mount(RichTextEditor, {
          props: { errorMessage: [] },
          global: { stubs },
        })
      })

      BddTest().then('it should not render AvMessage', () => {
        expect(getAvMessage().exists()).toBe(false)
      })
    })
  })
})
