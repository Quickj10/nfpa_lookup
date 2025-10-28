import fs from 'fs';
import path from 'path';
import { parseCSV } from './csv/parser';
import { PubChemClient } from './pubchem/client';
import { getNFPA } from './pubchem/nfpa';

const inputFilePath = path.join(__dirname, '../data/input/chemicals.csv');
const outputFilePath = path.join(__dirname, '../data/output/chemicals_with_nfpa.csv');

async function main() {
    try {
        const chemicalNames = await parseCSV(inputFilePath);
        const pubChemClient = new PubChemClient();
        const nfpaData = [];

        for (const name of chemicalNames) {
            const nfpaNumber = await getNFPA(name, pubChemClient);
            nfpaData.push({ name, nfpaNumber });
        }

        fs.writeFileSync(outputFilePath, JSON.stringify(nfpaData, null, 2));
        console.log('NFPA data has been written to', outputFilePath);
    } catch (error) {
        console.error('Error processing the CSV file:', error);
    }
}

main();