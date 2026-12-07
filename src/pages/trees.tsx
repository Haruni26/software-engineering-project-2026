import KejimkujikForestImage from '@/assets/img/trees/kejimkujik-forest.webp';
import { Card, PageHero, SectionHeader } from '@/components';
import { PAGE_SHELL, TREE_GROUPS, TREE_SEASONS } from '@/constants';
import { useTranslation } from '@/contexts';
import { cn } from '@/lib';
import { TreePine } from 'lucide-react';

const TreesPage = () => {
	const { tr } = useTranslation();

	return (
		<main className='main text-forest-950 dark:text-cream-50'>
			<PageHero title={tr('Trees')} description={tr('Get to know the trees of the Acadian forest around St. Margaret’s Bay, and learn how to tell them apart.')} backgroundImage={KejimkujikForestImage} />

			{TREE_GROUPS.map((group) => (
				<section key={group.id} id={group.id} aria-labelledby={`${group.id}-heading`} className={cn(PAGE_SHELL, 'scroll-mt-28')}>
					<div className='grid gap-8 rounded-4xl bg-sage-100 p-6 text-forest-950 sm:p-8 lg:gap-10 lg:p-10 dark:bg-forest-600 dark:text-cream-50'>
						<SectionHeader eyebrow='Tree guide' id={`${group.id}-heading`} title={group.title} subtitle={group.intro} />

						<ul className='grid gap-4 sm:grid-cols-2 lg:grid-cols-2'>
							{group.trees.map((tree) => (
								<li key={tree.name} className='min-w-0'>
									<Card title={tree.name} desc={tree.about} icon={TreePine} image={tree.image} imageAlt={tree.name} imageFit='cover'>
										<dl className='mt-4 grid gap-3 border-t border-forest-800/15 pt-4 text-sm dark:border-cream-300/20'>
											<div>
												<dt className='text-forest-700 dark:text-sage-300'>{tr(group.leafLabel)}</dt>
												<dd>{tr(tree.leaves)}</dd>
											</div>

											<div>
												<dt className='text-forest-700 dark:text-sage-300'>{tr('Bark')}</dt>
												<dd>{tr(tree.bark)}</dd>
											</div>
										</dl>
									</Card>
								</li>
							))}
						</ul>
					</div>
				</section>
			))}

			<section aria-labelledby='seasons-heading' className={cn(PAGE_SHELL, 'mb-20')}>
				<div className={cn('flex flex-col gap-8 p-6', 'rounded-4xl border border-transparent bg-forest-800 text-cream-50', 'sm:p-8 lg:p-10', 'dark:border-cream-300/20 dark:bg-forest-950')}>
					<div className='flex flex-col gap-4'>
						<SectionHeader eyebrow='Seasonal changes' inverse id='seasons-heading' title='What to look for through the year' subtitle='The same trail looks different in every season. Come back and see how many of these trees you can name.' />
					</div>

					<ul className='grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2'>
						{TREE_SEASONS.map((season) => (
							<li key={season.title} className='pt-4 border-t border-cream-300/20'>
								<h3 className='text-xl font-normal tracking-tight'>{tr(season.title)}</h3>
								<p className='mt-2 text-base leading-[1.2]'>{tr(season.text)}</p>
							</li>
						))}
					</ul>
				</div>
			</section>
		</main>
	);
};

export { TreesPage };
