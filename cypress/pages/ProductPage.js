class ProductPage {
    addToCart(ProductName) {
         cy.contains('.inventory_item_name', ProductName)
        .closest('.inventory_item') 
        .find('button')
        .click();
    }
}
module.exports = new ProductPage();