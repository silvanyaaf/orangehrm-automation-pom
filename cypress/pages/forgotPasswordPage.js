class ForgotPasswordPage {

  clickForgotPassword() {
    cy.contains('Forgot your password?')
      .should('be.visible')
      .click()
  }

  verifyOnResetPage() {
    cy.url().should('include', 'requestPasswordResetCode')
    cy.contains('Reset Password').should('be.visible')
  }

  inputUsername(username) {
    cy.get('input[name="username"]')
      .should('be.visible')
      .clear()
      .type(username)
  }

  clickResetButton() {
    cy.get('button[type="submit"]')
      .should('be.visible')
      .click()
  }

  verifySuccessMessage() {
    cy.contains('Reset Password link sent successfully')
      .should('be.visible')
  }

}

export default new ForgotPasswordPage()