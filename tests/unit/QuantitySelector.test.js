import { mount } from '@vue/test-utils'
import QuantitySelector from '../../app/components/QuantitySelector.vue'

const Parent = {
  components: { QuantitySelector },
  data() {
    return { quantity: 1 }
  },
  template: '<QuantitySelector v-model="quantity" :max="9" />'
}

describe('QuantitySelector', () => {
  it('не уменьшает количество ниже 1', async () => {
    const wrapper = mount(Parent)
    const decrease = wrapper.get('[aria-label="Уменьшить количество"]')

    expect(decrease.attributes('disabled')).toBeDefined()
    await decrease.trigger('click')

    expect(wrapper.get('[aria-label="Количество"]').element.value).toBe('1')
    expect(wrapper.vm.quantity).toBe(1)
  })

  it('возвращает 1, если в поле ввели 0', async () => {
    const wrapper = mount(Parent)
    const input = wrapper.get('[aria-label="Количество"]')

    await input.setValue('0')
    await input.trigger('change')

    expect(wrapper.vm.quantity).toBe(1)
    expect(input.element.value).toBe('1')
  })

  it('увеличивает количество по нажатию плюса', async () => {
    const wrapper = mount(Parent)

    await wrapper.get('[aria-label="Увеличить количество"]').trigger('click')

    expect(wrapper.vm.quantity).toBe(2)
    expect(wrapper.get('[aria-label="Количество"]').element.value).toBe('2')
  })
})
