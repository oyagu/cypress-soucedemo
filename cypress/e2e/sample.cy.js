describe('Home Page', () => {
  beforeEach(() => {
    cy.visit('https://sauce-demo.myshopify.com/')
  })
  
  it('Search Page', () => {
    cy.visit('https://sauce-demo.myshopify.com/search')
    cy.get('#search').should('be.visible')
  })
  
  it ('About Us', () => {
    cy.visit('https://sauce-demo.myshopify.com/pages/about-us')
    cy.get('#about-us').should('be.visible')
  })
  
  it('Login Page', () => {
    cy.visit('https://sauce-demo.myshopify.com/account/login')
    cy.get('#customer_login_link').should('be.visible')
  })
  
  it('Sign Up Page', () => {
    cy.visit('https://sauce-demo.myshopify.com/account/register')
    cy.get('#customer_register_link').should('be.visible')
  })

  it('Blog Page', () => {
    cy.visit('https://sauce-demo.myshopify.com/blogs/news')
    cy.get('#news').should('be.visible')
  })

  it('My Cart Page', () => {
    cy.visit('https://sauce-demo.myshopify.com/cart')
    cy.get('#cart-target-desktop').should('be.visible')
  })

  it('Catalog Page', () => {
    cy.get('a[href="/collections/all"]').click()
    cy.url().should('include', '/collections/all')
  })
})