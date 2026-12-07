import { FEATURE_CARDS, KIDS_CARDS } from '@/constants';
import BackgroundImage from '@/assets/img/background.webp';
import KidImage from '@/assets/img/kid.png';
import LandscapeImage from '@/assets/img/landscape.png';
import TreesImage from '@/assets/img/trees.png';
import { AudioButton, Button, Card, SectionHeader } from '@/components';
import { useTranslation } from '@/contexts';
import { ArrowRight, Compass, Leaf } from 'lucide-react';
import { useEffect, useRef } from 'react';

const LandingPage = () => {
	const { tr } = useTranslation();
	const heroRef = useRef<HTMLElement>(null);
	const backgroundRef = useRef<HTMLImageElement>(null);

	useEffect(() => {
		const hero = heroRef.current;
		const background = backgroundRef.current;

		if (!hero || !background) {
			return;
		}

		const desktopMotion = window.matchMedia('(min-width: 48rem) and (prefers-reduced-motion: no-preference)');

		let frame = 0;
		let currentProgress = 0;

		const updateParallax = () => {
			frame = 0;

			const progress = Math.max(0, Math.min(1, -hero.getBoundingClientRect().top / hero.offsetHeight));
			currentProgress += (progress - currentProgress) * 0.1;

			background.style.transform = `translate3d(0, ${currentProgress * 48}px, 0) scale(${1.08 + currentProgress * 0.08})`;

			if (Math.abs(progress - currentProgress) > 0.001) {
				frame = requestAnimationFrame(updateParallax);
			}
		};

		const handleScroll = () => {
			if (!frame) {
				frame = requestAnimationFrame(updateParallax);
			}
		};

		const stopParallax = () => {
			window.removeEventListener('scroll', handleScroll);
			cancelAnimationFrame(frame);

			frame = 0;
			currentProgress = 0;

			background.style.removeProperty('transform');
		};

		const syncParallax = () => {
			stopParallax();

			if (desktopMotion.matches) {
				updateParallax();
				window.addEventListener('scroll', handleScroll, {
					passive: true,
				});
			}
		};

		syncParallax();
		desktopMotion.addEventListener('change', syncParallax);

		return () => {
			desktopMotion.removeEventListener('change', syncParallax);
			stopParallax();
		};
	}, []);

	return (
		<main className='main'>
			<section ref={heroRef} className='relative isolate min-h-[calc(100dvh-5.5rem)] flex items-center overflow-hidden bg-cream-200'>
				<img ref={backgroundRef} className='absolute inset-0 -z-30 select-none size-full origin-center object-cover object-center will-change-transform' src={BackgroundImage} alt={tr("Illustrated woodland overlooking St. Margaret's Bay with a deer, evergreen trees, and a young explorer")} />
				<div className='absolute inset-0 -z-20 select-none bg-black/60' aria-hidden='true' />

				<div className='relative z-10 w-full max-w-7xl mx-auto -mt-20 px-5 pt-12 sm:pt-16 lg:pt-20 flex flex-col items-center text-center'>
					<div className='mb-5 px-4 py-2 inline-flex items-center gap-2 rounded-full border border-neutral-600/15 bg-cream-50/90 font-normal text-base text-neutral-600 uppercase'>
						<Leaf className='size-5 shrink-0 fill-amber-300' />
						{tr('A world of nature awaits')}
					</div>

					<h1 className='max-w-4xl font-normal text-5xl md:text-8xl text-white tracking-tight leading-[1.04]'>
						{tr('Explore. Learn.')}
						<br />
						{tr('Protect.')}
					</h1>

					<p className='max-w-xl mt-5 font-normal text-white/90 text-base sm:text-lg md:text-xl leading-[1.2]'>{tr('Step into the wonders of Woodland Conservation Area. Discover talking trees, curious wildlife, and the natural beauty of St. Margaret’s Bay.')}</p>

					<div className='w-full mt-8 flex flex-col md:flex-row items-center justify-center gap-4'>
						<Button to='/explore' variant='primary' size='xl' radius='lg' fullWidth={false} className='w-full md:w-auto hover:-translate-y-1'>
							{tr('Start Exploring')}
							<ArrowRight className='size-5 shrink-0 transition-all' />
						</Button>

						<Button to='/visit' variant='secondary' size='xl' radius='lg' fullWidth={false} className='w-full md:w-auto hover:-translate-y-1'>
							<Compass className='size-5 shrink-0' />
							{tr('Plan Your Visit')}
						</Button>
					</div>
				</div>
			</section>

			<section className='relative z-10 w-full px-4 sm:px-8 lg:px-12'>
				<div className='max-w-360 mx-auto p-3 sm:p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 rounded-4xl bg-neutral-800 dark:bg-cream-300 shadow-xl overflow-hidden'>
					{FEATURE_CARDS.map((card) => <Card key={card.to} {...card} />)}
				</div>
			</section>

			<section className='relative z-10 w-full px-4 sm:px-8 lg:px-12'>
				<div className='max-w-360 mx-auto p-3 sm:p-5 grid lg:grid-cols-[1.05fr_.95fr] gap-3 sm:gap-5 rounded-4xl bg-neutral-800 dark:bg-cream-300 shadow-xl text-cream-50 overflow-hidden'>
					<div className='p-6 sm:p-10 lg:p-14 flex flex-col justify-between rounded-4xl bg-cream-300 text-neutral-950 dark:bg-neutral-800 dark:text-cream-50'>
						<SectionHeader
							eyebrow='Our shared home'
							title='A place worth protecting.'
							subtitle='Woodland connects forests, lakes, wildlife and people. Every visit helps us understand this place and care for it for generations to come.'
						/>

						<div className='mt-10 grid grid-cols-2 gap-3 border-t border-neutral-800/20 dark:border-white/15 pt-6 sm:gap-6'>
							<div>
								<p className='text-2xl font-normal text-neutral-700 dark:text-cream-300 sm:text-3xl'>4</p>
								<p className='mt-1 text-base text-neutral-800 dark:text-cream-300'>{tr('ways to explore')}</p>
							</div>

							<div>
								<p className='text-2xl font-normal text-neutral-700 dark:text-cream-300 sm:text-3xl'>1</p>
								<p className='mt-1 text-base text-neutral-800 dark:text-cream-300'>{tr('shared responsibility')}</p>
							</div>
						</div>
					</div>

					<div className='relative min-h-72 lg:min-h-full rounded-4xl bg-cream-300 overflow-hidden'>
						<img className='size-full object-cover transition-transform duration-700 hover:scale-105' src={LandscapeImage} alt={tr('Woodland landscape')} />

						<div className='absolute inset-0 bg-linear-to-t from-neutral-950/60 via-transparent to-transparent' />

						<div className='absolute right-5 bottom-5 left-5 flex items-end justify-between gap-4 text-white'>
							<p className='max-w-xs text-base font-normal leading-[1.2]'>{tr('Protect the quiet places. Share the wonder.')}</p>
							<AudioButton text='Protect the quiet places. Share the wonder.' translations={{ fr: 'Protégez les lieux paisibles. Partagez leur magie.' }} className='size-9' />
						</div>
					</div>
				</div>
			</section>

			<section className='relative z-10 w-full px-4 sm:px-8 lg:px-12'>
				<div className='max-w-360 mx-auto p-3 sm:p-5 grid lg:grid-cols-[.9fr_1.1fr] gap-3 sm:gap-5 rounded-4xl bg-neutral-800 dark:bg-cream-300 shadow-xl text-cream-50 overflow-hidden'>
					<div className='relative min-h-80 p-6 flex items-end rounded-4xl bg-linear-to-b from-cream-100 to-cream-300 overflow-hidden'>
						<img className='absolute inset-x-0 bottom-0 h-[92%] w-full mx-auto object-contain object-bottom transition-all duration-500 hover:scale-105' src={TreesImage} alt={tr('Illustration of a red maple tree')} />

						<div className='relative z-10 max-w-xs p-4 inline-flex items-center justify-center rounded-2xl bg-cream-50/90 font-normal text-base text-neutral-900 shadow-lg backdrop-blur-sm'>
							<p>{tr('Every season brings changes to the woodland.')}</p>
							<AudioButton text='Every season brings changes to the woodland.' translations={{ fr: 'Chaque saison transforme le boisé.' }} />
						</div>
					</div>

					<div className='p-6 sm:p-10 lg:p-14 rounded-4xl bg-neutral-800 text-cream-50'>
						<div className='mb-6 flex items-center justify-between gap-4'>
							<SectionHeader
								eyebrow='Voices of the forest'
								title='Meet the trees.'
								subtitle='Every tree has a role to play. Learn how the red maple supports wildlife, cleans the air, and shapes the forest around us.'
								inverse
							/>

							<span className='text-5xl' aria-hidden='true'>
								🍁
							</span>
						</div>

						<AudioButton label='Listen to a tree' text='Learn more about the red maple and its role in the forest.' translations={{ fr: 'Découvrez l’érable rouge et son rôle dans la forêt.' }} className='mt-8' />
					</div>
				</div>
			</section>

			<section className='relative z-10 w-full px-4 sm:px-8 lg:px-12 mb-20'>
				<div className='p-6 flex items-center gap-3'>
					<img className='h-20 w-auto shrink-0 transition-all duration-300 hover:scale-105' src={KidImage} alt={tr('Kid')} />

					<SectionHeader className='text-neutral-950 dark:text-cream-50' eyebrow='Games and stories' title='Kids Zone' subtitle='Play, learn and explore the forest!' />
				</div>

				<div className='max-w-360 mx-auto p-3 sm:p-5 grid grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))] gap-3 sm:gap-5 rounded-[28px] bg-neutral-800 dark:bg-cream-300 shadow-xl overflow-hidden'>
					{KIDS_CARDS.map((card) => <Card key={card.to} {...card} singleLineTitle />)}
				</div>
			</section>
		</main>
	);
};

export { LandingPage };
