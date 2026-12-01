# Release acceptance checklist

- [ ] Install dependencies and commit generated package-lock.json.
- [ ] Run npm run validate and npm audit.
- [ ] Run npm run test:functional; inspect every failure and trace.
- [ ] Run npm run test:stability; investigate intermittent failures.
- [ ] Run npm run test:a11y; keep known issue visible.
- [ ] Generate and manually approve visual baselines on the target platform.
- [ ] Run visual comparisons without updating baselines.
- [ ] Verify CI artifacts and cross-browser results.
- [ ] Record environment, date, scope and actual outcomes before release.

Full payment completion, authenticated checkout and production deployment are out of scope. No real payment or customer data is required. Obtain authorization before changing targets.
