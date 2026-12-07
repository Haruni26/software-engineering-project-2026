import '@/assets/css/index.css';
import { Footer, Header, ScrollToTop } from '@/components';
import { AccessibilitySettings } from '@/components/accessibility-settings';
import { AudioProvider, TextSizeProvider, ThemeProvider, TranslationProvider } from '@/contexts';
import { AboutPage, AnimalQuizPage, AnimalsPage, ConservationPage, ContactPage, ExplorePage, KidsPage, LandingPage, LegalPage, NatureMatchingPage, TalkingTreesPage, TreesPage, VisitPage } from '@/pages';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';

const root = document.getElementById('root');

createRoot(root!).render(
	<StrictMode>
		<ThemeProvider>
			<TextSizeProvider>
				<AudioProvider>
					<TranslationProvider>
						<Router basename={import.meta.env.BASE_URL}>
							<Header />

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
							</Routes>

							<Footer />
							<AccessibilitySettings />
							<ScrollToTop />
						</Router>
					</TranslationProvider>
				</AudioProvider>
			</TextSizeProvider>
		</ThemeProvider>
	</StrictMode>,
);
