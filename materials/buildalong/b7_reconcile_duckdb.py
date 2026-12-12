"""b7 build-along: validate the constructed Tea Club export and reconcile first_open against AppsFlyer installs,
in DuckDB, on materials/data/events_flat.csv and appsflyer_installs_sept.csv. The numbers must equal the bench canon
(course map section 5). Run from a scratch directory: python3 <repo>/materials/buildalong/b7_reconcile_duckdb.py"""
import duckdb, os
H = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "data")
con = duckdb.connect()
con.execute("CREATE TABLE f AS SELECT * FROM read_csv_auto('%s', all_varchar=true)" % os.path.join(H, "events_flat.csv"))
con.execute("CREATE TABLE af AS SELECT * FROM read_csv_auto('%s', all_varchar=true)" % os.path.join(H, "appsflyer_installs_sept.csv"))
q = lambda s: con.execute(s).fetchone()[0]
print("delivered rows                        ", q("SELECT count(*) FROM f"))
print("exact duplicates inside one table     ", q("""SELECT count(*) - count(DISTINCT (_table, event_bundle_sequence_id)) FROM f"""))
print("rows with debug_mode = 1              ", q("SELECT count(*) FROM f WHERE debug_mode = '1'"))
print("rows with no user_pseudo_id           ", q("SELECT count(*) FROM f WHERE user_pseudo_id IS NULL"))
print("  ...of which carry a user_id         ", q("SELECT count(*) FROM f WHERE user_pseudo_id IS NULL AND user_id IS NOT NULL"))
print("UTC date differs from event_date      ", q("""SELECT count(*) FROM f WHERE strftime(make_timestamp(CAST(event_timestamp AS BIGINT)), '%Y%m%d') <> event_date"""))
print("purchase rows with no value           ", q("SELECT count(*) FROM f WHERE event_name = 'purchase' AND value IS NULL"))
print("intraday rows the daily table holds   ", q("""SELECT count(*) FROM f i WHERE _table LIKE 'events_intraday_%'
   AND event_bundle_sequence_id IN (SELECT event_bundle_sequence_id FROM f WHERE _table = 'events_' || i.event_date)"""))
print()
print("AppsFlyer installs (deduplicated)     ", q("SELECT count(*) FROM af WHERE event_name = 'install'"))
print("AppsFlyer reinstall rows              ", q("SELECT count(*) FROM af WHERE event_name = 'reinstall'"))
print("first_open rows as delivered          ", q("SELECT count(*) FROM f WHERE event_name = 'first_open'"))
print("  ...daily table, distinct rows       ", q("""SELECT count(DISTINCT event_bundle_sequence_id) FROM f WHERE event_name = 'first_open' AND _table NOT LIKE 'events_intraday_%'"""))
print("  ...minus debug                      ", q("""SELECT count(DISTINCT event_bundle_sequence_id) FROM f WHERE event_name = 'first_open'
   AND _table NOT LIKE 'events_intraday_%' AND debug_mode IS NULL"""))
print("  ...minus reinstalls (= AppsFlyer)   ", q("""SELECT count(DISTINCT event_bundle_sequence_id) FROM f WHERE event_name = 'first_open'
   AND _table NOT LIKE 'events_intraday_%' AND debug_mode IS NULL AND previous_first_open_count = '0'"""))
print("  ...as distinct user_pseudo_id       ", q("""SELECT count(DISTINCT user_pseudo_id) FROM f WHERE event_name = 'first_open'
   AND _table NOT LIKE 'events_intraday_%' AND debug_mode IS NULL AND previous_first_open_count = '0'"""))
