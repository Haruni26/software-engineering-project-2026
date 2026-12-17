import { AudioProvider, TranslationProvider, useAudio } from '@/contexts';
import { AudioButton } from './audio-button';

const narration = 'The woodland trail';
const recording = '/test-audio/woodland-trail.mp3';
const audioButton = () => cy.get('button[aria-label$=": The woodland trail"]');

function MuteControl() {
	const { toggleMute } = useAudio();
	return <button type='button' onClick={toggleMute}>Toggle audio mute</button>;
}

describe('AudioButton with AudioProvider', () => {
	beforeEach(() => {
		cy.clearLocalStorage();
		cy.window().then((win) => {
			const play = cy.stub().resolves().as('playRecording');
			const pause = cy.stub().as('pauseRecording');
			cy.stub(win, 'Audio').callsFake((src: string) => ({ src, play, pause, duration: 10, currentTime: 0 })).as('createRecording');
		});
		cy.mount(
			<AudioProvider>
				<TranslationProvider>
					<AudioButton text={narration} sources={{ en: recording }} />
					<MuteControl />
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
		cy.contains('button', 'Toggle audio mute').click();
		audioButton().should('be.disabled');
		cy.get('@playRecording').should('not.have.been.called');
	});
});
