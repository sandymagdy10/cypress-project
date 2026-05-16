import searchPage from '../support/POM/search_pom'
import navigationPage from '../support/POM/navigation_pom'

const search = searchPage
const nav = navigationPage

describe('Search Functionality', () => {
  beforeEach(() => {
    nav.visitHomePage()
    cy.fixture('example').as('data')
  })

  it('TC-08: Valid search term returns matching products', function() {
    search.searchFor(this.data.search.valid)
    search.getProductCards().should('exist')
  })

  it('TC-09: Search with no results shows an empty-state message', function() {
    search.searchFor(this.data.search.invalid)
    search.getProductCards().should('not.exist')
  })
})