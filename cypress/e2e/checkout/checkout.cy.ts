import { HeaderComponent } from '../../components/header.component';
import { buildCheckoutCustomer, PRODUCTS } from '../../data/products.data';
import { CartPage } from '../../pages/cart.page';
import { CheckoutPage } from '../../pages/checkout.page';
import { InventoryPage } from '../../pages/inventory.page';

describe('Cart & Checkout @regression', () => {
  const header = new HeaderComponent();
  const inventoryPage = new InventoryPage();
  const cartPage = new CartPage();
  const checkoutPage = new CheckoutPage();

  beforeEach(() => {
    cy.loginSession();
    inventoryPage.visit();
  });

  it('completes end-to-end checkout with accurate item total', () => {
    const customer = buildCheckoutCustomer();

    inventoryPage.addToCartBySlug(PRODUCTS.backpack.slug);
    header.openCart();

    cy.url().should('include', '/cart.html');
    cartPage.getItems().should('have.length', 1);
    cartPage.getItemNames().first().should('have.text', PRODUCTS.backpack.name);

    cartPage.proceedToCheckout();
    cy.url().should('include', '/checkout-step-one.html');

    checkoutPage.fillCustomerInfo(customer);
    checkoutPage.continue();

    cy.url().should('include', '/checkout-step-two.html');
    checkoutPage.getSubtotalLabel().should('contain.text', `$${PRODUCTS.backpack.price}`);
    checkoutPage.getTotalLabel().should('contain.text', 'Total: $32.39');

    checkoutPage.finish();
    cy.url().should('include', '/checkout-complete.html');
    checkoutPage.getCompleteHeader().should('have.text', 'Thank you for your order!');
  });

  it('shows validation error when first name is missing on checkout step one', () => {
    inventoryPage.addToCartBySlug(PRODUCTS.bikeLight.slug);
    header.openCart();
    cartPage.proceedToCheckout();

    checkoutPage.fillCustomerInfo(buildCheckoutCustomer({ firstName: '' }));
    checkoutPage.continue();

    checkoutPage.getError().should('be.visible').and('contain.text', 'First Name is required');
  });

  it('removes item from cart and continues shopping', () => {
    inventoryPage.addToCartBySlug(PRODUCTS.boltTShirt.slug);
    header.openCart();

    cartPage.removeBySlug(PRODUCTS.boltTShirt.slug);
    cartPage.getItems().should('have.length', 0);
    header.getCartBadge().should('not.exist');

    cartPage.continueShopping();
    cy.url().should('include', '/inventory.html');
  });
});
