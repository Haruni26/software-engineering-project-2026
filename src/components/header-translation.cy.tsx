import { AudioProvider, TranslationProvider } from '@/contexts';
import { MemoryRouter } from 'react-router-dom';
import { Header } from './header';

describe('Header and TranslationProvider integration', () => {
	it('updates the navigation when visitors switch to French and back to English', () => {
		cy.viewport(1440, 900);
		cy.clearLocalStorage();
		cy.mount(
			<MemoryRouter>
				<AudioProvider>
					<TranslationProvider>
						<Header />
					</TranslationProvider>
				</AudioProvider>
			</MemoryRouter>,
		);

		cy.get('#site-navigation a[href="/"]').should('have.text', 'Home');
		cy.get('button[aria-label="Select language"]').click();
		cy.contains('[role="option"]', 'Français').click();

		cy.get('header nav').should('have.attr', 'aria-label', 'Navigation principale');
		cy.get('#site-navigation a[href="/"]').should('have.text', 'Accueil').and('have.attr', 'lang', 'fr');
		cy.get('#site-navigation a[href="/animals"]').should('have.text', 'Animaux');
		cy.get('button[aria-label="Choisir la langue"]').click();
		cy.contains('[role="option"]', 'English').click();

		cy.get('header nav').should('have.attr', 'aria-label', 'Main navigation');
		cy.get('#site-navigation a[href="/"]').should('have.text', 'Home').and('have.attr', 'lang', 'en');
		cy.get('#site-navigation a[href="/animals"]').should('have.text', 'Animals');
	});
});
