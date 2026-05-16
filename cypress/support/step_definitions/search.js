import { Then, When } from '@badeball/cypress-cucumber-preprocessor'
import searchPage from '../POM/search_pom'

const search = searchPage

When('I search for a valid term', function () {
  search.searchFor(this.data.search.valid)
})

Then('matching product cards should exist', () => {
  search.getProductCards().should('exist')
})

When('I search for an invalid term', function () {
  search.searchFor(this.data.search.invalid)
})

Then('matching product cards should not exist', () => {
  search.getProductCards().should('not.exist')
})
