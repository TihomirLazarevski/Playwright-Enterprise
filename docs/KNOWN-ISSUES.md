# Known issues

## A11Y-BUG-001 — Invalid list structure

Open; axe impact serious. Observed in v1 public catalog audit: three `ul` elements contain direct `fieldset` children. Targets: `.checkbox:nth-child(2) > ul`, `.checkbox:nth-child(3) > ul`, `.checkbox:nth-child(4) > ul`. Expected valid semantic list structure. Potential assistive technology impact requires manual confirmation. Reproduce with `npm run test:a11y`. The assertion remains active. Reference: https://dequeuniversity.com/rules/axe/4.10/list
