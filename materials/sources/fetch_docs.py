"""Fetch official Firebase / Google docs pages and save the main text as <name>.txt (read 2026-12-12).
Usage: python3 fetch_docs.py name=url [name=url ...]"""
import sys, subprocess, os, re
from bs4 import BeautifulSoup
H = os.path.dirname(os.path.abspath(__file__))
for arg in sys.argv[1:]:
    name, url = arg.split("=", 1)
    if "firebase.google.com/docs" in url or "genkit.dev" in url and not url.endswith(".md"):
        base, _, q = url.partition("?")
        try:
            md = subprocess.check_output(["curl", "-sSL", "--max-time", "40", "-A", "Mozilla/5.0", base + ".md.txt" + ("?" + q if q else "")]).decode("utf-8", "replace")
        except subprocess.CalledProcessError:
            md = ""
        if len(md) > 500 and not md.lstrip().startswith("<"):
            with open(os.path.join(H, name + ".txt"), "w") as f:
                f.write("SOURCE: %s\nFETCHED AS: %s.md.txt (the docs' own markdown export)\nREAD: 2026-12-12\n\n%s" % (url, base, md))
            print("%-28s %6d chars  markdown export" % (name, len(md))); continue
    try:
        html = subprocess.check_output(["curl", "-sSL", "--max-time", "40", "-A", "Mozilla/5.0", url])
    except subprocess.CalledProcessError as e:
        print("FAIL", name, e); continue
    s = BeautifulSoup(html, "html.parser")
    for t in s(["script", "style", "nav", "header", "footer", "devsite-header", "devsite-footer-linkboxes",
                "devsite-book-nav", "devsite-toc", "devsite-footer-utility", "devsite-footer-promos"]):
        t.decompose()
    main = s.find("article") or s.find("main") or s.find(class_="devsite-article-body") or s.body or s
    upd = ""
    m = re.search(r"Last updated (\d{4}-\d{2}-\d{2})", s.get_text(" "))
    if m: upd = m.group(1)
    for pre in main.find_all("pre"):
        pre.replace_with("\n```\n" + pre.get_text() + "\n```\n")
    txt = main.get_text("\n")
    txt = re.sub(r"\n\s*\n+", "\n\n", txt)
    title = (s.title.get_text().strip() if s.title else name)
    with open(os.path.join(H, name + ".txt"), "w") as f:
        f.write("SOURCE: %s\nTITLE: %s\nPAGE LAST UPDATED: %s\nREAD: 2026-12-12 (curl + bs4)\n\n%s" % (url, title, upd or "not shown", txt))
    print("%-28s %6d chars  updated %-10s %s" % (name, len(txt), upd or "-", title[:70]))
