import { AudioProvider, ThemeProvider, TranslationProvider } from '@/contexts';
import { ContactForm } from './contact-form';

// Module test, written by hand. Covers REQ-SEC-05 at the component level:
// invalid input must be reported in place and must never produce an email draft.

const INBOX = 'woodland@example.org';

const field = (name: string) => cy.get(`#contact-${name}`);
const errorFor = (name: string) => cy.get(`#contact-${name}-error`);
const submit = () => cy.contains('button', 'Open email draft');

// maxLength stops us typing past a limit, so set over-long values directly.
const setValue = (name: string, value: string) => field(name).invoke('val', value).trigger('input');

const fillValid = () => {
	field('name').clear().type('Ada Lovelace');
	field('email').clear().type('ada@example.com');
	field('subject').clear().type('Trail question');
	field('message').clear().type('Is the lower loop open after heavy rain?');
};

describe('ContactForm', () => {
	beforeEach(() => {
		cy.clearLocalStorage();
		cy.mount(
			<ThemeProvider>
				<AudioProvider>
					<TranslationProvider>
						<ContactForm email={INBOX} onOpenDraft={cy.stub().as('openDraft')} />
					</TranslationProvider>
				</AudioProvider>
			</ThemeProvider>,
		);
	});

	it('renders the four fields with labels and an enabled submit button', () => {
		['name', 'email', 'subject', 'message'].forEach((name) => field(name).should('exist'));
		cy.get('label[for="contact-name"]').should('have.text', 'Name');
		submit().should('not.be.disabled');
	});

	it('shows no errors before the first submit', () => {
		cy.get('[id$="-error"]').should('not.exist');
		field('name').should('have.attr', 'aria-invalid', 'false');
	});

	it('reports an empty name and opens no draft', () => {
		fillValid();
		field('name').clear();
		submit().click();

		errorFor('name').should('have.text', 'Enter your name.');
		field('name').should('have.attr', 'aria-invalid', 'true');
		field('name').should('have.attr', 'aria-describedby', 'contact-name-error');
		cy.get('@openDraft').should('not.have.been.called');
	});

	it('reports a message under 10 characters and opens no draft', () => {
		fillValid();
		field('message').clear().type('too short');
		submit().click();

		errorFor('message').should('have.text', 'Enter at least 10 characters.');
		cy.get('@openDraft').should('not.have.been.called');
	});

	it('reports a subject over 120 characters and opens no draft', () => {
		fillValid();
		setValue('subject', 'x'.repeat(121));
		submit().click();

		errorFor('subject').should('have.text', 'Use 120 characters or fewer.');
		cy.get('@openDraft').should('not.have.been.called');
	});

	it('reports an email address that is not valid and opens no draft', () => {
		fillValid();
		field('email').clear().type('ada@@example');
		submit().click();

		errorFor('email').should('have.text', 'Enter a valid email address.');
		cy.get('@openDraft').should('not.have.been.called');
	});

	it('moves focus to the first field at fault', () => {
		fillValid();
		field('name').clear();
		field('subject').clear();
		submit().click();

		cy.focused().should('have.id', 'contact-name');
	});

	it('clears the errors once the input is corrected', () => {
		fillValid();
		field('name').clear();
		submit().click();
		errorFor('name').should('exist');

		field('name').type('Ada Lovelace');
		submit().click();

		cy.get('[id$="-error"]').should('not.exist');
		cy.get('@openDraft').should('have.been.calledOnce');
	});

	it('keeps line breaks out of the subject so no second header can be added', () => {
		// A single-line input drops CR and LF on its own, and the component also
		// replaces them before encoding. Either way the subject must stay on one
		// line and the URL must carry only the two parameters it is meant to.
		fillValid();
		setValue('subject', 'Trail\r\nBcc: someone@example.com');
		submit().click();

		cy.get('@openDraft').should('have.been.calledOnce');
		cy.get('@openDraft')
			.its('firstCall.args.0')
			.then((href: string) => {
				expect(href).to.not.match(/[\r\n]/);

				const params = new URL(href).searchParams;
				expect(params.get('subject')).to.not.match(/[\r\n]/);
				expect([...params.keys()]).to.deep.equal(['subject', 'body']);
			});
	});

	it('does nothing at all when no public inbox is configured', () => {
		cy.mount(
			<ThemeProvider>
				<AudioProvider>
					<TranslationProvider>
						<ContactForm email={undefined} onOpenDraft={cy.stub().as('openDraftOff')} />
					</TranslationProvider>
				</AudioProvider>
			</ThemeProvider>,
		);

		cy.contains('button', 'Open email draft').should('be.disabled');
		cy.contains('Email drafts are unavailable until a public inbox is configured.').should('exist');
	});
});
