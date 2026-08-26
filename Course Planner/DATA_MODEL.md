# Data model

The proposed schema is implemented in `prisma/schema.prisma`. PostgreSQL is the authoritative store; Prisma supplies migrations and type-safe repository access.

## Design goals

- Preserve catalog-year history instead of overwriting academic rules.
- Represent prerequisite and degree logic as queryable expression trees.
- Keep student claims separate from official catalog facts.
- Attach important facts to official sources and verification timestamps.
- Support UCSC quarter credits, alternative sequences, grade policies, course-count rules, exclusions, and lecture/lab combinations.

## Major aggregates

### Identity and student state

`User`, `Account`, `Session`, and `VerificationToken` support session-based authentication. `StudentProfile` selects one university, catalog, degree program, and expected graduation term. `StudentCourse` stores individual attempts so repeats and failed attempts are not erased.

### Catalog and programs

`University` owns `Catalog`, `AcademicUnit`, `Course`, and `AcademicTerm` records. A `DegreeProgram` belongs to one catalog year. This makes the 2026–2027 Computer Science B.S. distinct from later revisions even when the display name is unchanged.

`Course` is stable identity (`CSE 101`). `CourseCatalogVersion` stores the title, description, credits, level, active status, and grading notes for a specific catalog.

### Source provenance

`SourceDocument` records URL, source type, content hash, verification state, and timestamps. `SourceCitation` connects a precise source location to a course version, program, requirement, prerequisite, or offering.

`ImportJob` and `ImportRecord` retain validated input and per-record outcomes. This supports reproducible imports, partial failure reporting, and admin review without treating scraper output as automatically trusted.

## Prerequisite expressions

`CoursePrerequisite` owns a tree of `PrerequisiteNode` rows. One node with no parent is the root. Interior nodes use `ALL_OF` or `ANY_OF`; leaves reference courses or typed non-course conditions.

Example:

```text
ALL_OF
├─ COURSE(CSE 101, minimum grade C)
└─ ANY_OF
   ├─ COURSE(MATH 21)
   └─ COURSE(AM 10)
```

The raw catalog text is retained for audit, but evaluation uses only the structured tree. A leaf can explicitly allow concurrency; there is no blanket assumption that planned coursework satisfies a prerequisite.

## Degree requirements

`RequirementGroup` provides ordered and nestable sections such as lower division, upper division, disciplinary communication, and comprehensive requirement.

Each `Requirement` owns a `RequirementNode` expression tree. Nodes support:

- a single required course;
- all courses in a branch;
- any branch;
- `N_OF` a set of options;
- a credit amount from a course set; and
- non-course requirements such as a policy acknowledgement or exam.

`CourseSet` combines explicit membership with structured range rules. For example, UCSC's Computer Science B.S. elective pool can represent eligible CSE number ranges, explicit non-CSE electives, and explicit exclusions without embedding the rule in React code.

`RequirementConstraint` expresses cross-cutting rules such as:

- at least one elective from the CSE set;
- at most two electives from the mathematics/statistics/applied mathematics set;
- minimum grade or credit thresholds;
- mutually exclusive choices; and
- no double counting.

Physics lecture pairs and lecture/lab combinations are represented as nested branches with `fulfillmentCount`, so multiple transcript rows may fulfill one course-count unit.

## Offerings and schedules

`AcademicTerm` represents a UCSC quarter. `CourseOffering` states that a course is known for a term; `CourseSection` stores section-level capacity and modality; `SectionMeeting` normalizes each weekday/time interval for deterministic conflict checks.

Times are stored as minutes after local midnight and interpreted in the university timezone. This avoids invented dates for recurring meetings while keeping overlap calculation simple.

`SemesterPlan` and `PlannedCourse` are student-owned plans. A plan can exist before an official schedule is published, while an optional section link enables time-conflict validation once verified sections exist.

## AI audit data

`AssistantConversation`, `AssistantMessage`, `AssistantToolCall`, and `AssistantCitation` preserve the minimum information required to explain how an answer was produced. Tool inputs and outputs are structured JSON. Retention and deletion controls will be added with the AI phase.

## Application-enforced invariants

Prisma cannot express every cross-row invariant. Transactions and Zod validators must enforce:

1. A student profile's university, catalog, and degree program agree.
2. Every prerequisite and requirement has exactly one root node.
3. Leaf-node fields match their node type; group nodes do not reference courses.
4. A citation targets exactly one academic entity.
5. A course set and its courses belong to the same university and catalog context.
6. Section meeting `startMinute` is less than `endMinute` and both are within a day.
7. Completed credits and grades are consistent with status and grade basis.
8. Published catalog records are changed through a new import/review operation.
9. A course is not allocated twice unless the relevant requirement permits reuse.
10. Unknown or unverified offerings never become confirmed recommendations.

## Index strategy

The schema indexes catalog/status lookups, normalized course code identity, department and level filtering, requirement ordering, tree traversal, student status queries, term offerings, and section meeting intervals. PostgreSQL full-text or trigram search can be added after real query measurements; the MVP begins with indexed deterministic filters and normalized search terms.

## Deliberate deferrals

- Transfer articulation and AP/IB equivalencies need their own verified source model.
- Multiple majors/minors need allocation policies across programs.
- Petitions and substitutions need advisor-approved evidence and effective dates.
- Historical offering prediction must be labeled probabilistic and kept separate from verified future offerings.

These are not encoded as fake placeholder facts in the MVP.
