export class HeaderComponent {
  getTitle() {
    return cy.getByTestId('title');
  }

  getCartLink() {
    return cy.getByTestId('shopping-cart-link');
  }

  getCartBadge() {
    return cy.getByTestId('shopping-cart-badge');
  }

  openCart() {
    return this.getCartLink().click();
  }

  openMenu() {
    return cy.get('#react-burger-menu-btn').click();
  }

  logout() {
    this.openMenu();
    return cy.getByTestId('logout-sidebar-link').click();
  }

  resetAppState() {
    this.openMenu();
    return cy.getByTestId('reset-sidebar-link').click();
  }
}
