import { backpack } from '../test/fixtures';
import { resetCartStore } from '../test/reset-cart-store';
import { useCartStore } from './cart-store';
import { LOCAL_STORAGE_KEY } from './store-constant';

const savedItem = { id: 1, title: 'Backpack', price: 109.95, image: '/backpack.jpg', quantity: 2 };

async function restoreFrom(state: unknown) {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify({ state, version: 1 }));
  await useCartStore.persist.rehydrate();
  return useCartStore.getState().items;
}

beforeEach(resetCartStore);

describe('cart persistence', () => {
  it('saves the cart to localStorage', () => {
    useCartStore.getState().addItem(backpack);

    const saved: unknown = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) ?? 'null');
    expect(saved).toMatchObject({ state: { items: [{ id: backpack.id, quantity: 1 }] } });
  });

  it('restores the saved cart', async () => {
    const items = await restoreFrom({ items: [savedItem] });

    expect(items).toEqual([savedItem]);
  });

  it.each([null, {}, { items: 'oops' }, { items: [{ id: 1 }] }])(
    'starts with an empty cart when the saved data is broken: %j',
    async (brokenState) => {
      const items = await restoreFrom(brokenState);

      expect(items).toEqual([]);
    },
  );
});
