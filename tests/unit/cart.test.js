import { addProductToCart } from '../../shared/utils/cart.ts'

const iconPack = {
  id: 2,
  title: 'Icon Pack Pro',
  price: 19,
  image: '/assets/product-icons.svg',
  quantity: 1
}

describe('addProductToCart', () => {
  it('добавляет товар в пустую корзину', () => {
    const items = addProductToCart([], iconPack)

    expect(items).toHaveLength(1)
    expect(items[0]).toEqual(iconPack)
  })

  it('увеличивает количество, если такой товар уже лежит в корзине', () => {
    const once = addProductToCart([], iconPack)
    const twice = addProductToCart(once, iconPack)

    expect(twice).toHaveLength(1)
    expect(twice[0].quantity).toBe(2)
    expect(twice[0].title).toBe('Icon Pack Pro')
  })

  it('оставляет разные товары разными строками', () => {
    const withIconPack = addProductToCart([], iconPack)
    const items = addProductToCart(withIconPack, {
      id: 3,
      title: 'Landing Kit',
      price: 39,
      image: '/assets/product-landing.svg',
      quantity: 1
    })

    expect(items).toHaveLength(2)
    expect(items[0].quantity).toBe(1)
    expect(items[1].title).toBe('Landing Kit')
  })
})
