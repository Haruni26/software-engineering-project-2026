import { Button, Card, PageHero, SectionHeader } from '@/components';
import { CONSERVATION_HABITATS, PAGE_SHELL, SECTION_CARD_GRID, SECTION_CTA, SECTION_PANEL, VISIT_ESSENTIALS } from '@/constants';
import { useTranslation } from '@/contexts';
import { ArrowRight } from 'lucide-react';

const ConservationPage = () => {
	const { tr } = useTranslation();

	return (
		<main className='main text-neutral-950 dark:text-cream-50'>
			<PageHero
				title={tr('Conservation')}
				description={tr('Explore how forests, wetlands, and wildlife depend on one another, and how your visit can help protect them.')}
			/>

			<section className={PAGE_SHELL} aria-labelledby='conservation-habitats'>
				<div className={SECTION_PANEL}>
					<SectionHeader
						id='conservation-habitats'
						eyebrow='Conservation priorities'
						title='Habitats worth protecting'
						subtitle='Standing trees, fallen wood, and clean water each provide something the woodland’s wildlife needs.'
					/>
					<ul className={SECTION_CARD_GRID}>
						{CONSERVATION_HABITATS.map((card) => (
							<li key={card.title} className='min-w-0'>
								<Card {...card} />
							</li>
						))}
					</ul>
				</div>
			</section>

			<section className={PAGE_SHELL} aria-labelledby='conservation-visit'>
				<div className={SECTION_PANEL}>
					<SectionHeader id='conservation-visit' eyebrow='Trail etiquette' title='Help protect the woodland' />
					<ul className={SECTION_CARD_GRID}>
						{VISIT_ESSENTIALS.map(({ title, text, icon }) => (
							<li key={title} className='min-w-0'>
								<Card title={title} desc={text} icon={icon} />
							</li>
						))}
					</ul>
				</div>
			</section>

			<section className={`${PAGE_SHELL} pb-20`} aria-labelledby='conservation-next'>
				<div className={SECTION_CTA}>
					<SectionHeader id='conservation-next' eyebrow='Plan your outing' title='Get ready for the trail' subtitle='Check the woodland map and visitor information before you head out.' inverse />
					<Button to='/visit' variant='secondary' size='lg' className='self-start md:self-auto'>
						{tr('Plan your visit')} <ArrowRight aria-hidden='true' className='size-5' />
					</Button>
				</div>
			</section>
		</main>
	);
};

export { ConservationPage };
