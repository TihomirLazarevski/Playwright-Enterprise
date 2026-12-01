# Coverage matrix

| Area                                  | Test files                                           | Evidence           |
| ------------------------------------- | ---------------------------------------------------- | ------------------ |
| Catalog, search, cart, authentication | catalog.ui, extended.ui, professional.ui             | HTML, trace        |
| API contracts and consistency         | catalog.api, extended.api, professional.api          | JSON, JUnit        |
| Mobile layout and login               | catalog.mobile, extended.mobile, professional.mobile | HTML, screenshots  |
| Accessibility                         | catalog.ui, accessibility.ui                         | axe JSON           |
| Visual controls                       | visual.visual                                        | approved snapshots |
| Reporting quality gate                | scripts/summary.test.mjs                             | Node test output   |

Local discovery target: 64 browser/API cases (48 inherited + 16 new). Cross-browser CI repeats UI cases; do not count repeats as unique coverage. Some scenarios are parameterized variations. Runtime results must be recorded separately.
