class HomePage { 
    elements = {
        productsTitle: () => cy.get('.title'),
        //searchBox: () => cy.get('#search'),
        cartIcon: () => cy.get('.shopping_cart_link')
    };
}

module.exports = new HomePage();