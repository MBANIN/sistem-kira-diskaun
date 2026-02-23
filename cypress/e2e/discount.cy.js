describe('Ujian Sistem Kiraan Diskaun', () => {
  it('Mengira jumlah selepas diskaun dengan betul', () => {
    cy.visit('http://localhost/Sistem_Kira_Diskaun/index.html');

    cy.get('#price').clear().type('100');
    cy.get('#discount').clear().type('10');
    cy.get('#count').click();

    cy.get('#result').should('contain', '90');
  });
});