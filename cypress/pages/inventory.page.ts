export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

export class InventoryPage {
  visit() {
    // SauceDemo is a client-side SPA; /inventory.html resolves via service/static fallback in Cypress
    return cy.visit('/inventory.html', { failOnStatusCode: false });
  }

  getContainer() {
    return cy.getByTestId('inventory-container');
  }

  getItems() {
    return cy.getByTestId('inventory-item');
  }

  getItemNames() {
    return cy.getByTestId('inventory-item-name');
  }

  getItemPrices() {
    return cy.getByTestId('inventory-item-price');
  }

  sortBy(option: SortOption) {
    return cy.getByTestId('product-sort-container').select(option);
  }

  addToCartBySlug(slug: string) {
    return cy.getByTestId(`add-to-cart-${slug}`).click();
  }

  removeBySlug(slug: string) {
    return cy.getByTestId(`remove-${slug}`).click();
  }
}
