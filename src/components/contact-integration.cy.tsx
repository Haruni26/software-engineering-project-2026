import { AudioProvider, ThemeProvider, TranslationProvider } from '@/contexts';
import { ContactForm } from './contact-form';

// Integration test for ContactForm + contactSchema, built bottom-up.
// The schema is the real module. The driver below mounts ContactForm with a
// stub inbox address and a stub for the draft, so the mailto URL is captured
// instead of handed to the operating system.

const INBOX = 'woodland@example.org';

const field = (name: string) => cy.get(`#contact-${name}`);
const submit = () => cy.contains('button', 'Open email draft');

const driver = (onOpenDraft: (href: string) => void) =>
	cy.mount(
		<ThemeProvider>
			<AudioProvider>
				<TranslationProvider>
					<ContactForm email={INBOX} onOpenDraft={onOpenDraft} />
				</TranslationProvider>
			</AudioProvider>
		</ThemeProvider>,
	);

const fill = (values: Record<string, string>) => {
	Object.entries(values).forEach(([name, value]) => {
		field(name).clear();
		if (value) field(name).invoke('val', value).trigger('input');
	});
};

const validPayload = {
	name: 'Ada Lovelace',
	email: 'ada@example.com',
	subject: 'Trail question',
	message: 'Is the lower loop open after heavy rain?',
};

const invalidPayload = {
	name: '',
	email: 'not-an-address',
	subject: '',
	message: 'short',
};

describe('ContactForm with contactSchema', () => {
	beforeEach(() => {
		cy.clearLocalStorage();
		driver(cy.stub().as('openDraft'));
	});

	it('turns a valid payload into a correctly encoded draft', () => {
		fill(validPayload);
		submit().click();

		cy.get('@openDraft').should('have.been.calledOnce');
		cy.get('@openDraft').its('firstCall.args.0').then((href: string) => {
			expect(href.startsWith(`mailto:${INBOX}?`)).to.equal(true);

			const params = new URL(href).searchParams;
			expect(params.get('subject')).to.equal(validPayload.subject);

			const body = params.get('body') ?? '';
			expect(body).to.contain(validPayload.message);
			expect(body).to.contain(`From: ${validPayload.name}`);
			expect(body).to.contain(`Reply email: ${validPayload.email}`);
		});
	});

	it('produces no draft at all for an invalid payload', () => {
		fill(invalidPayload);
		submit().click();

		cy.get('@openDraft').should('not.have.been.called');
		cy.get('#contact-name-error').should('exist');
		cy.get('#contact-email-error').should('exist');
		cy.get('#contact-subject-error').should('exist');
		cy.get('#contact-message-error').should('exist');
	});

	it('reports every invalid field at once rather than one at a time', () => {
		fill(invalidPayload);
		submit().click();

		cy.get('[id$="-error"]').should('have.length', 4);
	});

	it('percent-encodes values that would otherwise break the URL', () => {
		fill({ ...validPayload, subject: 'Trails & gates: 100% open?' });
		submit().click();

		cy.get('@openDraft').its('firstCall.args.0').then((href: string) => {
			expect(href).to.contain('Trails%20%26%20gates%3A%20100%25%20open%3F');
			expect(new URL(href).searchParams.get('subject')).to.equal('Trails & gates: 100% open?');
		});
	});

	it('does not let a line break in the subject add a second header', () => {
		fill({ ...validPayload, subject: 'Trail question\r\nBcc: someone@example.com' });
		submit().click();

		cy.get('@openDraft').its('firstCall.args.0').then((href: string) => {
			expect(href).to.not.match(/[\r\n]/);
			expect(new URL(href).searchParams.get('subject')).to.not.match(/[\r\n]/);
			expect([...new URL(href).searchParams.keys()]).to.deep.equal(['subject', 'body']);
		});
	});

	it('recovers after a rejected submit once the payload is corrected', () => {
		fill(invalidPayload);
		submit().click();
		cy.get('@openDraft').should('not.have.been.called');

		fill(validPayload);
		submit().click();

		cy.get('[id$="-error"]').should('not.exist');
		cy.get('@openDraft').should('have.been.calledOnce');
	});
});
