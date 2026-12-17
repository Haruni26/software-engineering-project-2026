type Language = 'en' | 'fr' | 'mic';

interface RecordingCheck {
	route: string;
	buttonName: string;
	recording: string;
}

// Add an entry after the approved recording and its visitor-facing control are shipped.
// This branch has no approved recordings wired to public AudioButtons.
const approvedRecordings: Partial<Record<Language, RecordingCheck>> = {};

describe('REQ-FUNC-03: prerecorded narration starts within two seconds', () => {
	for (const language of ['en', 'fr', 'mic'] as const) {
		const check = approvedRecordings[language];

		if (!check) {
			it.skip(`${language} — blocked: no approved recording configured`, () => {});
			continue;
		}

		it(`starts and advances real prerecorded narration in ${language}`, () => {
			let clickedAt: number | undefined;
			let startedAt: number | undefined;
			let playingMedia: HTMLMediaElement | undefined;
			let playbackStart = 0;

			cy.viewport(1600, 900);
			cy.visit(check.route, {
				onBeforeLoad(win) {
					win.localStorage.setItem('audio-language', 'en');
				},
			});
			cy.get('header button[aria-label="Select language"]').click();
			cy.get(`[role="option"][lang="${language}"]`).should('be.visible').click();
			cy.window().then((win) => {
				const nativePlay = win.HTMLMediaElement.prototype.play;
				cy.stub(win.HTMLMediaElement.prototype, 'play').callsFake(function (this: HTMLMediaElement) {
					this.addEventListener('playing', () => {
						startedAt = win.performance.now();
						playingMedia = this;
						playbackStart = this.currentTime;
					}, { once: true });
					return nativePlay.call(this);
				});
			});
			cy.get('main button').then(($buttons) => {
				const matching = $buttons.toArray().filter((button) =>
					(button.getAttribute('aria-label') ?? button.textContent?.trim()) === check.buttonName,
				);
				expect(matching, 'designated audio button').to.have.length(1);
				const [button] = matching;
				button.addEventListener('click', () => {
					clickedAt = button.ownerDocument.defaultView!.performance.now();
				}, { once: true, capture: true });
				cy.wrap(button).should('be.enabled').click();
			});
			cy.get('main').should(() => {
				expect(clickedAt, 'audio button activation').to.be.a('number');
				expect(startedAt, 'real media playing event').to.be.a('number');
				expect(startedAt! - clickedAt!, 'playback start latency').to.be.within(0, 2000);
				expect(new URL(playingMedia!.currentSrc).pathname).to.eq(check.recording);
				expect(playingMedia!.currentTime, 'actual playback time').to.be.greaterThan(playbackStart);
			});
		});
	}
});
