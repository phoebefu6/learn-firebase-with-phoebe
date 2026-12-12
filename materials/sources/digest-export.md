# Digest: export (BigQuery export, GA4 export schema, sandbox, Spark vs Blaze)

Digest name: `export`. Built 2026-12-12 from files already on disk; no web fetch was needed (no file was truncated).
Rule: every line is a short verbatim quote + file + section. "Inference" marks the few lines that combine two quotes; page authors must not present those as Google's words.

## 1 Files read

| File | URL | Page "last updated" |
|---|---|---|
| bq-export.txt | https://firebase.google.com/docs/projects/bigquery-export | not shown (md export) |
| ga-bq-schema.txt | https://support.google.com/analytics/answer/7029846 | not shown |
| ga-bq-setup.txt | https://support.google.com/analytics/answer/9358801 | not shown |
| bq-sandbox.txt | https://cloud.google.com/bigquery/docs/sandbox | 2026-12-10 |
| bq-pricing.txt | https://cloud.google.com/bigquery/pricing | not shown (only sandbox, free tier, storage, query lines used) |
| crash-bq.txt | https://firebase.google.com/docs/crashlytics/bigquery-export | not shown (md export) |
| ab-bigquery.txt | https://firebase.google.com/docs/ab-testing/bigquery | not shown (md export) |
| plans.txt | https://firebase.google.com/docs/projects/billing/firebase-pricing-plans | not shown (md export) |
| pricing.txt | https://firebase.google.com/pricing | not shown |
| projects.txt | https://firebase.google.com/docs/projects/learn-more | not shown (md export) |
| home.txt | https://firebase.google.com/ | not shown |

All READ 2026-12-12.

## 2 Facts by topic

### 2.1 Which products export to BigQuery
- "The following products support data export to BigQuery:" Google Analytics, Cloud Messaging, Crashlytics, Performance Monitoring, A/B Testing, Remote Config personalization - bq-export.txt, intro list.
- Export is set up in one place: "Go to the **Settings** > **Integrations** tab." then "On the **BigQuery** card, click **Link**." - bq-export.txt, Set up export to BigQuery.
- Dataset names per product (from the change-location steps): `analytics_ANALYTICS_PROPERTY_ID`, `firebase_messaging`, `firebase_crashlytics`, `firebase_performance` - bq-export.txt, Change the location for existing exports.
- A/B Testing has no table of its own: "A/B Testing does not have a separate BigQuery table, experiment and variant memberships are stored on every Google Analytics event" - ab-bigquery.txt, intro.
- A/B keys: "`userProperty.key = "firebase_exp_01"` where `01` is the experiment ID" and `userProperty.value.string_value` "contains the (zero-based) index of the experiment variant" - ab-bigquery.txt, intro.
- Crashlytics web: "Direct Crashlytics export to BigQuery isn't supported for web apps." Web logs go to Cloud Logging instead - crash-bq.txt, top note.
- GA and Firebase linkage: "If a Google Analytics property and a Firebase project are integrated, they cannot be linked to separate BigQuery projects." - ga-bq-setup.txt, Google Analytics - Firebase Integration and BigQuery.
- Home page lists BigQuery among "More Google and third-party integrations" - home.txt.

### 2.2 Permissions
- Linking needs `firebase.links.create`; roles "Owner" or "Firebase Admin" - bq-export.txt, Project-level table.
- Enabling GA export needs "`firebase.links.update` AND `serviceusage.services.enable` AND `resourcemanager.projects.getIamPolicy` AND `resourcemanager.projects.setIamPolicy`" - bq-export.txt, Google Analytics table.
- GA side: "Equivalent of account Administrator or Editor for the linked Google Analytics property" - bq-export.txt, Google Analytics table.

### 2.3 What happens when you enable export (Firebase wording)
- "You select the dataset location. After the dataset is created, the location can't be changed" - bq-export.txt, What happens when you enable export?
- Location scope: "This location is only applicable for the data exported into BigQuery, and it does not impact the location of data stored for use in the Firebase console." - bq-export.txt, same section.
- Moving location = copy: "you can copy your existing dataset to a new dataset that has a different location and reset your data export" - bq-export.txt, Change the location.
- Caution on the move: "overlooking a step might result in data loss." - bq-export.txt, Change the location.
- Apps: "By default, all apps in your project are linked to BigQuery and any apps that you later add to the project are automatically linked" - bq-export.txt, What happens.
- Backfill: "Firebase exports a copy of your existing data to BigQuery. The initial propagation of data for export may take up to 48 hours." - bq-export.txt, What happens.
- First data: "you usually need to wait until the next day's sync for your first set of data to be exported" - bq-export.txt, What happens.
- Timing: "we don't recommend scheduling downstream operations or jobs based on a specific timing of the export." - bq-export.txt, What happens.
- Unlink keeps old data: "Any data already exported into BigQuery will persist for the allowed retention time, and storage and query charges may still apply." - bq-export.txt, Unlink from BigQuery.
- Unlink scope: "Unlinking your Firebase project from BigQuery stops ***all*** data export from any Firebase product" - bq-export.txt, Unlink caution.

### 2.4 Daily vs streaming (intraday) export - Google Analytics
- 1M limit (Firebase wording): "Exports of Google Analytics data into BigQuery are limited to 1 million events per day." - bq-export.txt, What happens (note).
- 1M limit cont.: "You can use event filtering to limit the number of events that are exported." and "There is no limit for Google Analytics 360 users." - bq-export.txt, note.
- 1M limit (GA wording): "Standard properties have a daily BigQuery Export limit of 1 million events." - ga-bq-setup.txt, intro.
- Export types table, Daily: "Exports all the raw, unsampled event data once per day from the previous day" - ga-bq-setup.txt, BigQuery Export types.
- Daily timing: "Typically exports mid-afternoon in your property's timezone, but can be delayed until later in the day or the next day" - ga-bq-setup.txt, Export types.
- Daily limits: "Standard properties: up to 1M events per day, with filtering options to stay under limit"; "360 properties: up to 20B events per day" - ga-bq-setup.txt, Export types.
- Streaming row: "near realtime data (within minutes)"; "Best-effort service: operates without a completeness SLO and may contain data gaps"; "No volume limits" - ga-bq-setup.txt, Export types.
- Streaming caveat: "New user and new session traffic source data is excluded from export" - ga-bq-setup.txt, Export types.
- Fresh Daily is 360 only: "Fresh Daily export is currently available for Analytics 360 properties" - ga-bq-setup.txt, Fresh Daily export.
- Streaming cost: "You will incur additional BigQuery costs for using streaming export at the rate of $0.05 per gigabyte of data." - ga-bq-setup.txt, Streaming export.
- Size rule of thumb: "1 gigabyte equates to approximately 600,000 Google Analytics events, though that number will vary depending on event size." - ga-bq-setup.txt, Streaming export.
- Both run: "A full export of data takes place once a day. Data is also exported continuously throughout the day." - ga-bq-setup.txt, intro.
- No re-export: "Once you export data from Analytics to BigQuery, you cannot re-export it." - ga-bq-setup.txt, Notes.
- Raw only: "excluding any value additions that Google Analytics makes to the data found in standard reports and explorations." - ga-bq-setup.txt, Differences.

### 2.5 Tables: `events_YYYYMMDD` and `events_intraday_YYYYMMDD`
- Dataset: "a single dataset named "analytics_<property_id>" is added to your BigQuery project." - ga-bq-schema.txt, Datasets.
- All apps, one dataset: "Each Google Analytics property and each app for which BigQuery exporting is enabled will export its data to that single dataset." - ga-bq-schema.txt, Datasets.
- Daily table: "a table named events_YYYYMMDD is created each day if the Daily export option is enabled." - ga-bq-schema.txt, Tables.
- Intraday table: "If the Streaming export option is enabled, a table named events_intraday_YYYYMMDD is created." - ga-bq-schema.txt, Tables.
- Intraday deletion (schema page): "This table is deleted at the end of each day once events_YYYYMMDD is complete." - ga-bq-schema.txt, Tables.
- Intraday deletion (setup page): "An internal staging table" ... "This table is deleted when events_YYYYMMDD is complete." - ga-bq-setup.txt, Streaming export.
- Query advice: "You should query events_YYYYMMDD rather than events_intraday_YYYYMMDD so you're querying a stable dataset for the day." - ga-bq-setup.txt, Streaming export.
- Intraday clock: "updated continuously throughout the day, from 12:00:00 am until 11:59:59 pm in the property's time zone." - ga-bq-setup.txt, Schedule for table updates.
- Timezone risk: "If the property time zone is changed, it will impact the BigQuery export, which may lead to data discrepancy or the daily export will be skipped." - ga-bq-setup.txt, Schedule.
- Late events (schema page): "Analytics will update the daily tables (events_YYYYMMDD) with events for those dates for up to three days after the dates of the events." - ga-bq-schema.txt, Tables.
- Late events cut-off: "Events that arrive after that three-day window are not recorded." - ga-bq-schema.txt, Tables.
- Late events (setup page wording differs): "Analytics will update daily tables for up to 2 calendar days, plus today beyond the date of the table" - ga-bq-setup.txt, Schedule. Example: table 20220101 is updated "through 20220104". Teach the example, not either phrase alone.
- Fields missing from intraday: `user_ltv` "This RECORD is not populated in intraday tables."; `traffic_source` "This record is not populated in intraday tables."; `is_active_user` "only populated in the daily tables"; `publisher` "not populated in intraday tables and Fresh Daily BigQuery export." - ga-bq-schema.txt, Columns.
- Rows: "Data for a single event may be represented in one or multiple rows, depending on whether it contains repeated RECORDS." - ga-bq-schema.txt, Rows.
- Old SDK schema: "To use the current BigQuery Export schema, you must upgrade your SDK to Android 17.2.5 (or later) and/or iOS 16.20.0 (or later)." - ga-bq-schema.txt, Considerations for updating SDKs.

### 2.6 FULL export schema (ga-bq-schema.txt, Columns). Type, then the doc's description quoted (trimmed only where marked "...")

event fields
- `batch_event_index` INTEGER - "A number indicating the sequential order of each event within a batch based on their order of occurrence on the device."
- `batch_ordering_id` INTEGER - "A monotonically increasing number that is incremented each time a network request is sent from a given page."
- `batch_page_id` INTEGER - "A sequential number assigned to a page that increases for each subsequent page within an engagement."
- `event_date` STRING - "The date when the event was logged (YYYYMMDD format in the registered timezone of your app)."
- `event_timestamp` INTEGER - "The time (in microseconds, UTC) when the event was received by Google Analytics." Also: "Multiple events can share the same timestamp if sent in the same request."
- `event_original_occurrence_timestamp` (event param, described under event_timestamp) - "only populated for events that are ingested after the standard 72-hour processing window."
- TIMEZONE TEACHING POINT: `event_date` is in "the registered timezone of your app"; `event_timestamp` is "microseconds, UTC" and is when the event "was received by Google Analytics" (not when it happened on the device). Same file, same table.
- `event_previous_timestamp` INTEGER - "The time (in microseconds, UTC) when the previous event happened."
- `event_name` STRING - "The name of the event."
- `event_value_in_usd` FLOAT - "The currency-converted value (in USD) of the event's "value" parameter."
- `event_bundle_sequence_id` INTEGER - "The sequential ID of the bundle in which these events were uploaded."
- `event_server_timestamp_offset` INTEGER - "Timestamp offset between collection time and upload time in micros."

event_params RECORD (repeated) - "The event_params RECORD is repeated for each key that is associated with an event."
- `event_params.key` STRING - "The name of the event parameter."
- `event_params.value` RECORD - "A record containing the event parameter's value."
- `event_params.value.string_value` STRING - "If the event parameter is represented by a string, such as a URL or campaign name, it is populated in this field."
- `event_params.value.int_value` INTEGER - "If the event parameter is represented by an integer, it is populated in this field."
- `event_params.value.double_value` FLOAT - "If the event parameter is represented by a double value, it is populated in this field."
- `event_params.value.float_value` FLOAT - "If the event parameter is represented by a floating point value, it is populated in this field. This field is not currently in use."
- Note: `double_value` and `float_value` are both typed FLOAT on the page.

item_params RECORD (top-level block on page) - `item_params.key` STRING, `item_params.value` RECORD, `.value.string_value` STRING, `.value.int_value` INTEGER, `.value.double_value` FLOAT, `.value.float_value` FLOAT. Same block repeats later as `items.item_params.*`: "predefined item parameters like item_id, item_name etc, are not included here, instead they are exported as explicit fields."

user fields
- `is_active_user` BOOLEAN - "Whether the user was active (True) or inactive (False) at any point in the calendar day" + "only populated in the daily tables".
- `user_id` STRING - "The unique ID assigned to a user."
- `user_pseudo_id` STRING - "The pseudonymous id (e.g., app instance ID) for the user."
- `user_first_touch_timestamp` INTEGER - "The time (in microseconds) at which the user first opened the app or visited the site." (no "UTC" in this description)

privacy_info - "based on the consent status of a user when consent mode is enabled". Possible values for all three: "Yes, No, Unset".
- `privacy_info.ads_storage` STRING - "Whether ad targeting is enabled for a user."
- `privacy_info.analytics_storage` STRING - "Whether Analytics storage is enabled for the user."
- `privacy_info.uses_transient_token` STRING - "Whether a web user has denied Analytics storage and the developer has enabled measurement without cookies based on transient tokens in server data."

user_properties RECORD (repeated) - "It is repeated for each key that is associated with a user."
- `user_properties.key` STRING - "The name of the user property."
- `user_properties.value` RECORD - "A record for the user property value."
- `user_properties.value.string_value` STRING; `.int_value` INTEGER; `.double_value` FLOAT; `.float_value` FLOAT - "This field is currently unused."
- `user_properties.value.set_timestamp_micros` INTEGER - "The time (in microseconds) at which the user property was last set."

user_ltv RECORD - "This RECORD is not populated in intraday tables."
- `user_ltv.revenue` FLOAT - "The Lifetime Value (revenue) of the user."
- `user_ltv.currency` STRING - "The Lifetime Value (currency) of the user."

device RECORD
- `device.category` STRING - "The device category (mobile, tablet, desktop)."
- `device.mobile_brand_name` STRING "The device brand name."; `device.mobile_model_name` STRING "The device model name."; `device.mobile_marketing_name` STRING "The device marketing name."
- `device.mobile_os_hardware_model` STRING - "The device model information retrieved directly from the operating system."
- `device.operating_system` STRING "The operating system of the device."; `device.operating_system_version` STRING "The OS version."
- `device.vendor_id` STRING - "IDFV (present only if IDFA is not collected)."
- `device.advertising_id` STRING - "Advertising ID/IDFA."
- `device.language` STRING - "The OS language."
- `device.time_zone_offset_seconds` INTEGER - "The offset from GMT in seconds."
- `device.is_limited_ad_tracking` BOOLEAN - "The device's Limit Ad Tracking setting." + "On iOS14+, returns false if the IDFA is non-zero."
- `device.web_info.browser` STRING; `device.web_info.browser_version` STRING; `device.web_info.hostname` STRING - "The hostname associated with the logged event."

geo RECORD - `geo.continent`, `geo.sub_continent`, `geo.country`, `geo.region`, `geo.metro`, `geo.city`, all STRING, each "... from which events were reported, based on IP address."

app_info RECORD
- `app_info.id` STRING - "The package name or bundle ID of the app."
- `app_info.firebase_app_id` STRING - "The Firebase App ID associated with the app"
- `app_info.install_source` STRING - "The store that installed the app."
- `app_info.version` STRING - "The app's versionName (Android) or short bundle version."

collected_traffic_source RECORD - "the traffic source data that was present within the events that were collected." Fields, all STRING: `manual_campaign_id`, `manual_campaign_name`, `manual_source`, `manual_medium`, `manual_term`, `manual_content`, `manual_creative_format`, `manual_marketing_tactic`, `manual_source_platform`, `gclid`, `dclid`, `srsltid`. Example: `manual_source` "The manual campaign source (utm_source) that was collected with the event."

session_traffic_source_last_click RECORD - "the last-click attributed session traffic source data across Google ads and manual contexts, where available." All sub-fields STRING, grouped as: `manual_campaign.*` (campaign_id, campaign_name, medium, term, content, source_platform, source, creative_format, marketing_tactic), `google_ads_campaign.*` (customer_id, account_name, campaign_id, campaign_name, ad_group_id, ad_group_name), `cross_channel_campaign.*`, `sa360_campaign.*`, `dv360_campaign.*`, `cm360_campaign.*`.

traffic_source RECORD - "information about the traffic source that first acquired the user. This record is not populated in intraday tables."
- Note: "The traffic_source values do not change if the user interacts with subsequent campaigns after installation."
- `traffic_source.name` STRING "Name of the marketing campaign that first acquired the user."; `traffic_source.medium` STRING; `traffic_source.source` STRING "Name of the network that first acquired the user."

stream and platform
- `stream_id` STRING - "The numeric ID of the data stream from which the event originated."
- `platform` STRING - "The data stream platform (Web, IOS or Android) from which the event originated."

ecommerce RECORD - `ecommerce.total_item_quantity` INTEGER, `purchase_revenue_in_usd` FLOAT, `purchase_revenue` FLOAT ("Populated for purchase event only."), `refund_value_in_usd` FLOAT, `refund_value` FLOAT, `shipping_value_in_usd` FLOAT, `shipping_value` FLOAT, `tax_value_in_usd` FLOAT, `tax_value` FLOAT, `transaction_id` STRING, `unique_items` INTEGER ("based on item_id, item_name, and item_brand").

items RECORD (repeated) - "It is repeated for each item." Fields: `item_id`, `item_name`, `item_brand`, `item_variant`, `item_category`, `item_category2`..`item_category5` (STRING); `price_in_usd`, `price` (FLOAT); `quantity` INTEGER ("Quantity set to 1 if not specified."); `item_revenue_in_usd`, `item_revenue`, `item_refund_in_usd`, `item_refund` (FLOAT); `coupon`, `affiliation`, `location_id`, `item_list_id`, `item_list_name` (STRING); `item_list_index` STRING (page prints it as "Items.item_list_index"); `promotion_id`, `promotion_name`, `creative_name`, `creative_slot` (STRING); `items.item_params.*`.

publisher RECORD - page heading says "publisher (Early access only)"; "A record of publisher data coming from AdMob." Fields: `publisher.ad_revenue_in_usd` FLOAT, `publisher.ad_format` STRING, `publisher.ad_source_name` STRING, `publisher.ad_unit_id` STRING.

### 2.7 BigQuery sandbox limits (bq-sandbox.txt, Limitations unless noted)
- What it is: "lets you experience BigQuery without providing a credit card or creating a billing account for your project." - bq-sandbox.txt, intro.
- "All BigQuery quotas and limits apply."
- Storage: "You are granted a lifetime limit of 10 GiB of storage. This quota is not refunded upon data deletion."
- Compute: "the same free compute limit as the BigQuery free tier of 1 TiB of processed query data each month."
- Expiry: "all tables, views, and partitions automatically expire after 60 days."
- Unsupported: "Streaming data", "Data manipulation language (DML) statements", "Continuous queries", "BigQuery Data Transfer Service", "Edition-only features".
- Error: running unsupported features "returns a billingNotEnabled error".
- After upgrade: "you should update the default expiration times for your BigQuery resources" - bq-sandbox.txt, Upgrade from the BigQuery sandbox.
- GA on sandbox: "If you are using BigQuery sandbox, there is no intraday import of events, and additional limits apply." - ga-bq-schema.txt, Tables.
- GA on sandbox: "Upgrade from the sandbox if you want intraday imports." - ga-bq-schema.txt, Tables.
- GA on sandbox: "You can export to a free instance of BigQuery (BigQuery sandbox), but exports that exceed the sandbox limits incur charges." - ga-bq-setup.txt, intro.
- Firebase wording: "If your Firebase project is on the no-cost Spark pricing plan, you can use the BigQuery sandbox, which provides no-cost trial access to BigQuery." - bq-export.txt, Pricing and the BigQuery sandbox.
- Blaze wording: "you can use all the features of BigQuery. Your use of BigQuery is subject to BigQuery pricing, which includes limited no-cost use." - bq-export.txt, same section.
- Pricing page row: "On the Spark plan, the BigQuery sandbox gives you no-cost access to the sandbox's limits." - pricing.txt, Google Cloud > BigQuery.
- Inference (combine 60-day expiry + daily tables): on a sandbox, each `events_YYYYMMDD` table expires 60 days after creation, so the dataset holds a rolling ~60 days. No page states this for Firebase directly.

### 2.8 BigQuery pricing lines (bq-pricing.txt)
- Free tier: "The first 10 GiB per month is free." (Storage) and "The first 1 TiB of query data processed per month is free." (Queries) - Free usage tier.
- Free tier scope: "These free usage limits are available during and after the free trial period." and "You can try BigQuery's free tier in the BigQuery sandbox without a credit card." - Free usage tier.
- On-demand: "you are charged for the number of bytes processed by each query." - Compute pricing models.
- On-demand price as printed: "1 tebibyte and above $6.25 / 1 tebibyte, per 1 month / account" - On-demand compute pricing (the extracted page lists many regions above this row; region not tied, re-verify per region).
- LIMIT trap: "you're charged according to the data processed in the columns you select, even if you set an explicit LIMIT on the results." - Pricing details.
- Minimums: "with a minimum 10 MB data processed per table referenced by the query, and with a minimum 10 MB data processed per query." - Pricing details.
- Errors and cache: "You aren't charged for queries that return an error or for queries that retrieve results from the cache." - Pricing details.
- Storage price as printed: "Active logical storage $0.000031507 / 1 gibibyte hour" and "Long-term logical storage $0.000021918 / 1 gibibyte hour", each "The first 10 GiB is free each month." - Storage pricing.
- Example: "For 1 TiB for a full month, you pay $23.552 USD" (active logical, us-central1) - Storage pricing details.
- Long-term: "If the data in a table is not modified or deleted within 90 consecutive days, it is billed at the long-term storage rate." - Storage pricing details.
- Streaming inserts: "Streaming inserts (Storage Write API (REST)) $0.01 / 200 mebibyte" - Data ingestion pricing.
- Free ops: "You are not charged for deleting datasets or tables" - Free operations.

### 2.9 Crashlytics export
- Mobile only (see 2.1). Optional extras: "enable Firebase sessions data export" and "enable streaming export" - crash-bq.txt, Set up export.
- Sessions SDK minimums: "Apple platforms: v10.8.0+ | Android: v18.6.0+ (BoM v32.6.0+) | Flutter: v3.4.5+ | Unity: 11.7.0+" - crash-bq.txt, sessions note.
- Streaming gate: "Streaming export isn't available if your project is on the Spark pricing plan or using BigQuery sandbox" - crash-bq.txt, Enable streaming export.
- Batch: "it may take up to 48 hours for the *initial* batch data export." - crash-bq.txt, What happens.
- Backfill: "manually schedule data backfills for the batch table up to the past 30 days" - crash-bq.txt, What happens.
- Realtime start: "After enabling streaming, it may take up to 1 hour for data to begin streaming." - crash-bq.txt, What happens.
- Realtime partitions: "By default, the realtime table has a partition expiration time of 30 days." - crash-bq.txt, Benefits of streaming.
- Batch vs realtime: batch "Data is exported once daily"; realtime "Data is exported in realtime. - No backfilling is available." - crash-bq.txt, table.
- Troubleshooting asks: "Make sure your Firebase project is on the pay-as-you-go Blaze pricing plan." - crash-bq.txt, realtime troubleshooting.

### 2.10 A/B Testing export
- Spark: "If you're on the Spark plan, you can use the BigQuery sandbox to access BigQuery at no cost, subject to Sandbox limits." - ab-bigquery.txt, Enable BigQuery export.
- Setup = GA export: "In the **Configure integration** section, enable **Google Analytics**." - ab-bigquery.txt, Enable.
- Lag: "it may take up to a day for the tables to become available." - ab-bigquery.txt, Enable.
- Blaze-only helper: "If you're using the Blaze plan, the **Experiment overview** page provides a sample query" - ab-bigquery.txt, auto-generated query.
- Property ID: "This is your 9-digit Google Analytics property ID." - ab-bigquery.txt, Access.
- Partition tip: limit to daily tables via "_TABLE_SUFFIX between '20260202' AND '20260502'" - ab-bigquery.txt, Access.

### 2.11 Spark vs Blaze, no-cost products, project = Cloud project
- Plans: "Firebase offers two different pricing plans, the no-cost Spark pricing plan and the pay-as-you-go Blaze pricing plan." - plans.txt, intro.
- Spark tagline: "No payment information needed to get started or to use only the no-cost Firebase products" - plans.txt, overview table.
- Blaze tagline: "Link a billing account to access more services and usage levels beyond the no-cost usage quota" - plans.txt, overview table.
- No-cost on both: "No matter which Firebase pricing plan your project uses, you get full usage of the following Firebase products at no charge" - plans.txt, no-cost products. List: A/B Testing, App Check, App Distribution, Authentication (most options), Cloud Messaging (FCM), Crashlytics, Firebase ML (model deployment), In-App Messaging, Performance Monitoring.
- Pricing page no-cost list: "A/B Testing, Analytics, App Check, App Distribution, Cloud Messaging (FCM), In-App Messaging, and Performance Monitoring." - pricing.txt, Choose a plan. Analytics row: "No-cost". Crashlytics: Mobile apps "No-cost"; Web apps "Not applicable" / Cloud Logging.
- Note the two lists differ: plans.txt omits Analytics and adds Crashlytics, Auth, Firebase ML; pricing.txt includes Analytics.
- KEY Spark line: "Paid Google Cloud products and features (like Pub/Sub, Cloud Run, or BigQuery streaming for Analytics) are not available for projects on the Spark pricing plan." - plans.txt, Important facts about Spark.
- Downgrade: "Your project loses access to any paid Google Cloud services, like Pub/Sub, Cloud Run, or BigQuery streaming for Analytics." - plans.txt, Downgrading.
- Quota shut-off: "your project's usage of that specific product will be shut off for the remainder of that month" - plans.txt, Spark important facts.
- Auto-upgrade: "linking a Cloud Billing account to your project will auto-upgrade your project to the Blaze pricing plan." - plans.txt, Spark important.
- Auto-upgrade 2: "Using Google Cloud services (like Pub/Sub or Cloud Run) or Google Maps APIs in the same project" - plans.txt, Upgrading.
- Upgrade meaning: "upgrading a Firebase project to the Blaze pricing plan means that you're linking a Cloud Billing account to the underlying Google Cloud project." - plans.txt, Upgrading.
- Whole project: "Firebase pricing plans apply to the entire project, not just to individual apps registered in the project." - plans.txt, Relationship.
- Budget alerts: "budget alerts do *not* cap your usage or charges" - plans.txt, Blaze caution.
- Project = Cloud project: "A Firebase project is actually just a Google Cloud project that has additional *Firebase-specific* configurations and services enabled for it." - projects.txt, Key Point.
- "When you create a new Firebase project, you're actually creating a Google Cloud project behind the scenes." - projects.txt, Relationship.
- Billing link: "If billing is enabled on your Google Cloud project, then your Firebase project will be on Firebase's pay-as-you-go Blaze pricing plan." - projects.txt, Relationship.
- One GA property: "All Firebase Apps registered to the same Firebase project are associated with the same Google Analytics property, where each Firebase App is a separate data stream" - projects.txt.
- Project quota: "Project-creation quota is limited to a small number of projects (usually around 5-10)." (Spark) - projects.txt, General limits.
- Plans page shows "All Firebase projects are actually Google Cloud projects" - plans.txt, Relationship note.

## 3 Spark verdicts table

| Capability | Verdict on Spark | Quote + file |
|---|---|---|
| Link Firebase project to BigQuery | Works on Spark, via the BigQuery sandbox (no-cost, limited) | "If your Firebase project is on the no-cost Spark pricing plan, you can use the BigQuery sandbox" - bq-export.txt |
| GA daily export (`events_YYYYMMDD`) | Works on Spark into the sandbox, within sandbox limits; tables expire after 60 days | "You can export to a free instance of BigQuery (BigQuery sandbox), but exports that exceed the sandbox limits incur charges." - ga-bq-setup.txt; "automatically expire after 60 days" - bq-sandbox.txt |
| GA streaming export (`events_intraday_YYYYMMDD`) | Needs Blaze | "BigQuery streaming for Analytics) are not available for projects on the Spark pricing plan." - plans.txt; "there is no intraday import of events" - ga-bq-schema.txt |
| Crashlytics batch export | Works on Spark via sandbox per the Crashlytics page (see section 4 caveat) | "If your Firebase project is on the no-cost Spark pricing plan, you can use the BigQuery sandbox" - crash-bq.txt |
| Crashlytics streaming export | Needs Blaze | "Streaming export isn't available if your project is on the Spark pricing plan or using BigQuery sandbox" - crash-bq.txt |
| Crashlytics export for web apps | Not supported (any plan) | "Direct Crashlytics export to BigQuery isn't supported for web apps." - crash-bq.txt |
| A/B Testing export | Works on Spark (it is GA export; read `firebase_exp_*` user properties) | "If you're on the Spark plan, you can use the BigQuery sandbox to access BigQuery at no cost" - ab-bigquery.txt |
| A/B auto-generated console query | Needs Blaze | "If you're using the Blaze plan, the **Experiment overview** page provides a sample query" - ab-bigquery.txt |
| Web data in GA export | Web SDK data supported (platform column) | `platform` "The data stream platform (Web, IOS or Android)" - ga-bq-schema.txt |
| Emulator Suite | NOT STATED in any of my files (see section 5) | - |

## 4 Things that move fast / re-verify
- Sandbox limits (10 GiB lifetime storage, 1 TiB/month query, 60-day expiry, unsupported list): bq-sandbox.txt updated 2026-12-10, so recently edited. Re-check before publishing.
- BigQuery prices ($6.25/TiB on-demand, storage per GiB-hour, $0.01/200 MiB streaming inserts): page shows prices per region and the extraction flattened the region picker; quote the free tier, not the dollar figures, unless re-verified for a named region.
- GA streaming price "$0.05 per gigabyte" and "approximately 600,000 Google Analytics events" per GB: support article, no date shown.
- Late-arrival window is worded two ways: "up to three days after the dates of the events" (ga-bq-schema.txt) vs "up to 2 calendar days, plus today" (ga-bq-setup.txt). Use the 20220101 -> 20220104 example.
- 72-hour window: `event_original_occurrence_timestamp` "only populated for events that are ingested after the standard 72-hour processing window" (ga-bq-schema.txt) - new-ish field, re-verify.
- `publisher` RECORD is "Early access only".
- No-cost product list differs between plans.txt and pricing.txt (Analytics on one, Crashlytics on the other).
- Open tension, do NOT teach as fact: bq-sandbox.txt lists "BigQuery Data Transfer Service" as unsupported, while bq-export.txt says after moving Crashlytics, Cloud Messaging or Performance Monitoring exports you should "verify that a transfer configuration is created". crash-bq.txt still says Spark can use the sandbox. Whether Crashlytics batch export actually lands in a sandbox project is not settled by these pages; test it on a real Spark project before claiming it.
- Fresh Daily export (360 only), completeness signal (360 only) - GA product changes often.
- Home page banner mentions "Gemini 4 Hydrogen" and a "$300" credit offer - promotional, will change.

## 5 NOT STATED list
- Whether BigQuery export can be tested in the Local Emulator Suite: NOT STATED in any of bq-export.txt, crash-bq.txt, ab-bigquery.txt, ga-bq-setup.txt, ga-bq-schema.txt.
- Whether linking BigQuery on Spark auto-upgrades the project to Blaze: NOT STATED in plans.txt or bq-export.txt (plans.txt lists only billing-account linking and using Google Cloud services like Pub/Sub, Cloud Run, Maps as auto-upgrade triggers).
- What happens to the GA daily export when a sandbox dataset passes 10 GiB lifetime storage: NOT STATED in bq-sandbox.txt or ga-bq-setup.txt beyond "exports that exceed the sandbox limits incur charges".
- Whether the 1 million events/day limit counts per property or per app/stream: NOT STATED in bq-export.txt (says "Exports of Google Analytics data") or ga-bq-setup.txt (says "Standard properties").
- What happens on days over 1 million events (partial export, skipped day, pause): NOT STATED in bq-export.txt or ga-bq-setup.txt (only "filtering options to stay under limit").
- `event_date` timezone vs property timezone: ga-bq-schema.txt says "registered timezone of your app"; ga-bq-setup.txt says tables follow "the property's time zone". No page equates the two explicitly.
- Whether `user_first_touch_timestamp` is UTC: NOT STATED in ga-bq-schema.txt (description says only "in microseconds").
- Whether `user_id` is populated without `setUserId`: NOT STATED in the current-schema description in ga-bq-schema.txt.
- A Firebase-side BigQuery export schema for Crashlytics: NOT in my files (crash-bq.txt links to bigquery-dataset-schema, not fetched; out of my scope).
- Performance Monitoring, Cloud Messaging and Remote Config personalization export details: NOT in my files beyond being listed.
- Default dataset location offered at link time: NOT STATED in bq-export.txt.
- Whether Google Analytics itself is "no-cost" on plans.txt: NOT STATED there (it is on pricing.txt).
