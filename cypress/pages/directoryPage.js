class DirectoryPage {

  openDirectory() {
    cy.get('span').contains('Directory').click()
  }

  verifyDirectoryPage() {
    cy.url().should('include', 'directory')
  }

  searchEmployee(name) {
    cy.get('input').first().type(name)
  }

  clickSearch() {
    cy.get('button').contains('Search').click()
  }

  verifyResult() {
    cy.get('.oxd-grid-item').should('exist')
  }

}

export default new DirectoryPage()