// TEST SUITES — one card on the Tests tab per entry. Adding a suite needs only an entry here plus its question files.
//   id          unique, stable (progress is saved against the banks, not this id)
//   title       card heading
//   description one or two sentences
//   banks       ids of the question banks in the suite (the `id` in each window.EXAMS.push({ id, ... }))
//   files       optional extra question-bank scripts to load (q1.js, q2.js, ... are found automatically)
//   questions   optional fallback count; the real count is read from the loaded banks
//   href        optional: link the card to a separate page instead (a relative folder like "exams/", or localhost)
window.HUB_TESTS = {
  suites: [
    { id: "caf12", title: "CCAR-F practice exams (guide v1.2)",
      description: "Three 60-question tests updated for the December 2026 exam guide and weighted to the official domain percentages, plus a 19-question bonus set.",
      pill: "CCAR-F · Guide v1.2", lead: "Scenario-based tests modeled on version 1.2 of the CCAR-F exam guide (December 2026).",
      banks: [21, 22, 23, 24], questions: 199,
      files: ["ccarf-v12/q1.js", "ccarf-v12/q2.js", "ccarf-v12/q3.js", "ccarf-v12/q4.js"] },
    { id: "caf", title: "CAF practice exams (CCAR-F)",
      description: "Scenario-based practice for the Claude Certified Architect – Foundations (passed Oct 2026). Keep them for review, with domain accuracy and weak-spot drills.",
      banks: [1, 2, 3, 4, 5, 6, 7, 8], questions: 230 },
    { id: "cap", title: "Exams: CCAR-P (Professional)",
      description: "Four 63-question practice exams for the Claude Certified Architect – Professional, one per course module group. Password-protected: the questions are stored encrypted and decrypted in your browser.",
      eyebrow: "Encrypted · password required", href: "exams/",
      note: "4 exams · 252 questions" }
  ]
};
