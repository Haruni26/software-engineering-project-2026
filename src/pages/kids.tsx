import BackgroundImage from '@/assets/img/background.png';
import KidsImage from '@/assets/img/kids-zone.png';
import { Button, Card, PageHero, SectionHeader } from '@/components';
import { ANIMAL_QUIZ_QUESTIONS, KIDS_ACTIVITIES, NATURE_PAIRS, PAGE_SHELL, SECTION_CARD_GRID, SECTION_PANEL, SHUFFLED_HOMES, TREE_STORIES } from '@/constants';
import { useTranslation } from '@/contexts';
import { cn } from '@/lib';
import type { ActivityLayoutProps } from '@/types';
import { ArrowRight, Check, RotateCcw, TreePine } from 'lucide-react';
import { useState } from 'react';

const GAME_BOARD_CLASSES = 'mx-auto grid max-w-5xl gap-4 rounded-4xl bg-sage-100 p-3 dark:bg-forest-950 sm:gap-5 sm:p-5';
const GAME_BAR_CLASSES = 'flex flex-wrap items-center gap-3 rounded-3xl bg-cream-100 px-4 py-3 dark:bg-forest-800';
const GAME_PANEL_CLASSES = 'flex min-w-0 flex-col rounded-3xl bg-cream-100 p-3 dark:bg-forest-800 sm:p-4';
const GAME_TILE_CLASSES =
	'flex min-w-0 flex-col overflow-hidden rounded-2xl border border-forest-800/15 bg-cream-50 text-sm text-forest-950 hover:border-forest-700 dark:border-cream-300/15 dark:bg-forest-950 dark:text-cream-50 dark:hover:border-sage-300 aria-pressed:border-forest-700 aria-pressed:bg-sage-200 dark:aria-pressed:border-sage-300 dark:aria-pressed:bg-cream-300 dark:aria-pressed:text-forest-950 disabled:opacity-65';

const GameProgress = ({ label, value, total }: { label: string; value: number; total: number }) => (
	<div className={`${GAME_BAR_CLASSES} justify-between`}>
		<p className='text-sm'>{label}</p>

		<div role='progressbar' aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={total} className='flex gap-1.5'>
			{Array.from({ length: total }, (_, index) => (
				<span key={index} className={`h-2 w-7 rounded-full sm:w-10 ${index < value ? 'bg-forest-700 dark:bg-sage-300' : 'bg-forest-800/20 dark:bg-cream-300/20'}`} />
			))}
		</div>
	</div>
);

const KidsPage = () => {
	const { tr } = useTranslation();

	return (
		<main className='main text-forest-950 dark:text-cream-50'>
			<PageHero title={tr('Kids Zone')} description={tr('Play, listen, and discover what makes the woodland special')} backgroundImage={BackgroundImage} />

			<section className={`${PAGE_SHELL} pb-20`} aria-labelledby='activities-heading'>
				<div className={SECTION_PANEL}>
					<div className='flex items-center justify-between gap-4'>
						<SectionHeader id='activities-heading' eyebrow='Little explorers welcome' title='Pick an adventure' />
						<img src={KidsImage} alt='' className='size-20 shrink-0 object-contain sm:size-28' />
					</div>

					<ul className={`${SECTION_CARD_GRID} rounded-4xl bg-forest-800 p-3 shadow-xl dark:bg-cream-300 sm:p-5`}>
						{KIDS_ACTIVITIES.map(({ title, text, to, image, action, icon }) => (
							<li key={to} className='min-w-0'>
								<Card title={title} desc={text} to={to} image={image} action={action} icon={icon} />
							</li>
						))}
					</ul>
				</div>
			</section>
		</main>
	);
};

const ActivityLayout = ({ title, description, children }: ActivityLayoutProps) => {
	const { tr } = useTranslation();

	return (
		<main className='main text-forest-950 dark:text-cream-50'>
			<PageHero title={tr(title)} description={tr(description)} backgroundImage={BackgroundImage} />
			<div className={`${PAGE_SHELL} pb-20`}>{children}</div>
		</main>
	);
};

const TalkingTreesPage = () => {
	const { tr } = useTranslation();

	return (
		<ActivityLayout title='Talking Trees' description='Meet a few forest trees. Press the audio button to hear their stories.'>
			<section className={SECTION_PANEL} aria-labelledby='tree-stories-heading'>
				<SectionHeader id='tree-stories-heading' eyebrow='Voices of the forest' title='Listen to the trees' />

				<ul className={SECTION_CARD_GRID}>
					{TREE_STORIES.map(({ name, story, fr, image }) => (
						<li key={name} className='min-w-0'>
							<Card title={name} desc={story} audioTranslations={{ en: story, fr }} icon={TreePine} image={image} imageAlt={name} imageFit='cover' />
						</li>
					))}
				</ul>

				<div>
					<Button to='/trees'>
						{tr('Explore all trees')} <ArrowRight aria-hidden='true' className='size-4' />
					</Button>
				</div>
			</section>
		</ActivityLayout>
	);
};

const NatureMatchingPage = () => {
	const { tr } = useTranslation();

	const [selected, setSelected] = useState<string | null>(null);
	const [matched, setMatched] = useState<string[]>([]);
	const [feedback, setFeedback] = useState('');

	const total = NATURE_PAIRS.length;
	const isComplete = matched.length === total;

	const chooseHome = (home: string) => {
		if (!selected) {
			return;
		}

		if (NATURE_PAIRS.find((pair) => pair.animal === selected)?.home === home) {
			setMatched((current) => [...current, selected]);
			setFeedback('Great match!');
		} else {
			setFeedback('Try another home');
		}

		setSelected(null);
	};

	const reset = () => {
		setSelected(null);
		setMatched([]);
		setFeedback('');
	};

	return (
		<ActivityLayout title='Nature Matching' description='Pick an animal, then choose where it belongs.'>
			<div className={GAME_BOARD_CLASSES}>
				<GameProgress label={`${tr('Matches found')} ${matched.length} / ${total}`} value={matched.length} total={total} />

				<div className='grid gap-4 md:grid-cols-2'>
					<section className={GAME_PANEL_CLASSES} aria-labelledby='match-animals'>
						<SectionHeader id='match-animals' className='mb-3' title='Choose an animal' />

						<div className='grid flex-1 grid-cols-2 auto-rows-fr gap-2 sm:gap-3'>
							{NATURE_PAIRS.map(({ animal, image }) => (
								<button
									key={animal}
									type='button'
									className={GAME_TILE_CLASSES}
									disabled={matched.includes(animal)}
									aria-pressed={selected === animal}
									onClick={() => {
										setSelected(animal);
										setFeedback('');
									}}>
									<img src={image} alt='' className='aspect-video w-full object-cover' />

									<span className='flex min-h-10 items-center justify-between gap-1 px-2 py-1.5 sm:px-3'>
										{tr(animal)}
										{matched.includes(animal) && <Check aria-label={tr('Matched')} className='size-4 shrink-0' />}
									</span>
								</button>
							))}
						</div>
					</section>

					<section className={GAME_PANEL_CLASSES} aria-labelledby='match-homes'>
						<SectionHeader id='match-homes' className='mb-3' title='Choose its home' />

						<div className='grid flex-1 grid-cols-2 auto-rows-fr gap-2 sm:gap-3'>
							{SHUFFLED_HOMES.map(({ name, icon: Icon }) => {
								const isMatched = NATURE_PAIRS.some((pair) => pair.home === name && matched.includes(pair.animal));

								return (
									<button key={name} type='button' className={`${GAME_TILE_CLASSES} min-h-22 items-center justify-center gap-2 px-2 py-2 text-center`} disabled={!selected || isMatched} onClick={() => chooseHome(name)}>
										<span className='grid size-11 place-items-center rounded-2xl bg-sage-100 text-forest-700 dark:bg-forest-700 dark:text-sage-300'>
											<Icon aria-hidden='true' className='size-6' />
										</span>

										<span>{tr(name)}</span>

										{isMatched && <Check aria-label={tr('Matched')} className='size-4' />}
									</button>
								);
							})}
						</div>
					</section>
				</div>

				<div className={`${GAME_BAR_CLASSES} justify-between`}>
					<p role='status'>{tr(isComplete ? 'You matched them all!' : feedback || (selected ? 'Now choose a habitat' : 'Pick an animal to start'))}</p>

					<Button onClick={reset} variant='secondary'>
						<RotateCcw aria-hidden='true' className='size-4' /> {tr('Play again')}
					</Button>
				</div>
			</div>
		</ActivityLayout>
	);
};

const AnimalQuizPage = () => {
	const { tr } = useTranslation();

	const [step, setStep] = useState(0);
	const [choice, setChoice] = useState<number | null>(null);
	const [score, setScore] = useState(0);

	const total = ANIMAL_QUIZ_QUESTIONS.length;
	const question = ANIMAL_QUIZ_QUESTIONS[step];

	const next = () => {
		if (!question || choice === null) {
			return;
		}

		if (choice === question.answer) {
			setScore((value) => value + 1);
		}

		setStep((value) => value + 1);
		setChoice(null);
	};

	const reset = () => {
		setStep(0);
		setChoice(null);
		setScore(0);
	};

	return (
		<ActivityLayout title='Animal Quiz' description='Three quick questions about the animals of the woodland.'>
			<section className={GAME_BOARD_CLASSES} aria-labelledby='quiz-heading'>
				<GameProgress label={`${tr('Question')} ${Math.min(step + 1, total)} / ${total}`} value={step} total={total} />

				{question ? (
					<div className='grid gap-4'>
						<div className={`${GAME_PANEL_CLASSES} justify-center`}>
							<h2 id='quiz-heading' className='text-xl font-normal tracking-tight sm:text-2xl'>
								{tr(question.prompt)}
							</h2>
						</div>

						<div role='group' aria-label={tr('Choose an answer')} className={`${GAME_PANEL_CLASSES} gap-2`}>
							{question.choices.map((answer, index) => (
								<button key={answer} type='button' className={cn(GAME_TILE_CLASSES, 'min-h-11 w-full flex-row items-center justify-between gap-3 px-4 py-2 text-left')} aria-pressed={choice === index} onClick={() => setChoice(index)}>
									{tr(answer)}
									{choice === index && <Check aria-hidden='true' className='size-4 shrink-0' />}
								</button>
							))}
						</div>
					</div>
				) : (
					<div className={GAME_PANEL_CLASSES}>
						<SectionHeader id='quiz-heading' title='Great exploring!' />
						<p role='status' className='mt-2 text-base'>
							{tr('Your score')}: {score} / {total}
						</p>
					</div>
				)}

				<div className={`${GAME_BAR_CLASSES} justify-between`}>
					<Button to='/animals' variant='outline'>
						{tr('Learn about animals')}
					</Button>
					{question ? (
						<Button disabled={choice === null} onClick={next}>
							{tr(step === total - 1 ? 'See results' : 'Next question')} <ArrowRight aria-hidden='true' className='size-4' />
						</Button>
					) : (
						<Button onClick={reset}>
							<RotateCcw aria-hidden='true' className='size-4' /> {tr('Try again')}
						</Button>
					)}
				</div>
			</section>
		</ActivityLayout>
	);
};

export { AnimalQuizPage, KidsPage, NatureMatchingPage, TalkingTreesPage };
