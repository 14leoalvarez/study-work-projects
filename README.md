# Study / Work / Projects — Leonardo Alvarez

Queens College (CUNY) · B.S. Computer Science · Expected December 2026

This repository contains coursework, personal projects, and work built with AI-assisted development tools. Code is organized by topic and project.

---

## Repository Structure

```
cpp/
├── 01-arrays/              Arrays: declaration, initialization, memory, 2D arrays, C-strings
├── 02-arrays-advanced/     Arrays as pointers, array functions, partially-filled arrays
├── 03-branching/           Boolean logic, if/else, nested if, switch statements
├── 04-functions/           Function syntax, parameters, void functions, forward declarations
├── 05-functions-advanced/  Pointers, references, pass-by-value/reference, function overloading
├── 06-loops/               While, for, do-while loops; algorithmic loop patterns
├── 07-nested-loops/        Nested iteration, image/grid patterns, mine-field problems
├── 08-strings/             std::string, substrings, destructive functions, C-string homework
├── 09-recursion/           Stack frames, countdown, digit printing, factorial, Fibonacci, tail recursion
└── 10-algorithms-advanced/ N-Queens, Stable Marriage, Tower of Hanoi, 8-cross puzzle (CS 211)

operating-systems/
├── project1_CS340OPSYS.cpp     fork/wait, bidirectional pipes, POSIX pthreads — parallel sum
└── project2_CS340OPSYS.cpp     fork/wait, pipes, pthreads, mutex & condition variables — file analysis

database/
├── ProjectDDLandQueries.sql    Schema creation (DDL) and query set for database course project
└── ProjectDML_Data.sql         Data population (DML) for database course project

humbleddiscipline/
├── index.html              Single-page habit and discipline tracker web app
├── style.css               Full custom CSS — dark theme, modals, animated UI
└── script.js               Vanilla JS — habit logic, localStorage persistence, onboarding flow
```

---

## CS340 Operating Systems Projects

### Project 1 — Parallel Sum with fork() and pthreads
**File:** [`operating-systems/project1_CS340OPSYS.cpp`](operating-systems/project1_CS340OPSYS.cpp)

Parent process accepts lower/upper bound pairs as command-line arguments and sends them to a child process via a pipe. The child creates one POSIX thread per pair, each computing a partial sum over its range. The grand total is written back to the parent through a second pipe.

**Concepts:** `fork()`, `wait()`, bidirectional pipes (`pipe()`, `read()`, `write()`), `pthread_create()`, `pthread_join()`, partial sum aggregation.

---

### Project 2 — Multithreaded File Analysis
**File:** [`operating-systems/project2_CS340OPSYS.cpp`](operating-systems/project2_CS340OPSYS.cpp)

Parent reads a file into shared memory and forks a child. The child spawns three POSIX threads that execute in strict order enforced by a mutex and condition variables: Task 1 prints the file line by line, Task 2 reports per-line character and word counts, Task 3 outputs total file statistics. Results are passed back to the parent via pipe.

**Concepts:** `fork()`, `wait()`, pipes, `pthread_create()`, `pthread_join()`, `pthread_mutex_t`, `pthread_cond_t`, condition variable signaling, shared memory via global struct.

---

## Humbled Discipline — Personal Project

**Folder:** [`humbleddiscipline/`](humbleddiscipline/)

A personal habit and discipline tracker built as a mobile-first web app. Features a dark, minimal UI with onboarding, daily habit check-ins, a streak system, and full localStorage persistence — no backend required.

**Stack:** Vanilla HTML · CSS (custom dark theme, animations) · JavaScript (no frameworks)
**Built with:** Claude Code (AI-assisted development)

---

## Topics Covered

| Area | Language | Key Concepts |
|------|----------|--------------|
| C++ Fundamentals | C++ | Variables, types, I/O, control flow |
| Data Structures | C++ | Arrays (1D/2D), pointers, references |
| Functions | C++ | Scope, overloading, pass-by-reference |
| Recursion | C++ | Stack frames, base cases, tail recursion |
| Algorithms | C++ | Backtracking, greedy, combinatorial search |
| Operating Systems | C++ | Processes, IPC, multithreading, synchronization |
| Databases | SQL | DDL, DML, relational schema design, queries |

---

## About

- **School:** Queens College (CUNY), Flushing, NY
- **Major:** B.S. Computer Science
- **Contact:** 14leoalvarez@gmail.com
