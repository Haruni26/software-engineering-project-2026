import { Button } from '@/components/button';
import { useTranslation } from '@/contexts';
import { contactSchema, type ContactInput } from '@/schemas/contact';
import { useState, type FormEvent } from 'react';
import { z } from 'zod';

const fields = [
	{ name: 'name', label: 'Name', type: 'text', autoComplete: 'name', maxLength: 100 },
	{ name: 'email', label: 'Email', type: 'email', autoComplete: 'email', maxLength: 254 },
	{ name: 'subject', label: 'Subject', type: 'text', autoComplete: 'off', maxLength: 120 },
	{ name: 'message', label: 'Message', maxLength: 2000 },
] as const;

const fieldClasses = 'w-full px-3 py-2 rounded-lg border border-neutral-800/25 bg-cream-50 text-base text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-700 aria-invalid:border-neutral-950 aria-invalid:border-2 dark:border-cream-300/25 dark:bg-neutral-800 dark:text-cream-50 dark:focus-visible:outline-cream-300 dark:aria-invalid:border-cream-300';

type ContactFormProps = {
	email?: string;
	onOpenDraft?: (href: string) => void;
};

const ContactForm = (props: ContactFormProps) => {
	const { tr } = useTranslation();
	const { email, onOpenDraft } = props;
	const draftMode = 'email' in props;

	const [submitted, setSubmitted] = useState<boolean>(false);
	const [errors, setErrors] = useState<Partial<Record<keyof ContactInput, string[]>>>({});

	const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		if (draftMode && !email) {
			return;
		}

		setSubmitted(false);

		const form = e.currentTarget;
		const result = contactSchema.safeParse(Object.fromEntries(new FormData(form)));

		if (!result.success) {
			const { fieldErrors } = z.flattenError(result.error);

			setErrors(fieldErrors);

			const firstInvalidField = fields.find(({ name }) => fieldErrors[name]?.length);

			if (firstInvalidField) {
				requestAnimationFrame(() => form.querySelector<HTMLElement>(`#contact-${firstInvalidField.name}`)?.focus());
			}

			return;
		}

		setErrors({});

		if (email) {
			const { name, email: replyEmail, subject, message } = result.data;
			const body = `${message}\r\n\r\n${tr('From:')} ${name}\r\n${tr('Reply email:')} ${replyEmail}`;
			const href = `mailto:${email}?subject=${encodeURIComponent(subject.replace(/[\r\n]/g, ' '))}&body=${encodeURIComponent(body)}`;

			if (onOpenDraft) {
				onOpenDraft(href);
			} else {
				window.location.href = href;
			}

			return;
		}

		form.reset();
		setSubmitted(true);
	};

	return (
		<form className='mt-6 flex flex-col gap-4' noValidate onSubmit={handleSubmit} onChange={() => setSubmitted(false)}>
			{fields.map((field) => {
				const id = `contact-${field.name}`;

				const error = errors[field.name]?.[0];

				const inputProps = {
					id,
					name: field.name,
					maxLength: field.maxLength,
					required: true,
					'aria-invalid': Boolean(error),
					'aria-describedby': error ? `${id}-error` : undefined,
					className: fieldClasses,
				};

				return (
					<div key={field.name} className='flex flex-col gap-1.5'>
						<label htmlFor={id} className='text-base font-normal'>
							{tr(field.label)}
						</label>

						{field.name === 'message' ? <textarea {...inputProps} rows={5} minLength={10} /> : <input {...inputProps} type={field.type} autoComplete={field.autoComplete} />}

						{error && (
							<p id={`${id}-error`} className='text-base'>
								{tr(error)}
							</p>
						)}
					</div>
				);
			})}

			<div className='flex flex-col items-start gap-2'>
				<Button type='submit' size='lg' disabled={draftMode && !email}>
					{tr(draftMode ? 'Open email draft' : 'Send message')}
				</Button>

				{draftMode && !email && <p>{tr('Email drafts are unavailable until a public inbox is configured.')}</p>}
			</div>

			<p role='status'>{submitted && tr('Thanks for your message. Your demo submission is complete.')}</p>
		</form>
	);
};

export { ContactForm };
