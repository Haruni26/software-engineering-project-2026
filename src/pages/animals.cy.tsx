import { AudioProvider, TranslationProvider } from '@/contexts';
import { MemoryRouter } from 'react-router-dom';
import { AnimalsPage } from './animals';

describe('AnimalsPage', () => {
	beforeEach(() => {
		cy.clearLocalStorage();
		cy.mount(
			<MemoryRouter>
				<AudioProvider>
					<TranslationProvider>
						<AnimalsPage />
					</TranslationProvider>
				</AudioProvider>
			</MemoryRouter>,
		);
	});

	it('shows the page title and representative wildlife in all three habitats', () => {
		cy.contains('h1', /^Animals of the woodland$/).should('be.visible');
		const habitats = [
			['in-the-trees', 'In the trees', 'Barred owl'],
			['on-the-forest-floor', 'On the forest floor', 'White-tailed deer'],
			['at-the-waters-edge', 'At the water’s edge', 'River otter'],
		];
		for (const [id, heading, animal] of habitats) {
			cy.get(`section[id="${id}"]`).within(() => {
				cy.contains('h2', heading).should('be.visible');
				cy.contains('h3', animal).should('be.visible');
			});
		}
	});

	it('links from the Animals page body to /trees', () => {
		cy.contains('main a', 'Explore trees').should('be.visible').and('have.attr', 'href', '/trees');
	});
});
