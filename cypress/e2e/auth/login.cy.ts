import { HeaderComponent } from '../../components/header.component';
import { getLockedOutUser, getStandardUser } from '../../data/users.data';
import { LoginPage } from '../../pages/login.page';

describe('Authentication @regression', () => {
  const loginPage = new LoginPage();
  const header = new HeaderComponent();

  beforeEach(() => {
    loginPage.visit();
  });

  it('logs in successfully with valid standard user credentials', () => {
    getStandardUser().then(({ username, password }) => {
      loginPage.login(username, password);
    });

    cy.url().should('include', '/inventory.html');
    header.getTitle().should('have.text', 'Products');
  });

  it('shows locked-out error for locked_out_user', () => {
    getLockedOutUser().then(({ username, password }) => {
      loginPage.login(username, password);
    });

    loginPage
      .getError()
      .should('be.visible')
      .and('contain.text', 'Sorry, this user has been locked out.');
  });

  it('validates required username when submitting empty form', () => {
    loginPage.submit();

    loginPage.getError().should('be.visible').and('contain.text', 'Username is required');
  });

  it('validates required password when password is missing', () => {
    getStandardUser().then(({ username }) => {
      loginPage.fillUsername(username);
      loginPage.submit();
    });

    loginPage.getError().should('be.visible').and('contain.text', 'Password is required');
  });

  it('dismisses error banner when clicking close button', () => {
    loginPage.submit();
    loginPage.getError().should('be.visible');

    loginPage.dismissError();
    loginPage.getError().should('not.exist');
  });

  it('logs out via burger menu and returns to login page', () => {
    getStandardUser().then(({ username, password }) => {
      loginPage.login(username, password);
    });

    header.logout();
    cy.url().should('eq', `${Cypress.config('baseUrl')}/`);
    cy.getByTestId('login-button').should('be.visible');
  });
});
