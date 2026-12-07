import { PageHero, SectionHeader } from '@/components';
import { ACCESSIBILITY_SECTIONS, PAGE_SHELL, PRIVACY_SECTIONS } from '@/constants';
import { useTranslation } from '@/contexts';
import type { LegalPageProps } from '@/types';
import { Link } from 'react-router-dom';

const LegalPage = ({ kind }: LegalPageProps) => {
	const { tr } = useTranslation();

	const privacy = kind === 'privacy';
	const sections = privacy ? PRIVACY_SECTIONS : ACCESSIBILITY_SECTIONS;

	return (
		<main className='main text-neutral-950 dark:text-cream-50'>
			<PageHero title={tr(privacy ? 'Privacy Notice' : 'Accessibility Statement')} description={tr(privacy ? 'How the current website handles your information' : 'How we aim to make the site easier to use for everyone')} />

			<div className={`${PAGE_SHELL} pb-20`}>
				<div className='max-w-3xl mx-auto'>
					<p className='text-lg leading-relaxed mb-10'>{tr(privacy ? 'This notice explains the information involved when you browse the site, change your preferences, or contact us.' : 'We want visitors to be able to explore the woodland online. This statement describes the accessibility features available on the site and how to report a problem.')}</p>

					{sections.map(({ title, paragraphs }) => (
						<section key={title} className='py-7'>
							<SectionHeader eyebrow='Site information' title={title} />

							{paragraphs.map((paragraph) => (
								<p key={paragraph} className='mt-4 text-base sm:text-lg leading-relaxed'>
									{tr(paragraph)}
								</p>
							))}
						</section>
					))}

					<Link to='/contact' className='inline-flex min-h-11 items-center mt-6 font-normal text-neutral-700 dark:text-cream-300 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2'>
						{tr('Contact us')}
					</Link>
				</div>
			</div>
		</main>
	);
};

export { LegalPage };
