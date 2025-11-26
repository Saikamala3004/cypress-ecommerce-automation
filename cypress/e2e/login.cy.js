/// <reference types="cypress" />
const LoginPage = require('../pages/LoginPage');
const HomePage = require('../pages/HomePage');

describe('Login Test Suite',() =>{

    beforeEach(() => {
        cy.visit('https://www.saucedemo.com/');
    }) ;
    
    it('Valid login', () => {
        LoginPage.login('standard_user', 'secret_sauce');
        HomePage.elements.productsTitle().should('contain','Products');
    });

    it('Invalid login', () => {
        LoginPage.login('error', 'error');
        LoginPage.elements.errorMessage().should('be.visible');
    });
    
})