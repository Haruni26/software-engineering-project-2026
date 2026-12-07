import { PageHero, SectionHeader } from '@/components';
import { ContactForm } from '@/components/contact-form';
import { PAGE_SHELL } from '@/constants';
import { useTranslation } from '@/contexts';
import { cn } from '@/lib';
import { Mail } from 'lucide-react';

const publicInbox = import.meta.env.VITE_CONTACT_EMAIL?.trim();
const contactEmail = publicInbox || 'contact@woodland.example';

const ContactPage = () => {
	const { tr } = useTranslation();

	return (
		<main className='main'>
			<PageHero title={tr('Contact')} description={tr("Find information about Woodland Conservation Area and exploring St. Margaret's Bay.")} />

			<div className={cn(PAGE_SHELL, 'max-w-2xl pb-16')}>
				<section className='p-6 rounded-4xl border border-forest-800/15 bg-cream-100 text-forest-950 sm:p-8 dark:border-cream-300/20 dark:bg-forest-900 dark:text-cream-50'>
					<Mail aria-hidden='true' className='size-6 text-forest-700 dark:text-sage-300' />

					<SectionHeader eyebrow='Questions and feedback' className='mt-4' title='Get in touch' />

					<p className='mt-3'>{tr('Send a question about the conservation area or share feedback about this website.')}</p>
					<p className='mt-3 break-all'>{contactEmail}</p>
					<p className='mt-3'>{tr(publicInbox ? 'Review and send your message in your email app.' : 'This is a demo form. Messages stay in your browser and are never sent.')}</p>

					<ContactForm {...(publicInbox ? { email: publicInbox } : {})} />
				</section>
			</div>
		</main>
	);
};

export { ContactPage };
