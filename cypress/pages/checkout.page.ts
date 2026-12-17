export interface CheckoutCustomer {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export class CheckoutPage {
  fillCustomerInfo(customer: CheckoutCustomer) {
    if (customer.firstName) {
      cy.getByTestId('firstName').clear();
      cy.getByTestId('firstName').type(customer.firstName);
    }
    if (customer.lastName) {
      cy.getByTestId('lastName').clear();
      cy.getByTestId('lastName').type(customer.lastName);
    }
    if (customer.postalCode) {
      cy.getByTestId('postalCode').clear();
      cy.getByTestId('postalCode').type(customer.postalCode);
    }
  }

  continue() {
    return cy.getByTestId('continue').click();
  }

  cancel() {
    return cy.getByTestId('cancel').click();
  }

  getError() {
    return cy.getByTestId('error');
  }

  getSubtotalLabel() {
    return cy.getByTestId('subtotal-label');
  }

  getTaxLabel() {
    return cy.getByTestId('tax-label');
  }

  getTotalLabel() {
    return cy.getByTestId('total-label');
  }

  finish() {
    return cy.getByTestId('finish').click();
  }

  getCompleteHeader() {
    return cy.getByTestId('complete-header');
  }

  backToProducts() {
    return cy.getByTestId('back-to-products').click();
  }
}
