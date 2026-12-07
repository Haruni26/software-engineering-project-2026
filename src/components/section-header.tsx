import { useTranslation } from '@/contexts';
import { cn } from '@/lib';

interface SectionHeaderProps {
	id?: string;
	eyebrow?: string;
	title: string;
	subtitle?: string;
	className?: string;
	inverse?: boolean;
}

const SectionHeader = ({ id, eyebrow, title, subtitle, className, inverse }: SectionHeaderProps) => {
	const { tr } = useTranslation();

	return (
		<div className={cn('min-w-0 max-w-2xl wrap-anywhere', className)}>
			{eyebrow && (
				<p className={cn('mb-2 text-base font-normal uppercase tracking-normal', inverse ? 'text-cream-300' : 'text-neutral-700 dark:text-cream-300')}>
					{tr(eyebrow)}
				</p>
			)}

			<h2 id={id} className='text-3xl font-normal tracking-tight sm:text-4xl'>
				{tr(title)}
			</h2>

			{subtitle && <p className='mt-2 text-base leading-relaxed'>{tr(subtitle)}</p>}
		</div>
	);
};

export { SectionHeader };
