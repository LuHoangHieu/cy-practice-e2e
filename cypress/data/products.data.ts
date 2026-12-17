import type { CheckoutCustomer } from '../pages/checkout.page';

export interface ProductItem {
  name: string;
  slug: string;
  price: number;
}

export const PRODUCTS = {
  backpack: {
    name: 'Sauce Labs Backpack',
    slug: 'sauce-labs-backpack',
    price: 29.99,
  },
  bikeLight: {
    name: 'Sauce Labs Bike Light',
    slug: 'sauce-labs-bike-light',
    price: 9.99,
  },
  boltTShirt: {
    name: 'Sauce Labs Bolt T-Shirt',
    slug: 'sauce-labs-bolt-t-shirt',
    price: 15.99,
  },
} as const satisfies Record<string, ProductItem>;

export function buildCheckoutCustomer(overrides: Partial<CheckoutCustomer> = {}): CheckoutCustomer {
  return {
    firstName: 'Hieu',
    lastName: 'Nguyen',
    postalCode: '700000',
    ...overrides,
  };
}
