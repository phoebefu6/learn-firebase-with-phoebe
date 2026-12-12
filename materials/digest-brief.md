# Digest brief (for the four source-digest agents, learn-firebase-with-phoebe, 2026-12-12)

You turn official source pages already saved on disk into ONE digest file of verified facts that page authors will
quote. Sources live in `/Users/phoebe.fu/Documents/Claude_Work/github_repo/learn-firebase-with-phoebe/materials/sources/*.txt`
(each starts with SOURCE url and READ date 2026-12-12; most are the docs' own markdown export).

Rules
- Read every file assigned to you in full. Do not fetch the web unless a file is clearly truncated or a fact you need
  sits on a page linked from it (then fetch the `.md.txt` form of a firebase.google.com/docs URL with curl, save it
  as a new `.txt` in sources/ with the same header shape, and list it in your digest).
- Every fact: one line, a SHORT verbatim quote in quotation marks (under 25 words), then the file name and the
  section. Paraphrase only around quotes. If a page does not state something, write "NOT STATED in <file>". Never
  fill a gap from memory.
- Copy method names, config keys, CLI commands, field names and limits EXACTLY as the page prints them
  (Firebase JS SDK v9+ modular API for web: e.g. `logEvent(analytics, ...)`).
- No em dashes or en dashes anywhere in your file: hyphens only.
- Context: a course for data and AI teams. Running case (constructed): Kettle & Co "Tea Club" app (Android + iOS)
  plus a small web companion built on the Firebase JS SDK. Learners use a free Spark project and the Local Emulator
  Suite. For each capability in your scope give a **Spark verdict**: works on Spark / needs Blaze / works in the
  emulators / not emulated / web SDK supported or not, each with its quote.
- Write `/Users/phoebe.fu/Documents/Claude_Work/github_repo/learn-firebase-with-phoebe/materials/sources/digest-<name>.md`
  EARLY (headings first, then fill section by section, saving as you go). Sections: 1 Files read (name, url, page
  "last updated" if shown); 2 Facts by topic; 3 Spark verdicts table; 4 Things that move fast / re-verify; 5 NOT
  STATED list. Keep it under ~35 KB.
- Return only: the digest path, its size, and the 5 most important facts for a course lead (one line each).
