describe('Woodland presentation smoke tests', () => {
	for (const route of ['/', '/explore', '/animals', '/trees', '/visit', '/about', '/conservation', '/contact', '/legal/privacy', '/legal/accessibility', '/kids', '/kids/talking-trees', '/kids/nature-matching', '/kids/animal-quiz']) {
		it(`opens and reloads ${route}`, () => {
			cy.visit(route);
			cy.get('main h1').should('be.visible');
			cy.reload();
			cy.get('main h1').should('be.visible');
		});
	}

	it('shows a recovery link on an unknown route', () => {
		cy.visit('/release-check-missing-page');
		cy.contains('h1', 'Page not found');
		cy.contains('a', 'Back to home').click();
		cy.location('pathname').should('match', /\/$/);
	});

	it('validates and confirms a local contact demo submission', () => {
		cy.visit('/contact');
		cy.contains('button', 'Send message').click();
		cy.focused().should('have.id', 'contact-name');
		cy.get('#contact-name-error').should('be.visible');

		cy.get('#contact-name').type('Demo Visitor');
		cy.get('#contact-email').type('demo@example.org');
		cy.get('#contact-subject').type('Trail question');
		cy.get('#contact-message').type('Is the lower trail open today?');
		cy.contains('button', 'Send message').click();
		cy.contains('[role="status"]', 'Thanks for your message. Your demo submission is complete.').should('be.visible');
		cy.get('#contact-name').should('have.value', '');
	});

	it('keeps settings usable when browser storage is blocked', () => {
		cy.viewport(390, 740);
		cy.visit('/', {
			onBeforeLoad(window) {
				cy.stub(window.Storage.prototype, 'getItem').throws('SecurityError');
				cy.stub(window.Storage.prototype, 'setItem').throws('SecurityError');
			},
		});
		cy.get('html').should('have.attr', 'lang', 'en');
		cy.get('[data-cy="accessibility-settings"]').click();
		cy.get('dialog').should('be.visible');
		cy.focused().should('have.attr', 'data-cy', 'close-accessibility-settings');
		cy.get('button[aria-label="Increase text size"]').click();
		cy.get('html').should('have.attr', 'style').and('include', '--text-scale: 1.15');
		cy.get('[data-cy="theme-toggle"]').click().click();
		cy.get('html').should('have.class', 'dark');
		cy.get('[data-cy="close-accessibility-settings"]').click();
		cy.focused().should('have.attr', 'data-cy', 'accessibility-settings');
	});

	it('completes and resets Nature Matching', () => {
		cy.visit('/kids/nature-matching');
		for (const [animal, habitat] of [
			['Barred owl', 'Hollow tree'],
			['River otter', 'Stream'],
			['Snowshoe hare', 'Forest floor'],
			['Spring peeper', 'Wetland'],
		]) {
			cy.contains('button', animal).click();
			cy.contains('button', habitat).click();
		}
		cy.contains('[role="status"]', 'You matched them all!');
		cy.contains('button', 'Play again').click();
		cy.contains('Matches found 0 / 4');
	});

	it('scores and resets the Animal Quiz', () => {
		cy.visit('/kids/animal-quiz');
		for (const [answer, next] of [
			['Pileated woodpecker', 'Next question'],
			['River otter', 'Next question'],
			['Snowshoe hare', 'See results'],
		]) {
			cy.contains('button', answer).click();
			cy.contains('button', next).click();
		}
		cy.contains('[role="status"]', 'Your score: 3 / 3');
		cy.contains('button', 'Try again').click();
		cy.contains('Which animal has a bright red crest?');
	});

	it('points both map controls to the published image', () => {
		cy.visit('/visit');
		cy.contains('a', 'Open full-size map')
			.should('have.attr', 'target', '_blank')
			.invoke('attr', 'href')
			.then((url) => {
				expect(url).to.be.a('string');
				cy.contains('a', 'Download map').should('have.attr', 'href', url);
				cy.contains('a', 'Download map').should('have.attr', 'download', 'woodland-map.png');
				cy.request(url!).its('headers.content-type').should('include', 'image/png');
			});
	});
});
