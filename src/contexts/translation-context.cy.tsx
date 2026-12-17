import { AudioProvider, TranslationProvider, useTranslation } from '@/contexts';

const TranslationReader = () => {
	const { setLanguage, t, textLanguage } = useTranslation();

	return (
		<>
			<button onClick={() => setLanguage('en')}>English</button>
			<button onClick={() => setLanguage('fr')}>French</button>
			<p data-cy='home-label' lang={textLanguage('home')}>{t('home')}</p>
			<p data-cy='visit-label' lang={textLanguage('visit')}>{t('visit')}</p>
		</>
	);
};

describe('TranslationProvider component', () => {
	it('resolves labels and language metadata in English and French', () => {
		cy.clearLocalStorage();
		cy.mount(
			<AudioProvider>
				<TranslationProvider>
					<TranslationReader />
				</TranslationProvider>
			</AudioProvider>,
		);

		cy.get('[data-cy="home-label"]').should('have.text', 'Home').and('have.attr', 'lang', 'en');

		cy.contains('button', 'French').click();
		cy.get('[data-cy="home-label"]').should('have.text', 'Accueil').and('have.attr', 'lang', 'fr');
		cy.get('[data-cy="visit-label"]').should('have.text', 'Visiter').and('have.attr', 'lang', 'fr');

		cy.contains('button', 'English').click();
		cy.get('[data-cy="home-label"]').should('have.text', 'Home').and('have.attr', 'lang', 'en');
	});
});
