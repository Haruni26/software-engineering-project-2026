import { EXPLORE_HABITATS, EXPLORE_PATHS, PAGE_SHELL } from '@/constants';
import BackgroundImage from '@/assets/img/background.png';
import { Button, Card, PageHero, SectionHeader } from '@/components';
import { useTranslation } from '@/contexts';
import { ArrowRight } from 'lucide-react';

const ExplorePage = () => {
	const { tr } = useTranslation();

	return (
		<main className='main text-forest-950 dark:text-cream-50'>
			<PageHero title={tr('Explore')} description={tr("Discover woodland trails, curious wildlife, and the natural beauty of St. Margaret's Bay.")} backgroundImage={BackgroundImage} />

			<section className={PAGE_SHELL} aria-labelledby='explore-paths'>
				<SectionHeader id='explore-paths' className='mb-8' eyebrow='Choose your path' title='There is more to discover outside' subtitle='Start with the wildlife, get to know the trees, or prepare for a visit to the woodland.' />

				<div className='grid gap-5 md:grid-cols-3'>
					{EXPLORE_PATHS.map((card) => (
						<Card key={card.to} {...card} />
					))}
				</div>
			</section>

			<section className={PAGE_SHELL} aria-labelledby='explore-habitats'>
				<SectionHeader id='explore-habitats' className='mb-8' eyebrow='Woodland habitats' title='What to look for along the trail' subtitle='Spot yellow birch, look for animal tracks, and listen for frogs near the water.' />

				<ul className='mt-8 grid gap-6 md:grid-cols-3'>
					{EXPLORE_HABITATS.map(({ title, description, icon: Icon }) => (
						<li key={title} className='border-t border-forest-800/15 pt-5 dark:border-cream-300/20'>
							<Icon className='size-7 text-forest-700 dark:text-sage-300' aria-hidden='true' />
							<h3 className='mt-3 text-2xl font-normal'>{tr(title)}</h3>
							<p className='mt-2'>{tr(description)}</p>
						</li>
					))}
				</ul>

				<p className='mt-8 max-w-2xl'>{tr('Stay on marked trails and leave bark, logs, and plants where they are. You can observe the habitat without disturbing it.')}</p>
			</section>

			<section className={`${PAGE_SHELL} pb-20`}>
				<div className='rounded-4xl bg-forest-800 dark:bg-forest-950 p-8 sm:p-12 text-cream-50 flex flex-col md:flex-row md:items-center md:justify-between gap-8'>
					<SectionHeader eyebrow='Family activities' inverse title='Exploring with children?' subtitle='Try a short animal quiz, a nature matching game, and stories from the trees.' />
					<Button to='/kids' variant='secondary' size='lg'>
						{tr('Visit the Kids Zone')} <ArrowRight aria-hidden='true' className='size-5' />
					</Button>
				</div>
			</section>
		</main>
	);
};

export { ExplorePage };
