"""b6 build-along: read the constructed Tea Club export (nested sample + flat CSV) with DuckDB and flatten
event_params the way the schema describes them (key + value.string_value / int_value / double_value).
Run from a scratch directory: python3 <repo>/materials/buildalong/b6_flatten_duckdb.py"""
import duckdb, os
H = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "data")
con = duckdb.connect()
con.execute("CREATE TABLE ev AS SELECT * FROM read_json_auto('%s')" % os.path.join(H, "events_sample.json"))
print("nested sample rows:", con.execute("SELECT count(*) FROM ev").fetchone()[0])
print(con.execute("""
SELECT event_date, event_name, user_pseudo_id IS NULL AS no_pseudo_id,
  (SELECT p.value.string_value FROM unnest(event_params) AS t(p) WHERE p.key = 'transaction_id') AS transaction_id,
  (SELECT p.value.string_value FROM unnest(event_params) AS t(p) WHERE p.key = 'currency') AS currency,
  (SELECT p.value.double_value FROM unnest(event_params) AS t(p) WHERE p.key = 'value') AS value
FROM ev WHERE event_name = 'purchase' ORDER BY event_timestamp LIMIT 5""").df().to_string(index=False))
con.execute("CREATE TABLE flat AS SELECT * FROM read_csv_auto('%s', all_varchar=true)" % os.path.join(H, "events_flat.csv"))
print("\nflat rows delivered:", con.execute("SELECT count(*) FROM flat").fetchone()[0])
print(con.execute("""SELECT split_part(_table, '_2026', 1) AS table_family, count(*) AS rows,
  count(DISTINCT event_date) AS days FROM flat GROUP BY 1 ORDER BY 1""").df().to_string(index=False))
print(con.execute("""SELECT event_name, count(*) AS rows FROM flat GROUP BY 1 ORDER BY 2 DESC""").df().to_string(index=False))
