export class LoginPage {
  visit() {
    return cy.visit('/');
  }

  fillUsername(username: string) {
    cy.getByTestId('username').clear();
    return cy.getByTestId('username').type(username);
  }

  fillPassword(password: string) {
    cy.getByTestId('password').clear();
    return cy.getByTestId('password').type(password, { log: false });
  }

  submit() {
    return cy.getByTestId('login-button').click();
  }

  login(username: string, password: string) {
    this.fillUsername(username);
    this.fillPassword(password);
    return this.submit();
  }

  getError() {
    return cy.getByTestId('error');
  }

  dismissError() {
    return cy.getByTestId('error-button').click();
  }
}
