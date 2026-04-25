# SWE-Bench Context Repo

This repository is a small SWE-Bench-style target for the moonshot live demo.
It contains one real checkout pricing bug, a focused test suite, and several noisy
files that should not be sent to a coding model for this task.

## Task

Fix checkout totals so discounts are applied before tax.

Expected behavior:

```txt
subtotal: 100
discount: 20
taxRate: 0.10
total: 88
```

Current buggy behavior returns `90`, because tax is applied before the discount.

## Commands

```bash
npm test
```

The test fails on `main` by design. A live repair agent should update
`src/checkout/pricing.js`, then rerun the test.
