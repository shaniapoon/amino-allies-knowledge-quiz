# Discover PKU — Amino Allies Village
**Prototype v1.0 | Riipen Level UP / CanPKU+

Status: internal working prototype. Educational content and public deployment require CanPKU+ approval. The v1.0 color theme is inspired by the CanPKU+ logo: navy #012F66, orange #FA9623 and magenta #C5086D. Only CSS styling has changed (palette and feedback-state selector precedence); HTML, quiz logic and educational content remain unchanged. Orange buttons use navy text and a navy border for contrast, while correct/incorrect states retain distinct colours and text labels.

## 1. Purpose and visitor experience
A five-question, self-paced PKU learning prototype activity for visitors to the Village, initially intended for the PKU storefront. The activity provides explanations for every answer, progress, a final score, a review of all answers, and a link to CanPKU+ resources. No timer, account, leaderboard, personal information entry or score storage is required. It is designed to complement the orientation and guided-tour workstream.

## 2. Files and local setup
- `index.html`: page structure, content areas, resource links and accessibility labels.
- `styles.css`: responsive styling, focus indicators and feedback styles.
- `script.js`: editable question bank, quiz state, progress, scoring and review logic.
- `README.md`: setup, technical handoff, testing status and next steps.

Extract the ZIP, keep the three source files in the same folder, and open `index.html` in a browser. Alternatively, open the folder in VS Code and use an existing local web server, or run `python -m http.server 8000` from that folder and visit `http://localhost:8000/`. There is no package installation, API key, database, backend or build command. A separate self-contained demonstration HTML is supplied outside this source package for convenience; the three source files are the canonical editable version.

## 3. Editing and maintenance
In `script.js`, edit the `questions` array. Each entry contains `question`, `options` (an array of choices), `correct` (zero-based answer index), `explanation`, and `source` (review reference). For example, `correct: 1` means the second choice. Save the file and reload. The progress counter, result count and displayed number of questions update automatically. Update the introduction, timing estimate, resource links and topic title in `index.html` if the quiz topic or length changes. Adjust colours in the CSS variables at the top of `styles.css`; verify contrast after any changes. Add translations as a separate, reviewed English/French version or a future language selector. Keep the draft notice until CanPKU+ approves the educational content and public launch.

## 4. Educational review and references
The content is general education, not diagnosis, individualized dietary advice or treatment recommendations. Sources accessed December 8, 2026:
- ML: MedlinePlus Genetics, Phenylketonuria — https://medlineplus.gov/genetics/condition/phenylketonuria/ (questions 1, 2, 4).
- NSO: Newborn Screening Ontario, Phenylketonuria (PKU) — https://www.newbornscreening.on.ca/en/results/screen-positive-results/disease-information/phenylketonuria-pku/ (questions 3, 4, 5).
- Community resources: https://www.canpku.org/ (linked in the completion screen).

### Hosting
Use a CanPKU+-approved static HTTPS host. GitHub Pages is one possible option (subject to approval and hosting/embedding tests). Prefer an organization-controlled repository/site for continuity rather than relying on a student's personal account. With approval, add the three source files at the repository root, then Settings > Pages > Build and deployment > Deploy from a branch > select main and /(root) > Save. Use the actual URL reported by Pages, not a guessed URL. GitHub Pages generally publishes publicly; do not publish draft/internal content without permission. GitHub documentation: https://docs.github.com/en/pages/quickstart

### Overlay configuration
1. Confirm editing access, approval for the testing environment, and an approved hosted quiz URL.
2. In the approved test Frame, add an image, text box or other supported object near the PKU storefront. Use clear signage such as “Discover PKU — Start the learning quiz.”
3. In the asset editing menu, choose Add Link > Web Link, enter the HTTPS URL, and set the mode to Embedded Overlay (based on support's email; UI labels may vary).
4. Leave edit mode, click the object, and verify that the quiz opens, scrolls, accepts keyboard/touch input, displays feedback, and can be closed to return to the Village.
5. If embedding is blocked, inspect browser console messages and the host's X-Frame-Options / Content-Security-Policy frame-ancestors response headers. Ask the approved host administrator to configure the allowed embedding origins if appropriate. Do not bypass a host's security policy. Use a regular external web link as fallback.
6. Coordinate a final live placement with CanPKU+ only after sign-off; ask Israa to incorporate the approved entry/exit instructions in the tour. Keep a direct link for visitors who cannot access the Village.

The app itself sets no frame-blocking headers, but hosting and FrameVR may impose restrictions. The local iframe simulation is not a substitute for testing the actual hosted URL in FrameVR. Current admin access, approved testing environment, and deployment are pending; no live changes have been made.

## 5. Accessibility, privacy and technical feasibility
- Native HTML form controls, semantic structure, visible focus, deliberate focus movement on screen transitions, text feedback instead of relying only on colour, large touch targets, responsive layout, and no time limit.
- All three files are local, small and dependency-free. No video, audio, animations or third-party scripts are loaded. The only external destinations are optional resource links. Initial load still requires internet when hosted; there is no offline service worker.
- Each visitor has independent in-memory quiz state. Reloading resets progress. There is no synchronized multiplayer, shared score or real-time leaderboard. The app itself does not send or persist answers; hosting/FrameVR may have their own network logs, analytics or privacy practices.

### v1.0 branding regression check
The updated CSS was tested in headless Chromium using the self-contained demo: welcome, answer validation, a full correct run (5/5), replay, incorrect-answer feedback, and no horizontal overflow at 320, 375, 768 and 1200 CSS pixels on the question screen. No page errors were observed. Navy button text on orange and white header text on navy were checked for contrast. The original HTML and JavaScript files remain unchanged. Actual FrameVR integration and public approval remain pending.

## 6. Future direction (not current commitments)
- Expand the question bank into HCU, MSUD and UCD learning modules after review.
- Add reviewed French translations and a language switch.
- Consider a facilitated trivia event: compare FrameVR native polls/shared browsing with a dedicated synchronized multiplayer solution. Separate overlay sessions alone do not synchronize questions, scores or timing. Evaluate privacy, safeguarding, hosting, moderation and costs before introducing shared play.
- Explore the Lab educational activity and Café resource explorer later; avoid scope expansion in this cohort.
