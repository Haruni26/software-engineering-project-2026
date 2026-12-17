/// <reference types="cypress" />
const BASE_URL = 'http://localhost:5173';
const toggle = () => cy.get('[data-cy="theme-toggle"]');
const savedTheme = () => cy.window().its('localStorage').invoke('getItem', 'theme');

describe('REQ-FUNC-02: display mode', () => {
	beforeEach(() => {
		cy.viewport(1440, 900);
		cy.visit(BASE_URL);
		cy.get('[data-cy="accessibility-settings"]').click();
	});

	it('starts in system mode when nothing has been saved', () => {
		savedTheme().should('eq', 'system');
	});

	it('applies the next mode in the order system, light, dark within 1 second', () => {
		toggle().click();
		cy.get('html', { timeout: 1000 }).should('not.have.class', 'dark');
		savedTheme().should('eq', 'light');

		toggle().click();
		cy.get('html', { timeout: 1000 }).should('have.class', 'dark');
		savedTheme().should('eq', 'dark');

		toggle().click();
		savedTheme().should('eq', 'system');
	});

	it('keeps dark mode when the user navigates to other pages', () => {
		toggle().click();
		toggle().click();
		cy.get('html').should('have.class', 'dark');

		cy.get('[data-cy="close-accessibility-settings"]').click();

		['/explore', '/animals', '/trees', '/about'].forEach((path) => {
			cy.get(`header a[href="${path}"]`).click();
			cy.location('pathname').should('eq', path);
			cy.get('html').should('have.class', 'dark');
		});
	});

	it('keeps light mode when the page is reloaded', () => {
		toggle().click();
		cy.get('html').should('not.have.class', 'dark');

		cy.reload();

		savedTheme().should('eq', 'light');
		cy.get('html').should('not.have.class', 'dark');
	});

	it('keeps dark mode when another page is opened directly', () => {
		toggle().click();
		toggle().click();
		cy.get('html').should('have.class', 'dark');

		cy.visit(`${BASE_URL}/trees`);

		cy.get('html').should('have.class', 'dark');
	});
});
