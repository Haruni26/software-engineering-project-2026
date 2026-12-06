import { useTranslation } from '@/contexts';
import type { FC } from 'react';

interface SectionHeaderProps {
	eyebrow: string;
	title: string;
	subtitle: string;
}

const SectionHeader: FC<SectionHeaderProps> = ({ eyebrow, title, subtitle }) => {
	const { tr } = useTranslation();

	return (
		<div className='max-w-2xl mb-8'>
			<p className='font-normal text-xs uppercase tracking-normal text-forest-700 dark:text-sage-300'>{tr(eyebrow)}</p>

			<h2 id='explore-paths' className='mt-2 font-normal text-3xl sm:text-4xl tracking-tight'>
				{tr(title)}
			</h2>

			<p className='mt-2 text-base leading-relaxed'>{tr(subtitle)}</p>
		</div>
	);
};

export { SectionHeader };
