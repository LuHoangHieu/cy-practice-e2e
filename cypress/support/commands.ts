Cypress.Commands.add('getByTestId', (id: string) => {
  return cy.get(`[data-test="${id}"]`);
});

Cypress.Commands.add('loginSession', (username?: string, password?: string) => {
  cy.env(['TEST_USER_EMAIL', 'TEST_USER_PASSWORD']).then((envVars) => {
    const resolvedUser = username ?? (envVars.TEST_USER_EMAIL as string) ?? 'standard_user';
    const resolvedPassword = password ?? (envVars.TEST_USER_PASSWORD as string) ?? 'secret_sauce';

    cy.session(
      ['saucedemo-session', resolvedUser],
      () => {
        cy.visit('/');
        cy.getByTestId('username').type(resolvedUser);
        cy.getByTestId('password').type(resolvedPassword, { log: false });
        cy.getByTestId('login-button').click();
        cy.url().should('include', '/inventory.html');
      },
      {
        validate() {
          cy.getCookie('session-username').its('value').should('eq', resolvedUser);
        },
        cacheAcrossSpecs: true,
      },
    );
  });
});
