class DashboardPage {

  clickDirectory() {
    cy.contains('Directory').click()
  }

}

export default new DashboardPage()