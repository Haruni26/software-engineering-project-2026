import KidsImage from '@/assets/img/kids-zone.png';
import BackgroundImage from '@/assets/img/background.png';
import NatureImage from '@/assets/img/nature-matching.png';
import RaccoonImage from '@/assets/img/raccoon.png';
import TreesImage from '@/assets/img/trees.png';
import { AudioButton, Button, PageHero } from '@/components';
import { useTranslation } from '@/contexts';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';

const activities = [
	{ title: 'Talking Trees', text: 'Listen to a tree and find out why it matters to the forest.', to: '/kids/talking-trees', image: TreesImage, action: 'Listen to the trees' },
	{ title: 'Nature Matching', text: 'Match each living thing with a clue about its home.', to: '/kids/nature-matching', image: NatureImage, action: 'Play matching' },
	{ title: 'Animal Quiz', text: 'Test what you know about woodland animals.', to: '/kids/animal-quiz', image: RaccoonImage, action: 'Take the quiz' },
];

const KidsPage = () => {
	const { tr } = useTranslation();
	return <main className='main text-forest-950 dark:text-cream-50'>
		<PageHero title={tr('Kids Zone')} description={tr('Play, listen, and discover what makes the woodland special.')} backgroundImage={BackgroundImage} />
		<section className='w-full max-w-340 mx-auto px-4 pb-20 sm:px-6 lg:px-8' aria-labelledby='activities-heading'>
			<div className='flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-8'><div><p className='font-normal uppercase tracking-widest text-sm text-forest-700 dark:text-sage-300'>{tr('Little explorers welcome')}</p><h2 id='activities-heading' className='mt-2 text-4xl font-normal'>{tr('Pick an adventure')}</h2></div><img src={KidsImage} alt='' className='w-28 h-28 object-contain' /></div>
			<div className='grid gap-5 md:grid-cols-3'>{activities.map(({ title, text, to, image, action }) => <article key={to} className='rounded-4xl overflow-hidden bg-cream-100 dark:bg-forest-800 border border-forest-800/10 dark:border-white/10 flex flex-col'><div className='h-52 bg-sage-100 dark:bg-forest-600 flex justify-center overflow-hidden'><img src={image} alt='' className='h-full object-contain' /></div><div className='p-6 flex flex-1 flex-col'><h3 className='text-2xl font-normal'>{tr(title)}</h3><p className='mt-3 mb-6 leading-relaxed'>{tr(text)}</p><Link to={to} className='mt-auto inline-flex min-h-11 items-center gap-2 font-normal text-forest-700 dark:text-sage-300 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2'>{tr(action)} <ArrowRight className='size-4' aria-hidden='true' /></Link></div></article>)}</div>
		</section>
	</main>;
};

const ActivityLayout = ({ title, description, children }: { title: string; description: string; children: ReactNode }) => {
	const { tr } = useTranslation();
	return <main className='main text-forest-950 dark:text-cream-50'><PageHero title={tr(title)} description={tr(description)} backgroundImage={BackgroundImage} /><div className='w-full max-w-340 mx-auto px-4 pb-20 sm:px-6 lg:px-8'><Link to='/kids' className='mb-8 inline-flex min-h-11 items-center gap-2 font-normal text-forest-700 dark:text-sage-300 underline underline-offset-4'><ArrowLeft aria-hidden='true' className='size-4' />{tr('Back to Kids Zone')}</Link>{children}</div></main>;
};

const treeStories = [
	{ name: 'Red maple', story: 'Hello! I am a red maple. My leaves turn bright red in fall. Birds rest in my branches, and my leaves help make the air cleaner.', fr: 'Bonjour ! Je suis un érable rouge. Mes feuilles deviennent rouge vif en automne. Les oiseaux se reposent dans mes branches et mes feuilles aident à purifier l’air.' },
	{ name: 'Balsam fir', story: 'Hello! I am a balsam fir. My soft needles stay green in winter. My thick branches give birds a sheltered place to rest.', fr: 'Bonjour ! Je suis un sapin baumier. Mes aiguilles souples restent vertes en hiver. Mes branches épaisses offrent un abri aux oiseaux.' },
	{ name: 'White birch', story: 'Hello! I am a white birch. My bright bark stands out in the forest. Please leave my bark where it is so I can stay healthy.', fr: 'Bonjour ! Je suis un bouleau à papier. Mon écorce claire se remarque dans la forêt. Laissez mon écorce en place pour que je reste en bonne santé.' },
];

const TalkingTreesPage = () => {
	const { tr } = useTranslation();
	return <ActivityLayout title='Talking Trees' description='Meet a few forest trees. Press the audio button to hear their stories.'><div className='grid gap-5 md:grid-cols-3'>{treeStories.map(({ name, story, fr }) => <article key={name} className='rounded-3xl p-6 bg-cream-100 dark:bg-forest-800 border border-forest-800/10 dark:border-white/10'><h2 className='text-2xl font-normal'>{tr(name)}</h2><p className='my-5 leading-relaxed'>{tr(story)}</p><AudioButton text={story} translations={{ fr }} label='Listen to the story' /></article>)}</div><div className='mt-8'><Button to='/trees'>{tr('Explore all trees')} <ArrowRight aria-hidden='true' className='size-4' /></Button></div></ActivityLayout>;
};

const pairs = [
	{ animal: 'Barred owl', home: 'Hollow tree' },
	{ animal: 'River otter', home: 'Stream' },
	{ animal: 'Snowshoe hare', home: 'Forest floor' },
	{ animal: 'Spring peeper', home: 'Wetland' },
];
const shuffledHomes = ['Wetland', 'Hollow tree', 'Forest floor', 'Stream'];

const NatureMatchingPage = () => {
	const { tr } = useTranslation();
	const [selected, setSelected] = useState<string | null>(null);
	const [matched, setMatched] = useState<string[]>([]);
	const [feedback, setFeedback] = useState('');
	const chooseHome = (home: string) => {
		if (!selected) return;
		if (pairs.find((pair) => pair.animal === selected)?.home === home) { setMatched((current) => [...current, selected]); setFeedback('Great match!'); }
		else setFeedback('Try another home.');
		setSelected(null);
	};
	const reset = () => { setSelected(null); setMatched([]); setFeedback(''); };
	return <ActivityLayout title='Nature Matching' description='Pick an animal, then choose where it belongs.'><div className='rounded-4xl p-6 sm:p-10 bg-cream-100 dark:bg-forest-800 border border-forest-800/10 dark:border-white/10'><div className='grid md:grid-cols-2 gap-8'><section aria-labelledby='match-animals'><h2 id='match-animals' className='text-xl font-normal mb-4'>{tr('Choose an animal')}</h2><div className='grid gap-3'>{pairs.map(({ animal }) => <button key={animal} type='button' disabled={matched.includes(animal)} aria-pressed={selected === animal} onClick={() => { setSelected(animal); setFeedback(''); }} className='min-h-14 rounded-xl border-2 border-forest-700 bg-cream-50 dark:bg-forest-950 px-4 text-left font-normal focus-visible:outline-2 focus-visible:outline-offset-2 aria-pressed:bg-sage-300 aria-pressed:text-forest-950 disabled:opacity-50'>{tr(animal)} {matched.includes(animal) && '✓'}</button>)}</div></section><section aria-labelledby='match-homes'><h2 id='match-homes' className='text-xl font-normal mb-4'>{tr('Choose its home')}</h2><div className='grid gap-3'>{shuffledHomes.map((home) => <button key={home} type='button' disabled={!selected || matched.some((animal) => pairs.find((pair) => pair.animal === animal)?.home === home)} onClick={() => chooseHome(home)} className='min-h-14 rounded-xl border-2 border-forest-700 bg-sage-100 dark:bg-forest-600 px-4 text-left font-normal focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50'>{tr(home)}</button>)}</div></section></div><p role='status' aria-live='polite' className='min-h-8 mt-6 font-normal'>{matched.length === pairs.length ? tr('You matched them all!') : tr(feedback)}</p><Button onClick={reset} variant='outline'><RotateCcw aria-hidden='true' className='size-4' />{tr('Play again')}</Button></div></ActivityLayout>;
};

const questions = [
	{ prompt: 'Which animal has a bright red crest?', choices: ['Pileated woodpecker', 'River otter', 'Snowshoe hare'], answer: 0 },
	{ prompt: 'Which animal needs clean streams?', choices: ['Red squirrel', 'River otter', 'Barred owl'], answer: 1 },
	{ prompt: 'Which animal turns white in winter?', choices: ['Black bear', 'Wood turtle', 'Snowshoe hare'], answer: 2 },
];

const AnimalQuizPage = () => {
	const { tr } = useTranslation();
	const [step, setStep] = useState(0);
	const [choice, setChoice] = useState<number | null>(null);
	const [score, setScore] = useState(0);
	const question = questions[step];
	const next = () => { if (choice === question.answer) setScore((value) => value + 1); setStep((value) => value + 1); setChoice(null); };
	const reset = () => { setStep(0); setChoice(null); setScore(0); };
	return <ActivityLayout title='Animal Quiz' description='Three quick questions about the animals of the woodland.'><div className='max-w-2xl rounded-4xl p-6 sm:p-10 bg-cream-100 dark:bg-forest-800 border border-forest-800/10 dark:border-white/10'>{step === questions.length ? <div><h2 className='text-3xl font-normal'>{tr('Great exploring!')}</h2><p role='status' className='mt-4 text-lg'>{tr('Your score')}: {score} / {questions.length}</p><Button className='mt-6' onClick={reset}><RotateCcw aria-hidden='true' className='size-4' />{tr('Try again')}</Button></div> : <div><p className='font-normal text-forest-700 dark:text-sage-300'>{tr('Question')} {step + 1} / {questions.length}</p><h2 className='mt-3 text-2xl sm:text-3xl font-normal'>{tr(question.prompt)}</h2><div role='group' aria-label={tr('Choose an answer')} className='grid gap-3 mt-6'>{question.choices.map((answer, index) => <button type='button' key={answer} aria-pressed={choice === index} onClick={() => setChoice(index)} className='min-h-14 text-left px-4 rounded-xl border-2 border-forest-700 bg-cream-50 dark:bg-forest-950 font-normal aria-pressed:bg-sage-300 aria-pressed:text-forest-950 focus-visible:outline-2 focus-visible:outline-offset-2'>{tr(answer)}</button>)}</div><Button className='mt-6' disabled={choice === null} onClick={next}>{step === questions.length - 1 ? tr('See results') : tr('Next question')} <ArrowRight aria-hidden='true' className='size-4' /></Button></div>}</div><div className='mt-8'><Button to='/animals' variant='outline'>{tr('Learn about animals')} <ArrowRight aria-hidden='true' className='size-4' /></Button></div></ActivityLayout>;
};

export { KidsPage, TalkingTreesPage, NatureMatchingPage, AnimalQuizPage };
