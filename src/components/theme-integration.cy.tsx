import { AudioProvider, ThemeProvider, TranslationProvider, useTheme } from '@/contexts';
import { ThemeToggle } from './theme-toggle';

// Test component that stands in for a page: it only displays what the provider holds
const ModeReader = () => {
	const { theme, isDarkMode } = useTheme();

	return (
		<div>
			<span data-cy='theme'>{theme}</span>
			<span data-cy='is-dark'>{String(isDarkMode)}</span>
		</div>
	);
};

const savedTheme = () => cy.window().its('localStorage').invoke('getItem', 'theme');

describe('ThemeToggle + ThemeProvider (integration)', () => {
	beforeEach(() => {
		cy.clearLocalStorage();
		cy.get('html').invoke('removeClass', 'dark');

		// The Audio and Translation providers are only here because ThemeToggle reads its label from them
		cy.mount(
			<ThemeProvider>
				<AudioProvider>
					<TranslationProvider>
						<ThemeToggle />
						<ModeReader />
					</TranslationProvider>
				</AudioProvider>
			</ThemeProvider>,
		);
	});

	it('starts in system mode when nothing is saved', () => {
		cy.get('[data-cy="theme"]').should('have.text', 'system');
	});

	it('shares the light mode set by the toggle with the rest of the page', () => {
		cy.get('[data-cy="theme-toggle"]').click();

		cy.get('[data-cy="theme"]').should('have.text', 'light');
		cy.get('[data-cy="is-dark"]').should('have.text', 'false');
		cy.get('html').should('not.have.class', 'dark');
	});

	it('adds the dark class to the root element after two activations', () => {
		cy.get('[data-cy="theme-toggle"]').click();
		cy.get('[data-cy="theme-toggle"]').click();

		cy.get('[data-cy="theme"]').should('have.text', 'dark');
		cy.get('[data-cy="is-dark"]').should('have.text', 'true');
		cy.get('html').should('have.class', 'dark');
		savedTheme().should('eq', 'dark');
	});

	it('returns to system mode after three activations', () => {
		cy.get('[data-cy="theme-toggle"]').click();
		cy.get('[data-cy="theme-toggle"]').click();
		cy.get('[data-cy="theme-toggle"]').click();

		cy.get('[data-cy="theme"]').should('have.text', 'system');
		savedTheme().should('eq', 'system');
	});
});