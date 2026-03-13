# pediatric-growth-data

Standardized, machine-readable pediatric growth curve reference data (LMS tables) for use in medical software.

This package provides growth chart data from published medical literature and WHO/CDC public datasets in a consistent JSON format, making it easy to integrate pediatric growth calculations into your applications.

## What's Included

| Reference | Age Range | Status |
|-----------|-----------|--------|
| **WHO 2006** | 0-5 years | Available (0-24 months) |
| **CDC 2000** | 2-20 years | Planned |
| **Fenton 2025** | Preterm (22-50 weeks GA) | Planned |
| **Intergrowth-21st** | Preterm/Newborn | Planned |
| **Down syndrome** | 0-20 years | Planned |
| **Turner syndrome** | 0-18 years | Planned |
| **Prader-Willi syndrome** | 0-18 years | Planned |
| **Noonan syndrome** | 0-18 years | Planned |
| **Achondroplasia** | 0-18 years | Planned |
| **Williams syndrome** | 0-18 years | Planned |

### Available Measurements (WHO 2006)

- Weight-for-age (boys & girls, 0-24 months)
- Length-for-age (boys & girls, 0-24 months)
- Head circumference-for-age (boys & girls, 0-24 months)

## Data Format

All data files use a consistent JSON format based on the LMS (Lambda-Mu-Sigma) method:

```json
{
  "metadata": {
    "reference": "who-2006",
    "measurement": "weight-for-age",
    "sex": "male",
    "ageRange": { "from": 0, "to": 24, "unit": "months" },
    "measurementUnit": "kg",
    "source": {
      "name": "WHO Multicentre Growth Reference Study Group",
      "year": 2006,
      "title": "WHO Child Growth Standards",
      "url": "https://www.who.int/tools/child-growth-standards/standards"
    }
  },
  "data": [
    { "age": 0, "l": 0.3487, "m": 3.3464, "s": 0.14602 },
    { "age": 1, "l": 0.2297, "m": 4.4709, "s": 0.13395 }
  ]
}
```

Each data point contains:
- **age** - Age value (in the unit specified by `metadata.ageRange.unit`)
- **l** (Lambda) - Box-Cox power for the distribution
- **m** (Mu) - Median value
- **s** (Sigma) - Coefficient of variation

These LMS values allow calculation of any desired percentile or z-score using the standard LMS formula.

## Installation

```bash
npm install pediatric-growth-data
```

## Usage

```typescript
import { loadCurve, listAvailableCurves } from 'pediatric-growth-data';

// List all available curves
const curves = listAvailableCurves();
console.log(curves);

// Load a specific curve
const boyWeight = loadCurve('who-2006', 'weight-for-age', 'male');

// Access metadata
console.log(boyWeight.metadata.reference); // "who-2006"
console.log(boyWeight.metadata.measurementUnit); // "kg"

// Access LMS data points
boyWeight.data.forEach(point => {
  console.log(`Age ${point.age} months: median = ${point.m} kg`);
});
```

### Direct JSON Access

You can also import the JSON files directly:

```typescript
import boysWeight from 'pediatric-growth-data/data/who/weight-for-age/boys.json';
```

## Schema Validation

A JSON Schema is provided at `schemas/curve.schema.json` for validating data files. All data files in this package conform to this schema.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on adding new growth references or correcting existing data.

## Data Sources

See [SOURCES.md](SOURCES.md) for complete citations and links to the original published data.

## Disclaimer

This data is provided for software development and research purposes. While the data is sourced from published medical references and has been carefully transcribed, it should **not** be used for direct clinical decision-making without independent verification against the original published sources. The maintainers of this package are not responsible for clinical decisions made using this data.

Always verify growth calculations against the original reference publications before using them in clinical applications.

## License

[MIT](LICENSE)
