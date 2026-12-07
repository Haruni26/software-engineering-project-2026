import { AudioButton } from '@/components/audio-button';
import WoodlandMap from '@/assets/img/maps/woodland-map.png';
import { Button, Card, PageHero, SectionHeader } from '@/components';
import { PAGE_SHELL, SECTION_CARD_GRID, SECTION_CTA, SECTION_PANEL, VISIT_ESSENTIALS } from '@/constants';
import { useTranslation } from '@/contexts';
import { ArrowRight, Download, Maximize2 } from 'lucide-react';

const mapDescription = 'Illustrated map with a yellow loop through the woodland, starting near the church and passing a well, birch grove, wetland and dock.';

const VisitPage = () => {
	const { tr } = useTranslation();

	return (
		<main className='main text-neutral-950 dark:text-cream-50'>
			<PageHero title={tr('Plan your visit')} description={tr('A little preparation helps you enjoy the woodland and care for the living things around you.')} />

			<section className={PAGE_SHELL} aria-labelledby='visit-map-heading'>
				<div className={`${SECTION_PANEL} lg:grid-cols-2 lg:items-center`}>
					<div>
						<SectionHeader id='visit-map-heading' eyebrow='St. Margaret’s Bay, Nova Scotia' title='Woodland map' subtitle='Use this illustrated map to get oriented. It shows the route from the church toward the birch grove, wetland and lakeside dock.' />

						<p className='mt-4 text-base'>{tr('Check current access and trail conditions before you go.')}</p>

						<div className='mt-6 flex flex-wrap gap-3'>
							<a href={WoodlandMap} target='_blank' rel='noopener' className='btn btn-primary min-h-11 rounded-xl px-4 text-base'>
								<Maximize2 className='size-4 shrink-0' aria-hidden='true' />
								{tr('Open full-size map (new tab)')}
							</a>

							<a href={WoodlandMap} download='woodland-map.png' className='btn min-h-11 rounded-xl border border-neutral-700 px-4 text-base text-neutral-800 hover:bg-cream-100 dark:border-cream-300 dark:text-cream-50 dark:hover:bg-neutral-800'>
								<Download className='size-4 shrink-0' aria-hidden='true' />
								{tr('Download map')}
							</a>
						</div>
					</div>

					<figure className='min-w-0 overflow-hidden rounded-3xl border border-neutral-800/10 bg-cream-50 dark:border-cream-300/20 dark:bg-neutral-800'>
						<img src={WoodlandMap} alt={tr(mapDescription)} width={1254} height={1254} decoding='async' className='aspect-square w-full bg-white object-contain' />
						<figcaption className='p-4'>
							<AudioButton text={mapDescription} translations={{ fr: tr(mapDescription) }} label='Read image description' className='max-w-full whitespace-normal text-left wrap-anywhere' />
						</figcaption>
					</figure>
				</div>
			</section>

			<section className={PAGE_SHELL} aria-labelledby='visit-tips'>
				<div className={SECTION_PANEL}>
					<SectionHeader eyebrow='Trail etiquette' id='visit-tips' title='A thoughtful visit starts here' />

					<ul className={SECTION_CARD_GRID}>
						{VISIT_ESSENTIALS.map(({ title, text, icon }) => (
							<li key={title} className='min-w-0'>
								<Card title={title} desc={text} icon={icon} />
							</li>
						))}
					</ul>
				</div>
			</section>

			<section className={`${PAGE_SHELL} pb-20`} aria-labelledby='visit-contact'>
				<div className={SECTION_CTA}>
					<SectionHeader id='visit-contact' eyebrow='Before you head out' title='Need current visitor details?' subtitle='Trail conditions, opening times, parking, and accessibility may change. Contact the team to confirm details before making the trip.' inverse />

					<Button to='/contact' variant='secondary' size='lg' className='self-start md:self-auto'>
						{tr('Contact us')} <ArrowRight aria-hidden='true' className='size-5' />
					</Button>
				</div>
			</section>
		</main>
	);
};

export { VisitPage };
