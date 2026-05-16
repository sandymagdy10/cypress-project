import productPage from '../support/POM/product_pom'
import navigationPage from '../support/POM/navigation_pom'

const product = productPage
const nav = navigationPage

describe('Product Detail & Categories', () => {
  beforeEach(() => {
    nav.visitHomePage()
  })

  it('TC-10: Product images are displayed on the detail page', () => {
    product.openFirstProduct()
    cy.url().should('include', '/product/')
    product.getProductImages().should('be.visible')
  })

  it('TC-11: Clicking a category shows products from that category', () => {
    nav.openCategoriesMenu()
    nav.goToCategory('nav-hand-tools')
    cy.url().should('include', 'hand-tools')
  })
})