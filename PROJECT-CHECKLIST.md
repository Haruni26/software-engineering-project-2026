# Woodland Conservation Area project checklist

CSCI 3428 · Vibe Coders · Review of `context/` and `src/contexts/`. Boxes represent work or evidence to verify. This is a requirements inventory and a limited review of the five context source files. It is not a full implementation or submission-status audit.

## 1. Resolve scope and acceptance before marking work done

- [ ] Confirm the named MVP content page in addition to Home. The SRS commits to Home plus at least one content page in three languages. The STPP tests translated navigation and headings on all seven main pages.
- [ ] Preserve the trilingual course acceptance targets unless an approved change explicitly revises them. The earlier instruction to add the third language later conflicts with the written SRS and STPP. Record any approval and revise the requirements, architecture and test plan together.
- [ ] Resolve the audio editor gap. SRS 005 and 010 require an approved editor sign-in/upload workflow. The architecture also includes it. The STPP excludes the editor because the build lacks it. The contact-form test does not replace those requirements without a documented scope change.
- [ ] Record Talking Trees, ecosystem, children's access, Yellow Birch and wetlands as stakeholder priorities. Confirm delivery phase, especially for Talking Trees, which the October 5 notes prioritize but the SRS MVP list does not explicitly include.
- [ ] Keep Woodland and Eskasoni language-app requirements distinct. Woodland requires English, French and the local St. Margaret’s Bay Mi’kmaq dialect. Eskasoni calls for Mi’kmaw first, smaller English translations and no French. Confirm any proposed reuse with the stakeholders.
- [ ] Reconcile hour tracking. The project SRS uses 35 hours per member as the MVP planning envelope. Verify the official course/service-learning hour requirement separately.
- [x] Reviewed both theme palettes against the SRS. Primary controls now use charcoal in light mode and cream in dark mode. Invalid contact fields use inline text and a stronger neutral border.
- [ ] Track each requirement with owner, source, priority, approval, implementation link, test or review evidence and status. Record missing assets, approvals, failures and exclusions explicitly.
- [ ] Preserve both timing conditions when they differ. SRS 007 uses desktop Chrome on stable 25 Mbps for 2-second language switching. STPP REQ-FUNC-01 uses a 1-second switch check. SRS 008 measures primary content within 3 seconds under agreed conditions. STPP REQ-PERF-04 measures destination heading within 2 seconds on local Vite.
- [ ] Verify the final submission instructions in Brightspace. The folder records December 9 for the project and test artifacts, but does not contain a separate complete final submission brief.

## 2. Woodland site and content

- [ ] Home and chosen MVP page have complete reviewed text, image descriptions and recordings for all three languages.
- [ ] Main navigation displays the pine-tree logo, “St. Margaret’s Bay, Nova Scotia” subtitle and Home, Explore, Animals, Trees, Visit, Kids and About in that order.
- [ ] Every main destination opens directly, has an appropriate main heading and works through the shared navigation.
- [ ] Explore and Visit content covers approved ecosystem, trails, access and visitor information. Review conservation facts and operational details with the client.
- [ ] Animals page includes the three habitat sections, Barred owl, White-tailed deer and River otter, plus its Trees link to `/trees`.
- [ ] Trees page includes its PageHero and tree content sections. Give Yellow Birch forest and wetland distinct, visible treatment across relevant pages.
- [ ] Kids provides a child-accessible experience within scope. Review readability, interaction and accessibility with the intended audience.
- [ ] About includes the area and team sections. Verify stakeholder-approved attribution.
- [ ] Verify Contact, legal pages, footer and linked pages in the broader site scope. Include their English–French strings and navigation where applicable.
- [ ] Inventory each image, map, recording and sourced ecological fact. Record provenance, rights, attribution, approval, language and applicable section.
- [ ] Use images suitable for the local Nova Scotian environment and conservation philosophy. Review identification, alt text, audio descriptions and captions with the content owners.
- [ ] For Talking Trees, confirm stations, coordinates or physical markers, expected behavior outside the vicinity, visitor guidance and the game decision.
- [ ] If QR is selected, validate on-site signage, scans, durable links and the correct station landing content. If GPS is selected, validate location permission, proximity behavior and the denied/unavailable-location experience.
- [ ] If the location game is accepted, validate stations, progression, local content and child accessibility.

## 3. Language, metadata and discoverability

- [ ] SRS 003–004. Provide a recognizable language control with English, French and local Mi’kmaq. Verify keyboard use, accessible labels, selection state and selectors in mobile navigation.
- [ ] Translate all headings, body text, navigation, button labels, errors, alt text and image descriptions in agreed scope. Keep approved terminology and orthography, including apostrophes, rendering correctly.
- [ ] Use independent approved fixtures for language tests. Confirm missing strings and English fallbacks are reported. A fallback is a resilience behavior and does not satisfy translated-page acceptance.
- [ ] Keep text, metadata and recording language synchronized. Confirm selection across routes and reloads where committed, with a defined fallback for unavailable or blocked browser storage.
- [ ] Verify language-specific URLs, direct entry and reload, correct document and mixed-language element tags, and reciprocal hreflang links with the appropriate language identifiers.
- [ ] Verify raw served HTML has headings, visible body text, language metadata and descriptive image alt text without requiring client-side JavaScript.
- [ ] Add and validate robots.txt and a sitemap covering each published language version. Confirm links, canonical policy and localized title/description.
- [ ] Audit semantic headings and landmarks and descriptive alt text on each MVP page.
- [ ] Track medium/low SRS tasks independently: remaining translations, remembered language preference, conservation-area structured data and written narration transcripts.

## 4. Narration and image descriptions

- [ ] SRS 001–002. Inventory designated text sections and images. Place one usable playback button beside each designated text section and one description button beside each designated image.
- [ ] Supply client-approved human-sounding recordings with a gentle voice. Key each recording by language, page and section or image.
- [ ] Keep files in a consistent, documented format and folder structure. Compress and load on request. Verify the initial page load does not fetch every recording.
- [ ] Verify correct recording, selected language, user-initiated playback, active control, pause, resume and stop. Check mute, restart, rate and progress if exposed.
- [ ] Verify accessible names, keyboard activation, visible focus and usable error feedback. Verify behavior on view changes, language changes, a second activation and playback completion.
- [ ] Verify missing source, failed loads, failed playback and unsupported speech behavior. Count browser speech only as fallback. Designated MVP recordings require prerecorded media.
- [ ] SRS 006 / STPP REQ-FUNC-03. Confirm real prerecorded playback within 2 seconds. On local Chrome validate each language separately, the correct asset, the playing event and advancing playback time.
- [ ] Obtain approval for any use of autogenerated descriptions or recordings. The SRS treats long-press AI image description as a low-priority prototype.
- [ ] Identify the source, ownership, replacement workflow and approval status of each recording.

## 5. Theme, accessibility and responsive design

- [ ] Use Calibri for body text, normal weight, single spacing, at least 18 px body text and medium/bright high-contrast text. Prevent discretionary word breaks that split a word across two lines.
- [ ] Dark mode uses pale yellow text. Light mode uses black or comparably high-contrast text. Avoid neon and red/green interface controls. Keep colors for buttons, tabs and equivalent controls consistent.
- [x] Checked representative color pairs from the theme and hero styles. Body text is 13.77:1 in light mode and 12.85:1 in dark mode. The shared hero overlay gives cream text at least 5.62:1 against the image.
- [ ] Verify rendered contrast and typography across interactive states and devices. Apply the SDP's WCAG 2.1 AA standard to keyboard operation, focus, semantics, alt text and controls.
- [ ] Verify desktop, tablet and mobile layouts, keyboard-only navigation, readable audio controls and screen-reader behavior. Treat broader manual accessibility/device checks as SDP commitments even though the STPP's automated suite excludes full audits.
- [ ] Verify accessible control labels describe the next theme. STPP REQ-FUNC-02 cycles system → light → dark → system within 1 second and preserves the setting across route changes and reload.
- [ ] Check system preference changes and stored/default values. Track the text-size control as medium priority and expanded assistive-tech testing as low priority in the SRS task table.

## 6. Deployment, contact and secure editorial workflow

- [ ] Run a dependency audit and address high/critical findings. Verify no secret is exposed in browser code, public assets, source control or production configuration.
- [ ] Serve over HTTPS and verify the deployed security headers against `vercel.json`, including the applicable Content Security Policy. Record expected and actual values against the deployed URL.
- [ ] SRS 005 / 010. Provide approved editor authentication and server-side authorization before upload or replacement. Verify valid sign-in within 2 seconds under agreed conditions. Verify bad credentials cannot open editor functionality.
- [ ] Select a text section or image and its language; validate accepted audio type and size before storage; explain rejection; keep the prior recording as backup; publish and verify the changed recording publicly.
- [ ] Confirm the 15-minute inactivity timeout commitment. The SRS use case includes it, while the task table marks it medium priority. Track repeated-failure lockout as medium priority and the final security-test summary as low priority.
- [ ] Keep translations in project files per final architecture. Document the editing and publication steps for the client.
- [x] Checked contact schema trimming, invalid email and length boundaries. Form errors stay translatable after the language changes.
- [x] Implemented the local-only contact demo at contact@woodland.example. Invalid fields show inline errors. Valid input clears the form and announces localized confirmation. The form sends and stores no messages.
- [ ] Verify first-invalid focus and the confirmation announcement on the presentation device. Record the demo behavior as a departure from the STPP mail-draft scenario.
- [ ] Verify production build, directly opened routes, deployed static assets and content smoke tests. Record release URL, version, deployment steps, owner access and known limitations.

## 7. Coursework and management

### SDP · September 28 · one Word document per team

- [ ] Cover lists all five members. Equal contribution. Submit to the corresponding dropbox.
- [ ] Include §§1 Scope, 2 Schedule, 3 Team Organization, 4 Technical Description, 5 Standards/Procedures/Techniques/Tools, 7 Configuration Management and 14 Risk Management.
- [ ] State Agile SCRUM explicitly. Link Jira and GitHub. Describe responsibility, access, change control, tools, standards and the two-week sprint plan.
- [ ] Include 2 unique generic and 2 unique project-specific risks per member, with full-name attribution, probability/rationale, impact and mitigation. Audit categories, ownership and duplicates.
- [ ] Disclose AI brand and exact queries directly after affected content. Sections 1/2/3/4/5/7 each earn 1 point; §14 earns 4.

### SRS · October 14 · one Word document per team

- [ ] Cover lists all members. Submit to the corresponding dropbox.
- [ ] Describe achievable MVP, owner-by-owner tasks/hours, High MVP priorities and enough prioritized beyond-MVP work. Include shared meetings, client check-ins, documentation, final report, walkthrough preparation and fixes.
- [ ] Include one codebase-selection AI prompt/response per member and a paragraph explaining the selected codebase against alternatives.
- [ ] Include two requirements per member, one functional and one performance, plus design and process constraints. Verify whether the final document demonstrates individual authorship explicitly.
- [ ] Apply all 13 writing rules: one requirement per statement, unique ID, ID-only cross-references, grouping, behavior without implementation prescriptions, unambiguous terms, named entities in place of pronouns, one dictionary definition and separate acronym section as needed, objective wording, precision, measurability, testability and thresholds with units.
- [ ] Include one named/authored UML use case diagram and brief description per member. Verify actors, goals, boundaries and relationships. All five diagram images are embedded, including Matthew’s prerecorded-audio diagram. Verify all five render in Word, the author appears with each case, and generic diagram arrows comply with the lecture notation. Check preconditions, main/alternate flows and postconditions for language, accessibility, crawler access, narration and secure audio updates.
- [ ] Confirm design constraints and process constraints. Log reviewed changes, secure approval for major scope changes, obtain client approval for audio production methods and version code and documentation.
- [ ] Rubric: MVP 2, prompt/response 1 per member, rationale 1, requirements 1 per member, each constraint section 1, use case diagram 3 per member.

### Architecture · October 19 · one Brightspace team submission

- [ ] Cover lists all members. Record designers and learners where applicable.
- [ ] Submit named UML component diagram with labeled blocks, provided/required interface pairs and associations. Directed dependencies need no labels. Use the simplified notation without aggregation or composition.
- [ ] Show Public Pages & SEO, Language Service, Accessibility & Theme, Audio Playback, Audio Asset Library, Content Editor and Authentication & Security as described by the final architecture.
- [ ] Verify Public Pages & SEO also depends on Accessibility & Theme. Verify interface ownership and direction for ILocalizedContent, IAudioPlayback, IAudioAssetRead, IAudioAssetWrite and IAuthentication. Show playback's dependencies on language and theme; asset library validates uploads; editor initiates writes and requires auth.
- [ ] Include the AI critique, team assessment, decisions and actual changes to the diagram. Constrain the critique to the instructor’s simplified notation. Rubric 6 diagram / 4 critique and evaluation.
- [ ] Align the STPP architecture summary with the final diagram's split of Content Editor and Authentication & Security, or explain the scope difference.

### Jira, Git and code walkthrough

- [ ] Team-managed Scrum project, SMU team invites and instructor access. Start sprint to expose To Do → In Progress → In Review → Done.
- [ ] Use Jira work type Task only. Fields are Summary, Description, Status and Start date. Summary is title only. End each description with `FirstName: 2.25 hours` using actual hours.
- [ ] Maintain owner, priority, time and progress for all work. Run sprint planning, standups, development/testing, review and retrospective. Keep course kickoff forms, Atlassian Agile learning and UGDEV access evidence as applicable.
- [ ] Maintain working main, task branches and PRs with at least one teammate reviewer. Reference the Jira key in short descriptive commits. Track requirements/docs and keep a recoverable copy.
- [ ] Scan every React .jsx/.tsx for Purpose and full Author(s) file headers and documented component parameters. A single component may use the file-level purpose/authors. Review function attribution and special notes such as stubs during walkthrough.
- [ ] Keep spacing, indentation, line length and layout consistent. Prefer Tailwind; document CSS authors and styling purpose when CSS is used.
- [ ] Use camelCase variables, UPPER_SNAKE_CASE constants, meaningful names and comments that explain nonobvious roles. Identify and comment globals at the top with constants before variables. Use pseudocode selectively for complex logic.
- [ ] Verify frequent paths, storage operations, audio resource handling, cohesive functions, module interfaces, nesting, duplication, expressions, testability and use of constants.
- [ ] Document download/source links for COTS APIs and unchanged third-party software.

## 8. STPP and December 9 test package

- [ ] December 2 plan: one Word document, cover with names, equal contribution and corresponding dropbox. Include Introduction (1), Testing Focus (5 per member), Exclusions (1), Environment (1), Defect Management (1) and Testing Risks (1 per member). Include exact components, integration groups, measurable requirements and a named risk per member minimum. The plan assignment asks for the plan only.
- [ ] December 9 project: submit actual tests, drivers and stubs. Collect one manually written component assignment, one AI-generated component assignment, one isolated integration assignment and one AI-generated E2E validation assignment per member. Team total 10 module assignments, 5 integration groups and 5 requirement-level validation assignments.
- [ ] Record AI tool/model, prompt, review, corrections and quality comments after running each AI component and E2E test. Comment on integration AI usefulness if used. Check selectors, invented components, assertions and false passes.

| Owner | Manual module | AI module | Isolated integration | Real E2E |
| --- | --- | --- | --- | --- |
| Gianni Belizaire | Header logo, subtitle and ordered links | TranslationProvider tester for `t()`, `textLanguage()`, three languages and fallback | Header + TranslationProvider, memory router, controlled audio/theme | REQ-FUNC-01 on all seven pages in all three languages, reviewed labels and headings within 1 s |
| Gowil Madaan | Header theme button, next-mode label and `cycleTheme` | PageHero title and description props | Header + real ThemeProvider, clear storage, stub translation/audio, check provider and root class | REQ-FUNC-02 next mode within 1 s and persistence across navigation/reload |
| Matthew Meede | AudioButton props, play ID, accessible name, keyboard, pause/resume and muted state | AnimalsPage habitats, species, Trees link | AudioButton + AudioProvider, fixture URLs, stub media play, verify source and missing-media feedback | REQ-FUNC-03 real playback in each language within 2 s |
| Aaron Seymour | TreesPage hero and content | AboutPage area/team sections | Header + actual routes, memory router and destination stubs, Trees and About | REQ-PERF-04 headings appear within 2 s across all seven destinations |
| Prabhdeep Sethi | ContactForm invalid fields, inline feedback, no draft, newline cleanup | contactSchema limits and trim behavior | ContactForm + real schema, controlled inbox and mailto sink, one valid and one invalid case | REQ-SEC-05 focus/errors within 1 s and no draft; separate deployed header check |

- [ ] Pin Cypress, commit configuration and lockfile, use `npm ci`, record Node/npm/Cypress, OS and browser versions. Reference environment Windows 11; record macOS version if used. Electron for component tests, Chrome for E2E and media, local Vite typically port 5173. UGDEV is covered in course material but outside this STPP's test environment.
- [ ] Put test files in `cypress/component` and `cypress/e2e`, name for the subject/requirement, run isolated components/integration through Cypress component mode, run E2E with Vite active, and use meaningful stable selectors.
- [ ] Record test case ID, requirement ID, tools, setup/preconditions, inputs, steps, expected/actual outcomes, time limits, environment, date, pass/fail/blocked, AI notes and evidence.
- [ ] Keep stubs on isolation tests. Use real providers for validation. Missing translations, pages and recordings are failures or blocked prerequisites; document which.
- [ ] Preserve exclusions: editor and write-side asset library; unrelated module tests including Explore, Visit, Kids and footer; third-party internals; whole-system integration; load/stress, full browser/mobile and accessibility audits, and SEO checks in this suite; linguistic and recording quality; hosting/service APIs apart from deployed headers. Plan content/manual review separately.
- [ ] Reproduce, classify application/test/environment, log one issue per defect with component prefix, repro, expected/actual, test/requirement ID, environment and screenshot/video. Assign owner and notify team.
- [ ] Set severity: critical before Dec 9, major if time allows, minor when convenient, trivial last or known. Fix on `fix/<issue-number>-short-name`, reference the issue, rerun failing test then the full suite, obtain peer review and link the fix and passing run when closing.
- [ ] Mitigate the seven STPP risks: independent reviewed language fixtures, clear theme storage/cookies, real correctly timed media with reviewed assets, check AI selectors, checkpoint by Dec 7, run full suite on two computers, check hosting headers separately from local Vite.
- [ ] Collect final report, release/run instructions, dependencies, known gaps, acceptance evidence and stakeholder approval/status. Document installation/setup, target users, editing workflow and support ownership. Verify whether a handoff, demonstration or training session is required; Training slides provide guidance.

## 9. Current context-code verification

- [ ] `index.ts` exports Audio, Theme and Translation modules. Verify integration entry points and that provider nesting puts Audio above Translation.
- [ ] `translation-context.tsx` shares language with audio. Header dictionaries cover English/French; Mi’kmaq currently supplies Home, Animals, Trees and Kids labels only. Verify approved labels for remaining keys.
- [ ] Body `tr()` uses French dictionary lookup with English fallback. Verify all copy is covered, including punctuation and repeated English keys, and implement approved Mi’kmaq body coverage to meet the recorded targets.
- [ ] Document language currently switches to French or English, so Mi’kmaq falls to English at the document level. Global titles/descriptions are language-dependent; verify correct route-specific metadata and server-rendered equivalents.
- [ ] `french.ts` keys the French catalogue by exact English source copy. Rendered all 14 routes in French and fixed the English fallback keys found in source and rendering. Verify language switching, reload, speech and interactive feedback on the presentation device.
- [ ] `audio-context.tsx` persists language but restores only English/French. Test and resolve Mi’kmaq reload behavior if persistence applies. The provider prefers recordings, can fall back to English/French browser speech, and requires a source for Mi’kmaq.
- [ ] Verify media capability detection does not disable prerecorded playback when speech synthesis is unavailable. Verify voice locale preference (`en-CA` / `fr-CA`), status transitions, one active source, stale callbacks, content registration cleanup, and progress reset/completion.
- [ ] Verify playback rate 0.5–2, with changes during active media playback and consistency of controls during speech fallback. Verify mute behavior, storage failure, page changes and player errors.
- [ ] `theme-context.tsx` stores `theme`, follows OS preference in system mode and toggles the HTML `dark` class. Test absent/invalid/blocked storage, system change events and listener cleanup. Verify initial render and theme compliance in stylesheets.
- [ ] Apply the course TSX header/author/parameter documentation rules to context modules.

## 10. Eskasoni reference track

These items belong to the language-app project. Activate them only if that project is included by an approved scope decision.

- [ ] Base work on group26A, the app the school uses. Keep group26D and group26N as comparison references. Obtain Elaine's outstanding defect list.
- [ ] Use Mi’kmaw as primary, smaller English only as translations, no French and no language-selector buttons.
- [ ] Replace every X exit/close control with a person leaving through a doorway, labeled `tuwey` as appropriate including game exit.
- [ ] Use the approved answer strings `kelu'k tela'tekn` and `ktnu'kwalsi ap`.
- [ ] Prioritize matching heard sound to pictures ahead of spelling. Add `wiki` (I live) to March and put the original 20 words into sentences for new games. Gail's file has 21 examples including wiki. Reconcile differences in spellings, meanings and apostrophes before publication.
- [ ] Validate monthly sequence and pronunciation using the word-order reference and native-speaker review. The reference gives k≈g, t≈d and indicates the apostrophe lengthens the preceding sound.
- [ ] Pictionary art is colorful and realistic like group26A's background. Represent First Nations kids (black hair and brown skin per meeting notes), with other people as appropriate to the suite guidance. Use ribbon shirts for boys and ribbon skirts for girls on some. Avoid leather regalia and braided hair on children without regalia per the teacher feedback.
- [ ] Goat Island: cartoon male/female child graphics; trail board based on the actual island; players race between real POIs by matching animal names/pictures; add sound; remove skunk and add eagle (`kitpu`). Approved additional question types may advance players.
- [ ] Use the 25 tourist map stops in order: Trail Entrance, Trading Post, Red Oak, Medicine Panel, Children’s Area, Dance and Medicine, Clothing Panel, Rest Area, Memorial Tree, Basket Making/Bookmarks, Gathering Panel, Rest Area, Drum and Smudge Area, Rest Area, Garden, Photo Area, Hunting and Fishing, Rest Area, Hunting Panel, Red Dress, Kayak, Bread Making, Gift Shop, Picnic Area and Stage.
- [ ] Validate tour map location, current trail and future-development legend, station names and reuse rights. Keep `Map.png` as a separate illustrated map reference and confirm its intended role before reuse.
- [ ] Cross-check the “Waisisk kisoqe’k” animal flashcards with school reviewers: raccoon (amaljikwej), skunk (apikjilu), beaver (kopit), rabbit (apli’kmuj), deer (lentuk), fox (wowkwis), porcupine (matues), bear (muin) and moose (tia’m). Follow the later decision to swap skunk for eagle in Goat Island.

## 11. Page and evidence pass

- [ ] Home: verify hero and calls to action, conservation introduction, the featured tree narration and the Kids entry points. Verify any age, canopy height or other numerical claims against approved sources.
- [ ] Explore: confirm routes and translated links for animals, trees, visit and Kids.
- [ ] Visit: confirm current travel directions, access, parking, conditions, opening times, trail behavior and accessibility with the client. Review copy on water, clothing, litter, marked paths, wildlife and dogs.
- [ ] Kids: test red maple, balsam fir and white birch audio stories, habitat matching through completion and replay, and all three animal-quiz questions through scoring and retry. Verify an accessible map experience if the advertised map activity is in scope.
- [ ] Privacy and accessibility: verify text reflects actual mailto, browser preference storage, hosted delivery, audio, motion and feedback behavior. Translate every entry point and verify headers/footers and page heroes in both current site languages.
- [ ] Recheck release materials against the submitted SRS, STPP and client decisions. Obtain the Brightspace receipts or other evidence before marking any academic deliverable submitted.

## 12. Presentation release verification

The production checks below refer to the version currently served by UGDEV. The final build checks refer to the local working tree based on `cf16e02`. The local fixes still need to be published and the deployed revision recorded.

- [x] Built with the UGDEV base and passed ESLint, Cypress TypeScript checking, and `git diff --check`. Removed the React SVG attribute warnings in the accessibility trigger. The reported Cypress lint issues were already resolved and the example spec is absent.
- [x] Verified production client-side navigation through Home and the 13 other routes, including Conservation, all four Kids routes, Contact and both legal pages. All rendered page headings. No console warnings or errors were captured in that navigation pass.
- [x] Fixed direct routing in the local Apache build. The build includes `public/.htaccess`, the Vercel rewrite is present, and React Router renders a bilingual recovery page. Apache verification passed for all 14 valid routes and the unknown route, including browser reloads. A missing static asset still returns HTTP 404.
- [ ] Publish and recheck routes on UGDEV. The live server returned HTTP 404 for all 13 non-home direct requests before the local Apache fix was published. Confirm UGDEV permits the checked-in override and record the deployed commit.
- [x] Verified HTTPS and inspected actual production response headers. UGDEV returned HTTP 200 for Home, `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, and `Strict-Transport-Security: max-age=0`. No CSP was present on the observed response.
- [ ] Recheck production CSP after deployment. The proposed Apache CSP served the local app, including scripts and images, during the browser checks. Prerecorded media is still unavailable for CSP verification.
- [x] Verified static build assets through Apache and the live map link targets. Both live map controls pointed to the same image, with the expected new-tab and download attributes. The built social image and manifest paths are base-aware. The live share-card rendering and actual download remain unchecked.
- [x] Reviewed and reduced bundle and hero image size. Split routes into on-demand chunks, reducing the largest JS chunk from about 644 kB to 533 kB. Converted the shared hero from 2.58 MB PNG to 298 kB WebP. Vite's 500 kB advisory still applies to the largest chunk.
- [x] Exercised Nature Matching through all four pairs and replay, and Animal Quiz through a 3/3 score and retry on the deployed build. Added repeatable Cypress smoke specs for both flows, direct/reloaded routes, the missing page, map links, blocked storage and the contact demo.
- [x] Verified invalid contact submission focuses the name field and a valid sample displays local confirmation. Checked both the live site and final local Apache build. The presentation demo uses local confirmation in place of the STPP email-draft scenario, requires no environment variable, and uses a reserved sample address for testing.
- [x] Verified English-to-French switching and persistence of French, increased text size and dark theme after reload on UGDEV. Verified the French Visit page and accessibility dialog locally at 390 × 740 and maximum text size after fixing horizontal overflow. Checked the mobile menu, labelled dialog controls, initial focus, Tab staying inside the dialog, Escape, and focus return.
- [ ] Finish browser verification for blocked storage and full assistive-technology coverage. Theme, text size and language have storage exception handling in source. The blocked-storage Cypress case is written and type-checked.
- [x] Verified image read-aloud controls for the map and meaningful card images in source. On local Apache, the map control entered playback and pause states, switched to its French label, and was disabled when muted. These are browser speech controls. No actual prerecorded sources are bundled.
- [ ] Confirm approved recordings and designated images/sections with the client. Once supplied, verify matching assets, on-demand requests, audible playback, navigation cleanup, failure states, and the two-second start target. Audible playback and failed recordings were not verified in the current browser checks.
- [ ] Confirm trail conditions, access, parking, hours and accessibility with the site owner. The site directs visitors to confirm these details before travel. Removed unsupported featured-tree age and canopy-height numbers and the unsupported age claim from the local homepage.
- [ ] Confirm site-owner decisions for location-based Talking Trees. The working release presents online tree stories. Station locations and unlock requirements are unverified.
- [ ] Confirm approved translations, canonical locale URLs, and publishing scope for crawler-readable content. The current initial HTML is a client-rendered mount. Pre-rendering, translated URLs, hreflang, robots.txt and sitemap remain open.
- [x] Ran `npm audit` successfully. The registry reported zero vulnerabilities for the checked dependency tree. Verified the local build output and documented the UGDEV deployment and Apache requirements in the README.
- [ ] Confirm the editor release scope and hosting setup. The SRS requires protected audio uploads. The static presentation deployment has no approved editor identities, authentication service, or private audio storage. Authentication, upload validation, replacement and session checks remain open.
- [ ] Run the Cypress component and E2E suites. Cypress 16.2.1 was installed and verified, but the Electron process aborted with `SIGABRT` (exit 134) before running specs. The browser smoke results above were obtained independently.
- [ ] Confirm file-level React authorship and complete course-standard documentation. The source scan found no standard author headers. Full per-file attribution needs team confirmation before sign-off.

## 13. Source index

Paths below are relative to this checkout. The underscore variants remain individually indexed even where extracted text matches. Assignment briefs control grading; team plans record commitments; client notes record stakeholder priorities; lecture examples inform technique.

| Source | Contents and application |
| --- | --- |
| `context/3428 Documentation Standard.docx` | 2026-10-25 React, CSS, global declarations, comments and COTS documentation rules. |
| `context/AI Prompts.pptx` | Task, context, resources, evaluation and iteration for codebase selection and AI output review. |
| `context/Assignment - Architecture.docx` | October 19 rubric, cover, simplified UML, AI critique and team evaluation. |
| `context/Assignment - SDP.docx` | September 28 sections, AI disclosures, formatting, attribution and risk rubric. |
| `context/Assignment - SRS final.docx` | Team MVP, hours, priorities, AI comparisons, requirements and five use cases. |
| `context/Assignment - SRS final_.docx` | Byte-identical duplicate of the corresponding document without the underscore. |
| `context/Assignment - SRS.docx` | October 14 deliverables, individual quotas and grading. |
| `context/Assignment - STPP.docx` | December 2 planning rubric and December 9 test artifact instructions. |
| `context/Automated Testing II.pptx` | Test level selection, stubs, component/E2E integration and SQLite example. |
| `context/Automated Testing.pptx` | Cypress test organization, automation and component/E2E workflow. |
| `context/Code Walkthrough Checklist (1).docx` | 2025-09-30 performance, formatting, commenting, testability and globals. |
| `context/Common Animals.jpg` | Nine illustrated Mi’kmaw animal flashcards, including the skunk superseded for Goat Island. |
| `context/Component Diagrams.pptx` | Structural UML, component boundaries, associations and interface notation. |
| `context/Cypress.pptx` | Cypress install, component/E2E examples and UGDEV walkthrough. |
| `context/Detailed Software Design.pptx` | Modularity, cohesion/coupling, interfaces, refactoring and standards. |
| `context/Eskasoni Zoom Meeting Minutes.docx` | Oct 27 teacher and principal decisions for group26A, game strings and art revisions. |
| `context/Further Woodland Guidelines.docx` | Oct 5 client feedback and Talking Trees priorities. |
| `context/Jira Standard.docx` | Task-only template and exact hours line. |
| `context/Latest requirements from Eskasoni.docx` | Sentence priority, sound before spelling, outstanding defects and preferred baseline. |
| `context/Map.png` | Illustrated route with church, well, swing, woodland, wetland and dock. Verify intended use. |
| `context/Mi'kmaw Language Suite.docx` | Language hierarchy, representation and Goat Island racing game. |
| `context/Recitation 1.docx` | Team forms, formation and Atlassian Agile introduction. |
| `context/Recitation 2.docx` | Team-managed Jira Scrum setup, invites, workflow and first sprint. |
| `context/Recitation 3.docx` | UGDEV, VS Code and React/Vite setup. |
| `context/SDP Software Engineering.docx` | Team Scrum plan, schedule, roles, tools, standards, controls and 20 risks. |
| `context/SDP Software Engineering_.docx` | Byte-identical duplicate of the corresponding document without the underscore. |
| `context/STPP - Software Engineering (Final).docx` | Per-member tests, thresholds, setup, exclusions, defects and risks. |
| `context/STPP - Software Engineering (Final)_.docx` | Byte-identical duplicate of the corresponding document without the underscore. |
| `context/Sentences from Gail.docx` | 21 Mi’kmaw examples with English glosses including wiki. |
| `context/Software Architecture.docx` | Final architecture and draft changes, AI critique and team decisions. |
| `context/Software Architecture_.docx` | Byte-identical duplicate of the corresponding document without the underscore. |
| `context/Software Development Plan (SDP).pptx` | SDP sections, mandatory Agile SCRUM language, risks and meetings. |
| `context/Software Development Processes.pptx` | Waterfall/phased/prototyping/agile, team and process tradeoffs. |
| `context/Software Requirements Specification.pptx` | Elicitation/analysis/recording, conflicts, 13 writing rules, validation and verification. |
| `context/Software Testing Part 1.pptx` | Fault types including algorithmic, calculation, documentation, capacity, timing, recovery and process. |
| `context/Software Testing Part 2.pptx` | Validation, integration, module, regression and test case structure. |
| `context/Training.pptx` | Adoption, installation documentation, delivery and training guidance. |
| `context/Use Case Diagrams.pptx` | Actors, goals, system boundary, relationships and style. |
| `context/Woodland Guidelines.docx` | Original client audio, language, typography, color and local-image rules. |
| `context/Word Order and Translation.txt` | September–March 20-word reference and pronunciation notes. |
| `context/tour_map.pdf` | Goat Island 2.4 km trail, 25 points of interest, visitor activities and legend. |
| `src/contexts/audio-context.tsx` | Language, storage and shared recording/speech player. |
| `src/contexts/french.ts` | English-keyed French catalogue. |
| `src/contexts/index.ts` | Public exports for the providers, hooks and types. |
| `src/contexts/theme-context.tsx` | System/light/dark state and root styling. |
| `src/contexts/translation-context.tsx` | Header labels, French body translation and document metadata. |
