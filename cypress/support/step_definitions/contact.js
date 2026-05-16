import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'
import contactPage from '../POM/contact_pom'
import navigationPage from '../POM/navigation_pom'

const contact = contactPage
const nav = navigationPage

Given('I open the contact page', () => {
  nav.goToContact()
})

When('I fill the contact form with valid data', function () {
  contact.fillContactForm(this.data.contactForm)
})

When('I select subject {string}', (subject) => {
  contact.selectSubject(subject)
})

When('I submit the contact form', () => {
  contact.clickSubmit()
})

Then('I should see success message', () => {
  contact.getSuccessAlert().should('be.visible')
})

Then('I should see a first name validation error', () => {
  contact.getFirstNameError().should('be.visible')
})
