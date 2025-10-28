import { PubChemClient } from './client';
import { NFPAData } from '../types';

export async function getNFPA(chemicalName: string): Promise<NFPAData | null> {
    const client = new PubChemClient();
    try {
        const response = await client.fetchData(chemicalName);
        if (response && response.NFPA) {
            return { chemicalName, nfpa: response.NFPA };
        }
    } catch (error) {
        console.error(`Error fetching NFPA for ${chemicalName}:`, error);
    }
    return null;
}