# Contributing to pediatric-growth-data

Thank you for your interest in contributing to this project! Growth reference data is critical for pediatric healthcare software, and community contributions help ensure accuracy and completeness.

## How to Contribute

### Adding New Growth References

1. **Fork the repository** and create a new branch for your addition.

2. **Prepare the data** in the required JSON format. Each data file must conform to the schema defined in `schemas/curve.schema.json`.

3. **Place the data file** in the appropriate directory:
   - `data/{reference}/{measurement}/boys.json` for male data
   - `data/{reference}/{measurement}/girls.json` for female data

4. **Include a source citation** in the metadata of each JSON file, with the full reference to the original published paper.

5. **Submit a pull request** with a clear description of the data being added.

### Data Format Requirements

All data files must:

- Follow the JSON schema in `schemas/curve.schema.json`
- Use the LMS (Lambda-Mu-Sigma) parameterization
- Include complete metadata with:
  - `reference`: Identifier for the growth reference (e.g., "who-2006", "cdc-2000")
  - `measurement`: Type of measurement (e.g., "weight-for-age", "length-for-age")
  - `sex`: Either "male" or "female"
  - `ageRange`: The age range covered, with `from`, `to`, and `unit`
  - `measurementUnit`: Unit of the measurement (e.g., "kg", "cm")
  - `source`: Full citation information including name, year, title, and URL

### Verification Requirements

Before submitting data, please ensure:

- [ ] Data values have been verified against the original published tables or supplementary materials
- [ ] LMS values match the source publication exactly (no rounding beyond what the source provides)
- [ ] Age values are in the correct unit (days, weeks, or months) as specified in the metadata
- [ ] The JSON file validates against `schemas/curve.schema.json`
- [ ] The source paper citation is complete and accurate
- [ ] A corresponding entry exists in `SOURCES.md`

### Reporting Errors

If you find an error in existing data:

1. **Open an issue** describing the discrepancy
2. **Reference the original source** with the correct values
3. If possible, **submit a PR** with the correction

### Code Contributions

For changes to the TypeScript source code in `src/`:

1. Ensure your code compiles without errors
2. Follow the existing code style
3. Add or update types as needed
4. Test your changes

## Pull Request Process

1. Ensure your data files validate against the schema
2. Update `SOURCES.md` if adding a new reference
3. Update the README.md if adding a new reference category
4. Update `src/index.ts` to include new curves in `listAvailableCurves()` if applicable
5. Describe in the PR what data you're adding and the source publication

## Code of Conduct

Please be respectful and constructive in all interactions. This project deals with medical data, so accuracy and careful review are paramount.

## Questions?

If you have questions about contributing, please open an issue with the "question" label.
