export class CartPage {
  getItems() {
    return cy.getByTestId('inventory-item');
  }

  getItemNames() {
    return cy.getByTestId('inventory-item-name');
  }

  removeBySlug(slug: string) {
    return cy.getByTestId(`remove-${slug}`).click();
  }

  continueShopping() {
    return cy.getByTestId('continue-shopping').click();
  }

  proceedToCheckout() {
    return cy.getByTestId('checkout').click();
  }
}
