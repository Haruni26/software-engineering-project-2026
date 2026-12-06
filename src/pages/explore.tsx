import AnimalsImage from '@/assets/img/animals.png';
import BackgroundImage from '@/assets/img/background.png';
import TrailsImage from '@/assets/img/trails.png';
import TreesImage from '@/assets/img/trees.png';
import { Button, Card, PageHero, SectionHeader } from '@/components';
import { useTranslation } from '@/contexts';
import type { CardType } from '@/types';
import { ArrowRight, Binoculars, Droplets, Footprints, Leaf, Trees } from 'lucide-react';

const paths: CardType[] = [
	{ title: 'Meet the wildlife', desc: 'Discover the birds, mammals, and amphibians that make this woodland their home.', image: AnimalsImage, to: '/animals', icon: Binoculars, action: 'Explore animals' },
	{ title: 'Know the trees', desc: 'Learn to spot familiar trees by their leaves, needles, and bark.', image: TreesImage, to: '/trees', icon: Leaf, action: 'Explore trees' },
	{ title: 'Get ready to visit', desc: 'Find simple ways to prepare for a thoughtful day outdoors.', image: TrailsImage, to: '/visit', icon: Footprints, action: 'Plan a visit' },
];

const habitats = [
	{
		title: 'Yellow birch forest',
		description: 'Look for shiny, bronze bark that curls in thin strips. Compare it with the bright, papery bark of a white birch.',
		icon: Trees,
	},
	{
		title: 'Forest floor',
		description: 'Watch for animal tracks and fallen logs from the trail. Logs and leaf litter give small woodland creatures places to shelter.',
		icon: Leaf,
	},
	{
		title: 'Streams & wetlands',
		description: 'Pause and listen for frogs near the water’s edge. Wetlands hold and filter water and give wildlife places to feed and breed.',
		icon: Droplets,
	},
];

const ExplorePage = () => {
	const { tr } = useTranslation();

	return (
		<main className='main text-forest-950 dark:text-cream-50'>
			<PageHero title={tr('Explore')} description={tr("Discover woodland trails, curious wildlife, and the natural beauty of St. Margaret's Bay.")} backgroundImage={BackgroundImage} />

			<section className='w-full max-w-340 mx-auto px-4 sm:px-6 lg:px-8' aria-labelledby='explore-paths'>
				<SectionHeader eyebrow='Choose your path' title='There is more to discover outside' subtitle='Start with the wildlife, get to know the trees, or prepare for a visit to the woodland.' />

				<div className='grid gap-5 md:grid-cols-3'>
					{paths.map((card) => (
						<Card key={card.to} {...card} />
					))}
				</div>
			</section>

			<section className='w-full max-w-340 mx-auto px-4 sm:px-6 lg:px-8' aria-labelledby='explore-habitats'>
				<SectionHeader eyebrow='Woodland habitats' title='What to look for along the trail' subtitle='Spot yellow birch, look for animal tracks, and listen for frogs near the water.' />

				<ul className='mt-8 grid gap-6 md:grid-cols-3'>
					{habitats.map(({ title, description, icon: Icon }) => (
						<li key={title} className='border-t border-forest-800/15 pt-5 dark:border-cream-300/20'>
							<Icon className='size-7 text-forest-700 dark:text-sage-300' aria-hidden='true' />
							<h3 className='mt-3 text-2xl font-normal'>{tr(title)}</h3>
							<p className='mt-2'>{tr(description)}</p>
						</li>
					))}
				</ul>

				<p className='mt-8 max-w-2xl'>{tr('Stay on marked trails and leave bark, logs, and plants where they are. You can observe the habitat without disturbing it.')}</p>
			</section>

			<section className='w-full max-w-340 mx-auto px-4 pb-20 sm:px-6 lg:px-8'>
				<div className='rounded-4xl bg-forest-800 dark:bg-forest-950 p-8 sm:p-12 text-cream-50 flex flex-col md:flex-row md:items-center md:justify-between gap-8'>
					<div>
						<h2 className='text-3xl sm:text-4xl font-normal'>{tr('Exploring with children?')}</h2>
						<p className='mt-3 max-w-xl leading-relaxed'>{tr('Try a short animal quiz, a nature matching game, and stories from the trees.')}</p>
					</div>
					<Button to='/kids' variant='secondary' size='lg'>
						{tr('Visit the Kids Zone')} <ArrowRight aria-hidden='true' className='size-5' />
					</Button>
				</div>
			</section>
		</main>
	);
};

export { ExplorePage };
