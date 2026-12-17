import { HeaderComponent } from '../../components/header.component';
import { PRODUCTS } from '../../data/products.data';
import { InventoryPage } from '../../pages/inventory.page';

describe('Inventory & Sorting @regression', () => {
  const header = new HeaderComponent();
  const inventoryPage = new InventoryPage();

  beforeEach(() => {
    cy.loginSession();
    inventoryPage.visit();
  });

  it('sorts products by price low to high', () => {
    inventoryPage.sortBy('lohi');

    inventoryPage.getItemPrices().then(($prices) => {
      const numericPrices = [...$prices].map((el) =>
        Number.parseFloat(el.textContent?.replace('$', '') ?? '0'),
      );
      const sortedPrices = [...numericPrices].sort((a, b) => a - b);
      expect(numericPrices).to.deep.equal(sortedPrices);
    });
  });

  it('sorts products by name Z to A', () => {
    inventoryPage.sortBy('za');

    inventoryPage.getItemNames().then(($names) => {
      const actualNames = [...$names].map((el) => el.textContent?.trim() ?? '');
      const sortedDesc = [...actualNames].sort((a, b) => b.localeCompare(a));
      expect(actualNames).to.deep.equal(sortedDesc);
    });
  });

  it('adds and removes items from inventory updating the cart badge', () => {
    inventoryPage.addToCartBySlug(PRODUCTS.backpack.slug);
    inventoryPage.addToCartBySlug(PRODUCTS.bikeLight.slug);
    header.getCartBadge().should('have.text', '2');

    inventoryPage.removeBySlug(PRODUCTS.backpack.slug);
    header.getCartBadge().should('have.text', '1');

    inventoryPage.removeBySlug(PRODUCTS.bikeLight.slug);
    header.getCartBadge().should('not.exist');
  });
});
