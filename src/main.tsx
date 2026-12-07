import { AppRoutes } from '@/app-routes';
import '@/assets/css/index.css';
import { Footer, Header, ScrollToTop } from '@/components';
import { AccessibilitySettings } from '@/components/accessibility-settings';
import { AudioProvider, TextSizeProvider, ThemeProvider, TranslationProvider } from '@/contexts';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter as Router } from 'react-router-dom';

const root = document.getElementById('root');

createRoot(root!).render(
	<StrictMode>
		<ThemeProvider>
			<TextSizeProvider>
				<AudioProvider>
					<TranslationProvider>
						<Router basename={import.meta.env.BASE_URL}>
							<Header />
							<AppRoutes />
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
