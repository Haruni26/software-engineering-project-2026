import { PageHero } from './page-hero';

// 1x1 transparent image, so the test does not depend on a real picture file
const TEST_IMAGE = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

describe('PageHero', () => {
	it('renders the title as the main heading', () => {
		cy.mount(<PageHero title='Plan your visit' />);

		cy.get('h1').should('have.length', 1);
		cy.get('h1').should('have.text', 'Plan your visit');
	});

	it('renders the description when one is passed', () => {
		cy.mount(<PageHero title='Explore' description='Discover woodland trails and wildlife.' />);

		cy.contains('p', 'Discover woodland trails and wildlife.').should('be.visible');
	});

	it('does not render a description paragraph when none is passed', () => {
		cy.mount(<PageHero title='Explore' />);

		cy.get('p').should('not.exist');
	});

	it('labels the section with its heading', () => {
		cy.mount(<PageHero title='Animals' />);

		cy.get('section')
			.invoke('attr', 'aria-labelledby')
			.then((headingId) => {
				cy.get('h1').should('have.attr', 'id', headingId);
			});
	});

	it('renders no image when no background image is passed', () => {
		cy.mount(<PageHero title='Trees' />);

		cy.get('img').should('not.exist');
	});

	it('renders the background image with its source and an alt attribute', () => {
		cy.mount(<PageHero title='Trails' backgroundImage={TEST_IMAGE} />);

		cy.get('img').should('have.attr', 'src', TEST_IMAGE);
		cy.get('img').should('have.attr', 'alt');
	});

	it('hides the decorative overlay from screen readers', () => {
		cy.mount(<PageHero title='Trails' backgroundImage={TEST_IMAGE} />);

		cy.get('[aria-hidden="true"]').should('exist');
	});
});
