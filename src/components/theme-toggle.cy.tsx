import { AudioProvider, ThemeProvider, TranslationProvider } from '@/contexts';
import { ThemeToggle } from './theme-toggle';

const toggle = () => cy.get('[data-cy="theme-toggle"]');
const savedTheme = () => cy.window().its('localStorage').invoke('getItem', 'theme');

describe('ThemeToggle', () => {
	beforeEach(() => {
		cy.clearLocalStorage();
		cy.get('html').invoke('removeClass', 'dark');
		cy.mount(
			<ThemeProvider>
				<AudioProvider>
					<TranslationProvider>
						<ThemeToggle />
					</TranslationProvider>
				</AudioProvider>
			</ThemeProvider>,
		);
	});

	it('renders a button with an accessible label', () => {
		toggle().should('exist');
		toggle().invoke('attr', 'aria-label').should('not.be.empty');
	});

	it('moves system, light, dark, system on each click', () => {
		savedTheme().should('eq', 'system');

	            toggle().click();
				savedTheme().should('eq', 'light');

		toggle().click();
		savedTheme().should('eq', 'dark');
		cy.get('html').should('have.class', 'dark');

		toggle().click();
		savedTheme().should('eq', 'system');
	});

	it('changes its label after each click', () => {
		toggle().invoke('attr', 'aria-label').then((before) => {
			toggle().click();
			toggle().invoke('attr', 'aria-label').should('not.eq', before);
		});
	});
});