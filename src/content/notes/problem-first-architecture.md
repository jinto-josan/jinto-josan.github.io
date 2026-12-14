---
title: "Choosing Runtimes by Operational Constraint, Not Habit"
date: 2026-12-14
summary: "Why jmjlabs splits systems work across Java, Rust, Go, TypeScript, and Python—using total repository verbosity as the tie-breaker."
tags: ["Architecture", "Java", "Systems"]
linkedinUrl: "https://www.linkedin.com/in/jinto-josan"
---

Most architecture friction starts when one familiar stack is forced onto every problem boundary. A runtime optimized for long-lived, high-concurrency enterprise state rarely feels lean inside a 5-millisecond POSIX pipe or a browser canvas.

Inside **@jmjlabs**, standalone systems are split across five runtimes—using **least total ceremony** as the tie-breaker once performance constraints are met:

1. **Rust** for zero-dependency command-line streams, binary archivers, and CPU-bound security tools.
2. **Java ** for algebraic AST parsers, language servers, and concurrent in-memory storage engines.
3. **Go** for raw TCP/UDP network servers, proxies, and Linux container primitives.
4. **TypeScript** for zero-install browser tools, interactive simulations, and full-stack web apps.
5. **Python** for Model Context Protocol (MCP) servers, agentic RAG workflows, and matrix/vision tasks.

Every public build in the index ships standalone with automated tests and no external cloud lock-in.
