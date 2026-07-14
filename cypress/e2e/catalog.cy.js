describe('Catalog Page', () => {
  beforeEach(() => {
    cy.visit('https://sauce-demo.myshopify.com/collections/all')
    Cypress.on('uncaught:exception', () => false)
  })

  it('Verify Catalog Page', () => {
    cy.get('.animated.fadeInUpBig').then(($products) => {
    const random = Math.floor(Math.random() * $products.length)
      cy.wrap($products.eq(random)).click()
    })
  })

  it('Open Random Available Product', () => {
    cy.get('.animated.fadeInUpBig').filter((index, element) => {
      return element.querySelector('.sold-out') === null}).then(($products) => {
      const random = Cypress._.random(0, $products.length - 1)
      cy.wrap($products.eq(random)).click()
    })
  })

  it('Open Random Sold-Out Product', () => {
    cy.get('.animated.fadeInUpBig').filter((index, element) => {
      return element.querySelector('.sold-out') !== null}).then(($products) => {
      const random = Cypress._.random(0, $products.length - 1)
      cy.wrap($products.eq(random)).click()
    })
  })
})