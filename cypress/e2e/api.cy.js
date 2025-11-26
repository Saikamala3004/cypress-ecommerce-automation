describe('API Test',() => {

    it('Validate Product API response',() => {
        cy.request('https://fakestoreapi.com/products')
        .then(response => {
            expect(response.status).to.eq(200);
            expect(response.body).to.have.length.greaterThan(0);
        })
    })
})

