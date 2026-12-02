import AnimalsImage from '@/assets/img/animals.png';
import TrailsImage from '@/assets/img/trails.png';
import TreesImage from '@/assets/img/trees.png';
import { Button, PageHero } from '@/components';
import { useTranslation } from '@/contexts';
import { ArrowRight, Binoculars, Footprints, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';

const paths = [
	{ title: 'Meet the wildlife', description: 'Discover the birds, mammals, and amphibians that make this woodland their home.', image: AnimalsImage, to: '/animals', icon: Binoculars, action: 'Explore animals' },
	{ title: 'Know the trees', description: 'Learn to spot familiar trees by their leaves, needles, and bark.', image: TreesImage, to: '/trees', icon: Leaf, action: 'Explore trees' },
	{ title: 'Get ready to visit', description: 'Find simple ways to prepare for a thoughtful day outdoors.', image: TrailsImage, to: '/visit', icon: Footprints, action: 'Plan a visit' },
];

const ExplorePage = () => {
	const { tr } = useTranslation();
	return (
		<main className='main text-forest-950 dark:text-cream-50'>
			<PageHero title={tr('Explore')} description={tr("Discover woodland trails, curious wildlife, and the natural beauty of St. Margaret's Bay.")} backgroundImage='https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1100&q=85' />
			<section className='w-full max-w-340 mx-auto px-4 sm:px-6 lg:px-8' aria-labelledby='explore-paths'>
				<div className='max-w-2xl mb-8'>
					<p className='font-bold uppercase tracking-widest text-sm text-forest-700 dark:text-sage-300'>{tr('Choose your path')}</p>
					<h2 id='explore-paths' className='mt-2 text-4xl sm:text-5xl font-black tracking-tight'>{tr('There is more to discover outside.')}</h2>
					<p className='mt-4 text-lg leading-relaxed'>{tr('Start with the wildlife, get to know the trees, or prepare for a visit to the woodland.')}</p>
				</div>
				<div className='grid gap-5 md:grid-cols-3'>
					{paths.map(({ title, description, image, to, icon: Icon, action }) => (
						<article key={to} className='flex flex-col overflow-hidden rounded-4xl bg-cream-100 dark:bg-forest-800 border border-forest-800/10 dark:border-white/10'>
							<div className='h-52 bg-sage-100 dark:bg-forest-600 flex items-center justify-center overflow-hidden'><img src={image} alt='' className='h-full w-full object-contain' /></div>
							<div className='p-6 flex flex-1 flex-col'>
								<Icon className='size-7 text-forest-700 dark:text-sage-300' aria-hidden='true' />
								<h3 className='mt-4 text-2xl font-bold'>{tr(title)}</h3>
								<p className='mt-2 mb-6 leading-relaxed'>{tr(description)}</p>
								<Link to={to} className='mt-auto inline-flex min-h-11 items-center gap-2 font-bold text-forest-700 dark:text-sage-300 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2'>{tr(action)} <ArrowRight className='size-4' aria-hidden='true' /></Link>
							</div>
						</article>
					))}
				</div>
			</section>
			<section className='w-full max-w-340 mx-auto px-4 pb-20 sm:px-6 lg:px-8'>
				<div className='rounded-4xl bg-forest-800 dark:bg-forest-950 p-8 sm:p-12 text-cream-50 flex flex-col md:flex-row md:items-center md:justify-between gap-8'>
					<div><h2 className='text-3xl sm:text-4xl font-black'>{tr('Exploring with children?')}</h2><p className='mt-3 max-w-xl leading-relaxed'>{tr('Try a short animal quiz, a nature matching game, and stories from the trees.')}</p></div>
					<Button to='/kids' variant='secondary' size='lg'>{tr('Visit the Kids Zone')} <ArrowRight aria-hidden='true' className='size-5' /></Button>
				</div>
			</section>
		</main>
	);
};

export { ExplorePage };
