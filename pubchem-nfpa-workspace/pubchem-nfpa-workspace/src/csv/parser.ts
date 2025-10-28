import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';

export function parseCSV(filePath: string): string[] {
    const absolutePath = path.resolve(filePath);
    const fileContent = fs.readFileSync(absolutePath, 'utf-8');
    const records = parse(fileContent, {
        columns: false,
        skip_empty_lines: true
    });

    return records.map(record => record[0]); // Assuming the chemical names are in the first column
}