/// <reference types="cypress" />

// REQ-SEC-05: when a user submits the contact form with a field left empty, a
// field over its character limit, or an email address that is not valid, the
// website shall display a message under that field within 1 second, move focus
// to the first field at fault, and shall not open an email draft.
//
// First draft generated with AI, then read and corrected: the generated
// version typed an over-long subject, which the maxLength attribute silently
// truncates, so that case never failed validation.
//
// Needs a public inbox. Start the dev server with VITE_CONTACT_EMAIL set:
//   VITE_CONTACT_EMAIL=woodland@example.org npm run dev

const WITHIN_A_SECOND = { timeout: 1000 };

const field = (name: string) => cy.get(`#contact-${name}`);
const errorFor = (name: string) => cy.get(`#contact-${name}-error`, WITHIN_A_SECOND);
const submit = () => cy.contains('button', 'Open email draft');

const setValue = (name: string, value: string) => field(name).invoke('val', value).trigger('input');

const fillValid = () => {
	setValue('name', 'Ada Lovelace');
	setValue('email', 'ada@example.com');
	setValue('subject', 'Trail question');
	setValue('message', 'Is the lower loop open after heavy rain?');
};

describe('REQ-SEC-05: contact form validation', () => {
	beforeEach(() => {
		cy.clearLocalStorage();

		// Nothing must reach the operating system during the run, so record the
		// draft instead of navigating to it.
		cy.visit('/contact', {
			onBeforeLoad(win) {
				cy.stub(win, 'open').as('windowOpen');
			},
		});

		cy.get('form').should('exist');
		submit()
			.should('not.be.disabled')
			.then(($button) => {
				if ($button.is(':disabled')) {
					throw new Error('No public inbox configured. Run the dev server with VITE_CONTACT_EMAIL set.');
				}
			});
	});

	it('reports an empty required field within 1 second', () => {
		fillValid();
		setValue('name', '');
		submit().click();

		errorFor('name').should('have.text', 'Enter your name.');
		field('name').should('have.attr', 'aria-invalid', 'true');
	});

	it('reports a field over its character limit', () => {
		fillValid();
		setValue('subject', 'x'.repeat(121));
		submit().click();

		errorFor('subject').should('have.text', 'Use 120 characters or fewer.');
	});

	it('reports an email address that is not valid', () => {
		fillValid();
		setValue('email', 'ada@@example');
		submit().click();

		errorFor('email').should('have.text', 'Enter a valid email address.');
	});

	it('moves focus to the first field at fault', () => {
		fillValid();
		setValue('name', '');
		setValue('message', 'short');
		submit().click();

		cy.focused().should('have.id', 'contact-name');
	});

	it('stays on the contact page and opens no draft when the input is invalid', () => {
		fillValid();
		setValue('email', 'not-an-address');
		submit().click();

		cy.get('[id$="-error"]').should('exist');
		cy.location('pathname').should('eq', '/contact');
		cy.get('@windowOpen').should('not.have.been.called');
	});

	it('links the error to its field for screen readers', () => {
		fillValid();
		setValue('message', 'short');
		submit().click();

		field('message').should('have.attr', 'aria-describedby', 'contact-message-error');
		cy.get('#contact-message-error').should('be.visible');
	});
});
