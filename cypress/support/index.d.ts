declare namespace Cypress {
  interface Chainable {
    /**
     * Selects an element using SauceDemo's `[data-test]` attribute.
     */
    getByTestId(id: string): Chainable<JQuery<HTMLElement>>;

    /**
     * Authenticates once per user via `cy.session` with cookie validation.
     */
    loginSession(username?: string, password?: string): Chainable<void>;
  }
}
