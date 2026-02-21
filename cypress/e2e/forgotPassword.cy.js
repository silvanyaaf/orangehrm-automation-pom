import loginPage from '../pages/loginPage'
import forgotPasswordPage from '../pages/forgotPasswordPage'

describe('Forgot Password Feature', () => {

  it('User berhasil reset password dengan username valid', () => {

    loginPage.visit()

    forgotPasswordPage.clickForgotPassword()
    forgotPasswordPage.verifyOnResetPage()

    forgotPasswordPage.inputUsername('Admin')
    forgotPasswordPage.clickResetButton()

    forgotPasswordPage.verifySuccessMessage()
  })

})