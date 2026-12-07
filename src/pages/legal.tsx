import type { LegalPageProps } from '@/types';
import { ACCESSIBILITY_SECTIONS, PRIVACY_SECTIONS, PAGE_SHELL } from '@/constants';
import BackgroundImage from '@/assets/img/background.png';
import { PageHero, SectionHeader } from '@/components';
import { useTranslation } from '@/contexts';
import { Link } from 'react-router-dom';

const LegalPage = ({ kind }: LegalPageProps) => {
	const { tr } = useTranslation();
	const privacy = kind === 'privacy';
	const sections = privacy ? PRIVACY_SECTIONS : ACCESSIBILITY_SECTIONS;
	return <main className='main text-forest-950 dark:text-cream-50'>
		<PageHero title={tr(privacy ? 'Privacy notice' : 'Accessibility statement')} description={tr(privacy ? 'How the current website handles your information.' : 'How we aim to make the site easier to use for everyone.')} backgroundImage={BackgroundImage} />
		<div className={`${PAGE_SHELL} pb-20`}>
			<div className='max-w-3xl'><p className='text-lg leading-relaxed mb-10'>{tr(privacy ? 'This notice explains the information involved when you browse the site, change your preferences, or contact us.' : 'We want visitors to be able to explore the woodland online. This statement describes the accessibility features available on the site and how to report a problem.')}</p>
				{sections.map(({ title, paragraphs }) => <section key={title} className='py-7 border-t border-forest-800/20 dark:border-cream-300/20'><SectionHeader eyebrow='Site information' title={title} />{paragraphs.map((paragraph) => <p key={paragraph} className='mt-4 text-base sm:text-lg leading-relaxed'>{tr(paragraph)}</p>)}</section>)}
				<Link to='/contact' className='inline-flex min-h-11 items-center mt-6 font-normal text-forest-700 dark:text-sage-300 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2'>{tr('Contact us')}</Link>
			</div>
		</div>
	</main>;
};

export { LegalPage };
