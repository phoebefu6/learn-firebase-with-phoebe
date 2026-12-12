# Digest: stability-experiments (Crashlytics, Remote Config, A/B Testing)

Built 2026-12-12 from saved sources in `materials/sources/`. Every quote is verbatim from the named file. No fact here is
from memory. Running case: Kettle & Co "Tea Club" (Android + iOS) plus a small web companion on the Firebase JS SDK.

## 1 Files read

No file in this set prints a "last updated" date (the `.md.txt` exports drop it). All READ 2026-12-12.

| File | URL |
|---|---|
| crash-overview.txt | https://firebase.google.com/docs/crashlytics |
| crash-free.txt | https://firebase.google.com/docs/crashlytics/crash-free-metrics |
| crash-alerts.txt | https://firebase.google.com/docs/crashlytics/alerts |
| crash-alerts-default.txt | https://firebase.google.com/docs/crashlytics/alerts-default |
| crash-faq.txt (skimmed: alerts, crash-free, regression, Web support sections read in full) | https://firebase.google.com/docs/crashlytics/troubleshooting |
| crash-web.txt (NEW, fetched by me: linked from crash-overview "Web") | https://firebase.google.com/docs/crashlytics/web/get-started |
| release-monitoring.txt | https://firebase.google.com/docs/release/release-monitoring |
| rc-overview.txt | https://firebase.google.com/docs/remote-config |
| rc-web.txt | https://firebase.google.com/docs/remote-config/web/get-started |
| rc-params.txt | https://firebase.google.com/docs/remote-config/parameters |
| rc-loading.txt | https://firebase.google.com/docs/remote-config/loading |
| rc-conditions.txt | https://firebase.google.com/docs/remote-config/condition-reference |
| rc-analytics.txt | https://firebase.google.com/docs/remote-config/config-analytics |
| rc-faq.txt | https://firebase.google.com/docs/remote-config/faq-and-troubleshooting |
| rc-js-ref.txt (NEW, fetched by me: linked from rc-web `getValue()`) | https://firebase.google.com/docs/reference/js/remote-config |
| rc-js-settings.txt (NEW, fetched by me: for `minimumFetchIntervalMillis` default) | https://firebase.google.com/docs/reference/js/remote-config.remoteconfigsettings |
| ab-overview.txt | https://firebase.google.com/docs/ab-testing |
| ab-concepts.txt | https://firebase.google.com/docs/ab-testing/ab-concepts |
| ab-config.txt | https://firebase.google.com/docs/ab-testing/abtest-config |
| ab-faq.txt | https://firebase.google.com/docs/ab-testing/faq-and-troubleshooting |

Also grepped (owned by other digests, used only for Spark/emulator verdicts): plans.txt, pricing.txt, emu-overview.txt, emu-install.txt.

## 2 Facts by topic

### 2.1 Crashlytics: what it is and which platforms

- Platforms: "crash reporting solution for Apple, Android, Web, Flutter, and Unity." (crash-overview.txt, page header)
- Platform picker lists iOS+, Android, Android NDK, Web, Flutter, Unity. (crash-overview.txt, "Choose your platform")
- Web is a PREVIEW: "Crashlytics for web apps is a **preview** release." and it "is not subject to any SLA or deprecation policy". (crash-web.txt, Preview warning)
- Web gets error reports, not crash-free metrics: "With Crashlytics for web apps, you get reports for errors." (crash-web.txt, intro)
- Web needs Blaze: "Make sure that your Firebase project is on the pay-as-you-go Blaze pricing plan." (crash-web.txt, Before you begin)
- Why Blaze: "Crashlytics for web uses Cloud Logging for telemetry storage and Cloud Storage for source map storage". (crash-web.txt, Before you begin)
- Web needs Owner: "Make sure that your account has **Owner** permissions on your project." (crash-web.txt, Before you begin)
- Web CLI setup command: `firebase crashlytics:setup --app FIREBASE_APP_ID --project PROJECT_ID`, needs "Firebase CLI v15.35.0 or later". (crash-web.txt, Step 1)
- Web install: `npm install firebase`; init with `getCrashlytics(app)` from `@firebase/crashlytics`. (crash-web.txt, Steps 2-3)
- Web auto-capture: "Calling `getCrashlytics(app)` automatically registers global listeners for uncaught window errors and unhandled promise rejections". (crash-web.txt, TanStack note)
- Web handled errors: `recordError(crashlytics, error, errorInfo)`. (crash-web.txt, TanStack Router)
- Flutter web: "No, Crashlytics does not support Flutter web apps." (crash-faq.txt, Web support)
- JS SDK web: "Crashlytics supports JavaScript and TypeScript apps using the Firebase JavaScript SDK." (crash-faq.txt, Web support)
- Grouping: "Crashlytics uses an analysis engine to group related events into ***issues***". (crash-overview.txt, How does Crashlytics analyze)
- Analytics link: "Crashlytics can capture your app's errors as `app_exception` events in Analytics." (crash-overview.txt, Key capabilities)

### 2.2 Crash-free users vs crash-free sessions

- Mobile only: "Crash-free users and crash-free sessions aren't supported for web apps." (crash-free.txt, Note)
- Web substitute: "the **Crashlytics** dashboard displays *Errors per session* and *Error trends* instead." (crash-free.txt, Note)
- Fatal only: "crash-free metrics are only calculated for *fatal* events" (plus uncaught exceptions reported as fatals for Unity and Flutter). (crash-free.txt, intro)
- Min SDKs: "Apple platforms: v10.8.0+ | Android: v18.6.0+ (BoM v32.6.0+) | Flutter: v3.4.5+ | Unity: 11.7.0+". (crash-free.txt, SDK versions)
- User definition: "A **user** is an individual installation of your mobile app on a device." (crash-free.txt, What are the crash-free metrics)
- Session definition: "A new session starts when the app is cold-started or the app is foregrounded after at least 30 minutes of backgrounding." (crash-free.txt, same)
- Crash-free users: "the percentage of users who engaged with your mobile app during a selected time period but did not have a crash." (crash-free.txt, What is the crash-free users metric)
- Crash-free sessions: "the percentage of sessions that happened during a selected time period and did not end in a crash." (crash-free.txt, What is the crash-free sessions metric)
- Users formula, exactly as printed: `CRASH_FREE_USERS_PERCENTAGE = 1 - (CRASHED_USERS / ALL_USERS)` (crash-free.txt, How are crash-free users calculated)
- Sessions formula, exactly as printed: `CRASH_FREE_SESSIONS_PERCENTAGE = 1 - (CRASHED_SESSIONS / ALL_SESSIONS)` (crash-free.txt, How are crash-free sessions calculated)
- Not an average: "The crash-free users percentage is an **aggregation over time**, not an average." (same wording for sessions) (crash-free.txt)
- Worked example: users A, B, C over Mon-Wed; Wednesday 50%, past 2 days 33.3%, past 3 days 0%. (crash-free.txt, View an example calculation)
- Do not compare windows: "The crash-free users value shouldn't be compared over different time periods." (crash-free.txt, after example)
- Why: "The probability of a single user experiencing a crash grows the more times they use your app". (crash-free.txt, same)
- Analytics no longer needed on new SDKs: "Crashlytics no longer uses Google Analytics for data to calculate crash-free users for builds that use these versions." (crash-free.txt, Note)
- Data-quality trap: with opt-in reporting "crash-free metrics may be less reliable and less reflective of the overall stability of your app." (crash-free.txt, Impact of data collection settings)
- Data-quality trap 2: `sendUnsentReports` sends "*crash* data to Crashlytics, but not *sessions* data", so charts show "low or zero values". (crash-free.txt, same)

### 2.3 Crashlytics alerts (new, regressed, trending, velocity)

- Five alert types: New fatal issues, New non-fatal issues, Regressed issues, Trending issues, Increasing-velocity issues. (crash-alerts.txt, list)
- New fatal: "triggered when your app experiences a crash or ANR that Crashlytics hasn't seen before." (crash-alerts.txt)
- Regressed: "triggered when your app experiences a crash that you'd previously marked closed." (crash-alerts.txt)
- Trending: "triggered when an issue is emerging or trending (not supported for web apps)." (crash-alerts.txt)
- Velocity (overview wording): "triggered when a single crash or ANR type impacts a percentage of users in a 30-minute period for a given app version (not supported for web apps)." (crash-alerts.txt)
- Mobile defaults ON: "Alerts for *regressed* and *trending* issues don't require any configuration and are ***sent by default***". (crash-alerts-default.txt, intro)
- Mobile defaults OFF: new non-fatals, fatals, ANRs and increasing-velocity "are ***not sent by default***". (crash-alerts-default.txt, intro)
- Web alerts: "Email alerts are available for *new* and *regressed* issues (powered by Cloud Monitoring alerting)." (crash-alerts-default.txt)
- Web off by default: "Web app alerts are ***not sent by default*** and must be turned on in the Firebase console." (crash-alerts-default.txt)
- Web no in-console: "In-console alerts are not currently supported for web apps." (crash-alerts-default.txt)
- Velocity is mobile only: "Velocity alerts aren't supported for web apps." (crash-alerts-default.txt, Configure velocity alerts)
- Velocity purpose: "notify your team when any individual issue is causing an urgent problem in your app." (crash-alerts-default.txt)
- Velocity thresholds: "You can set the percentage threshold value between 0% and 100% of sessions." (crash-alerts-default.txt, What triggers)
- Velocity min users: "The minimum users threshold can be set to any number greater than or equal to 10." (crash-alerts-default.txt)
- Velocity DEFAULT: "By default, the velocity alert threshold is set at 1% of sessions and 25 users." (crash-alerts-default.txt)
- Velocity trigger, all true in a 30-minute period: issue "exceeds the defined percentage threshold and exceeds the minimum users"; "The app has at least 10 users in that time period"; "There was no alert previously raised for the issue in the app on that version." (crash-alerts-default.txt)
- Velocity is per app: "Each app can have a different alert threshold." (crash-alerts-default.txt, Configure velocity alert thresholds)
- Velocity needs sessions-capable SDKs (Apple v10.8.0+, Android v18.6.0+, Flutter v3.4.5+, Unity 11.7.0+). (crash-alerts-default.txt, Important)
- Regression rule: re-opens only if the report is from a version Crashlytics "*did **not** know about* when you closed the issue". (crash-faq.txt, What is a regressed issue)
- Avoid re-open: "'mute' the issue instead of closing it." (crash-faq.txt)
- Slack/Jira/PagerDuty: "Basic alerting integrations with Slack, Jira, and PagerDuty aren't supported for web apps." (crash-alerts.txt, Note)
- Advanced: custom alerts via Cloud Monitoring are "*(Recommended)*"; default alerts can also go out via Cloud Functions. (crash-alerts.txt, Advanced alerting)
- Permissions, mobile receive: "`firebase.projects.update`" (Owner, Editor, Firebase Admin). (crash-alerts-default.txt; crash-faq.txt table)
- Permissions, web receive: `monitoring.alertPolicies.create`, `monitoring.alertPolicies.update`, `monitoring.notificationChannels.create`. (crash-alerts-default.txt)

### 2.4 Release Monitoring dashboard

- Not web: "The *Release Monitoring* dashboard isn't supported for web apps." (release-monitoring.txt, Note)
- What: "a single dashboard to monitor your mobile app's most recent production release." (release-monitoring.txt)
- Comparison: "compare the live metrics from your latest release and up to two of your previously released builds." (release-monitoring.txt, Features)
- Build visibility: "at least 500 unique users **OR**" "at least 1% of the total users ***and*** has at least 2 unique users" within the last 3 days. (release-monitoring.txt, FAQ)
- Needs two builds: "you need to have released *at least two builds*" to see comparisons or active-users percentage. (release-monitoring.txt)

### 2.5 Remote Config: model, parameters, defaults, conditions

- What: "change the behavior and appearance of your client app or server without requiring users to download an app update." (rc-overview.txt, intro)
- Platforms: iOS+, Android, Web, Flutter, Unity, C++, Backend APIs. (rc-overview.txt, platform picker)
- Parameters: "Parameters are key-value pairs that you define in the Firebase console or using the Remote Config backend APIs." (rc-params.txt, Parameters)
- Keys: "Keys can be up to 256 characters long, must start with an underscore or English letter character (A-Z, a-z), and can include numbers." (rc-params.txt)
- Values: "Values are stored as strings", with console data types `String`, `Boolean`, `Number`, `JSON`. (rc-params.txt)
- Conditions: "All rules within a condition must evaluate to `true` for the condition to evaluate to `true`." (rc-params.txt)
- Priority: "If multiple conditions evaluate to `true`, the condition with the highest priority in the Firebase console takes precedence." (rc-params.txt)
- Client condition rules: "App version, OS/platform, device language, country/region, Analytics audiences and user properties, user in random percentile, first app open, client custom signals". (rc-params.txt, compare table)
- Web-only elements: `app.operatingSystemAndVersion` and `app.browserAndVersion` are "Only available for Web apps." (rc-conditions.txt)
- Apple/Android only: `app.build` "Only available on Apple and Android devices." (rc-conditions.txt)
- Percent: `percent` "with sample sizes as small as 0.000001%"; seeded form `percent('keyName') <= 10`; range `percent between 20 and 60`. (rc-conditions.txt)
- Country: from "the device's IP address in the request or the country code determined by Firebase Analytics". (rc-conditions.txt, device.country)
- Analytics required for audience targeting: "Analytics is *required* for Remote Config's conditional targeting of app instances to user properties and audiences." (rc-web.txt, Step 1 note)
- Data sharing: "you must enable Google Analytics data sharing for your project." (rc-analytics.txt, Warning)
- Reserved user properties: "Age", "Gender", "Interest" cannot be used. (rc-analytics.txt, Caution)
- Web latency: "On Web, it can take several hours for a property to be available for targeting." (rc-analytics.txt, Note)
- First open targeting, rc-analytics wording: "available after you select an Android or iOS app" (Apple v9.0.0+, Android v21.1.1+). (rc-analytics.txt) - see conflict in section 4.
- Security: "Don't store confidential data in Remote Config parameter keys or parameter values." (rc-overview.txt, Policies)
- Why: "end users can access any default or fetched Remote Config parameter that is available to their app instance." (rc-overview.txt)

### 2.6 Remote Config on web: exact API names (JS SDK modular)

- Init: `import { getRemoteConfig } from "firebase/remote-config";` then `const remoteConfig = getRemoteConfig(app);` (rc-web.txt, Step 1)
- Signature: `getRemoteConfig(app?: FirebaseApp, options?: RemoteConfigOptions): RemoteConfig` (rc-js-ref.txt)
- Settings: `remoteConfig.settings.minimumFetchIntervalMillis = 3600000;` (rc-web.txt, Step 2)
- Defaults: `remoteConfig.defaultConfig = { "welcome_message": "Welcome" };` (rc-web.txt, Step 3)
- Get: `getValue(remoteConfig, "welcome_messsage")` (sic, the docs spell the key with three s in Step 4; Step 3 uses `welcome_message`). (rc-web.txt, Step 4)
- Fetch: "call the `fetchConfig()` method"; activate: "call the `activate()` method". (rc-web.txt, Step 6)
- One call: `fetchAndActivate(remoteConfig)` "Performs fetch and activate operations, as a convenience." (rc-web.txt Step 6; rc-js-ref.txt)
- Full function list in reference: `activate`, `ensureInitialized`, `fetchAndActivate`, `fetchConfig`, `getAll`, `getBoolean`, `getNumber`, `getString`, `getValue`, `onConfigUpdate`, `setCustomSignals`, `setLogLevel`, `isSupported`. (rc-js-ref.txt, Functions)
- `getString`: "Convenience method for calling `remoteConfig.getValue(key).asString()`." Signature `getString(remoteConfig: RemoteConfig, key: string): string`. (rc-js-ref.txt)
- `isSupported()`: checks "if IndexedDB exists in the browser environment" and if the context "allows IndexedDB `open()` calls". (rc-js-ref.txt)
- Custom signals on web: `setCustomSignals(config, customSignals)`; values must be "`string` - `number` - `null`". (rc-web.txt Step 5; rc-js-ref.txt CustomSignals)
- Default fetch interval on web: `minimumFetchIntervalMillis` "Defaults to 43200000 (Twelve hours)." (rc-js-settings.txt)
- Same in guide: "The default and recommended production fetch interval for Remote Config is 12 hours". (rc-web.txt, Throttling)
- Fetch timeout: `fetchTimeoutMillis` "Defaults to 60000 (One minute)." (rc-js-settings.txt)
- Throttle error: "the SDK throws a `FETCH_THROTTLE` error"; retry "in exponential backoff mode". (rc-web.txt, Throttling)
- Low interval is dev only: "this setting should be used for development only, not for an app running in production." (rc-web.txt, Caution)

### 2.7 Fetch, activate, real-time, loading strategies

- Fetched is not live: "Unless you fetch values with `fetchAndActivate()`, values are stored locally but not activated." (rc-faq.txt)
- Real-time on web: "use `onConfigUpdate` to start listening for updates and automatically fetch any new parameter values." (rc-web.txt, Step 7)
- Real-time needs API: "Firebase Remote Config Realtime API, which should already be enabled for you." (rc-web.txt, Step 7)
- Bypass: "Real-time updates bypass the minimum fetch interval setting." (rc-loading.txt, Strategy 3)
- Strategy 1: fetch and activate on load; "Avoid this approach in any situation where your UI could change noticeably". (rc-loading.txt)
- Strategy 2: loading screen; "Remote Config's one-minute timeout may be too long for a quality app startup experience". (rc-loading.txt)
- A/B tip: for A/B Testing "we strongly recommend this strategy" (Strategy 2, loading screen). (rc-loading.txt, Note)
- Strategy 3: "load new configuration values to activate on your app's *next* startup." (rc-loading.txt)
- Tip: "call fetch once per app launch, then start listening for updates in real time and activate them as needed." (rc-loading.txt, Tip)
- Anti-strategy: "**Don't** rely on network connectivity to obtain Remote Config values. **Do** set in-app default parameter values". (rc-loading.txt)
- Note: rc-loading.txt names the Android listener `addOnConfigUpdateListener`; the web name is `onConfigUpdate` (rc-web.txt, rc-js-ref.txt). Use `onConfigUpdate` on web pages.

### 2.8 Remote Config limits

- Parameters (rc-overview wording): "3000 Remote Config parameters per template type (client or server)". (rc-overview.txt, Policies and limits)
- Parameters (rc-params wording): "Up to 3,000 parameters per project." (rc-params.txt, Quotas and limits) - see section 4.
- Conditions: "Up to 2,000 conditions per project." (rc-params.txt)
- Value length: "Up to 1,000,000 characters across all parameter values within a project." (rc-params.txt)
- Versions: "Firebase stores up to 300 lifetime versions of your Remote Config templates per template type". (rc-overview.txt)
- Experiments + rollouts: "up to 24 running A/B experiments and Remote Config rollouts combined." (rc-overview.txt)
- Installation ID targeting: "up to 50". (ab-config.txt, User targeting table)

### 2.9 A/B Testing: experiment types and platforms

- Two products: "A/B Testing works with FCM so you can test different marketing messages, and with Remote Config so you can test changes within your app." (ab-overview.txt)
- Experiment types in Next steps: Remote Config, the Notifications composer, In-App Messaging. (ab-overview.txt, Next steps)
- Web for Remote Config experiments, exact quote: "This feature is supported for Android, iOS and Web applications." (ab-config.txt, top Note)
- Min SDKs: "Firebase SDK for Android v17.1.1+, Firebase SDK for Apple platforms v4.5.0, and Firebase JavaScript SDK v12.8.0." (ab-config.txt, Important)
- Analytics required: "Verify that Google Analytics is enabled in your project so that the experiment has access to Analytics data." (ab-config.txt, step 1)
- All apps linked: "Currently, to use A/B Testing, *all* apps in a project must be linked to Analytics." (ab-faq.txt)
- Web identity: the FID "is persistently stored in the browser's IndexedDB to identify the app instance across sessions." (ab-config.txt, Web client identification)
- Web caveat: a user is treated "as a new user if they access your app from a different browser or in an incognito window, or if they clear their browser's IndexedDB." (ab-config.txt)
- Web activation events: "Activation events are not supported for A/B Testing web implementations." (ab-config.txt, step 10 Note)
- Web targeting extras: Operating system, Browser, Device category ("mobile or non-mobile") are web-only rules. (ab-config.txt, User targeting)
- Now native to Remote Config: "A/B Testing is integrated directly into Remote Config as a native feature." (ab-faq.txt)
- Create from: "**Remote Config** > **Parameters** and click **Create Experiment**". (ab-faq.txt)
- Publish to start: "you must click **Publish changes** to publish the Remote Config template and start your experiment." (ab-faq.txt)
- Stop needs publish: "Stopping an experiment now requires publishing the Remote Config template." (ab-faq.txt)
- Test devices gone: "The **Manage test devices** functionality is no longer available." Use FIDs in conditions instead. (ab-faq.txt)

### 2.10 A/B Testing: targeting, exposure, variants, assignment, activation

- Exposure: "Enter the percentage of your app's user base matching the criteria set under **Targeting**" "This can be any percentage between 0% and 100%." (ab-config.txt, step 9)
- Variants: "An experiment can have a maximum of 8 variants (including the baseline) and up to 25 parameters for each variant." (ab-concepts.txt, Limits)
- Weights: "By default, each variant is weighted equally." and "**weights cannot be changed after the experiment begins**". (ab-config.txt, step 7)
- Assignment: by "variant weights and a hash of the experiment ID and the user's Firebase installation ID." (ab-concepts.txt, variant assignment logic)
- Sticky: once in, users "are persistently assigned to their experiment variant" even if properties change. (ab-concepts.txt)
- Sticky measurement: "A/B Testing uses sticky buckets for measurement." (ab-faq.txt)
- Audience latency: new users "are typically enrolled into qualifying audiences 24-48 hours after they become eligible." (ab-concepts.txt)
- First-match: "Conditions in the Remote Config template are evaluated sequentially from top to bottom using the 'first match' logic." (ab-faq.txt)
- Activation event meaning: "limit experiment measurement to app users who trigger the activation event." (ab-concepts.txt, Activation events)
- Activation event does not gate values: "all users who meet the experiment targeting criteria will receive experiment parameters." (ab-concepts.txt)
- Choose it: "after the experiment parameters have been fetched and activated, but before the experiment parameters have been used". (ab-concepts.txt)
- Banned activation events: `app_install`, `app_remove`, `app_update`. (ab-config.txt, step 10)
- Not also a metric: the activation event "must not also be used as the primary metric (or as an additional metric)". (ab-config.txt, step 10)
- No minimum sample size required: "inference does not require the identification of a minimum sample size prior to starting an experiment." (ab-concepts.txt, Sample size)

### 2.11 A/B Testing: goal metrics and results reporting

- Primary metric: "you choose a primary, or *goal* metric, that is used to determine the winning variant." (ab-config.txt, A/B Testing metrics)
- Secondary: "You can track up to five non-goal metrics in your experiment." (ab-config.txt)
- Goal metric list: Crash-free users, Estimated ad revenue, Estimated total revenue, Purchase revenue, Retention (1 day), (2-3 days), (4-7 days), (8-14 days), (15+ days), first_open. (ab-config.txt, Goal metrics table)
- Crash-free users goal on web: "Firebase Crashlytics is not supported for web applications." (ab-config.txt, Goal metrics table note) - see conflict in section 4.
- Other metrics: notification_dismiss, notification_receive (Android only), os_update ("not supported for web applications"), screen_view, session_start. (ab-config.txt, Other metrics)
- Method: "Firebase A/B Testing uses *frequentist inference*". (ab-concepts.txt, Interpret test results)
- Threshold: "A/B Testing uses a significance level of 0.05". (ab-concepts.txt)
- Tests: "*unequal variance t-test* for continuous variables" and "*z-test of proportions* for conversion data". (ab-concepts.txt)
- Tail: "P-values are based on a *one-tailed test*, where the Variant value is greater than the Baseline value." (ab-concepts.txt)
- CI: "**95% CI (Difference in means)** displays an interval that contains the 'true' value of the tracked metric with 95% confidence." (ab-concepts.txt)
- CI and zero: "If the CI range includes 0, a statistically significant difference between the variant and baseline was not detected." (ab-concepts.txt)
- Two panels: "Results are split into **Observed data** and **Inference data**." (ab-concepts.txt)
- Refresh: "Experiment data is refreshed once a day". (ab-concepts.txt)
- Leader: "Firebase declares that a variant is leading if there is a statistically significant performance difference" on the goal metric; ties broken by "the lowest p-value". (ab-concepts.txt, Leader determination)
- Leader is goal-only: "leader determination is based on the primary goal only". (ab-concepts.txt)
- Roll out any: "You can roll out any variant, not just a leading variant". (ab-concepts.txt)
- LEGACY wording still on ab-config Monitor section: "**Probability to beat baseline**: The estimated probability that a given variant beats the baseline". (ab-config.txt, Monitor an experiment) - see section 4.
- Bayesian: the word "Bayesian" does not appear in any of my files; "modeled improvement" does not appear either. ab-config says "observed and modeled statistics". (grep, all files)

### 2.12 A/B Testing: duration, stopping, limits, BigQuery

- Minimum run: "Two weeks is the recommended minimum runtime for a typical Remote Config experiment." (ab-concepts.txt, Experiment duration)
- Leader timing: "After your experiment has run for a while (14 days for Remote Config), data on this page indicates which variant, if any, is the 'leader.'" (ab-config.txt, Monitor)
- Max: "Experiment data is processed for a maximum of 90 days after experiment start. After 90 days, the experiment is automatically stopped." (ab-concepts.txt)
- Clock: "The 90-day timer starts on publish", "even if user exposure is initially set to 0%." (ab-faq.txt)
- Expired cleanup: "You must remove the expired experiment from the Remote Config parameter." (ab-faq.txt)
- Limits: "A/B Testing is limited to 300 total experiments which consist of 24 running experiments. These limits are shared with Remote Config rollouts." (ab-concepts.txt, Limits)
- CLI delete: `firebase remoteconfig:experiments:delete`; rollouts `firebase remoteconfig:rollouts:delete`. (ab-config.txt; ab-faq.txt)
- CI/CD trap: a REST or Admin SDK publish "that omits or overwrites the experiment's parameter values unlinks the experiment and causes it to stop automatically." (ab-faq.txt)
- Real-time experiments: "Firebase SDK for Android v34.13.0+, Firebase SDK for Apple platforms v12.13.0+ and Firebase JavaScript SDK v12.15.0+". (ab-config.txt, Note; ab-faq.txt)
- BigQuery: "A/B Testing does not have a separate BigQuery table"; membership is user property `firebase_exp_<id>`, value is "the (zero-based) index of the experiment variant." (ab-concepts.txt, BigQuery schema)
- Spark BigQuery: "If you're on the Spark plan, you can use the BigQuery sandbox to access BigQuery at no cost". (ab-concepts.txt)
- Blaze-only helper: "If you're using the Blaze plan, the **Experiment overview** page provides a sample query". (ab-concepts.txt)

## 3 Spark verdicts table

| Capability | Spark? | Emulator? | Web SDK? | Evidence |
|---|---|---|---|---|
| Crashlytics, mobile (Tea Club Android + iOS) | Works on Spark, no cost | Not emulated | n/a | plans.txt: no-cost list includes "Crashlytics"; "you get full usage of the following Firebase products at no charge". pricing.txt Crashlytics row: "Mobile apps / No-cost / No-cost". emu-overview.txt: "products that the Local Emulator Suite does not currently support: Analytics, Remote Config, and Crashlytics." |
| Crashlytics, web companion | NEEDS BLAZE (and Preview) | Not emulated | Yes, Preview | crash-web.txt: "Make sure that your Firebase project is on the pay-as-you-go Blaze pricing plan." pricing.txt Crashlytics row: "Web apps / Not applicable" (Spark column) then "Cloud Logging pricing" / "Cloud Storage pricing" (Blaze column). crash-web.txt: "**preview** release". |
| Crash-free users/sessions, velocity, trending, Release Monitoring | Mobile only | Not emulated | No | crash-free.txt: "aren't supported for web apps." crash-alerts-default.txt: "Velocity alerts aren't supported for web apps." release-monitoring.txt: "isn't supported for web apps." |
| Remote Config | Works on Spark within quota | Not emulated | Yes | pricing.txt Remote Config: Spark "Up to 100,000 per day per project"; Blaze "No-cost up to 100,000 per day per project. Then, $0.000006 per request"; "This pricing takes effect starting September 1, 2026." plans.txt lists Remote Config under "products with a paid-tier of usage". emu-overview.txt quote above. rc-web.txt gives the web SDK. |
| Remote Config real-time on web | Spark (no plan gate STATED) | Not emulated | Yes, `onConfigUpdate` | rc-web.txt Step 7; needs "Firebase Remote Config Realtime API". Plan gate: NOT STATED in rc-web.txt. |
| A/B Testing (Remote Config experiments) | Works on Spark, no cost; needs Google Analytics | Not in the emulator product list (no explicit sentence) | Yes | plans.txt no-cost list includes "A/B Testing"; pricing.txt "A/B Testing / No-cost"; pricing.txt Remote Config "Includes A/B Testing, Rollouts and Personalization." ab-config.txt: "This feature is supported for Android, iOS and Web applications." emu-overview.txt supported table lists only Cloud Firestore, Realtime Database, Cloud Storage, Authentication, Cloud Functions, Cloud Pub/Sub, Extensions. |
| A/B activation events | n/a | n/a | NO on web | ab-config.txt: "Activation events are not supported for A/B Testing web implementations." |
| A/B results in BigQuery | Spark via BigQuery sandbox; auto-generated query is Blaze only | n/a | n/a | ab-concepts.txt: "If you're on the Spark plan, you can use the BigQuery sandbox"; "If you're using the Blaze plan, the **Experiment overview** page provides a sample query". |

Course implication (paraphrase): on a Spark project the web companion can use Remote Config and A/B Testing, but not
Crashlytics; none of the three can be practised in the Local Emulator Suite, so labs touching them need a real project.

## 4 Things that move fast / re-verify

- **Crashlytics web is new and Preview.** crash-web.txt says "**preview**" and needs "Firebase CLI v15.35.0 or later". Re-check status and the Blaze requirement before publishing.
- **CONFLICT, Crashlytics on web.** ab-config.txt Goal metrics says "Firebase Crashlytics is not supported for web applications." but crash-overview.txt lists "Web" and crash-web.txt documents setup. The ab-config note looks stale; write "Crashlytics for web exists in Preview (Blaze only); crash-free users is mobile only".
- **CONFLICT, A/B reporting wording.** ab-concepts.txt says "*frequentist inference*" with p-values and "95% CI", while ab-config.txt Monitor still lists "**Probability to beat baseline**" and "Probability to be the best variant" (Bayesian-style labels). Teach frequentist (ab-concepts is the dedicated stats page) and flag that console labels may differ. "Bayesian" and "modeled improvement" are not in any file.
- **CONFLICT, velocity alert unit.** crash-alerts.txt: "impacts a percentage of users"; crash-alerts-default.txt: threshold "between 0% and 100% of sessions", default "1% of sessions and 25 users", but also "percentage of users and the minimum number of users". Quote the default exactly and avoid restating the unit.
- **CONFLICT, Remote Config parameter limit scope.** rc-overview.txt: "3000 Remote Config parameters per template type (client or server)"; rc-params.txt: "Up to 3,000 parameters per project." Number agrees, scope differs.
- **CONFLICT, First open targeting on web.** rc-analytics.txt: "available after you select an Android or iOS app"; ab-config.txt: "available after you select an Android, iOS, or Web app" with "JavaScript SDK v12.8.0+". ab-config is newer-looking.
- **Remote Config pricing change.** pricing.txt: fetch pricing "takes effect starting September 1, 2026" (100,000/day no-cost). New and worth a re-check.
- **A/B moved inside Remote Config.** Drafts tab removal "**October 31st, 2026**" (already past on 2026-12-12); "Manage test devices" removed; stop requires publish. Console paths in ab-config.txt mix "**DevOps & Engagement** > **A/B Testing**" and "Remote Config > A/B Tests tab": re-check the click path.
- **SDK floors** that will move: A/B real-time (Android v34.13.0+, Apple v12.13.0+, JS v12.15.0+); A/B min JS v12.8.0; sessions-capable Crashlytics (Apple v10.8.0+, Android v18.6.0+, Flutter v3.4.5+, Unity 11.7.0+); Admin Java v9.9.0, Node v13.9.0.
- **Docs typo:** rc-web.txt Step 4 uses key `"welcome_messsage"` (three s) against default `"welcome_message"`. Do not copy the typo into course code.
- **Listener name differs by platform:** rc-loading.txt uses `addOnConfigUpdateListener` (Android); web is `onConfigUpdate`.

## 5 NOT STATED list

- Whether any Remote Config or A/B Testing feature requires Blaze beyond fetch quota: NOT STATED in rc-overview.txt, rc-web.txt, ab-config.txt (pricing.txt says A/B Testing is "No-cost").
- An explicit sentence that A/B Testing is not emulated: NOT STATED in emu-overview.txt (A/B is simply absent from the supported table; Remote Config and Crashlytics are named as unsupported).
- Any emulator for Crashlytics web: NOT STATED in crash-web.txt.
- "Bayesian", "probability to beat baseline" definition method, "modeled improvement": NOT STATED in ab-concepts.txt; only the legacy "Probability to beat baseline" label appears in ab-config.txt.
- A hard minimum run time enforced by the console: NOT STATED; only "recommended minimum runtime" of two weeks (ab-concepts.txt) and "14 days for Remote Config" before a leader shows (ab-config.txt).
- A stop rule beyond the 90-day auto stop and "enough data": NOT STATED in ab-concepts.txt.
- Minimum sample size: explicitly not required (ab-concepts.txt); no number given.
- Trending-issue thresholds (how "emerging or trending" is computed): NOT STATED in crash-alerts.txt or crash-alerts-default.txt.
- Velocity alert threshold maximum users / per-version reset details beyond "no alert previously raised for the issue in the app on that version": NOT STATED.
- Crash-free metrics formula for web: not applicable; web uses "Errors per session" whose formula is NOT STATED in crash-free.txt.
- Real-time Remote Config quota or plan limits: NOT STATED in rc-web.txt or rc-loading.txt.
- Remote Config fetch quota numbers per hour ("hourly service-side quota limits" mentioned): NOT STATED in rc-web.txt or rc-faq.txt.
- Messaging and In-App Messaging experiment details (variants, metrics): NOT STATED in my files beyond ab-overview.txt mentions; out of my scope.
- Page "last updated" dates: NOT STATED in any of my files.
