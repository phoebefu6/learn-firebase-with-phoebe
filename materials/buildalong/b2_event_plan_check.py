"""b2 build-along: check the Tea Club Firebase event plan against the documented Analytics limits
(digest-analytics: event names up to 40 characters, 25 parameters per event, reserved prefixes firebase_, google_, ga_,
25 user properties, user property names up to 24 characters and values up to 36; purchase needs transaction_id,
and currency whenever value is set). Run from a scratch directory: python3 <repo>/materials/buildalong/b2_event_plan_check.py"""
import re
PLAN = {
    "sign_up": ["method"],
    "trial_start": ["plan"],
    "add_to_cart": ["currency", "value", "items"],
    "begin_checkout": ["currency", "value", "items"],
    "purchase": ["transaction_id", "currency", "value", "items"],
    "reorder_tapped": ["copy_variant"],
    "brew_timer_started": ["blend"],
    # two proposals from the app team, to be checked like everything else
    "ga_reorder_reminder_shown": ["copy_variant"],
    "brew_buddy_recommendation_returned_to_user": ["blend", "latency_ms"],
}
USER_PROPS = {"tea_club_tier": "subscriber", "preferred_blend": "autumn_blend_100g", "firebase_exp_override": "1"}
RESERVED = ("firebase_", "google_", "ga_")
bad = 0
for name, params in PLAN.items():
    issues = []
    if len(name) > 40: issues.append("name is %d characters (limit 40)" % len(name))
    if name.startswith(RESERVED): issues.append("reserved prefix")
    if not re.match(r"^[A-Za-z][A-Za-z0-9_]*$", name): issues.append("must start with a letter; letters, digits, underscores")
    if len(params) > 25: issues.append("more than 25 parameters")
    if name == "purchase" and "transaction_id" not in params: issues.append("purchase without transaction_id")
    if "value" in params and "currency" not in params: issues.append("value without currency")
    bad += bool(issues)
    print("%-45s %s" % (name, "ok" if not issues else "FIX: " + "; ".join(issues)))
for k, v in USER_PROPS.items():
    issues = []
    if len(k) > 24: issues.append("name over 24 characters")
    if len(v) > 36: issues.append("value over 36 characters")
    if k.startswith(RESERVED): issues.append("reserved prefix")
    bad += bool(issues)
    print("user property %-31s %s" % (k, "ok" if not issues else "FIX: " + "; ".join(issues)))
print("%d of %d names need a fix" % (bad, len(PLAN) + len(USER_PROPS)))
