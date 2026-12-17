import { AudioContext, TranslationProvider } from '@/contexts';
import { motionValue } from 'motion/react';
import { useState, type ComponentProps } from 'react';
import { AudioButton } from './audio-button';

type AudioState = NonNullable<ComponentProps<typeof AudioContext.Provider>['value']>;
const text = 'The woodland trail';
const translations = { fr: 'Le sentier boisé' };
const sources = { en: '/testing/trail-en.mp3', fr: '/testing/trail-fr.mp3' };
const button = () => cy.get('button[aria-label$=": The woodland trail"]');

function mountButton(overrides: Partial<AudioState> = {}) {
	const play = cy.spy().as('play');
	const pause = cy.spy().as('pause');
	const resume = cy.spy().as('resume');
	const state: AudioState = {
		language: 'en', status: 'idle', rate: 1, supported: true,
		isPlaying: false, isPaused: false, isMuted: false, hasContent: false,
		activeButton: null, progress: motionValue(0), error: null,
		toggleMute() {}, setLanguage() {}, setRate() {}, stop() {}, restart() {},
		registerContent: () => () => {},
		play, pause, resume, ...overrides,
	};
	function Harness() {
		const [current, setCurrent] = useState(state);
		return (
			<AudioContext.Provider value={{
				...current,
				play(...args) {
					play(...args);
					setCurrent((previous) => ({
						...previous, activeButton: args[2] ?? null, status: 'playing', isPlaying: true,
					}));
				},
				pause() {
					pause();
					setCurrent((previous) => ({
						...previous, status: 'paused', isPlaying: false, isPaused: true,
					}));
				},
				resume() {
					resume();
					setCurrent((previous) => ({
						...previous, status: 'playing', isPlaying: true, isPaused: false,
					}));
				},
			}}>
				<TranslationProvider>
					<button type='button'>Keyboard starting point</button>
					<AudioButton text={text} translations={translations} sources={sources} />
				</TranslationProvider>
			</AudioContext.Provider>
		);
	}
	return cy.mount(<Harness />);
}

describe('AudioButton (isolated module)', () => {
	it('passes narration, translations, sources and a button ID to play', () => {
		mountButton();
		button().should('have.attr', 'aria-label', `Read aloud: ${text}`);
		button().click();
		cy.get('@play').should('have.been.calledWithExactly', { en: text, ...translations }, sources, Cypress.sinon.match.string);
	});

	it('exposes a focusable native button to keyboard users', () => {
		mountButton();
		button().should('have.prop', 'tabIndex', 0);
		button().focus().should('be.focused');
	});

	it('tabs to the enabled button and activates it using Enter', () => {
		mountButton();
		cy.contains('button', 'Keyboard starting point').click().should('be.focused');
		cy.press(Cypress.Keyboard.Keys.TAB);
		button().should('be.focused');
		// Supply the Enter character so Chromium invokes the native button action.
		cy.then(async () => {
			const key = { key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13, nativeVirtualKeyCode: 13 };
			await Cypress.automation('remote:debugger:protocol', {
				command: 'Input.dispatchKeyEvent',
				params: { ...key, type: 'keyDown', text: '\r', unmodifiedText: '\r' },
			});
			await Cypress.automation('remote:debugger:protocol', {
				command: 'Input.dispatchKeyEvent',
				params: { ...key, type: 'keyUp' },
			});
		});
		cy.get('@play').should('have.been.calledOnce');
	});

	it('calls pause and resume for the active button', () => {
		mountButton();
		button().click();
		button().should('have.attr', 'aria-label', `Pause reading: ${text}`);
		button().click();
		cy.get('@pause').should('have.been.calledOnce');
		button().should('have.attr', 'aria-label', `Resume reading: ${text}`);
		button().click();
		cy.get('@resume').should('have.been.calledOnce');
	});

	it('prevents activation while muted', () => {
		mountButton({ isMuted: true });
		button().should('be.disabled');
		cy.get('@play').should('not.have.been.called');
	});
});
