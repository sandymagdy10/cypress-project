import contactPage from '../support/POM/contact_pom'
import navigationPage from '../support/POM/navigation_pom'

const contact = contactPage
const nav = navigationPage

describe('Contact Form', () => {
  beforeEach(() => {
    nav.goToContact()
    cy.fixture('example').as('data')
  })

  it('TC-06: Valid contact form submission', function() {
    contact.fillContactForm(this.data.contactForm)
    contact.selectSubject('Payments')
    //contact.uploadFile('results.txt')
    contact.clickSubmit()
    contact.getSuccessAlert().should('be.visible')
  })

  it('TC-07: Empty contact form submission shows validation errors', () => {
    contact.clickSubmit()
    contact.getFirstNameError().should('be.visible')
  })
})