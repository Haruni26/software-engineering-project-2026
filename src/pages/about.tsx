import BackgroundImage from '@/assets/img/background.png';
import { Button, Card, PageHero, SectionHeader } from '@/components';
import { CARE_ITEMS, PAGE_SHELL, SECTION_CARD_GRID, SECTION_CTA, SECTION_PANEL, TEAM_ROLES } from '@/constants';
import { cn } from '@/lib';
import { useTranslation } from '@/contexts';
import { ArrowRight } from 'lucide-react';

const AboutPage = () => {
	const { tr } = useTranslation();

	return (
		<main className='main text-forest-950 dark:text-cream-50'>
			<PageHero title={tr('About')} description={tr('Learn about the woodland, the people who look after it, and why St. Margaret’s Bay is worth protecting.')} backgroundImage={BackgroundImage} />

			<section className={PAGE_SHELL} aria-labelledby='about-intro'>
				<div className={`${SECTION_PANEL} lg:grid-cols-2 lg:items-start`}>
					<div>
						<SectionHeader id='about-intro' eyebrow='Conservation area' title='A woodland on the bay' subtitle='Woodland Conservation Area protects forest, streams, and wetlands on the shore of St. Margaret’s Bay, a short drive west of Halifax on Nova Scotia’s Atlantic coast.' />
						<p className='mt-4 max-w-2xl text-base leading-relaxed'>{tr('It is a place to walk, listen, and learn, for families, visitors, and anyone curious about the Acadian forest.')}</p>
					</div>
					<p className='border-l-2 border-forest-700 pl-4 text-base leading-relaxed dark:border-sage-300'>{tr('St. Margaret’s Bay is part of Mi’kma’ki, the ancestral and unceded territory of the Mi’kmaq. We are grateful to care for and learn from this land.')}</p>
				</div>
			</section>

			<section className={PAGE_SHELL} aria-labelledby='care-heading'>
				<div className={SECTION_PANEL}>
					<SectionHeader id='care-heading' eyebrow='Conservation priorities' title='What we look after' subtitle='The land is a patchwork of forest, water, and rock, and every part of it depends on the others.' />

					<ul className={cn(SECTION_CARD_GRID, 'lg:grid-cols-2')}>
						{CARE_ITEMS.map(({ title, text, icon }) => (
							<li key={title} className='min-w-0'>
								<Card title={title} desc={text} icon={icon} />
							</li>
						))}
					</ul>
				</div>
			</section>

			<section className={PAGE_SHELL} aria-labelledby='team-heading'>
				<div className={SECTION_PANEL}>
					<SectionHeader id='team-heading' eyebrow='People behind the project' title='Meet the team' subtitle='A small group of stewards, educators, and volunteers looks after the woodland and welcomes everyone who visits.' />

					<ul className={cn(SECTION_CARD_GRID, 'lg:grid-cols-2')}>
						{TEAM_ROLES.map(({ role, name, about, icon }) => (
							<li key={role} className='min-w-0'>
								<Card title={role} desc={about} icon={icon}>
									{name && <p className='mt-3 text-sm'>{name}</p>}
								</Card>
							</li>
						))}
					</ul>
				</div>
			</section>

			<section className={`${PAGE_SHELL} pb-20`} aria-labelledby='visit-heading'>
				<div className={SECTION_CTA}>
					<SectionHeader id='visit-heading' eyebrow='Plan your outing' title='Come and see it for yourself' subtitle='The trails are open to everyone. Plan your visit, or get in touch if you have a question.' inverse />
					<div className='flex flex-wrap gap-3'>
						<Button to='/visit' variant='secondary' size='lg'>
							{tr('Plan your visit')} <ArrowRight aria-hidden='true' className='size-5' />
						</Button>
						<Button to='/contact' variant='secondary' size='lg'>
							{tr('Contact us')}
						</Button>
					</div>
				</div>
			</section>
		</main>
	);
};

export { AboutPage };
