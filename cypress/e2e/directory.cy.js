import loginPage from '../pages/loginPage'
import directoryPage from '../pages/directoryPage'

describe('Directory Feature', () => {

  beforeEach(() => {
    loginPage.visit()
    loginPage.inputUsername('Admin')
    loginPage.inputPassword('admin123')
    loginPage.clickLogin()
  })

  it('Search employee', () => {

    directoryPage.openDirectory()
    directoryPage.verifyDirectoryPage()

    directoryPage.searchEmployee('Paul')
    directoryPage.clickSearch()

    directoryPage.verifyResult()
  })

})