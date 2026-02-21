import loginPage from '../pages/loginPage'

describe('Login Feature', () => {

  beforeEach(() => {
    loginPage.visit()
  })

  it('Login Success', () => {

    cy.intercept('POST', '**/auth/validate').as('loginRequest')

    loginPage.inputUsername('Admin')
    loginPage.inputPassword('admin123')
    loginPage.clickLogin()

    cy.wait('@loginRequest')
      .its('response.statusCode')
      .should('eq', 302)

    cy.url().should('include', '/dashboard')
  })

  it('Login gagal password salah', () => {

    loginPage.inputUsername('Admin')
    loginPage.inputPassword('salah')
    loginPage.clickLogin()

    loginPage.getErrorMessage()
      .should('contain', 'Invalid credentials')
  })

})