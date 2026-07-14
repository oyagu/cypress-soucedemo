describe('Catalog Page', () => {
  beforeEach(() => {
    cy.visit('https://sauce-demo.myshopify.com/collections/all')
  })

  it('Verify Catalog Page', () => {
    cy.get('#CollectionSection').should('be.visible')
  })
})