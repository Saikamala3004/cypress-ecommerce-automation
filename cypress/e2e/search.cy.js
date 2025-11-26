/// <reference types="cypress" />

const LoginPage = require('../pages/LoginPage');
const HomePage = require('../pages/HomePage');

describe('Product Search Test',() =>{
    
    beforeEach(() => {
        cy.visit('https://www.saucedemo.com/');
        LoginPage.login('standard_user', 'secret_sauce');
        });

    it('Search Product', () => {
        cy.contains('.inventory_item_name','Sauce Labs Backpack').should('be.visible');
    });
})