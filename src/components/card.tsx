import { useTranslation } from '@/contexts';
import type { CardType } from '@/types';
import { ArrowRight } from 'lucide-react';
import type { PropsWithChildren } from 'react';
import { Link } from 'react-router-dom';
import { AudioButton } from './audio-button';

type CardProps = PropsWithChildren<Omit<CardType, 'to' | 'image'> & Partial<Pick<CardType, 'to' | 'image'>> & { imageAlt?: string; imageFit?: 'contain' | 'cover'; singleLineTitle?: boolean }>;

const Card = ({ title, desc, to, image, imageAlt, imageFit = 'contain', icon: Icon, action = 'Discover more', audioTranslations, children, singleLineTitle }: CardProps) => {
	const { language, tr } = useTranslation();

	const heading = tr(title);
	const description = tr(desc);
	const actionLabel = tr(action);

	const narration = language === 'fr' ? { fr: `${heading}. ${description}`, ...audioTranslations } : audioTranslations;

	return (
		<article className='flex h-full flex-col overflow-hidden rounded-4xl bg-cream-200 text-neutral-950 dark:bg-neutral-700 dark:text-cream-50 border border-neutral-800/10 dark:border-white/10'>
			{image && (
				<div className='relative h-52 flex items-center justify-center overflow-hidden'>
					<img src={image} alt={imageAlt ? tr(imageAlt) : ''} loading='lazy' decoding='async' className={imageFit === 'cover' ? 'h-full w-full object-cover' : 'h-full w-full object-contain'} />
					{imageAlt && (
						<AudioButton
							text={imageAlt}
							translations={{ fr: tr(imageAlt) }}
							label='Read image description'
							className='absolute right-2 bottom-2 max-w-[calc(100%-1rem)] whitespace-normal text-left'
						/>
					)}
				</div>
			)}

			<div className='p-4 flex flex-1 flex-col bg-cream-100/85 dark:bg-neutral-800/90'>
				<div className='flex flex-wrap items-center gap-3'>
					<Icon className='size-7 shrink-0 shrink-0 text-neutral-700 dark:text-cream-300' aria-hidden='true' />
					{singleLineTitle ? (
						<div className='@container min-w-0 flex-1'>
							<h3 className='truncate text-[clamp(0.875rem,8cqi,1.5rem)] font-normal' title={heading}>{heading}</h3>
						</div>
					) : (
						<h3 className='min-w-0 flex-1 wrap-anywhere text-2xl font-normal'>{heading}</h3>
					)}
					<AudioButton className='size-9 ml-auto' text={`${title}. ${desc}`} translations={narration} />
				</div>

				<p className='mt-2 text-base leading-relaxed'>{description}</p>

				{children}

				{to && (
					<Link to={to} aria-label={action === 'Discover more' ? `${actionLabel}: ${heading}` : undefined} className='mt-auto inline-flex min-h-11 items-center gap-2 font-normal text-base text-neutral-700 dark:text-cream-300 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2'>
						{actionLabel} <ArrowRight className='size-4' aria-hidden='true' />
					</Link>
				)}
			</div>
		</article>
	);
};

export { Card };
