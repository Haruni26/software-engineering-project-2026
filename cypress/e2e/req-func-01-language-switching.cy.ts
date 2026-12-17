const pages = [
	{ path: '/', en: 'Explore. Learn. Protect.', fr: 'Explorez. Apprenez. Protégez.' },
	{ path: '/explore', en: 'Explore', fr: 'Explorer' },
	{ path: '/animals', en: 'Animals of the woodland', fr: 'Les animaux de la forêt' },
	{ path: '/trees', en: 'Trees', fr: 'Arbres' },
	{ path: '/visit', en: 'Plan your visit', fr: 'Préparer votre visite' },
	{ path: '/kids', en: 'Kids Zone', fr: 'Coin des enfants' },
	{ path: '/about', en: 'About', fr: 'À propos' },
] as const;

const expectedNavigation = {
	en: ['Home', 'Explore', 'Animals', 'Trees', 'Visit', 'Kids', 'About'],
	fr: ['Accueil', 'Explorer', 'Animaux', 'Arbres', 'Visiter', 'Enfants', 'À propos'],
};

const normalizedText = (element: HTMLElement | null | undefined) => (element?.innerText ?? '').replace(/\s+/g, ' ').trim();

describe('REQ-FUNC-01: language switching', () => {
	beforeEach(() => cy.viewport(1440, 900));

	for (const page of pages) {
		it(`updates the navigation and heading within one second on ${page.path}`, () => {
			cy.visit(page.path);
			cy.get('main h1').should(($heading) => {
				expect(normalizedText($heading[0])).to.equal(page.en);
			});

			const switchTo = (language: 'en' | 'fr', option: string) => {
				let clickedAt: number | undefined;
				cy.get('header button[aria-haspopup="listbox"]').click();
				cy.contains('header [role="option"]', option).then(($option) => {
					$option[0].addEventListener(
						'click',
						() => {
							clickedAt = performance.now();
						},
						{ capture: true, once: true },
					);
					cy.wrap($option).click();
				});

				cy.get('body', { timeout: 1000 }).should(($body) => {
					const links = [...$body[0].querySelectorAll<HTMLAnchorElement>('header #site-navigation a')];
					expect(links.map(normalizedText)).to.deep.equal(expectedNavigation[language]);
					expect(normalizedText($body[0].querySelector<HTMLHeadingElement>('main h1'))).to.equal(page[language]);
					expect(clickedAt, 'language option received a click').to.be.a('number');
					expect(performance.now() - clickedAt!, 'milliseconds from click to updated text').to.be.at.most(1000);
				});
			};

			switchTo('fr', 'Français');
			switchTo('en', 'English');
		});
	}
});
