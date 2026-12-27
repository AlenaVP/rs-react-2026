import { backpack, tShirt } from '../test/fixtures';
import { resetCartStore } from '../test/reset-cart-store';
import { selectCount, selectTotal, useCartStore } from './cart-store';

const getCart = () => useCartStore.getState();

afterEach(() => resetCartStore());

describe('CartStore', () => {
  it('adds the same product twice as one row with quantity 2', () => {
    getCart().addItem(backpack);
    getCart().addItem(backpack);

    expect(getCart().items).toHaveLength(1);
    expect(getCart().items[0]).toMatchObject({ id: backpack.id, quantity: 2 });
  });

  it('changes the quantity, but keeps it at 1 or more', () => {
    getCart().addItem(backpack);
    getCart().changeQuantity(backpack.id, 1);
    expect(getCart().items[0]).toMatchObject({ id: backpack.id, quantity: 2 });

    getCart().changeQuantity(backpack.id, -1);
    getCart().changeQuantity(backpack.id, -1);
    expect(getCart().items[0]).toMatchObject({ id: backpack.id, quantity: 1 });
  });

  it('removes the cart item', () => {
    getCart().addItem(backpack);
    getCart().addItem(tShirt);
    expect(getCart().items).toHaveLength(2);

    getCart().removeItem(backpack.id);
    expect(getCart().items).toHaveLength(1);
    expect(getCart().items[0]).toMatchObject({ id: tShirt.id, quantity: 1 });
  });
});

describe('selectCount', () => {
  it('returns the total quantity of all cart items', () => {
    getCart().addItem(backpack);
    getCart().addItem(backpack);
    getCart().addItem(tShirt);

    expect(selectCount(getCart())).toBe(3);
  });
});

describe('selectTotal', () => {
  it('returns the total price of all cart items', () => {
    getCart().addItem(backpack);
    getCart().addItem(backpack);
    getCart().addItem(tShirt);

    expect(selectTotal(getCart())).toBe(242.2);
  });
});
