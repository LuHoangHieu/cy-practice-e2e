import { HeaderComponent } from '../../components/header.component';
import { InventoryPage } from '../../pages/inventory.page';
import { PRODUCTS } from '../../data/products.data';

describe('Smoke Suite @smoke', () => {
  const header = new HeaderComponent();
  const inventoryPage = new InventoryPage();

  beforeEach(() => {
    cy.loginSession();
    inventoryPage.visit();
  });

  it('loads inventory catalog and adds an item to cart', () => {
    header.getTitle().should('have.text', 'Products');
    inventoryPage.getItems().should('have.length', 6);

    inventoryPage.addToCartBySlug(PRODUCTS.backpack.slug);
    header.getCartBadge().should('have.text', '1');
  });
});
