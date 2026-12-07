import { NotFoundPage } from '@/pages/not-found';
import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';

const AboutPage = lazy(() => import('@/pages/about').then((page) => ({ default: page.AboutPage })));
const AnimalsPage = lazy(() => import('@/pages/animals').then((page) => ({ default: page.AnimalsPage })));
const ConservationPage = lazy(() => import('@/pages/conservation').then((page) => ({ default: page.ConservationPage })));
const ContactPage = lazy(() => import('@/pages/contact').then((page) => ({ default: page.ContactPage })));
const ExplorePage = lazy(() => import('@/pages/explore').then((page) => ({ default: page.ExplorePage })));
const LandingPage = lazy(() => import('@/pages/landing').then((page) => ({ default: page.LandingPage })));
const LegalPage = lazy(() => import('@/pages/legal').then((page) => ({ default: page.LegalPage })));
const TreesPage = lazy(() => import('@/pages/trees').then((page) => ({ default: page.TreesPage })));
const VisitPage = lazy(() => import('@/pages/visit').then((page) => ({ default: page.VisitPage })));
const KidsPage = lazy(() => import('@/pages/kids').then((page) => ({ default: page.KidsPage })));
const TalkingTreesPage = lazy(() => import('@/pages/kids').then((page) => ({ default: page.TalkingTreesPage })));
const NatureMatchingPage = lazy(() => import('@/pages/kids').then((page) => ({ default: page.NatureMatchingPage })));
const AnimalQuizPage = lazy(() => import('@/pages/kids').then((page) => ({ default: page.AnimalQuizPage })));

const AppRoutes = () => (
	<Suspense fallback={<main className='main' aria-busy='true' />}>
		<Routes>
			<Route path='/' element={<LandingPage />} />
			<Route path='/explore' element={<ExplorePage />} />
			<Route path='/animals' element={<AnimalsPage />} />
			<Route path='/trees' element={<TreesPage />} />
			<Route path='/visit' element={<VisitPage />} />

			<Route path='/kids' element={<KidsPage />} />
			<Route path='/kids/talking-trees' element={<TalkingTreesPage />} />
			<Route path='/kids/nature-matching' element={<NatureMatchingPage />} />
			<Route path='/kids/animal-quiz' element={<AnimalQuizPage />} />

			<Route path='/about' element={<AboutPage />} />
			<Route path='/conservation' element={<ConservationPage />} />
			<Route path='/contact' element={<ContactPage />} />

			<Route path='/legal/privacy' element={<LegalPage kind='privacy' />} />
			<Route path='/legal/accessibility' element={<LegalPage kind='accessibility' />} />
			<Route path='*' element={<NotFoundPage />} />
		</Routes>
	</Suspense>
);

export { AppRoutes };
