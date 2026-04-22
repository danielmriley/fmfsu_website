---
title: "Functional Synthesis with Examples"
authors:
  - "Grigory Fedyukovich"
  - "Tania Alves"
  - "Arie Gurfinkel"
year: 2021
venue: "SAS 2021"
venue_full: "International Static Analysis Symposium"
doi: "10.1007/978-3-030-88806-0_7"
pdf_link: "https://www.cs.fsu.edu/~grigory/pdfs/sas21.pdf"
slides_link: ""
code_link: ""
arxiv_link: ""
tags:
  - "functional-synthesis"
  - "skolem-functions"
  - "examples-guided"
summary: "Proposes an examples-guided approach to synthesizing Skolem functions for ∃∀ formulas, combining CEGIS with quantifier elimination."
draft: false
---

We study the problem of *functional synthesis*: given a formula ∃*y*. φ(*x*, *y*),
construct a computable function *f* such that φ(*x*, *f*(*x*)) holds universally.
This is strictly harder than satisfiability and undecidable in general, but
tractable for important classes of linear arithmetic formulas.

We propose an **examples-guided** CEGIS loop that alternates between:
(1) synthesizing a candidate Skolem function that satisfies a finite set of
input–output examples, and (2) verifying the candidate against the full
formula and generating new counterexamples. The approach outperforms
pure quantifier-elimination baselines on arrays and linear arithmetic benchmarks.
