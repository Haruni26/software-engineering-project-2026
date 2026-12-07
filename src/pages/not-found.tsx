import { Button } from '@/components/button';
import { useTranslation } from '@/contexts';

const NotFoundPage = () => {
	const { language } = useTranslation();
	const french = language === 'fr';

	return (
		<main className='mx-auto mt-22 w-full max-w-3xl px-6 py-16'>
			<h1 className='mb-6 text-3xl'>{french ? 'Page introuvable' : 'Page not found'}</h1>
			<Button to='/'>{french ? 'Retour à l’accueil' : 'Back to home'}</Button>
		</main>
	);
};

export { NotFoundPage };
