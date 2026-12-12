# Digest: analytics (Google Analytics for Firebase)

Digest agent: `analytics`. Built 2026-12-12 from files in `materials/sources/`. Every fact carries a short verbatim
quote plus file and section. Hyphens only. Web code uses the Firebase JS SDK v9+ modular API.

## 1 Files read

| File | URL | Page last updated |
|---|---|---|
| an-overview.txt | https://firebase.google.com/docs/analytics | not shown |
| an-getstarted-web.txt | https://firebase.google.com/docs/analytics/web/get-started | not shown |
| an-events.txt | https://firebase.google.com/docs/analytics/web/events | not shown |
| an-events-android.txt | https://firebase.google.com/docs/analytics/android/events | not shown |
| an-userprops.txt | https://firebase.google.com/docs/analytics/web/user-properties | not shown |
| an-debugview.txt | https://firebase.google.com/docs/analytics/debugview | not shown |
| an-configure-web.txt | https://firebase.google.com/docs/analytics/configure-data-collection?platform=web | 2026-12-09 (NOTE: the page offers only "iOS+" and "Android"; the saved content is the iOS+ variant with Info.plist keys. There is NO web variant of this page.) |
| an-configure-android.txt | https://firebase.google.com/docs/analytics/android/configure-data-collection | not shown |
| ga-auto-events.txt | https://support.google.com/analytics/answer/9234069 | not shown |
| ga-recommended.txt | https://support.google.com/analytics/answer/9267735 | not shown |
| ga4-ref-events.txt | https://developers.google.com/analytics/devguides/collection/ga4/reference/events | 2026-09-16 (saved tab is the gtag.js variant, not the Firebase tab) |
| ga-thresholds.txt | https://support.google.com/analytics/answer/9383630 | not shown |
| ga-consent.txt | https://support.google.com/analytics/answer/9976101 | not shown |
| ga-event-limits.txt | https://support.google.com/analytics/answer/9267744 | not shown |
| ga-dbg-filter.txt | https://support.google.com/analytics/answer/7201382 (title: "Monitor events in DebugView", not a filter page) | not shown |
| ga-retention.txt | https://support.google.com/analytics/answer/7667196 | not shown |
| ga-user-deletion.txt | https://support.google.com/analytics/answer/9940393 | not shown |
| privacy.txt | https://firebase.google.com/support/privacy | 2026-12-09 (page says "Last modified: November 16, 2026") |

Fetched by this agent on 2026-12-12 (gaps the assigned files did not cover), saved in sources/ with the same header:

| File | URL | Why |
|---|---|---|
| an-ref-js.txt | https://firebase.google.com/docs/reference/js/analytics | web `setConsent`, `isSupported`, `setAnalyticsCollectionEnabled` |
| an-ref-js-consent.txt | https://firebase.google.com/docs/reference/js/analytics.consentsettings | the seven `ConsentSettings` keys on web |
| an-ref-android.txt | https://firebase.google.com/docs/reference/android/com/google/firebase/analytics/FirebaseAnalytics | reserved prefixes, name rules, Android `setConsent` |
| an-app-consent.txt | https://developers.google.com/tag-platform/security/guides/app-consent?platform=android | Android default-consent manifest keys, consent mode v2 (last updated 2026-07-30) |

Also grepped (owned by other digests, quoted only for Spark verdicts): plans.txt, pricing.txt, emu-overview.txt.

## 2 Facts by topic

### 2.1 What Analytics is, cost

- No charge, unlimited reporting: "an unlimited analytics solution available at no charge" - an-overview.txt, intro.
- 500 events headline: "unlimited reporting for up to 500 distinct events that you can define using the Firebase SDK" - an-overview.txt, intro.
- Starts automatically: "Just add the Firebase SDK to your new or existing app, and data collection begins automatically." - an-overview.txt, Implementation path.
- Latency of console reports: "You can view analytics data in the Firebase console within hours." - an-overview.txt, Implementation path.
- Pricing page lists "Analytics" as "No-cost" - pricing.txt, product grid.
- Analytics has separate terms: "Google Analytics is a separate service that can be used together with Firebase, and is subject to separate terms" - privacy.txt, Firebase Data Processing and Security Terms.

### 2.2 Web setup (Tea Club web companion)

- Must enable GA in the project: "make sure that Google Analytics is enabled in your Firebase project" - an-getstarted-web.txt, Before you begin.
- Existing project: enable it "in the Settings > Integrations tab" - an-getstarted-web.txt, Before you begin.
- `measurementId`: "This ID is automatically created when you enable Analytics in your Firebase project and register a web app" - an-getstarted-web.txt, Add the Analytics SDK.
- Optional from v7.20.0: "Firebase dynamically fetches the `measurementId` when your app initializes Analytics" - an-getstarted-web.txt, Note.
- Init code (modular): `import { getAnalytics } from "firebase/analytics";` then `const analytics = getAnalytics(app);` - an-getstarted-web.txt.
- First event: `logEvent(analytics, 'notification_received');` - an-getstarted-web.txt, Start logging events.
- gtag.js coexistence: "Remove the line `gtag('config', 'GA_MEASUREMENT_ID');`" for the Firebase measurementId - an-getstarted-web.txt, Use Firebase with existing gtag.js tagging.
- Otherwise: events "won't be associated with Firebase and will not be available for targeting in other Firebase services" - same section.
- `isSupported()` checks: "Check if cookies are enabled in current browser" and IndexedDB support; returns `Promise<boolean>` - an-ref-js.txt, functions table / isSupported().
- Web kill switch: `setAnalyticsCollectionEnabled(analyticsInstance, enabled)` "Sets global `window['ga-disable-analyticsId'] = true;`" - an-ref-js.txt, functions table.

### 2.3 Automatic vs recommended vs custom events

Automatic (no code):
- "As long as you use the Google tag or the Google Analytics for Firebase SDK, you don't need to write any additional code to collect these events." - ga-auto-events.txt, intro.
- `first_open` (app): "the first time a user launches an app after installing or re-installing it" - ga-auto-events.txt, table.
- `first_open` is not a download: "This event is not triggered when a user downloads the app onto a device, but instead when he or she first uses it." - ga-auto-events.txt, first_open.
- `first_visit` (app, web): "the first time a user visits a website or launches an Android instant app with Analytics enabled" - ga-auto-events.txt.
- `session_start` (app, web): "when a user engages the app or website" - ga-auto-events.txt.
- `user_engagement` (app, web): "when the app is in the foreground or webpage is in focus for at least one second" - ga-auto-events.txt.
- `app_remove` (app): "when an application package is removed (uninstalled) from an Android device" plus "Android only" - ga-auto-events.txt.
- `screen_view` (app): "when a screen transition occurs" and e.g. "The new screen name differs from the previous screen name" - ga-auto-events.txt.
- `page_view` (web): "each time the page loads or the browser history state is changed by the active site", "Collected by default via enhanced measurement" - ga-auto-events.txt.
- `in_app_purchase` (app): "processed by the Apple App Store or Google Play Store" - ga-auto-events.txt.
- `error` (app): "logged in place of an event that can't be logged because it is invalid in some way" and "does not appear in reports and is not exported to BigQuery" - ga-auto-events.txt.
- `app_exception`: "The event is sent when you integrate Firebase Crashlytics." - ga-auto-events.txt.
- `notification_open` etc.: "when a user opens a notification sent by FCM" - ga-auto-events.txt.
- Several app_store_* events: "This event is not exported to BigQuery." - ga-auto-events.txt (app_store_refund, app_store_subscription_*).
- Default params on every event, app stream: "app_version", "firebase_screen_id", "firebase_screen_class" - ga-auto-events.txt, Note.
- Dynamic Links events: "This event is being phased out as Firebase Dynamic Links is currently deprecated." - ga-auto-events.txt.

Recommended (you send them, Google defines the names):
- "Because these events require additional context to be meaningful, they're not sent automatically." - ga-recommended.txt, intro.
- For all properties list includes `login`, `purchase`, `refund`, `select_content`, `sign_up`, `tutorial_begin`, `tutorial_complete` - ga-recommended.txt, For all properties.
- Online sales list includes `add_to_cart`, `begin_checkout`, `purchase`, `refund`, `view_item` - ga-recommended.txt, For online sales.
- Send with prescribed params "to get the most details in your reports and to benefit from future features" - ga-recommended.txt, intro.
- Items array change: "you will only be able to access item data within the repeated items array" after "Android 17.2.5 (or later) and/or iOS 16.20.0 (or later)" - ga-recommended.txt, Considerations.
- Android constants: recommended events in "`com.google.firebase.analytics.FirebaseAnalytics.Event`", params in "`com.google.firebase.analytics.FirebaseAnalytics.Param`" - an-events-android.txt, Log events.
- Web example: `logEvent(analytics, 'select_content', { content_type: 'image', content_id: 'P12453' });` - an-events.txt, Log events.

Custom:
- "If your application has specific needs not covered by a recommended event type, you can log your own custom events." - an-events.txt.
- Web example: `logEvent(analytics, 'goal_completion', { name: 'lever_puzzle'});` - an-events.txt.
- Custom params must be registered: "register the dimension or metric to ensure those custom parameters appear in Analytics reports" via "Analytics > Custom Definitions" - an-events.txt.
- Custom params do flow to BigQuery: "Custom parameters are also included in data exported to BigQuery" - an-events.txt.
- `value` param: "a general purpose parameter that is useful for accumulating a key metric" - an-events.txt.
- Android default params: `setDefaultEventParameters` - "Default parameters are associated with all future events that are logged." - an-events-android.txt.
- Web equivalent: `setDefaultEventParameters(customParams)` "Adds data that will be set on every event logged from the SDK, including automatic ones." - an-ref-js.txt.

### 2.4 Required params for the course's recommended events (ga4-ref-events.txt, gtag.js tab)

| Event | Required params as printed | Quote |
|---|---|---|
| `sign_up` | none required; `method` "No" | "The method used for sign up." |
| `login` | none required; `method` "No" | "The method used to login." |
| `select_content` | none required; `content_type` "No", `content_id` "No" | content_id "must include at least one non-numeric character" |
| `tutorial_begin` | none | "There are no parameters for this event." |
| `view_item` | `currency` "Yes*", `value` "Yes*", `items` "Yes" | "Value metrics on the view_item event to not contribute to revenue" (typo is the page's) |
| `add_to_cart` | `currency` "Yes*", `value` "Yes*", `items` "Yes" | "If you set value then currency is required" |
| `begin_checkout` | `currency` "Yes*", `value` "Yes*", `items` "Yes"; `coupon` "No" | same |
| `purchase` | `currency` "Yes*", `value` "Yes*", `transaction_id` "Yes", `items` "Yes"; `coupon`, `shipping`, `tax`, `customer_type` "No" | "The transaction_id parameter helps you avoid getting duplicate events for a purchase." |
| `refund` | `currency` "Yes*", `value` "Yes*", `transaction_id` "Yes", `items` "No*" | "We recommend that you include item information in your refund event" |

- `currency` format: "3-letter ISO 4217 format" - ga4-ref-events.txt, purchase.
- `value` rule: "Set value to the sum of (price * quantity) for all items in items. Don't include shipping or tax." - ga4-ref-events.txt, purchase.
- Item rule: "One of item_id or item_name is required." - ga4-ref-events.txt, Item parameters.
- Refund example comment: "Transaction ID. Required for purchases and refunds." - ga4-ref-events.txt, refund example.
- `customer_type`: "new" / "returning", "540-day window recommended" - ga4-ref-events.txt, purchase.
- The saved page is the gtag.js tab; Firebase-SDK param constants (e.g. `FirebaseAnalytics.Param.TRANSACTION_ID`) are NOT STATED in ga4-ref-events.txt.

### 2.5 Limits, name rules, reserved prefixes

- Distinct events, app: "500 per app user (for app data streams)" - ga-event-limits.txt, Collection limits.
- Distinct events, web: "There is not limit on the number of distinctly named events for web data streams." - ga-event-limits.txt.
- Auto events exempt: "Automatically collected events and enhanced measurement events don't count toward the limits." - ga-event-limits.txt.
- Firebase doc wording: "log up to 500 different Analytics event types in your app (2000 if you're using Google Analytics 360)" - an-events.txt.
- Volume: "There's no limit on the total volume of events your app logs." - an-events.txt.
- Case: "logging two events whose names differ only in case results in two distinct events" - an-events.txt.
- Silent drop: "Analytics doesn't process the 26th user property nor does it process an event name with more than 40 characters." - ga-event-limits.txt.
- Event name length "40 characters"; params per event "25 event parameters"; param name "40 characters"; param value "100 characters" - ga-event-limits.txt, table.
- Exceptions: "page_title parameter must be 300 characters or fewer", page_referrer 420, page_location 1,000 - ga-event-limits.txt.
- Key event gotcha: over 40 chars "will not be reported as a key event because the appended "_c" will be missing" - ga-event-limits.txt.
- Items: "up to 27 item-level custom parameters in an ecommerce event" - ga-event-limits.txt.
- Per user per day: sessions "2000", conversions "10,000", events "100,000" - ga-event-limits.txt.
- User-ID length: "256 characters" - ga-event-limits.txt.
- Character counting: "The encoded URL character length is used when counting character limits." - ga-event-limits.txt.
- Event name syntax (Android): "Should contain 1 to 40 alphanumeric characters or underscores. The name must start with an alphabetic character." - an-ref-android.txt, logEvent.
- Reserved prefixes, events: "The "firebase_", "google_" and "ga_" prefixes are reserved and should not be used." - an-ref-android.txt, logEvent.
- Reserved prefixes, params and user properties: same three prefixes "should not be used for parameter names" / "for user property names" - an-ref-android.txt, logEvent and setUserProperty.
- Reserved event names: "Some event names are reserved. See FirebaseAnalytics.Event for the list" - an-ref-android.txt (list itself NOT STATED in my files).
- Android param types: "String, long and double param types are supported." - an-ref-android.txt.

### 2.6 User properties

- "you can set up to 25 different user properties per project" - an-userprops.txt.
- Limits table: "25 per property", name "24 characters", value "36 characters" - ga-event-limits.txt.
- Reserved names: "Age", "Gender", "Interest" - an-userprops.txt.
- Android: name "1 to 24 alphanumeric characters or underscores"; "Setting the value to null removes the user property." - an-ref-android.txt, setUserProperty.
- Web call: `setUserProperties(analytics, { favorite_food: 'apples' });` - an-userprops.txt.
- Register first: "Create a custom definition for the user property" in "Analytics > Custom Definitions" - an-userprops.txt.
- Delay: "it can take several hours for data collected with the property to be included in reports" - an-userprops.txt, Note.

### 2.7 DebugView

- Purpose: "see the raw event data logged by your app on development devices in near real-time" - an-debugview.txt.
- Why debug mode: events are "batched together over the period of approximately one hour and uploaded together" - an-debugview.txt, Enable debug mode.
- Android ON: `adb shell setprop debug.firebase.analytics.app PACKAGE_NAME` - an-debugview.txt, Android.
- Android OFF: `adb shell setprop debug.firebase.analytics.app .none.` ("persists until you explicitly disable") - an-debugview.txt.
- iOS: `-FIRDebugEnabled` / `-FIRDebugDisabled` in "Arguments Passed On Launch" - an-debugview.txt.
- Web (Firebase doc): "install the Google Analytics Debugger Chrome extension" then "enable the extension and refresh the page" - an-debugview.txt, Web.
- Web (GA doc, gtag): `gtag('config', 'G-12345ABCDE', { 'debug_mode':true });` or per event `{ 'debug_mode':true }` - ga-dbg-filter.txt.
- Disable gotcha: "setting the parameter to false doesn't disable debug mode" - exclude it instead - ga-dbg-filter.txt.
- Tag Assistant route: "use the Google Tag Assistant through tagassistant.google.com or preview mode" - ga-dbg-filter.txt.
- Consent interaction: "Events are not visible in debug mode if you have implemented ... consent mode and users have not given consent for Analytics cookies." - ga-dbg-filter.txt.
- Debug events pollute: "These events are included in your daily BigQuery export by default." Configure "a developer traffic data filter" - an-debugview.txt, Note.
- Android logcat alternative: `adb shell setprop log.tag.FA VERBOSE`, `adb shell setprop log.tag.FA-SVC VERBOSE`, `adb logcat -v time -s FA FA-SVC` - an-events-android.txt.
- Windows: Seconds stream "last 60 seconds", Minutes stream "last 30 minutes", Top Events + Current User Properties - an-debugview.txt.
- Device selector "allows multiple developers to focus on their own instrumentation" - an-debugview.txt.
- Errors: `error` events and `firebase_error` params "appear in the DebugView report"; must "click the event to view the firebase_error parameter" - an-debugview.txt.
- Attribution: DebugView "performs limited attribution analysis" - use Acquisition reports - ga-dbg-filter.txt.
- Console path in GA: "go to Admin, then under Data display, click DebugView" - ga-dbg-filter.txt.

### 2.8 Collection controls (Android, iOS)

- Android temp off: `<meta-data android:name="firebase_analytics_collection_enabled" android:value="false" />` - an-configure-android.txt.
- Re-enable: `setAnalyticsCollectionEnabled(true)` - an-configure-android.txt.
- Permanent off: `firebase_analytics_collection_deactivated` "to true" - an-configure-android.txt.
- Ad ID off: `google_analytics_adid_collection_enabled` "to false" - an-configure-android.txt.
- Ads personalization default off: `google_analytics_default_allow_ad_personalization_signals` value "false" - an-configure-android.txt.
- Marker: bundles "will contain a user property named non_personalized_ads with a value of 1" - an-configure-android.txt, Confirm your settings.
- Measurement unaffected: "Disabling personalized advertising does not affect the use of the data for measurement purposes, including reporting and attribution." - an-configure-android.txt.
- iOS keys: `FIREBASE_ANALYTICS_COLLECTION_ENABLED`, `FIREBASE_ANALYTICS_COLLECTION_DEACTIVATED`, `GOOGLE_ANALYTICS_IDFV_COLLECTION_ENABLED`, `GOOGLE_ANALYTICS_DEFAULT_ALLOW_AD_PERSONALIZATION_SIGNALS` - an-configure-web.txt (iOS variant).
- iOS no-IDFA build: `pod 'FirebaseAnalytics/Core'` / `FirebaseAnalyticsCore` - an-configure-web.txt.
- Propagation: "If your app is live, the full deployment process may take up to one hour to complete." - an-configure-android.txt.

### 2.9 Consent mode

Consent types:
- Web `ConsentSettings` keys: `ad_personalization`, `ad_storage`, `ad_user_data`, `analytics_storage`, `functionality_storage`, `personalization_storage`, `security_storage` - an-ref-js-consent.txt.
- `ad_user_data`: "Sets consent for sending user data to Google for advertising purposes." - an-ref-js-consent.txt.
- `ad_personalization`: "Sets consent for personalized advertising." - an-ref-js-consent.txt.
- `analytics_storage`: "Enables storage, such as cookies, related to analytics (for example, visit duration)" - an-ref-js-consent.txt.
- Android keys: "AD_STORAGE, ANALYTICS_STORAGE, AD_USER_DATA and AD_PERSONALIZATION"; values "GRANTED and DENIED" - an-ref-android.txt, setConsent.

Web setConsent:
- Signature: `export declare function setConsent(consentSettings: ConsentSettings): void;` (no analytics instance argument) - an-ref-js.txt.
- Scope: "Sets the applicable end user consent state for this web app across all gtag references once Firebase Analytics is initialized." - an-ref-js.txt.
- Default: "By default consent types are set to "granted"." - an-ref-js.txt.
- Example call (constructed from the signature, not printed on the page): `setConsent({ analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });`

Android setConsent and defaults:
- "By default, no consent mode values are set." - an-app-consent.txt, Set the default consent state.
- Manifest keys: `google_analytics_default_allow_analytics_storage`, `google_analytics_default_allow_ad_storage`, `google_analytics_default_allow_ad_user_data`, `google_analytics_default_allow_ad_personalization_signals` - an-app-consent.txt.
- EEA value: "a value of eu_consent_policy can be set for ad_user_data and ad_personalization" - an-app-consent.txt.
- Persistence: setConsent "overrides the default setting and persists across app executions" - an-app-consent.txt.
- Partial: "setConsent only updates the parameters you specify." - an-app-consent.txt.
- v2: "Consent mode for apps was updated Oct 30th 2023 and now contains two additional parameters." - an-app-consent.txt.
- Withdrawal: "Google Analytics deletes all user properties, including consent for ad_personalization" - an-app-consent.txt and an-configure-android.txt.
- App instance ID: `getAppInstanceId()` returns null "if ANALYTICS_STORAGE has been set to DENIED" - an-ref-android.txt.

What is collected when denied (ga-consent.txt):
- Pings, not cookies: "When visitors deny consent, instead of storing cookies, tags send pings to Google." - ga-consent.txt.
- Gap fill: "Google fills the data collection gaps with conversion modeling and behavioral modeling." - ga-consent.txt.
- `analytics_storage='denied'`, apps: "Events without device or user identifiers will be sent to Google Analytics for future measurement." - ga-consent.txt.
- Web: "Will not read or write first-party analytics cookies." - ga-consent.txt.
- Ping content: "user agent, screen resolution, IP address. Note that Google Analytics does not store or log IP addresses." - ga-consent.txt.
- Gotcha: "If an advertiser sets other fields, such as user_id and custom dimensions, they will be sent normally." - ga-consent.txt.
- `ad_storage='denied'`, apps: "No Advertising ID/IDFA may be collected." and "Google Signals features will not accumulate data" - ga-consent.txt.
- Granted default (apps): "The app-instance ID generated by the Google Analytics for Firebase SDK is collected." - ga-consent.txt.
- Basic vs advanced: blocking tags until consent means "you will not get modeled data in your Google Analytics property" - ga-consent.txt.
- TCF: with a TCF solution, on denial "Google Analytics properties aren't able to model data" - ga-consent.txt.
- Not a banner: "Consent mode does not provide a consent banner or widget." - ga-consent.txt.
- Regional default: "configure a default state to apply to particular regions instead of to all visitors" - ga-consent.txt, best practices.

### 2.10 Data thresholds

- Purpose: "to prevent anyone viewing a report or exploration from inferring the identity or sensitive information of individual users" - ga-thresholds.txt.
- Fixed: "Data thresholds are system defined. You can't adjust them." - ga-thresholds.txt.
- Triggers: demographic data and "search query information" - ga-thresholds.txt.
- Mitigation: "Expanding the date range may increase the number of users who triggered an event" - ga-thresholds.txt.
- BigQuery difference: "Analytics doesn't export data from Google signals to BigQuery. You may see different event counts per user between Analytics and BigQuery." - ga-thresholds.txt.

### 2.11 Data retention

- Standard property options: user-level "2 months" or "14 months"; other event data adds "26 months (360 only)", "38 months (360 only)", "50 months (360 only)" - ga-retention.txt.
- Demographics: "The two-month retention period is always applied to age, gender, and interest data regardless of your settings." - ga-retention.txt.
- Scope: "The data retention setting only affects explorations and funnel reports." - ga-retention.txt.
- Deletion cadence: "it is deleted automatically on a monthly basis" - ga-retention.txt.
- Grace: "Analytics waits 24 hours before implementing the change." - ga-retention.txt.
- Reset on new activity: resets "the retention period of the user identifier with each new event from that user" - ga-retention.txt.
- Large properties: "the event-level data retention setting is automatically reduced to 2 months" - ga-retention.txt.
- Google signals cap: "The maximum amount of time that Analytics will retain Google-signals data is 26 months" - ga-retention.txt.
- Path: "Admin" > "Data Settings > Data Retention"; needs "Editor role" - ga-retention.txt.
- Default retention value on a new property: NOT STATED in ga-retention.txt.

### 2.12 User-data deletion requests

- Mechanism: text "will be erased and replaced with "(data deleted)", but the event will still be counted" - ga-user-deletion.txt.
- Per-user deletion: "To delete data associated with user IDs or pseudonymous IDs, view User explorer." - ga-user-deletion.txt.
- Role: "You need the Editor role" - ga-user-deletion.txt.
- Five deletion types, e.g. "Delete all parameters on all events", "Delete selected user properties" - ga-user-deletion.txt.
- Cancel window: "You can cancel any request within 7 days from the time it was created." - ga-user-deletion.txt.
- Timing: "can take between 7 and 63 days to be processed" and "data must be more than 12 days old before it can be deleted" - ga-user-deletion.txt.
- Cap: "a maximum of 12 (grace period/pending deletion) active requests per property" - ga-user-deletion.txt.
- Final: "the deletion of the data is not reversible" - ga-user-deletion.txt.
- Not deletable: "Analytics does not delete numeric parameters" (also app_instance_id, country, etc. listed) - ga-user-deletion.txt.
- Custom params only if registered: "Analytics deletes custom parameters that were registered as custom dimensions." - ga-user-deletion.txt.
- Consent mode: "add seven calendar days to the end date of your data-deletion request" because of model training - ga-user-deletion.txt.
- Controller duty (Firebase side): "Customers are responsible for obligations like fulfilling an individual's rights with respect to their personal data" - privacy.txt.
- Whether a deletion request also removes rows already exported to BigQuery: NOT STATED in ga-user-deletion.txt.

### 2.13 Counts that differ from other sources (MMP comparison)

No file mentions an MMP (mobile measurement partner). What the files DO state about counting differences:
- `first_open` vs downloads: "To see raw download numbers, look in Google Play Developer Console or in iTunesConnect." - ga-auto-events.txt.
- `app_remove` vs Play: counts removal "regardless of the installation source", while Play's uninstall metrics count only apps "installed from Google Play" - ga-auto-events.txt.
- `app_update` vs Play upgrades: an upgrade is the binary update, "whereas an app_update event is triggered upon the subsequent launch" - ga-auto-events.txt.
- Revenue: "Your reported revenue in Google Analytics might differ from the values in the Google Play Developer Console." - ga-auto-events.txt, in_app_purchase.
- Sandbox: "Analytics ignores events that are flagged as invalid, tests, or sandbox purchases." - ga-auto-events.txt.
- Double count: sending both automatic and manual `in_app_purchase` "duplicate events can be reported" - ga-auto-events.txt.
- GA vs BigQuery: Google signals not exported, so "different event counts per user" - ga-thresholds.txt.
- DebugView vs Acquisition: limited attribution in DebugView - ga-dbg-filter.txt.

## 3 Spark verdicts

| Capability | Verdict | Quote and file |
|---|---|---|
| Analytics collection + reports | Works on Spark (no-cost product) | pricing.txt grid: "Analytics" "No-cost"; an-overview.txt: "available at no charge" |
| Unlimited event volume | Works on Spark | "There's no limit on the total volume of events your app logs." - an-events.txt |
| DebugView | Works on Spark (part of no-cost Analytics; no plan gate stated) | plan gate NOT STATED in an-debugview.txt |
| BigQuery daily export | Plan gate NOT STATED in my files (see bq-export digest) | - |
| BigQuery streaming export | Needs Blaze | "Paid Google Cloud products and features (like Pub/Sub, Cloud Run, or BigQuery streaming for Analytics) are not available for projects on the Spark pricing plan." - plans.txt |
| Downgrade Blaze to Spark | Loses streaming | "Your project loses access to any paid Google Cloud services, like Pub/Sub, Cloud Run, or BigQuery streaming for Analytics." - plans.txt |
| Local Emulator Suite | Not emulated | "products that the Local Emulator Suite does not currently support: Analytics, Remote Config, and Crashlytics" - emu-overview.txt |
| Web SDK | Supported (JS modular `firebase/analytics`) | `import { getAnalytics, logEvent } from "firebase/analytics";` - an-getstarted-web.txt |
| Web SDK in restricted browsers | Check with `isSupported()` | "Check if cookies are enabled in current browser" - an-ref-js.txt |
| Consent mode on web | Supported via `setConsent` | "Sets the applicable end user consent state for this web app" - an-ref-js.txt |
| Web data-collection config page | Not offered for web (page has only iOS+ and Android) | an-configure-web.txt platform selector |
| GA 360 limits (2000 events, 26-50 month retention) | Not Spark-related; separate paid GA product | "2000 if you're using Google Analytics 360" - an-events.txt |

Course implication: Tea Club learners on Spark can log events and watch DebugView for real, but there is no emulator, so
Analytics exercises send real data to a real GA property (use a debug-traffic filter and a throwaway project).

## 4 Things that move fast / re-verify

- Consent mode v2 keys and the `eu_consent_policy` value (an-app-consent.txt, last updated 2026-07-30).
- Web DebugView method: Firebase page still says Chrome extension; GA page says `debug_mode` / Tag Assistant. Re-check which the course shows.
- ga4-ref-events.txt (updated 2026-09-16) required-param stars (`Yes*`) and the `customer_type` param, which is new-looking.
- Event-limit table (500 per app user, 27 item params, 100,000 events per user per day) - support pages show no date.
- Retention options and the Large-property auto-reduction to 2 months.
- Dynamic Links events being phased out.
- Items-array SDK threshold (Android 17.2.5 / iOS 16.20.0).
- Deletion timings (7-63 days, 12-day minimum age, 12 active requests).
- `measurementId` optional since JS SDK v7.20.0.
- The configure-data-collection page has no web variant; re-check before writing a web "disable collection" lesson (only `setAnalyticsCollectionEnabled` in an-ref-js.txt covers it).

## 5 NOT STATED

- Any MMP comparison (AppsFlyer, Adjust, etc.) - NOT STATED in any assigned file.
- Default data retention value for a new property - NOT STATED in ga-retention.txt.
- The full reserved event-name list - NOT STATED in my files (pointer only, in an-ref-android.txt).
- Reserved prefixes on web - NOT STATED in an-ref-js.txt (prefix rule quoted from the Android reference only).
- Firebase SDK param constants for purchase/refund - NOT STATED in ga4-ref-events.txt (gtag tab saved).
- Web example of `setConsent` - NOT STATED in an-ref-js.txt (signature only).
- Web default-consent equivalent of the Android manifest keys - NOT STATED in my files.
- Whether DebugView or deletion requests have any plan gate - NOT STATED.
- Whether deletion requests reach BigQuery exports - NOT STATED in ga-user-deletion.txt.
- Plan gate for BigQuery daily (batch) export - NOT STATED in my files.
- Behavioral modelling eligibility thresholds (minimum users/days) - NOT STATED in ga-consent.txt.
- Exact data threshold numbers - NOT STATED in ga-thresholds.txt ("system defined").
- Developer traffic filter setup steps - NOT STATED (ga-dbg-filter.txt is the DebugView page, only links to it).
- `session_start` timeout length - NOT STATED in ga-auto-events.txt.
