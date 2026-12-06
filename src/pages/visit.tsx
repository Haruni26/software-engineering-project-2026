import TrailsImage from '@/assets/img/trails.png';
import BackgroundImage from '@/assets/img/background.png';
import { Button, PageHero } from '@/components';
import { useTranslation } from '@/contexts';
import { ArrowRight, Backpack, HeartHandshake, MapPin, ShieldCheck } from 'lucide-react';

const essentials = [
	{ title: 'Before you go', text: 'Check current access information before travelling. Bring water, dress for the weather, and choose footwear suited to uneven ground.', icon: Backpack },
	{ title: 'On the trail', text: 'Stay on marked paths, take your litter home, and leave plants, bark, and fallen logs where you find them.', icon: MapPin },
	{ title: 'Share the space', text: 'Watch wildlife from a distance, keep dogs on a leash, and give other visitors room to enjoy the quiet.', icon: HeartHandshake },
];

const VisitPage = () => {
	const { tr } = useTranslation();
	return (
		<main className='main text-forest-950 dark:text-cream-50'>
			<PageHero title={tr('Plan your visit')} description={tr('A little preparation helps you enjoy the woodland and care for the living things around you.')} backgroundImage={BackgroundImage} />
			<section className='w-full max-w-340 mx-auto px-4 sm:px-6 lg:px-8' aria-labelledby='visit-intro'>
				<div className='grid gap-8 lg:grid-cols-2 lg:items-center'>
					<div><p className='text-sm uppercase tracking-widest font-normal text-forest-700 dark:text-sage-300'>{tr('St. Margaret’s Bay, Nova Scotia')}</p><h2 id='visit-intro' className='mt-2 text-4xl sm:text-5xl font-normal'>{tr('Make room for nature.')}</h2><p className='mt-5 max-w-xl text-lg leading-relaxed'>{tr('Woodland Conservation Area is near St. Margaret’s Bay. Explore its forest and wildlife at your own pace, with care for the habitat around you.')}</p></div>
					<div className='rounded-4xl bg-sage-100 dark:bg-forest-600 min-h-72 flex items-center justify-center overflow-hidden'><img src={TrailsImage} alt={tr('Illustration of woodland trails')} className='max-h-88 object-contain' /></div>
				</div>
			</section>
			<section className='w-full max-w-340 mx-auto px-4 sm:px-6 lg:px-8' aria-labelledby='visit-tips'>
				<h2 id='visit-tips' className='text-3xl sm:text-4xl font-normal mb-6'>{tr('A thoughtful visit starts here')}</h2>
				<div className='grid gap-5 md:grid-cols-3'>{essentials.map(({ title, text, icon: Icon }) => <article key={title} className='rounded-3xl bg-cream-100 dark:bg-forest-800 border border-forest-800/10 dark:border-white/10 p-6'><Icon aria-hidden='true' className='size-8 text-forest-700 dark:text-sage-300' /><h3 className='mt-5 text-xl font-normal'>{tr(title)}</h3><p className='mt-3 leading-relaxed'>{tr(text)}</p></article>)}</div>
			</section>
			<section className='w-full max-w-340 mx-auto px-4 pb-20 sm:px-6 lg:px-8'>
				<div className='rounded-4xl bg-forest-800 dark:bg-forest-950 text-cream-50 p-8 sm:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6'>
					<div><ShieldCheck aria-hidden='true' className='size-8 text-sage-300' /><h2 className='mt-4 text-3xl font-normal'>{tr('Need current visitor details?')}</h2><p className='mt-3 max-w-xl leading-relaxed'>{tr('Trail conditions, opening times, parking, and accessibility may change. Contact the team to confirm details before making the trip.')}</p></div>
					<Button to='/contact' variant='secondary' size='lg'>{tr('Contact us')} <ArrowRight aria-hidden='true' className='size-5' /></Button>
				</div>
			</section>
		</main>
	);
};

export { VisitPage };
