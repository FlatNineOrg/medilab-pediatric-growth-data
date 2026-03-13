import { readFileSync } from 'fs';
import { join } from 'path';

export interface CurveMetadata {
  reference: string;
  measurement: string;
  sex: 'male' | 'female';
  ageRange: { from: number; to: number; unit: string };
  measurementUnit: string;
  source: { name: string; year: number; title: string; url: string };
}

export interface LMSDataPoint {
  age: number;
  l: number;
  m: number;
  s: number;
}

export interface GrowthCurve {
  metadata: CurveMetadata;
  data: LMSDataPoint[];
}

export function loadCurve(reference: string, measurement: string, sex: 'male' | 'female'): GrowthCurve {
  const sexFile = sex === 'male' ? 'boys' : 'girls';
  const filePath = join(__dirname, '..', 'data', reference.replace('-2006', '').replace('-2000', ''), measurement, `${sexFile}.json`);
  return JSON.parse(readFileSync(filePath, 'utf-8'));
}

export function listAvailableCurves(): string[] {
  // Returns list of available reference/measurement/sex combinations
  return [
    'who-2006/weight-for-age/male',
    'who-2006/weight-for-age/female',
    'who-2006/length-for-age/male',
    'who-2006/length-for-age/female',
    'who-2006/head-circumference-for-age/male',
    'who-2006/head-circumference-for-age/female',
  ];
}
