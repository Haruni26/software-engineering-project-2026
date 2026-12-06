import BackgroundImage from '@/assets/img/background.png';
import { PageHero } from '@/components';
import { useTranslation } from '@/contexts';
import { Link } from 'react-router-dom';

type Section = { title: string; paragraphs: string[] };

const privacySections: Section[] = [
	{ title: 'Information you choose to share', paragraphs: ['The contact form opens a draft in your email application. Its contents are not submitted to the website. If you send the email, your email provider and the recipient handle the message according to their own practices.'] },
	{ title: 'Preferences on your device', paragraphs: ['Your browser stores your selected language and theme in local storage. You can clear these preferences through your browser settings. The audio controls use your browser’s speech features when available.'] },
	{ title: 'Website delivery and images', paragraphs: ['The service that hosts the website may process technical information, such as your IP address and request details, to deliver pages and protect the service. Some images load from Unsplash, so your browser may connect to that provider when displaying them.'] },
	{ title: 'Questions about privacy', paragraphs: ['If you have a question about how the site handles information, use the Contact page. This notice describes the features currently implemented on the website and will be updated if those features change.'] },
];

const accessibilitySections: Section[] = [
	{ title: 'Using the website', paragraphs: ['The site includes keyboard accessible navigation, labelled form fields, text alternatives for meaningful images, and a language selector for English and French. You can use your browser’s zoom and accessibility settings to adjust how the site appears.'] },
	{ title: 'Audio and motion', paragraphs: ['Audio buttons offer an optional way to listen to selected content. Text remains available on the page. Some visual effects respond to reduced motion preferences where supported.'] },
	{ title: 'Feedback and assistance', paragraphs: ['If you encounter a barrier or need information in another format, please describe the page and the problem using the Contact page. We will use your feedback to improve the experience.'] },
];

const LegalPage = ({ kind }: { kind: 'privacy' | 'accessibility' }) => {
	const { tr } = useTranslation();
	const privacy = kind === 'privacy';
	const sections = privacy ? privacySections : accessibilitySections;
	return <main className='main text-forest-950 dark:text-cream-50'>
		<PageHero title={tr(privacy ? 'Privacy notice' : 'Accessibility statement')} description={tr(privacy ? 'How the current website handles your information.' : 'How we aim to make the site easier to use for everyone.')} backgroundImage={BackgroundImage} />
		<div className='w-full max-w-340 mx-auto px-4 pb-20 sm:px-6 lg:px-8'>
			<div className='max-w-3xl'><p className='text-lg leading-relaxed mb-10'>{tr(privacy ? 'This notice explains the information involved when you browse the site, change your preferences, or contact us.' : 'We want visitors to be able to explore the woodland online. This statement describes the accessibility features available on the site and how to report a problem.')}</p>
				{sections.map(({ title, paragraphs }) => <section key={title} className='py-7 border-t border-forest-800/20 dark:border-cream-300/20'><h2 className='text-2xl sm:text-3xl font-normal'>{tr(title)}</h2>{paragraphs.map((paragraph) => <p key={paragraph} className='mt-4 text-base sm:text-lg leading-relaxed'>{tr(paragraph)}</p>)}</section>)}
				<Link to='/contact' className='inline-flex min-h-11 items-center mt-6 font-normal text-forest-700 dark:text-sage-300 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2'>{tr('Contact us')}</Link>
			</div>
		</div>
	</main>;
};

export { LegalPage };
