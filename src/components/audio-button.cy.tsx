import { AudioProvider, TranslationProvider, useAudio, type LanguageType } from '@/contexts';
import { AudioButton } from './audio-button';

const narration = 'The woodland trail';
const recording = '/test-audio/woodland-trail.mp3';
const sources = { en: recording, fr: '/test-audio/sentier.mp3', mic: '/test-audio/trail-mic.mp3' };
const audioButton = () => cy.get('button[aria-label$=": The woodland trail"]');

function AudioControls() {
	const { toggleMute, setLanguage, error } = useAudio();
	return (
		<>
			<button type='button' onClick={toggleMute}>Toggle audio mute</button>
			{(['fr', 'mic'] as const).map((language) => (
				<button key={language} type='button' onClick={() => setLanguage(language)}>
					{`Choose ${language}`}
				</button>
			))}
			{error && <p role='alert'>{error}</p>}
		</>
	);
}

describe('AudioButton with AudioProvider', () => {
	beforeEach(() => {
		cy.clearLocalStorage();
		cy.window().then((win) => {
			const play = cy.stub().as('playRecording');
			play.resolves();
			const pause = cy.stub().as('pauseRecording');
			cy.stub(win, 'Audio').callsFake((src: string) => ({ src, play, pause, duration: 10, currentTime: 0 })).as('createRecording');
		});
		cy.mount(
			<AudioProvider>
				<TranslationProvider>
					<AudioButton text={narration} sources={sources} />
					<AudioButton text='An untranslated trail' sources={{ en: recording }} />
					<AudioControls />
				</TranslationProvider>
			</AudioProvider>,
		);
	});

	it('has an accessible name and can start, pause, and resume playback', () => {
		audioButton().should('be.enabled').and('have.attr', 'aria-label', `Read aloud: ${narration}`);
		audioButton().click();
		cy.get('@playRecording').should('have.been.calledOnce');
		cy.get('@createRecording').should('have.been.calledOnceWithExactly', recording);

		audioButton().should('have.attr', 'aria-label', `Pause reading: ${narration}`);
		audioButton().click();
		cy.get('@pauseRecording').should('have.been.calledOnce');

		audioButton().should('have.attr', 'aria-label', `Resume reading: ${narration}`);
		audioButton().click();
		cy.get('@playRecording').should('have.been.calledTwice');
		cy.get('@createRecording').should('have.been.calledOnce');
	});

	it('disables playback while muted', () => {
		// There are two audio buttons in this integration fixture.
		cy.contains('button', 'Toggle audio mute').click();
		audioButton().should('be.disabled');
		cy.get('@playRecording').should('not.have.been.called');
	});

	for (const language of ['fr', 'mic'] satisfies LanguageType[]) {
		it(`selects the ${language} recording`, () => {
			cy.contains('button', `Choose ${language}`).click();
			audioButton().click();
			cy.get('@createRecording').should('have.been.calledOnceWithExactly', sources[language]);
			cy.get('@playRecording').should('have.been.calledOnce');
		});
	}

	it('reports that a Mi’kmaq recording is unavailable', () => {
		cy.contains('button', 'Choose mic').click();
		cy.get('button[aria-label$=": An untranslated trail"]').click();
		cy.get('[role="alert"]').should('include.text', "A Mi'kmaq audio recording is not available");
		cy.get('@createRecording').should('not.have.been.called');
	});
});
