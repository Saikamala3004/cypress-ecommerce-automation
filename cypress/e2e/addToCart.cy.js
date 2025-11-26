/// <reference types="cypress" />

const LoginPage = require('../pages/LoginPage');
const HomePage = require('../pages/HomePage');
const ProductPage = require('../pages/ProductPage');

describe('Add to Cart Test',() =>{
    beforeEach(() => {
        cy.visit('https://www.saucedemo.com/');
        LoginPage.login('standard_user', 'secret_sauce');
    })

    it('Add product to cart', () =>{
        ProductPage.addToCart('Sauce Labs Backpack');
        cy.get('.shopping_cart_badge').should('contain', '1');

        ProductPage.addToCart('Sauce Labs Bike Light');
        cy.get('.shopping_cart_badge').should('contain', '2');
    })
})