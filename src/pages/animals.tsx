import { ANIMAL_HABITATS, PAGE_SHELL, WILDLIFE_VISITOR_TIPS } from '@/constants';
import { Button, Card, PageHero, SectionHeader } from '@/components';
import { useTranslation } from '@/contexts';
import { cn } from '@/lib';
import { PawPrint } from 'lucide-react';

const AnimalsPage = () => {
	const { tr } = useTranslation();

	return (
		<main className='main text-neutral-950 dark:text-cream-50'>
			<PageHero title={tr('Animals of the woodland')} description={tr('From the treetops to the stream bank, the woodland is full of animals going about their day. Learn who they are and how to share the space.')} />

			{ANIMAL_HABITATS.map((habitat) => (
				<section key={habitat.id} id={habitat.id} aria-labelledby={`${habitat.id}-heading`} className={cn(PAGE_SHELL, 'scroll-mt-28')}>
					<div className={cn('grid gap-8 rounded-4xl bg-cream-200 p-6 text-neutral-950 sm:p-8 lg:gap-10 lg:p-10 dark:bg-neutral-700 dark:text-cream-50')}>
						<div className='flex flex-col gap-4'>
							<SectionHeader eyebrow='Wildlife by habitat' id={`${habitat.id}-heading`} title={habitat.title} subtitle={habitat.intro} />
						</div>

						<ul className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
							{habitat.animals.map((animal) => (
								<li key={animal.name} className='min-w-0'>
									<Card title={animal.name} desc={animal.about} icon={PawPrint} image={animal.image} imageAlt={animal.name} imageFit='cover'>
										<dl className='mt-4 grid gap-3 border-t border-neutral-800/15 pt-4 text-base dark:border-cream-300/20'>
											<div>
												<dt className='text-neutral-700 dark:text-cream-300'>{tr('Look for')}</dt>
												<dd>{tr(animal.lookFor)}</dd>
											</div>
											<div>
												<dt className='text-neutral-700 dark:text-cream-300'>{tr('Best time')}</dt>
												<dd>{tr(animal.bestTime)}</dd>
											</div>
										</dl>
									</Card>
								</li>
							))}
						</ul>
					</div>
				</section>
			))}

			<section aria-labelledby='respect-heading' className={cn(PAGE_SHELL, 'mb-20')}>
				<div className={cn('flex flex-col gap-8 p-6', 'rounded-4xl border border-transparent bg-neutral-800 text-cream-50', 'sm:p-8 lg:p-10', 'dark:border-cream-300/20 dark:bg-neutral-950')}>
					<div className='flex flex-col gap-4'>
						<SectionHeader eyebrow='Wildlife watching' inverse id='respect-heading' title='Meeting wildlife respectfully' subtitle='Most animals hear you long before you see them. A few simple habits keep them safe and keep your visit calm.' />
					</div>

					<ul className='grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2'>
						{WILDLIFE_VISITOR_TIPS.map((tip) => (
							<li key={tip.title} className='pt-4 border-t border-cream-300/20'>
								<h3 className='text-xl font-normal tracking-tight'>{tr(tip.title)}</h3>
								<p className='mt-2 text-base leading-[1.2]'>{tr(tip.text)}</p>
							</li>
						))}
					</ul>
					<div>
						<Button to='/trees' variant='secondary'>{tr('Explore trees')}</Button>
					</div>
				</div>
			</section>
		</main>
	);
};

export { AnimalsPage };
