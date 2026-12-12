# Digest: build-ai (emulators, Firestore, Security Rules, App Check, AI Logic, Genkit)

Digest agent: `build-ai`. All sources READ 2026-12-12. Sources are the docs' own `.md.txt` markdown exports unless noted.
Course context: Kettle & Co "Tea Club" web companion on the Firebase JS SDK (modular v9+), free Spark project, Local Emulator Suite.
No web fetches were needed; one fact (Firestore Spark quota numbers) is quoted from `pricing.txt` and `plans.txt`, which belong to another digest's file set but sit in the same folder.

## 1 Files read

No firebase.google.com page in this set prints a "last updated" date in its markdown export. Genkit pages say "PAGE LAST UPDATED: not shown".

| File | URL (fb = https://firebase.google.com) | Read |
|---|---|---|
| web-setup.txt | fb/docs/web/setup | full |
| cli.txt | fb/docs/cli | skim |
| emu-overview.txt | fb/docs/emulator-suite | full |
| emu-install.txt | fb/docs/emulator-suite/install_and_configure | full |
| emu-firestore.txt | fb/docs/emulator-suite/connect_firestore | full |
| fs-overview.txt | fb/docs/firestore | full |
| fs-quickstart.txt | fb/docs/firestore/quickstart | web modular parts |
| fs-data-model.txt | fb/docs/firestore/data-model | full (web code only) |
| fs-rules.txt | fb/docs/firestore/security/get-started | full |
| fs-rules-conditions.txt | fb/docs/firestore/security/rules-conditions | full |
| fs-rules-test.txt | fb/docs/rules/unit-tests | full (v9 section in detail, v8 skimmed) |
| appcheck.txt | fb/docs/app-check | full |
| appcheck-web.txt | fb/docs/app-check/web/recaptcha-enterprise-provider | full |
| appcheck-debug.txt | fb/docs/app-check/web/debug-provider | full |
| ai-overview.txt | fb/docs/ai-logic | full |
| ai-getstarted.txt | fb/docs/ai-logic/get-started?api=dev | Gemini Developer API path, web |
| ai-models.txt | fb/docs/ai-logic/models | main tables |
| ai-pricing.txt | fb/docs/ai-logic/pricing | full (Developer API tab) |
| ai-quotas.txt | fb/docs/ai-logic/quotas | full |
| ai-safety.txt | fb/docs/ai-logic/safety-settings | full (web code) |
| ai-appcheck.txt | fb/docs/ai-logic/app-check | full |
| ai-production.txt | fb/docs/ai-logic/production-checklist | full |
| ai-monitoring.txt | fb/docs/ai-logic/monitoring | full |
| ai-governance.txt | fb/docs/ai-logic/data-governance | full |
| ai-faq.txt | fb/docs/ai-logic/faq-and-troubleshooting | skim |
| ai-generate-text.txt | fb/docs/ai-logic/generate-text | web code |
| ai-structured.txt | fb/docs/ai-logic/generate-structured-output | full (web code) |
| ai-rc.txt | fb/docs/ai-logic/solutions/remote-config | use cases + web code |
| ai-errors.txt | fb/docs/ai-logic/error-codes | skim |
| genkit-overview.txt | https://genkit.dev/docs/overview | full |
| genkit-start.txt | https://genkit.dev/docs/get-started | full |
| samples.txt | fb/docs/samples | full |
| pricing.txt, plans.txt (borrowed) | https://firebase.google.com/pricing ; .../projects/billing/firebase-pricing-plans | Firestore and App Check rows only |

Important provider-tab caveat: AI Logic pages have a "Gemini Developer API / Agent Platform Gemini API" toggle; the markdown export shows the default `dev` tab content. Agent Platform specifics below come only from places where the text names it explicitly (mainly ai-faq.txt).

## 2 Facts by topic

### 2.1 Web SDK setup and CLI basics

- Modular API is the path: "Using the modular API is strongly recommended, especially for production apps." (web-setup.txt, Step 2 note).
- Install: `npm install firebase`; init: `import { initializeApp } from 'firebase/app';` then `const app = initializeApp(firebaseConfig);` (web-setup.txt, Step 2).
- Service sub-packages: `firebase/ai`, `firebase/app-check`, `firebase/firestore`, `firebase/analytics`, `firebase/remote-config` among others (web-setup.txt, Available Firebase services for web).
- Old package name: "Firebase AI Logic was formerly called "Vertex AI in Firebase" with the package `firebase/vertexai`." (web-setup.txt, footnote 1).
- CLI Node requirement: "The Firebase CLI requires **Node.js v18.0.0 or later**." (cli.txt, Install, npm).
- CLI install: `npm install -g firebase-tools` or `curl -sL https://firebase.tools | bash` (cli.txt, Install).
- `firebase login` "opens a web page that connects to `localhost`"; remote machines use `--no-localhost` (cli.txt, Log in and test).
- `projects:create`: "Create a new Google Cloud project, then add Firebase-specific configurations" (cli.txt, Project management commands).
- `apps:create`: "Create a new Firebase App."; `apps:sdkconfig` prints config, PLATFORM "can be `IOS`, `ANDROID`, or `WEB`" (cli.txt, Project management commands).
- `login:ci` is "***Deprecated.*** Instead, use Application Default Credentials" (cli.txt, CLI administrative commands). Note emu-install.txt still tells CI users to run `firebase login:ci` and set `FIREBASE_TOKEN` (Generate an auth token). Flag the conflict.

### 2.2 Local Emulator Suite - what exists, requirements, ports

- Emulated products: "Cloud Firestore, Realtime Database, Cloud Storage for Firebase, Authentication, Firebase Hosting, Cloud Functions (beta), Pub/Sub (beta), and Firebase Extensions (beta)" (emu-overview.txt, intro).
- Not for production: "Do not attempt to use these emulators as "self-hosted" versions of Firebase services." (emu-overview.txt, Note).
- Rules built in: "The Cloud Firestore, Realtime Database, and Cloud Storage for Firebase emulators have Firebase Security Rules emulation built in." (emu-overview.txt, Which features...).
- Requirements: "Node.js version 16.0 or higher." and "Java JDK version 11 or higher." (emu-install.txt, Install). CLI "version 8.14.0 or higher" (same).
- Java 21 warning: "The Cloud Firestore emulator will be updated to require Java 21 in an upcoming release." (emu-firestore.txt, top Note).
- Default ports (emu-install.txt, Port configuration): Authentication 9099; App Hosting 5002; Emulator Suite UI 4000; Cloud Functions 5001; Eventarc 9299; Realtime Database 9000; Cloud Firestore 8080; Cloud Storage for Firebase 9199; Firebase Hosting 5000; Pub/Sub 8085.
- Open by default: without config "the Cloud Firestore, Realtime Database and Cloud Storage for Firebase emulators will run with open data security" (emu-install.txt, Configure Emulator Suite). But fs-rules-test.txt says "Each new database is started with closed rules" (Differences between the database emulators and production). Flag the contradiction.
- `--only` values for start: `auth`, `database`, `firestore`, `functions`, `hosting`, or `pubsub` (emu-install.txt, emulators:start flags).
- `emulators:exec PATH/TO/SCRIPT`: "Emulator processes will automatically stop when the script has finished running." and it is "generally more appropriate for continuous integration workflows" (emu-install.txt, Start up emulators).
- Demo projects: "Project IDs for demo projects have the `demo-` prefix." and "We recommend you use demo projects wherever possible." (emu-firestore.txt, Choose a Firebase project).

### 2.3 Firestore emulator specifics

- Exact web modular usage (emu-firestore.txt, Web):
  `import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";` / `const db = getFirestore();` / `connectFirestoreEmulator(db, '127.0.0.1', 8080);`
- Host note: "The default host is `127.0.0.1`. If you are using an Android emulator, you need to use `10.0.2.2`." (emu-firestore.txt, note above Web).
- Persistence: "in the Web SDK, persistence is disabled by default" and the emulator "clears database contents when shut down" (emu-firestore.txt, Note).
- Requests Monitor: "Open the *Firestore > Requests* tab to view the detailed evaluation sequence for each request." (emu-firestore.txt, Use the Requests Monitor).
- Differs from prod - indexes: "The emulator does not track compound indexes and instead will execute any valid query." (emu-firestore.txt, Indexes).
- Differs - limits: "The emulator does not enforce all limits enforced in production." (emu-firestore.txt, Limits).

### 2.4 Cloud Firestore basics (web modular)

- Test mode: "allows anyone to read and overwrite your data"; Production mode: "Denies all reads and writes from mobile and web clients." (fs-quickstart.txt, step 5). The page does NOT state a test-mode expiry in this export.
- Init: `import { getFirestore } from "firebase/firestore";` `const db = getFirestore(app);` (fs-quickstart.txt, Initialize Cloud Firestore, Web).
- Write: `addDoc(collection(db, "users"), { first: "Ada", last: "Lovelace", born: 1815 })` (fs-quickstart.txt, Add data).
- Read: `const querySnapshot = await getDocs(collection(db, "users"));` (fs-quickstart.txt, Read data).
- Data model: "there are no tables or rows. Instead, you store data in *documents*, which are organized into *collections*." (fs-data-model.txt, intro).
- References: `doc(db, 'users', 'alovelace')`, `collection(db, 'users')`, `doc(db, 'users/alovelace')` (fs-data-model.txt, References).
- Subcollections: `doc(db, "rooms", "roomA", "messages", "message1")`; "You cannot reference a collection in a collection or a document in a document." (fs-data-model.txt, Subcollections).

### 2.5 Firestore Security Rules and rules unit testing

- Version 2: "You must opt-in to version 2 by making `rules_version = '2';` the first line"; required for collection group queries (fs-rules.txt, Security rules version 2).
- Shape: "All Cloud Firestore Security Rules consist of `match` statements ... and `allow` expressions" inside `service cloud.firestore { match /databases/{database}/documents { ... } }` (fs-rules.txt, Writing rules).
- Owner-only pattern: `allow read, update, delete: if request.auth != null && request.auth.uid == userId;` (fs-rules-conditions.txt, Authentication).
- Access-call limits: "10 for single-document requests and query requests" and "20 for multi-document reads, transactions, and batched writes" (fs-rules-conditions.txt, Access call limits).
- Billing gotcha: rule `get()` calls mean "you will be billed for reading documents even if your rules reject the request" (fs-rules-conditions.txt, Access calls and pricing).
- "security rules are not filters" (fs-rules-conditions.txt, Rules are not filters). Its web examples use namespaced `db.collection(...).where(...)`; authors must translate to modular.
- Propagation: "up to a minute to affect new queries and listeners" and "up to 10 minutes to fully propagate" (fs-rules.txt, Deploying rules).
- CLI deploy overwrites console: "the rules defined in your project directory overwrite any existing rules in the Firebase console" (fs-rules.txt, Note). Commands: `firebase init firestore`, `firebase deploy --only firestore`.
- Unit-test library: "only the `@firebase/rules-unit-testing` library supports mocking `auth` in Security Rules" (fs-rules-test.txt, Before you run the emulator).
- Safe by design: "The v9 Rules Unit Testing library is always aware of the emulators and never touches your production resources." (fs-rules-test.txt).
- Import: `import { assertFails, assertSucceeds, initializeTestEnvironment } from "@firebase/rules-unit-testing"` (fs-rules-test.txt).
- `initializeTestEnvironment() => RulesTestEnvironment` - "Successful execution requires emulators to be running." Example config: `projectId: "demo-project-1234", firestore: { rules: fs.readFileSync("firestore.rules", "utf8") }` (fs-rules-test.txt, Common methods).
- `RulesTestEnvironment.authenticatedContext({ user_id: string, tokenOptions?: TokenOptions }) => RulesTestContext` - "behaves like an authenticated Authentication user" (fs-rules-test.txt). Example call: `testEnv.authenticatedContext("alice", { ... })`.
- `RulesTestEnvironment.unauthenticatedContext() => RulesTestContext` - "behaves like a client that is not logged in" (fs-rules-test.txt).
- `assertSucceeds(pr)` "will be resolved with no Security Rules violations"; `assertFails(pr)` "will be rejected with a Security Rules violation" (fs-rules-test.txt).
- Spark limits inside emulator: "Each emulated database applies the Spark plan limits and quotas (most notably, this limits each instance to 100 concurrent connections)." (fs-rules-test.txt, Differences).
- Code-quality flag: the page's sample `assertSucceeds(setDoc(alice.firestore(), '/users/alice'), { ... })` passes a Firestore instance where a doc ref belongs, and another uses compat `alice.firestore().doc('/users/alice')`. Authors should write `setDoc(doc(alice.firestore(), 'users/alice'), {...})` and test it, not copy the page.

### 2.5b Firestore free quota on Spark (from pricing.txt / plans.txt)

- Standard edition no-cost: "1 GiB total" stored; "10 GiB/month" egress; "20K writes/day"; "50K reads/day"; "20K deletes/day" (pricing.txt, Cloud Firestore Standard edition rows).

### 2.5c App Check (general and web)

- Web provider list (built-in): "**Web** : reCAPTCHA Enterprise" only (appcheck.txt, attestation providers). Custom providers also allowed.
- Quota: "reCAPTCHA Enterprise is no-cost for 10,000 assessments each month, and has a cost beyond that." (appcheck.txt, Quotas & limits).
- Pricing page: App Check "No-cost, subject to quotas and limits that vary based on attestation provider." (pricing.txt); plans.txt lists App Check under "Firebase products that are no-cost".
- reCAPTCHA Enterprise setup: "App Check requires the use of *score-based* reCAPTCHA keys"; create a "**Web**-type key"; "Never add `localhost` as a domain"; "Leave the "Use checkbox challenge" option **unselected**" (appcheck-web.txt, Set up).
- Spark vs Blaze difference: "If your Firebase project is on the no-cost Spark pricing plan, then out of the 11 possible reCAPTCHA Enterprise score levels, only ... four score levels are available: 0.1, 0.3, 0.7, and 0.9." Default threshold "**0.5**" (appcheck-web.txt, advanced settings).
- Init (web modular): `import { initializeAppCheck, ReCaptchaEnterpriseProvider } from "firebase/app-check";` and `initializeAppCheck(app, { provider: new ReCaptchaEnterpriseProvider(RECAPTCHA_KEY), isTokenAutoRefreshEnabled: true })` (appcheck-web.txt, 3. Initialize App Check).
- Auto-refresh is off by default: "The SDK will not automatically refresh App Check tokens by default." (appcheck-web.txt, Note).
- Debug provider: `self.FIREBASE_APPCHECK_DEBUG_TOKEN = true;` then `initializeAppCheck(app, { /* App Check options */ });`; console shows `AppCheck debug token: "..."` to register under **Manage debug tokens** (appcheck-debug.txt, Use the debug provider on localhost).
- Never allowlist localhost: "Do ***not*** try to enable `localhost` debugging by adding `localhost` to the allowed domains for reCAPTCHA." (appcheck-debug.txt).
- Keep private: "Do ***not*** commit your debug token to a public repository" (appcheck-debug.txt, Warning).
- reCAPTCHA v3: not described in any file read (see NOT STATED). web-setup.txt links its App Check entry to `app-check/web/recaptcha-provider`, which this set did not include.

### 2.6 Firebase AI Logic - what it is, providers, naming

- The two providers: "We support both the Gemini Developer API and Agent Platform Gemini API (formerly Vertex AI)" (ai-overview.txt, Support for Google models).
- Free tier hook: "if you choose to use the Gemini Developer API, you can take advantage of their "free tier"" (ai-overview.txt, Support for Google models).
- Rename 1 (product): "a new name --- Firebase AI Logic --- better reflects our evolving feature set" replacing "Vertex AI in Firebase", launched "Back in 2024" (ai-faq.txt, Understand the name change from "Vertex AI in Firebase" to "Firebase AI Logic").
- Rename 2 (provider): "In mid-2026, Google Cloud rebranded "Vertex AI" to "Gemini Enterprise Agent Platform" (or "Agent Platform")" and "In the Firebase ecosystem, we refer to this service as the "Agent Platform Gemini API"" (ai-faq.txt, Changes required for the rebranding of "Vertex AI" to "Agent Platform").
- Web init rename: "Change `VertexAIBackend` to `AgentPlatformBackend`." / "available starting with v12.17.0+ of the Firebase JS SDK" / "The `VertexAIBackend` syntax was removed in v13.0.0 of the SDK." (ai-faq.txt, same section, Web).
- Web AFTER code prints: `const ai = getAI(firebaseApp, { backend: new AgentPlatformBackend('LOCATION') });` with "For the `AgentPlatformBackend` syntax, the default location is `global`" (legacy `VertexAIBackend` defaulted to `us-central1`) (ai-faq.txt, same section).
- Blaze side-effect: "If your project is on the pay-as-you-go Blaze pricing plan ... be aware that *all calls* to the Gemini Developer API are pay-as-you-go." (ai-faq.txt, How to use both...).
- No Gemini key in app code (mid-2026 change): "Firebase AI Logic no longer uses standard Gemini API keys for authorizing use of the Gemini Developer API." Uses a P4SA "Firebase AI Logic Service Agent" (ai-faq.txt, FAQs about the Gemini API key).
- "you should ***not*** add a Gemini API key into your app's codebase" (ai-faq.txt, Do not add a Gemini API key...).

### 2.7 AI Logic - Spark vs Blaze and pricing

- THE quote for Spark: Gemini Developer API pricing is "Available on both the no-cost Spark pricing plan and the pay-as-you-go Blaze pricing plan"; Agent Platform Gemini API "Always requires the pay-as-you-go Blaze pricing plan (when used with Firebase AI Logic)" (ai-faq.txt, Differences between using the Gemini Developer API and the Agent Platform Gemini API, table row Pricing).
- "Using Firebase AI Logic is free-of-charge." but costs and plan "depends on your chosen Gemini API provider and the features of Firebase AI Logic that you use" (ai-pricing.txt, top).
- Free tier = Spark: "To use this "free tier", you do ***not*** link your project to a Cloud Billing account. This means your Firebase project is on the no-cost Spark pricing plan." (ai-pricing.txt, Gemini Developer API "free tier").
- Paid tiers = Blaze: "To use these "paid tiers", you must link your project to a Cloud Billing account." (ai-pricing.txt, Gemini Developer API "paid tiers").
- "Using some models (especially preview models and media-generating models) might require billing." (ai-pricing.txt, top).
- $300 credits: "these credits *cannot* be used towards Gemini Developer API costs" (ai-pricing.txt, Tip). Agent Platform: from "November 16, 2026" new Free Trial accounts "cannot use your credits for the Agent Platform Gemini API" (ai-faq.txt, Changes to using $300 Free Trial credits).
- Model-level billing flags (ai-models.txt, Featured / General-use models): `gemini-4-hydrogen` "(billing **not** required)"; `gemini-3.8-flash` and `gemini-3.5-flash-lite` "(billing **not** required)"; `gemini-4-neon`, `gemini-4-carbon` "(billing required)"; all Nano Banana image models "(billing required)"; TTS and `gemini-3.8-live` "(billing **not** required)".
- Footnote 1 on `gemini-4-neon`, `gemini-4-carbon`, `gemini-4-argon` and all image models: "Requires the pay-as-you-go Blaze pricing plan regardless of your Gemini API provider." (ai-models.txt, Available model names).
- AI monitoring on Spark: "Projects on the no-cost Spark pricing plan (available only when using the Gemini Developer API): Usage of the underlying services for AI monitoring is free of charge." (ai-monitoring.txt, Pricing).

### 2.8 AI Logic - web setup and calls (Gemini Developer API path)
- Streaming: "To stream the response, call `generateContentStream`." then `for await (const chunk of result.stream)` (ai-generate-text.txt, Stream the response).

- Recommendation: "we recommend selecting the **Gemini Developer API**, which lets you get started quickly at no cost." (ai-getstarted.txt, Step 1.5).
- Setup auto-enforces App Check: "This stage of the workflow automatically enforces Firebase App Check for AI Logic" so "you'll need to configure the App Check *debug provider* for local development" (ai-getstarted.txt, Step 1.6).
- Install: `npm install firebase` (ai-getstarted.txt, Step 2, Web).
- Init imports as printed: `import { getAI, getGenerativeModel, GoogleAIBackend } from "firebase/ai";` (ai-getstarted.txt, Step 4, Web).
- Backend: `const ai = getAI(firebaseApp, { backend: new GoogleAIBackend() });` (ai-getstarted.txt, Step 4).
- Model: `const model = getGenerativeModel(ai, { model: "gemini-4-hydrogen" });` (ai-getstarted.txt, Step 4; same in ai-generate-text.txt).
- Call: `const result = await model.generateContent(prompt);` then `const response = result.response;` `const text = response.text();` (ai-getstarted.txt, Step 5; ai-generate-text.txt).
- Remote Config advice: "we *strongly* recommend using Firebase Remote Config or server prompt templates" for the model name (ai-getstarted.txt, Step 4 Important).

### 2.9 AI Logic - structured output (web)

- Import: `import { getAI, getGenerativeModel, GoogleAIBackend, Schema } from "firebase/ai";` (ai-structured.txt, Step 2 Web).
- Schema builders printed: `Schema.object`, `Schema.array`, `Schema.string()`, `Schema.number()`, `Schema.enumString` (ai-structured.txt, Web samples).
- Config: `generationConfig: { responseMimeType: "application/json", responseSchema: jsonSchema }` (ai-structured.txt, Step 2).
- Gotcha: "all fields are considered *required* unless you specify them as optional in an `optionalProperties` array" - "opposite from the default behavior of the two Gemini API providers if you use their server SDKs" (ai-structured.txt, Considerations).

### 2.10 AI Logic - models (as printed 2026-12-12)

- General-use list: `gemini-4-hydrogen`, `gemini-4-neon`, `gemini-4-carbon`, `gemini-3.8-flash`, `gemini-3.5-flash-lite`; table also lists `gemini-4-argon` (ai-models.txt, General-use models; Available model names).
- Retirements: `gemini-2.5-flash` on Developer API "Requests routed to `gemini-3.5-flash-lite` (starting December 1, 2026)"; on Agent Platform "Shutdown date: October 20, 2026" (ai-models.txt, Available model names).
- Retired model behaviour: "a request using a retired model name returns a 404 error" (ai-models.txt, versioning table).
- `-latest`: "We do *not* recommend using the `-latest` aliases (even during development)." (ai-models.txt, Best practices).

### 2.11 AI Logic - safety settings

- Two layers: "Built-in core protections" that "can't be modified or disabled" plus "Configurable safety filters" (ai-safety.txt, intro).
- Default: "configurable safety filters for harm categories that aren't specified in your app are **`OFF`**" (ai-safety.txt, Note).
- Web import: `import { HarmBlockThreshold, HarmCategory, getAI, getGenerativeModel, GoogleAIBackend } from "firebase/ai";` and pass `safetySettings` into `getGenerativeModel` (ai-safety.txt, Configure safety settings, Web).
- Example values: `HarmCategory.HARM_CATEGORY_HARASSMENT` with `HarmBlockThreshold.BLOCK_ONLY_HIGH`; `HarmCategory.HARM_CATEGORY_HATE_SPEECH` with `HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE` (ai-safety.txt, Web).
- Categories: `HARM_CATEGORY_HARASSMENT`, `HARM_CATEGORY_HATE_SPEECH`, `HARM_CATEGORY_SEXUALLY_EXPLICIT`, `HARM_CATEGORY_DANGEROUS_CONTENT`, `HARM_CATEGORY_CIVIC_INTEGRITY` ("Supported in select models and regions") (ai-safety.txt, Available harm categories).
- Thresholds: `BLOCK_LOW_AND_ABOVE` ("Most restrictive"), `BLOCK_MEDIUM_AND_ABOVE`, `BLOCK_ONLY_HIGH`, `BLOCK_NONE` ("Safety ratings metadata is still calculated and returned"), `OFF` ("no safety rating metadata is returned") (ai-safety.txt, Available harm block thresholds).
- Blocking stages: prompt blocked via `PromptFeedback`; response blocked via "`finishReason == SAFETY`" (ai-safety.txt, Inspect safety ratings).
- Web handling: check `response.promptFeedback?.blockReason` and `candidate?.finishReason === "SAFETY"` (ai-safety.txt, Catch safety errors, Web). Note: this sample reads `response.text` directly from `generateContent`, unlike getting-started's `result.response.text()`; flag for authors.

### 2.12 AI Logic - quotas and rate limits

- Four dimensions: "Requests per minute (RPM)", "Requests per day (RPD)", "Tokens per minute (TPM)", "Tokens per day (TPD)" (ai-quotas.txt, How rate limits work).
- Per-user default: "The default rate limit is 100 RPM per user." (ai-quotas.txt, Details about the "per user" rate limit); also "set quite high by default (100 RPM)" with advice to adjust (ai-quotas.txt, Note).
- No per-user overrides: "there isn't a way to set the rate limit for a specific user or specific group of users" (ai-quotas.txt, Details).
- Provider limits win: provider limits "take precedence over the Firebase AI Logic API" (ai-quotas.txt, Details).

### 2.13 AI Logic - App Check, limited-use tokens, replay protection
- Missing token: "403 error : `PERMISSION_DENIED: To access this model, you must enforce Firebase App Check.`" (ai-appcheck.txt, FAQ).
- Limited-use TTL: "Limited-use tokens have a TTL of only 5 minutes, and the TTL isn't adjustable" (ai-appcheck.txt, Note).

- Auto-enforcement: "On November 2, 2026, Firebase automatically enforced Firebase App Check for Firebase AI Logic in all projects" (ai-appcheck.txt, intro caution).
- Deadline: "on January 21, 2027, Firebase will automatically re-enforce App Check and it can't be unenforced" (ai-appcheck.txt, FAQ: Implement and enforce App Check for an app that's already released).
- Debug-only is allowed: "You can enforce App Check for Firebase AI Logic without registering your app with a production attestation provider." (ai-appcheck.txt, FAQ debug provider only).
- Web production provider for AI Logic: "**Web** : reCAPTCHA Enterprise" (ai-appcheck.txt, Step 3; same in ai-production.txt).
- Session tokens: "configurable time to live (TTL) between 30 minutes and 7 days" = "baseline protection" (ai-appcheck.txt, Enhance protection by adding replay protection).
- Replay protection: "App Check will only **allow** a request to Firebase AI Logic if it uses a ***newly-minted limited-use token***" (ai-appcheck.txt, same).
- Web code: `getAI(firebaseApp, { backend: new GoogleAIBackend(), useLimitedUseAppCheckTokens: true });` (ai-appcheck.txt, Set up and enforce replay protection, Web).
- Min SDK for replay protection: "Web v12.14.0+" (ai-appcheck.txt, version box).

### 2.14 AI Logic - production checklist (items as titled)

(ai-production.txt, checklist list)
- "Review the general launch checklist"; "Follow best practices for Firebase projects" ("Use separate Firebase projects for development, testing, and production").
- "Review security checklists"; "Enforce Firebase App Check with limited-use tokens"; "Set up restrictions for your Firebase API keys" (ensure `firebasevertexai.googleapis.com` is in the allowlist); "Restrict requests to only authenticated users" (unauthenticated gets "`401: unauthenticated`").
- "Set up AI monitoring in the Firebase console"; "Set rate limits and manage quotas" ("default is 100 RPM"); "Avoid surprise bills with alerts and spend caps".
- "Use a stable model version in your production app" ("Do ***not*** use a *preview* or *experimental* version or a `-latest` alias"); "Use Firebase Remote Config or server prompt templates"; "Set the location for accessing the model" ("Only available when using the Agent Platform Gemini API").
- "Firebase-related APIs use API keys only to *identify* the Firebase project or app, *not for authorization*" (ai-production.txt, API key restrictions).

### 2.15 AI Logic - monitoring, Remote Config, errors
- Data-team flag: "AI monitoring stores the *actual* prompts and generated output from each sampled request in Cloud Logging"; can be disabled (ai-monitoring.txt).

- Errors (ai-errors.txt headings): 404 "`Firebase AI Logic genai config not found`" = provider not set up yet; 404 model "was not found" = invalid or retired name; 429 "`You exceeded your current quota...`" or "`Resource exhausted, please try again later.`"

### 2.16 Genkit

- What: "Genkit is Google's open-source framework for building full-stack, AI-powered and agentic applications." (genkit-overview.txt, intro).
- Languages: "Genkit provides SDKs for JavaScript/TypeScript, Go, Python, and Dart" (genkit-overview.txt, Cross-language support). genkit-start.txt lists TypeScript, Go, Dart, Python.
- Hello world (JS): `import { genkit } from 'genkit'; import { googleAI } from '@genkit-ai/google-genai';` `const ai = genkit({ plugins: [googleAI()] });` `await ai.generate({ model: googleAI.model('gemini-flash-latest'), prompt: ... })` (genkit-overview.txt). Note it uses a `-latest` alias, which AI Logic docs advise against.
- Costs: Genkit pages say nothing about Spark or Blaze. Only adjacent statements: ai-pricing.txt notes budgets apply "if you use the API via a GenAI server SDK or Genkit in the same Google Cloud project", and ai-monitoring.txt counts Genkit calls in Gemini API costs.

### 2.17 Samples

- Web quickstarts exist for "Firebase AI Logic" and "Cloud Firestore" in `firebase/quickstart-js` (samples.txt, Samples table); "Firebase AI Logic was formerly called "Vertex AI in Firebase"." (footnote).

## 3 Spark verdicts

| Capability | Verdict | Quote (file, section) |
|---|---|---|
| Cloud Firestore | Works on Spark within no-cost quota | "No-cost up to 50K reads/day" / "20K writes/day" (pricing.txt, Firestore Standard edition); "you get no-cost usage quota" (plans.txt) |
| Firestore web SDK | Supported | `import { } from 'firebase/firestore';` (web-setup.txt) |
| Local Emulator Suite | Works with no project at all (demo project); emulator itself free | "you can run the emulators without ever creating a Firebase project" (emu-firestore.txt). Cost statement for emulators: NOT STATED; emulated DBs apply "Spark plan limits and quotas" (fs-rules-test.txt) |
| Firestore in emulator | Emulated, web SDK supported | "Web SDK ... Yes" for Cloud Firestore (emu-overview.txt table); `connectFirestoreEmulator(db, '127.0.0.1', 8080)` (emu-firestore.txt) |
| Security Rules testing | Works in emulator | "Emulator Suite is the preferred toolset for testing Security Rules" (emu-overview.txt) |
| App Check | Works on Spark (no-cost product) | App Check "No-cost, subject to quotas and limits" (pricing.txt); listed under "Firebase products that are no-cost" (plans.txt). Spark caveat: only "0.1, 0.3, 0.7, and 0.9" score levels (appcheck-web.txt) |
| App Check web provider | reCAPTCHA Enterprise (documented here) | "**Web** : reCAPTCHA Enterprise" (appcheck.txt) |
| App Check in emulators | Not emulated / no emulator listed | App Check absent from every emulator list (emu-overview.txt, emu-install.txt). Use debug provider for localhost (appcheck-debug.txt) |
| AI Logic - Gemini Developer API | Works on Spark ("free tier") | "Available on both the no-cost Spark pricing plan and the pay-as-you-go Blaze pricing plan" (ai-faq.txt, Differences table) |
| AI Logic - Agent Platform Gemini API (formerly Vertex AI) | Needs Blaze | "Always requires the pay-as-you-go Blaze pricing plan (when used with Firebase AI Logic)" (ai-faq.txt, Differences table) |
| AI Logic models on Spark | Only "billing not required" models | `gemini-4-hydrogen`, `gemini-3.8-flash`, `gemini-3.5-flash-lite` "(billing **not** required)"; `gemini-4-neon`/`-carbon`/`-argon` and all Nano Banana image models "Requires the pay-as-you-go Blaze pricing plan regardless of your Gemini API provider" (ai-models.txt) |
| AI Logic web SDK | Supported | `import { getAI, getGenerativeModel, GoogleAIBackend } from "firebase/ai";` (ai-getstarted.txt) |
| AI Logic in emulators | Not emulated | Not in any emulator list (emu-overview.txt, emu-install.txt). Calls go to the live service; App Check debug provider is the local-dev path (ai-getstarted.txt Step 3) |
| AI monitoring on Spark | Free | "Projects on the no-cost Spark pricing plan (available only when using the Gemini Developer API): Usage of the underlying services for AI monitoring is free of charge." (ai-monitoring.txt) |
| Genkit | Spark/Blaze NOT STATED | Genkit is a server-side open-source framework (genkit-overview.txt); no plan statement in genkit files |
| Analytics in emulators | Not emulated | Not in emulator product lists (emu-overview.txt intro and table) |
| Remote Config in emulators | Not emulated | Not in emulator product lists (emu-overview.txt intro and table) |

## 4 Things that move fast / re-verify

- Model names and dates: `gemini-4-hydrogen` released "November 12, 2026"; `gemini-nano-banana-3` "December 8, 2026"; `gemini-2.5-flash` routed to `gemini-3.5-flash-lite` "starting December 1, 2026" (ai-models.txt). Re-check before publishing; use Remote Config for model name.
- App Check auto-enforcement for AI Logic: done "November 2, 2026"; final re-enforcement "January 21, 2027" (ai-appcheck.txt). Course must teach the debug provider on day one.
- Vertex AI to Agent Platform rename (mid-2026): `VertexAIBackend` removed in JS SDK v13.0.0; `AgentPlatformBackend` from v12.17.0 (ai-faq.txt). Old tutorials will break.
- Gemini API keys retired for AI Logic (mid-2026, P4SA service agent) (ai-faq.txt).
- $300 credit rule change "November 16, 2026" for Agent Platform (ai-faq.txt).
- Firestore emulator moving to "Java 21" (emu-firestore.txt). Node minimum differs: emulator page "16.0", CLI page "v18.0.0" (emu-install.txt vs cli.txt). Teach Node 18+ and Java 21.
- JS SDK version printed: 13.4.0 (web-setup.txt, fs-quickstart.txt).
- Contradictions to resolve before writing:
  - Emulator default rules: "open data security" (emu-install.txt) vs "started with closed rules" (fs-rules-test.txt). Recommend: always point `firebase.json` at a `firestore.rules` file and state behaviour only after testing it.
  - `login:ci` deprecated (cli.txt) but still taught for emulator CI (emu-install.txt).
  - AI response access: `result.response.text()` (ai-getstarted.txt, ai-generate-text.txt, ai-structured.txt) vs `response.text` straight off `generateContent` (ai-safety.txt web sample). Run the code to confirm.
  - rules-unit-testing sample code on fs-rules-test.txt has wrong `setDoc` arguments.
  - `--only` lists differ: `emulators:start` includes `auth`, the `emulators:exec` row does not; neither lists `storage` (emu-install.txt).
- reCAPTCHA Enterprise sits under "Google Cloud Fraud Defense" in the Cloud console (appcheck-web.txt, Note): console labels may change.

## 5 NOT STATED list

- reCAPTCHA v3 provider (`ReCaptchaV3Provider`): NOT STATED in appcheck.txt, appcheck-web.txt, appcheck-debug.txt, ai-appcheck.txt (only reCAPTCHA Enterprise is named for web). web-setup.txt links to `app-check/web/recaptcha-provider` but that page was not in the set.
- App Check enforcement on Firestore specifically (steps): NOT STATED in my files beyond links to `enable-enforcement` (appcheck-web.txt).
- Firestore test-mode rules expiry (e.g. 30 days): NOT STATED in fs-quickstart.txt.
- Whether the Emulator Suite costs anything or needs a plan: NOT STATED in emu-overview.txt / emu-install.txt.
- Emulators for Analytics, Remote Config, App Check, AI Logic, Crashlytics: NOT STATED as existing; absent from all emulator lists (emu-overview.txt, emu-install.txt). No page says explicitly "X is not emulated".
- Genkit Spark vs Blaze, Genkit pricing: NOT STATED in genkit-overview.txt, genkit-start.txt.
- Genkit relationship to Firebase AI Logic (when to choose which): NOT STATED in genkit files or ai-overview.txt beyond "server-side" vs client SDKs framing.
- Gemini Developer API free-tier RPM/RPD numbers: NOT STATED in ai-quotas.txt (links out to ai.google.dev).
- Gemini per-token prices: NOT STATED in ai-pricing.txt (links out).
- Whether prompts/responses are used for training: NOT STATED in ai-governance.txt (it points to Gemini API terms, "Unpaid Services" for Spark).
- Agent Platform-specific content of tabbed pages (pricing, quotas, getstarted): NOT STATED in the exports (only the `dev` tab was captured).
- Firestore Spark numbers on the Firestore pages themselves: NOT STATED in fs-overview.txt / fs-quickstart.txt (taken from pricing.txt).
- Java version for firebase-tools other than the emulators: NOT STATED in cli.txt.
