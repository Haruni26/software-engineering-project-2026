import { AudioProvider, TranslationProvider } from '@/contexts';
import { MemoryRouter } from 'react-router-dom';
import { Header } from './header';

describe('Header component', () => {
	it('renders the linked logo/image, subtitle, and seven navigation links in order', () => {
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

		cy.get('header nav[aria-label="Main navigation"]').within(() => {
			cy.contains('a', 'Woodland Conservation Area')
				.should('have.attr', 'href', '/')
				.within(() => {
					cy.get('img')
						.should('be.visible')
						.and(($logo) => {
							expect(($logo[0] as HTMLImageElement).naturalWidth).to.be.greaterThan(0);
						});
					cy.contains('p', "St. Margaret's Bay, Nova Scotia").should('be.visible');
				});

			cy.get('#site-navigation a').should(($links) => {
				const links = [...$links].map((link) => [link.textContent?.trim(), link.getAttribute('href')]);
				expect(links).to.deep.equal([
					['Home', '/'],
					['Explore', '/explore'],
					['Animals', '/animals'],
					['Trees', '/trees'],
					['Visit', '/visit'],
					['Kids', '/kids'],
					['About', '/about'],
				]);
			});
		});
	});
});
