import { useAudio, useTextSize, useTheme, useTranslation } from '@/contexts';
import { Moon, Sun, SunMoon, Volume2, VolumeX, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useRef } from 'react';

const AccessibilitySettings = () => {
	const { canDecrease, canIncrease, decrease, increase, reset } = useTextSize();
	const { cycleTheme, isDarkMode, theme } = useTheme();
	const { t, tr, textLanguage } = useTranslation();
	const { isMuted, toggleMute } = useAudio();

	const dialogRef = useRef<HTMLDialogElement>(null);
	const closeRef = useRef<HTMLButtonElement>(null);
	const triggerRef = useRef<HTMLButtonElement>(null);

	const audioAction = isMuted ? 'unmute' : 'mute';
	const themeAction = theme === 'system' ? 'lightTheme' : theme === 'light' ? 'darkTheme' : 'systemTheme';

	return (
		<>
			<button
				ref={triggerRef}
				type='button'
				aria-label={tr('Accessibility settings')}
				aria-haspopup='dialog'
				aria-controls='accessibility-dialog'
				data-cy='accessibility-settings'
				className='fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-[max(1rem,env(safe-area-inset-left))] z-40 grid size-12 place-items-center rounded-full bg-blue-700 text-white shadow-lg ring-2 ring-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600'
				onClick={() => {
					dialogRef.current?.showModal();
					closeRef.current?.focus();
				}}>
				<svg className='size-6' aria-hidden='true' xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
					<path d='m15 17-3-3' />
					<path d='M8 10s2 1 4 1 4-1 4-1' />
					<path d='m9 17 3-3v-3' />
					<circle cx='12' cy='12' r='10' />
					<circle cx='12' cy='7' r='.5' fill='currentColor' />
				</svg>
			</button>

			<dialog
				id='accessibility-dialog'
				ref={dialogRef}
				aria-labelledby='accessibility-title'
				onClose={() => triggerRef.current?.focus()}
				onClick={(event) => {
					if (event.target !== event.currentTarget) return;

					const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
					const { clientX, clientY } = event;

					if (clientX < left || clientX > right || clientY < top || clientY > bottom) {
						event.currentTarget.close();
					}
				}}
				className='fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-2xl border border-neutral-800/20 bg-cream-50 p-5 text-neutral-900 shadow-xl backdrop:bg-black/60 dark:border-cream-300/20 dark:bg-neutral-900 dark:text-cream-300 outline-none ring-0 focus:outline-none focus:ring-0'>
				<div className='flex items-start justify-between gap-3'>
					<h2 id='accessibility-title' className='text-xl font-normal'>
						{tr('Accessibility settings')}
					</h2>

					<button ref={closeRef} type='button' data-cy='close-accessibility-settings' aria-label={tr('Close accessibility settings')} className='btn btn-primary btn-icon min-h-10 shrink-0' onClick={() => dialogRef.current?.close()}>
						<X aria-hidden='true' className='size-5' />
					</button>
				</div>

				<div className='mt-5 space-y-4'>
					<div role='group' aria-labelledby='accessibility-text-size' className='flex flex-wrap items-center justify-between gap-3'>
						<span id='accessibility-text-size'>{tr('Text size')}</span>
						<div className='flex flex-wrap gap-2'>
							<button type='button' onClick={decrease} disabled={!canDecrease} aria-label={tr('Decrease text size')} className='btn btn-primary btn-icon min-h-10'>
								A-
							</button>

							<button type='button' onClick={reset} aria-label={tr('Reset text size')} className='btn btn-primary btn-icon min-h-10'>
								A
							</button>

							<button type='button' onClick={increase} disabled={!canIncrease} aria-label={tr('Increase text size')} className='btn btn-primary btn-icon min-h-10'>
								A+
							</button>
						</div>
					</div>

					<div className='flex flex-wrap items-center justify-between gap-3'>
						<span>{tr('Display mode')}</span>

						<motion.button type='button' onClick={cycleTheme} aria-label={t(themeAction)} lang={textLanguage(themeAction)} data-cy='theme-toggle' className='btn btn-primary btn-icon min-h-10' whileTap={{ scale: 0.9 }}>
							<motion.span animate={{ rotate: theme === 'system' ? 0 : isDarkMode ? 0 : 360 }} transition={{ duration: 0.3 }}>
								{theme === 'system' ? <SunMoon aria-hidden='true' className='size-5 shrink-0' /> : isDarkMode ? <Moon aria-hidden='true' className='size-5 shrink-0' /> : <Sun aria-hidden='true' className='size-5 shrink-0' />}
							</motion.span>
						</motion.button>
					</div>

					<div className='flex flex-wrap items-center justify-between gap-3'>
						<span>{tr('Audio')}</span>

						<button type='button' onClick={toggleMute} aria-label={t(audioAction)} title={t(audioAction)} lang={textLanguage(audioAction)} className='btn btn-primary btn-icon min-h-10'>
							{isMuted ? <VolumeX aria-hidden='true' className='size-5' /> : <Volume2 aria-hidden='true' className='size-5' />}
						</button>
					</div>
				</div>
			</dialog>
		</>
	);
};

export { AccessibilitySettings };
