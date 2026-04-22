---
title: "Research"
subtitle: "Formal verification, automated reasoning, and programming languages"
badge: "Active Research Areas"

areas:
  - icon: "🔁"
    title: "Invariant Synthesis"
    description: "Inductive invariants are the cornerstone of automated program verification. We develop algorithms — syntax-guided, data-driven, and frequency-based — that infer loop invariants strong enough to prove **safety** and **termination** properties without human guidance."
    tags: ["Safety", "Termination", "CHC"]
    links:
      - label: "FreqHorn"
        url: "https://github.com/grigoryfedyukovich/freqhorn"
      - label: "AE-VAL"
        url: "https://github.com/grigoryfedyukovich/aeval"

  - icon: "↔"
    title: "Relational Verification"
    description: "Many important program properties are *relational* — they relate two executions or two programs. Examples include non-interference (security), compiler correctness, and differential privacy. We develop CHC-based encodings and solvers that handle relational properties natively."
    tags: ["Security", "Compiler Correctness", "Privacy"]
    links:
      - label: "RElHorn"
        url: "https://github.com/grigoryfedyukovich/relhorn"

  - icon: "∃"
    title: "Functional & Skolem Synthesis"
    description: "Given a formula ∃y. φ(x, y), can we synthesize a computable function *f* such that φ(x, f(x)) holds for all *x*? We combine SAT/SMT solving with machine-learning heuristics to produce Skolem functions and program sketches automatically."
    tags: ["Synthesis", "SAT/SMT", "Program Sketching"]
    links:
      - label: "AE-VAL (∃∀ solver)"
        url: "https://github.com/grigoryfedyukovich/aeval"

  - icon: "📐"
    title: "Constrained Horn Clause Solving"
    description: "Verification conditions from many program models reduce naturally to systems of Constrained Horn Clauses (CHCs). We design CHC solvers that interleave counterexample-guided abstraction, invariant interpolation, and property-directed reachability to solve large-scale benchmarks."
    tags: ["CHC", "CEGAR", "PDR/IC3"]
    links:
      - label: "🏆 CHC-COMP"
        url: "https://chc-comp.github.io/"

  - icon: "⚡"
    title: "SMT-Based Reasoning"
    description: "Modern SMT solvers (Z3, CVC5, Yices) are powerful engines for program verification. We develop verification frameworks that compose SMT-based decision procedures with higher-level synthesis and abstraction techniques to handle complex program properties."
    tags: ["SMT", "Z3", "Abstraction"]
    links: []
---

We work at the intersection of **formal methods**, **programming languages**, and
**automated reasoning**. The common thread across all our projects is the use of
mathematical logic to establish correctness guarantees for software.
