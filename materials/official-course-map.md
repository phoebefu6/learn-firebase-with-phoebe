# Official course map: learn-firebase-with-phoebe

"Firebase for Data & AI Teams". Bucket deng, difficulty 2, audience both, format interactive. Two tracks, 14 sessions
x 45 min: Leader a1-a6 (no account, no code: judges the setup and the numbers) and Builder b1-b8 (own free Spark
project + the Local Emulator Suite + a browser + local Python/DuckDB; b8 is the bench). Scope Phoebe chose: **the data
path plus AI**: Analytics, Crashlytics, Remote Config + A/B Testing, Firestore as app data, Firebase AI Logic / Genkit,
and the BigQuery export as the hand-off.

**Fast-moving product. Re-verify the changelog before delivery** (section 7). Firebase AI Logic and Genkit move
fastest: model names, App Check enforcement dates and the provider rename all changed in the second half of 2026.
Everything below was read on 2026-12-12.

## 0. Evidence tiers (use these words on pages)

- **read at source**: the official page text was read on 2026-12-12. firebase.google.com/docs pages were read through
  the docs' own markdown export (`<url>.md.txt`); support.google.com, developers.google.com, cloud.google.com and
  genkit.dev pages as HTML. Raw text: `materials/sources/<name>.txt` (each file starts with its URL).
- **digest**: four digests hold the verified facts with verbatim quotes. Page agents MUST read the digest(s) named for
  their session: `materials/sources/digest-analytics.md`, `digest-export.md`, `digest-stability-experiments.md`,
  `digest-build-ai.md`. If a digest says NOT STATED, the page says "the documentation read does not say" and never
  fills the gap from memory.
- **docs disagree**: where two official pages say different things (section 6), the page teaches the disagreement and
  names both pages. Never resolve it silently.
- **constructed**: Kettle & Co, the Tea Club app, every row, count, price, id and person.
- **our definition / our reading / our construction**: an inference or a rule of ours (retention day N, ARPU, the
  dedup key, how debug and consent-denied rows look in the constructed export, the A/B readout arithmetic).

## 1. The running case (constructed; every page that uses it says "constructed")

**Kettle & Co "Tea Club"**: the constructed app FIXED in `learn-appsflyer-with-phoebe/materials/official-course-map.md`
section 1. Reused, never contradicted:
- Kettle & Co: the fictional direct-to-consumer tea brand (UK, entering Japan; GBP, Japan storefront JPY; the 100 g tin
  1,800 yen). People are ROLES, never names: the marketing lead, the data team of three analysts, the finance partner,
  and **the mobile developer** (owns the SDK and the event calls).
- App **"Kettle & Co: Tea Club"**: Android app ID `co.kettleandco.teaclub`; iOS app ID `id1620000042`; bundle ID
  `co.kettleandco.teaclub`. UK launch 2026-08-01, Japan from 2026-08-15. App currency GBP; Japan charges JPY. App time
  zone Europe/London (UTC+1 during August and September 2026).
- Media sources (AppsFlyer `media_source`): `Facebook Ads`, `Apple Search Ads`, `steepmedia_int`, `brewreach_int`
  (both FICTIONAL ad networks), `Email` (OneLink), `teabox_qr` (OneLink QR on the tin insert), organic (empty).
- Campaigns (8): `uk_subscribe_prospecting`, `jp_launch_matcha`, `uk_creators_boost`, `uk_brand_search`,
  `uk_autumn_blend_cpi`, `jp_launch_cpi`, `reorder_reminder`, `tin_insert_qr`.
- AppsFlyer event plan (8): `af_complete_registration`, `af_start_trial`, `af_add_to_cart`, `af_initiated_checkout`,
  `af_purchase`, `af_subscribe`, `reorder_tapped`, `brew_timer_started`. Subscription 14 GBP or 2,600 JPY a month; the
  renewal is sent server-to-server by Kettle's backend. Baskets 8.50 to 40 GBP or 1,800 to 7,200 JPY.
- Constructed fixed rates: 1 GBP = 190 JPY; 1 USD = 0.80 GBP.
- AppsFlyer canon reused for b7: September 2026 has **859 unique AppsFlyer installs** (430 iOS, 429 Android), from
  the deduplicated installs report (app time zone), reinstalls inside the 90-day re-attribution window not counted;
  the Reinstalls report holds 32 September reinstall rows. Customer user IDs look like `KC-160014`.

**New here (fixed; do not vary):**
- The same app also carries the Firebase SDK: Google Analytics for Firebase, Crashlytics, Remote Config, Firebase AI
  Logic. Plus a small **Tea Club web companion** (reorder and tasting notes in the browser) on the Firebase JS SDK, so
  Builder learners need no phone build.
- Kettle's production Firebase project: **`kettle-teaclub-prod`** on the Blaze plan (streaming export on). Its Google
  Analytics property **"Kettle & Co Tea Club"**, property ID **412000042** (9 digits, constructed), reporting time zone
  Europe/London, currency GBP. BigQuery dataset `analytics_412000042`. Three data streams: Android, iOS, Web.
- Learners: emulator work uses the demo project ID **`demo-teaclub`** (the docs recommend `demo-` projects); the
  learner's own Spark project is named by them (pages show `teaclub-sandbox-<you>`).
- Firestore (constructed data model): `users/{uid}` (profile: `displayName`, `preferredBlend`, `tier`),
  `orders/{orderId}` (`uid`, `items`, `value`, `currency`, `createdAt`), `subscriptions/{uid}` (`plan`, `status`,
  `renewsOn`). Rule: a signed-in user reads and writes only their own `users/{uid}` and `subscriptions/{uid}`, creates
  orders with their own `uid`, never edits another user's order.
- Remote Config parameters (3): `reorder_reminder_copy` (string; default "Your tea is running low. Reorder your usual
  blend?"), `brew_buddy_enabled` (boolean; default false), `ai_model_name` (string; default `gemini-3.5-flash-lite`).
- The one A/B experiment: **"Reorder reminder copy"**, a Remote Config experiment, experiment ID 3, so membership is the
  user property `firebase_exp_3` with value "0" (baseline) or "1" (variant). Variant copy: "Fresh tin time? Your usual
  blend is one tap away." Targets Android + iOS, 50% of users, two variants (baseline + one), goal metric `purchase`,
  ran 2026-09-01 to 2026-09-28 (four weeks; the docs recommend at least two).
- The one AI feature: **"Brew Buddy"**, a tea recommender in the web companion: the user types a taste note ("smoky,
  not bitter, for mornings"), Firebase AI Logic calls Gemini through the **Gemini Developer API** (Spark-safe), returns
  structured output (blend name + brew time + one-line why) from Kettle's catalogue. Guards: App Check (debug provider
  locally, reCAPTCHA Enterprise in production), the per-user rate limit, `ai_model_name` read from Remote Config,
  safety settings, and a kill switch `brew_buddy_enabled`.
- Custom user properties: `tea_club_tier` ("free" / "subscriber"), `preferred_blend` (string). `user_id` set at
  sign-up to Kettle's own customer id, the same value AppsFlyer carries as `customer_user_id` (`KC-` + six digits,
  e.g. `KC-160014`, as in the AppsFlyer rows; constructed, not personal data).

**The event mapping (AppsFlyer to Firebase): the single source. Pages copy this table, never re-derive it.**

| AppsFlyer event (Tea Club plan) | Firebase event | Kind | Key params |
|---|---|---|---|
| (install, first launch) | `first_open` (automatic) | automatic, app | `previous_first_open_count` |
| (web companion first visit) | `first_visit` (automatic) | automatic, web | - |
| (app or site engaged) | `session_start` (automatic) | automatic | `ga_session_id` |
| `af_complete_registration` | `sign_up` | recommended | `method` |
| `af_start_trial` | `trial_start` | custom (no recommended event) | `plan` |
| `af_add_to_cart` | `add_to_cart` | recommended | `currency`, `value`, `items` |
| `af_initiated_checkout` | `begin_checkout` | recommended | `currency`, `value`, `items` |
| `af_purchase` | `purchase` | recommended | `transaction_id`, `currency`, `value`, `items` |
| `af_subscribe` | `purchase` with item category `subscription` | recommended | as above; renewals arrive server-to-server and never reach Analytics from the app |
| `reorder_tapped` | `reorder_tapped` | custom | `copy_variant` |
| `brew_timer_started` | `brew_timer_started` | custom | `blend` |

`af_revenue` + `af_currency` become `value` + `currency`; `af_order_id` becomes `transaction_id`.

## 2. Spark-plan verdicts (what a Builder can really do; quote the digest line on the page)

| Capability | Verdict | Source (digest) |
|---|---|---|
| Analytics collection, reports, DebugView | works on Spark (no-cost product); **not emulated**: sends real data to a real property | digest-analytics 3; emu-overview |
| Web SDK Analytics, `setConsent` | supported on web | digest-analytics 3 |
| BigQuery link + GA daily export | works on Spark through the **BigQuery sandbox**: tables expire after 60 days, 10 GiB lifetime storage, 1 TiB query a month | digest-export 2.7, 3 |
| GA streaming (intraday) export | **needs Blaze**; the sandbox has "no intraday import of events" | digest-export 2.4, 3 |
| Crashlytics on Android/iOS | works on Spark, no cost; not emulated | digest-stability-experiments 3 |
| Crashlytics on web | Preview, **needs Blaze**; crash-free metrics and velocity alerts are mobile only | digest-stability-experiments 3 |
| Crashlytics batch export to a sandbox | the Crashlytics page says Spark can use the sandbox; the sandbox page lists Data Transfer Service as unsupported: **docs disagree, not taught as fact** | digest-export 4 |
| Remote Config | works on Spark (quota "Up to 100,000 per day per project", new pricing from 2026-09-01); not emulated; web supported | digest-stability-experiments 3 |
| A/B Testing (Remote Config experiments) | works on Spark, no cost; web supported; activation events not supported on web; not emulated | digest-stability-experiments 3 |
| Firestore | works on Spark inside the no-cost quota (Standard edition: 1 GiB stored, 20K writes/day, 50K reads/day, 20K deletes/day, 10 GiB/month egress; pricing page, materials/sources/pricing.txt); emulated; web SDK | digest-build-ai 3 |
| Local Emulator Suite | runs with no real project (`demo-` IDs); needs Node and Java | digest-build-ai 2.2 |
| App Check | works on Spark (no-cost); not emulated; debug provider for localhost | digest-build-ai 3 |
| AI Logic, Gemini Developer API | **works on Spark** (only models marked billing not required) | digest-build-ai 3 |
| AI Logic, Agent Platform Gemini API (formerly Vertex AI) | **needs Blaze** | digest-build-ai 3 |
| Genkit | plan position NOT STATED in the pages read; server-side framework | digest-build-ai 5 |

Consequences for the Builder track: b1 and b3 run fully in the emulators; b2 needs the learner's own Spark project
(Analytics is not emulated) or is "shown, from the Firebase docs" for anyone without one; b4 runs Remote Config on
Spark and shows the experiment setup from the docs; b5 uses the Gemini Developer API on Spark with the App Check debug
provider; b6, b7 and b8 run on constructed export rows (no live export needed), in the browser and locally in DuckDB.

## 3. Verified facts pages lean on (read at source; quote via the digest)

Analytics (digest-analytics): automatic events incl. `first_open` ("the first time a user launches an app after
installing or re-installing it"; "not triggered when a user downloads the app"); `first_visit` for web; recommended
events `sign_up`, `add_to_cart`, `begin_checkout`, `purchase`, `refund`; `purchase` requires `transaction_id`;
`currency` required when `value` is set, ISO 4217; value excludes shipping and tax. Limits: 500 distinct events per
app user (web: no limit), 25 parameters per event, event names up to 40 characters, 25 user properties ("doesn't
process the 26th"), user property names 24 characters, values 36; reserved prefixes `firebase_`, `google_`, `ga_`.
DebugView: Android `adb shell setprop debug.firebase.analytics.app PACKAGE_NAME`; web: Firebase page says the Google
Analytics Debugger extension, GA page says `debug_mode` (docs differ: teach both). Debug events "are included in your
daily BigQuery export by default" unless a developer traffic data filter is set. Consent: web `setConsent` with
`ad_storage`, `analytics_storage`, `ad_user_data`, `ad_personalization`; when denied, cookieless pings / "Events
without device or user identifiers"; modelling fills gaps in reports, not in the export. Data thresholds apply to
reports. Retention 2 or 14 months on a standard property. Deletion requests take days and cannot be undone. Sessions
time out after 30 minutes by default.

Export (digest-export): products that export (Analytics, Cloud Messaging, Crashlytics, Performance Monitoring, A/B
Testing via Analytics, Remote Config personalization); dataset `analytics_<property_id>`; daily `events_YYYYMMDD`;
streaming `events_intraday_YYYYMMDD` "deleted at the end of each day once events_YYYYMMDD is complete"; "query
events_YYYYMMDD rather than events_intraday_YYYYMMDD"; daily export limit 1 million events per day on a standard
property; late events update daily tables for up to three days (example: table 20220101 updated through 20220104);
`event_date` "YYYYMMDD format in the registered timezone of your app"; `event_timestamp` "in microseconds, UTC" and
"when the event was received by Google Analytics"; "Multiple events can share the same timestamp if sent in the same
request"; `event_params` repeated key/value with `string_value`, `int_value`, `double_value` (`float_value` "not
currently in use"); `user_properties` incl. `set_timestamp_micros`; `privacy_info.analytics_storage` / `ads_storage`
values "Yes, No, Unset"; `user_ltv` and `traffic_source` not populated in intraday tables; "Once you export data from
Analytics to BigQuery, you cannot re-export it." A/B: "A/B Testing does not have a separate BigQuery table";
`firebase_exp_<id>` user property holds the zero-based variant index. Project: "A Firebase project is actually just a
Google Cloud project"; plans apply to the whole project; budget alerts do not cap charges.

Stability and experiments (digest-stability-experiments): `CRASH_FREE_USERS_PERCENTAGE = 1 - (CRASHED_USERS /
ALL_USERS)`, sessions likewise; "an aggregation over time, not an average"; velocity alert default "1% of sessions and
25 users" in a 30-minute window (unit worded two ways); Remote Config web API `getRemoteConfig`, `defaultConfig`,
`settings.minimumFetchIntervalMillis` (default 43200000, twelve hours), `fetchAndActivate`, `getValue`, `getString`,
`onConfigUpdate`; A/B: up to 8 variants incl. baseline, one primary goal plus up to five other metrics, "frequentist
inference", 0.05, one-tailed p-values, 95% CI, two weeks recommended minimum, stops after 90 days; console still shows
"Probability to beat baseline" labels in one page (docs disagree).

Build and AI (digest-build-ai): `initializeApp`, `getFirestore`, `connectFirestoreEmulator(db, '127.0.0.1', 8080)`;
emulator UI port 4000, Firestore 8080, Auth 9099; `@firebase/rules-unit-testing` with `initializeTestEnvironment`,
`authenticatedContext`, `unauthenticatedContext`, `assertSucceeds`, `assertFails`; App Check web `initializeAppCheck`
with `ReCaptchaEnterpriseProvider`, debug token via `self.FIREBASE_APPCHECK_DEBUG_TOKEN = true`; AI Logic web
`getAI(app, { backend: new GoogleAIBackend() })`, `getGenerativeModel(ai, { model: "gemini-4-hydrogen" })`,
`generateContent`; default per-user limit "100 RPM per user"; limited-use App Check tokens for replay protection;
App Check enforcement for AI Logic switched on 2026-11-02; rename "Vertex AI in Firebase" to "Firebase AI Logic" and
the Vertex AI provider to "Agent Platform Gemini API" (`VertexAIBackend` removed in JS SDK v13.0.0).

## 4. The bench (b8) and the mini widget (a4)

One engine `assets/firebase-bench.js`, one data file `assets/firebase-bench-data.js` (json.dumps). Generator
`materials/build_teaclub_export.py` (seed 20261212) reads the AppsFlyer September installs and writes the constructed
export. Python reference `materials/bench_ref.py`; node runner `materials/run-bench-node.js`;
`materials/compare-canon.py` compares by value and fails a planted 0.1% fault. Page API:
`window.FIREBASE_BENCH.setRung(id)` (`raw`, `dedup`, `debug`, `consent`, `tz`, `intraday`), `.setLever(name, value)`
(`anti` true/false), `.setBreak(name, bool)`, `.reset()`. Mini widget `#fb-ab-mini` on a4
(`window.FIREBASE_AB.set(rung)`).

Honesty rail (on the widget): "Rows are constructed for Kettle & Co. Field names and documented behaviours follow
Firebase and Google Analytics documentation as read on the date shown; a real property also applies thresholds and
modelling that are not public."

Constructed and labelled: how debug traffic is marked in an exported row (our construction: an `event_params` key
`debug_mode` with `int_value` 1, the parameter name the DebugView page uses; the schema page does not document a
debug marker), how consent-denied rows look (our construction: `privacy_info.analytics_storage` "No" and no
`user_pseudo_id`, built from the consent page's "Events without device or user identifiers" and the schema's
`privacy_info` field; whether a given export carries such rows: re-verify), the `_table` column (our name for the
table suffix a wildcard query reads), the dedup key, retention and ARPU definitions, the A/B arithmetic.

Canon: section 5 (generated by `materials/print-canon.py`; pages quote ONLY those values, in those formats).

## 5. Bench canon

### 5.1 Rows delivered (constructed, seed 20261212)

- 10,141 delivered rows = 9,596 originals + 183 duplicate copies + 362 copies from `events_intraday_20260930`. 1,081 user rows (891 app instances from the AppsFlyer September installs and reinstalls, 150 web companion users, 40 QA debug instances).
- Window: daily tables `events_20260901` to `events_20260930`, property time zone Europe/London (UTC+1 all month), dataset `analytics_412000042`. Constructed rate 1 GBP = 190 JPY. Experiment `firebase_exp_3` ran 1 to 28 September.

### 5.2 Stage 1 - Validate (found = planted on every check)

| Check | Found | Planted | Note |
|---|---|---|---|
| Exact duplicate rows inside one table | 183 | 183 | 6 of them are purchase rows |
| Rows with debug_mode = 1 | 474 | 474 |  |
| Rows with no user_pseudo_id | 525 | 525 | 256 of them carry a user_id |
| Rows whose UTC date differs from event_date | 126 | 126 |  |
| purchase rows with no currency and no value | 68 | 68 | all iOS 1.2.0 (68); item prices put the missing revenue near £1,003.50 |
| Intraday rows the daily table already holds | 362 | 362 |  |
| Reinstall first_opens (previous_first_open_count above 0) | 32 | 32 | AppsFlyer Reinstalls report: 32 rows |

first_open against AppsFlyer (September, Android + iOS): AppsFlyer installs 859 + reinstalls 32 + QA debug 40 + duplicate rows 17 + intraday copies 26 = first_open rows as delivered 974 (Android 481, iOS 493). Matched installs counted as distinct user_pseudo_id: 807 (52 first launches carry no identifier).

### 5.3 Stage 2 - the ladder

| Rung | Rows | first_open rows | New users | Active users | Day 1 | Day 7 | Purchase conversion | Purchases | Revenue | ARPU |
|---|---|---|---|---|---|---|---|---|---|---|
| 1. Rows as delivered | 10,141 | 974 | 813 | 1,025 | 43.3% | 25.9% | 35.5% | 615 | £8,505.11 | £8.30 |
| 2. Deduplicated | 9,958 | 957 | 813 | 1,025 | 43.3% | 25.9% | 35.5% | 609 | £8,427.61 | £8.22 |
| 3. Debug traffic removed | 9,484 | 917 | 807 | 985 | 43.6% | 26.1% | 35.1% | 491 | £6,457.61 | £6.56 |
| 4. Consent-aware | 9,484 | 917 | 807 | 985 | 43.6% | 26.1% | 35.1% | 491 | £6,457.61 | £6.22 |
| 5. Time zone aligned | 9,484 | 917 | 807 | 985 | 44.4% | 26.3% | 35.1% | 491 | £6,457.61 | £6.22 |
| 6. Intraday de-overlapped | 9,122 | 891 | 807 | 985 | 44.4% | 26.3% | 35.1% | 476 | £6,214.11 | £5.97 |
| Anti-lever (count every row, skip validation) | 10,141 | 974 | 1,025 | 1,025 | 40.0% | 23.4% | 38.6% | 615 | £422,813.00 | £412.50 |

By platform, rung 1 (raw):

| Platform | New users | Day 7 | Purchase conversion | Purchases | Revenue | ARPU |
|---|---|---|---|---|---|---|
| Android | 406 | 25.5% | 35.5% | 263 | £4,021.39 | £9.14 |
| iOS | 407 | 26.3% | 35.6% | 275 | £3,370.11 | £7.75 |
| Web (first_visit users) | 150 | 18.0% | 42.7% | 77 | £1,113.61 | £7.42 |

By platform, rung 6 (validated):

| Platform | New users | Day 7 | Purchase conversion | Purchases | Revenue | ARPU |
|---|---|---|---|---|---|---|
| Android | 403 | 24.9% | 35.0% | 201 | £3,045.42 | £6.69 |
| iOS | 404 | 27.8% | 35.1% | 200 | £2,074.05 | £4.77 |
| Web (first_visit users) | 150 | 18.0% | 42.7% | 75 | £1,094.63 | £7.30 |

By traffic_source.source (constructed values), rung 6:

| Source | New users | Day 7 | Purchase conversion | Revenue |
|---|---|---|---|---|
| `google-play` | 352 | 23.2% | 34.7% | £2,620.55 |
| `(direct)` | 353 | 28.0% | 33.7% | £2,037.95 |
| `kettle_email` | 53 | 35.6% | 47.2% | £769.66 |
| `teabox_qr` | 49 | 27.0% | 34.7% | £236.50 |
| `brew_buddy_web` | 0 | n/a | n/a | £549.45 |

### 5.4 Break buttons (each alone, on rung 6)

- **Count web first_visit as installs**: 16 results change. New users 957, day 1 42.0%, day 7 25.1%, purchase conversion 36.3%, revenue £6,214.11, ARPU £5.97.
- **Count reinstalls as new users**: 20 results change. New users 835, day 1 44.9%, day 7 25.8%, purchase conversion 35.0%, revenue £6,214.11, ARPU £5.97.
- **Add JPY values as if they were GBP**: 18 results change. New users 807, day 1 44.4%, day 7 26.3%, purchase conversion 35.1%, revenue £409,182.00, ARPU £415.08.

### 5.5 Stage 3 - A/B readout (`firebase_exp_3`, goal: a purchase before 28 September)

| Rung | Baseline | Variant | Difference | One-tailed p | 95% interval |
|---|---|---|---|---|---|
| 1. Rows as delivered | 33.8% (75 of 222) | 43.8% (106 of 242) | +10.0 pts | 0.014 | +1.2 to +18.8 pts |
| 2. Deduplicated | 33.8% (75 of 222) | 43.8% (106 of 242) | +10.0 pts | 0.014 | +1.2 to +18.8 pts |
| 3. Debug traffic removed | 33.8% (75 of 222) | 32.7% (66 of 202) | -1.1 pts | 0.596 | -10.1 to +7.9 pts |
| 4. Consent-aware | 33.8% (75 of 222) | 32.7% (66 of 202) | -1.1 pts | 0.596 | -10.1 to +7.9 pts |
| 5. Time zone aligned | 33.8% (75 of 222) | 32.7% (66 of 202) | -1.1 pts | 0.596 | -10.1 to +7.9 pts |
| 6. Intraday de-overlapped | 33.8% (75 of 222) | 32.7% (66 of 202) | -1.1 pts | 0.596 | -10.1 to +7.9 pts |

Two-number headline: as delivered the variant wins by +10.0 pts (p 0.014); validated it is -1.1 pts (p 0.596), no winner. Revenue as delivered £8,505.11, with the anti-lever £422,813.00, validated £6,214.11. The 40 QA debug instances were all in the variant and every one bought something.


## 6. Docs disagree (teach the disagreement, name both pages)

- Web DebugView: Firebase DebugView page (extension) vs GA "Monitor events in DebugView" (`debug_mode`).
- A/B readout wording: "frequentist inference" (ab-concepts) vs "Probability to beat baseline" labels (ab-config).
- Velocity alert unit: percentage of users (crash-alerts) vs of sessions (crash-alerts-default).
- Remote Config limit: 3000 parameters "per template type" (rc-overview) vs "per project" (rc-params).
- Crashlytics on web: "not supported for web applications" (ab-config goal metrics) vs Preview web setup (crash-web).
- Late events: "up to three days after" (schema page) vs "up to 2 calendar days, plus today" (setup page).
- Emulator default rules: "open data security" (emu-install) vs "started with closed rules" (rules test page).
  Tested 2026-12-12 with firebase-tools 15.39.0 (materials/buildalong/outputs/b1_emulator_smoke.txt): with NO rules file in
  firebase.json the emulator prints "will default to allowing all reads and writes"; with a rules file only that file's
  rules apply (a write with no matching rule is PERMISSION_DENIED). Teach both runs; always point firebase.json at a file.
- No-cost product lists: plans page vs pricing page (Analytics on one, Crashlytics on the other).
- Crashlytics batch export on a sandbox: Crashlytics page (Spark can use the sandbox) vs sandbox page (no Data
  Transfer Service).
- AI response text: `result.response.text()` (get started, generate text) vs `response.text` (safety page sample).
- AI Logic Remote Config web sample (ai-rc): the Remote Config step assigns `const systemInstructions`, but the model config
  reads `systemInstruction: systemInstruction` (singular), an undefined variable as written. b5 teaches reading the names, not just the calls.

## 7. Re-verify before delivery (dated changes read on 2026-12-12)

- AI Logic models: `gemini-4-hydrogen` released 2026-11-12; `gemini-2.5-flash` routed to `gemini-3.5-flash-lite` from
  2026-12-01; which models need Blaze. Read the model name from Remote Config.
- App Check enforcement for AI Logic: switched on 2026-11-02, final re-enforcement 2027-01-21.
- Provider rename to Agent Platform Gemini API; `VertexAIBackend` removed in JS SDK v13.0.0; Gemini API keys retired
  for AI Logic.
- Remote Config fetch pricing from 2026-09-01. A/B moved inside Remote Config (Drafts tab removed 2026-10-31).
- Crashlytics for web: Preview, Blaze only, CLI v15.35.0 or later.
- BigQuery sandbox limits (page updated 2026-12-10). Consent mode keys. Event collection limits.
- Firestore emulator moving to Java 21; Node 18+ for the CLI. firebase-tools 15.39.0 itself warns it "will drop support for Java version < 25 soon in
  firebase-tools@16" (seen on every emulator run, 2026-12-12).
- Versions used for the build-alongs (really run 2026-12-12; scripts and outputs in materials/buildalong/): firebase-tools
  15.39.0, firebase JS SDK 13.5.0, @firebase/rules-unit-testing 6.0.0, Node 22.6.0, OpenJDK 21.0.13.1 (b1, b3); Python
  3.11.11 + DuckDB 1.5.3 (b2, b6, b7). b2 Analytics, b4 Remote Config / A/B and b5 AI Logic need a live project: their
  code is "shown, from the Firebase docs" and not run here.

## 8. Seams (teach only our side; one link each, absolute URLs)

| Sibling | They own | We own |
|---|---|---|
| learn-appsflyer-with-phoebe (live) | mobile attribution, media sources, SKAN, the Tea Club event plan origin | Firebase's own counts; the b7 comparison; one link elsewhere |
| learn-product-analytics-with-phoebe | tracking-plan design | Firebase event and parameter mechanics only, following the Tea Club plan |
| learn-gcp-with-phoebe | GCP hierarchy, IAM, BigQuery at overview | one line: a Firebase project is a Google Cloud project; link |
| planned BigQuery course (no repo) | BigQuery in depth, SQL, cost tuning | name the export schema only; one line, no link; do not pre-teach |
| learn-sql-with-phoebe, learn-data-warehouse-with-phoebe | SQL, modelling | none |
| learn-experimentation-with-phoebe, learn-statistics-with-phoebe | experiment statistics | the Firebase A/B product and its readout |
| learn-prompt-engineering-with-phoebe, learn-rag-with-phoebe, learn-llm-inference-with-phoebe | prompting, model choice, RAG, serving | calling Gemini through Firebase safely |

## 9. Per-session coverage (outlines: materials/outlines/<id>.md)

| Page | File | Title (accent word in brackets) | Digest(s) | Covers |
|---|---|---|---|---|
| a1 | a1-what-firebase-is-to-a-data-team.html | What [Firebase] is to a data team | export 2.11; analytics; build-ai 3 | product map (data + AI slice), Spark vs Blaze, project = Google Cloud project (one line, link learn-gcp), where Firebase sits beside AppsFlyer |
| a2 | a2-what-analytics-counts.html | What [Analytics] counts | analytics | automatic / recommended / custom events, user properties, consent mode, data thresholds, why Firebase and AppsFlyer counts differ |
| a3 | a3-stability-as-a-metric.html | [Stability] as a metric | stability-experiments | Crashlytics, crash-free users and sessions, velocity alerts, who owns the alert |
| a4 | a4-deciding-with-experiments.html | Deciding with [experiments] | stability-experiments | Remote Config + A/B Testing, reading a result, when to stop; MINI READOUT WIDGET live |
| a5 | a5-putting-ai-in-the-app.html | Putting [AI] in the app | build-ai | AI Logic, App Check, quotas and cost, safety settings, what a leader asks before launch |
| a6 | a6-the-bigquery-hand-off.html | The BigQuery [hand-off] | export; analytics (retention, deletion) | export options, retention, cost, user-data deletion; scorecard for the Tea Club setup |
| b1 | b1-project-apps-and-the-emulator-suite.html | Project, apps and the [Emulator Suite] | build-ai 2.1-2.2; export 2.11 | create the Spark project, register the web app, run the emulators (real run pinned) |
| b2 | b2-logging-events-the-way-the-docs-say.html | Logging events the way the [docs] say | analytics | events + user properties from the web companion, DebugView, consent |
| b3 | b3-firestore-as-app-data.html | [Firestore] as app data | build-ai | orders and subscriptions in the emulator, security rules tested locally (real run pinned) |
| b4 | b4-remote-config-and-ab-testing.html | Remote Config and [A/B Testing] | stability-experiments | parameter-driven feature; experiment setup (shown from the docs) |
| b5 | b5-calling-gemini-from-the-app.html | Calling [Gemini] from the app | build-ai | AI Logic with App Check and quota guards, Spark-safe route only |
| b6 | b6-the-export-schema.html | The export [schema] | export | `events_` / `events_intraday_`, nested params, user properties, flattened on constructed rows in browser + DuckDB |
| b7 | b7-validating-firebase-against-appsflyer.html | Validating Firebase against [AppsFlyer] | export; analytics; section 5 | duplicates, debug traffic, consent gaps, timezone drift, `first_open` vs AppsFlyer installs |
| b8 | b8-the-export-validation-bench.html | The export validation [bench] | section 4-5 | THE BENCH + capstone |

## 10. Not covered (say so where relevant)

Hosting, Authentication in depth, Cloud Functions, Data Connect, Cloud Messaging campaigns, App Distribution,
Performance Monitoring, Extensions, pricing in detail; BigQuery SQL beyond the flatten (planned BigQuery course);
experiment statistics (siblings); tracking-plan design (sibling); attribution (AppsFlyer sibling). Official self-study
route: Firebase codelabs (firebase.google.com/codelabs; the index page was not fetchable as text on 2026-12-12, so no
codelab content is mapped) and the Firebase YouTube channel (not read).

## 11. Citation appendix

Form on pages: "<Page title>, firebase.google.com/docs/<path>, read 12 December 2026". Every source file in
`materials/sources/` starts with its URL; the four digests list file, URL and section for every quote.
