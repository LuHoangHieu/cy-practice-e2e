export interface UserCredentials {
  username: string;
  password: string;
}

export function getStandardUser(): Cypress.Chainable<UserCredentials> {
  return cy.env(['TEST_USER_EMAIL', 'TEST_USER_PASSWORD']).then((envVars) => ({
    username: (envVars.TEST_USER_EMAIL as string) || 'standard_user',
    password: (envVars.TEST_USER_PASSWORD as string) || 'secret_sauce',
  }));
}

export function getLockedOutUser(): Cypress.Chainable<UserCredentials> {
  return cy.env(['LOCKED_OUT_USER', 'TEST_USER_PASSWORD']).then((envVars) => ({
    username: (envVars.LOCKED_OUT_USER as string) || 'locked_out_user',
    password: (envVars.TEST_USER_PASSWORD as string) || 'secret_sauce',
  }));
}
