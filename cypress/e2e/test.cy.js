describe('Simple Website Test', () => {
  it('should display hello world and change button text on click', () => {
    cy.visit('/')
    cy.contains('Hello World')
    cy.get('#btn').should('contain', 'Click me')
    cy.get('#btn').click()
    cy.get('#btn').should('contain', 'Clicked!')
  })
})