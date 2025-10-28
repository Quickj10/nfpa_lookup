import { PubChemClient } from '../src/pubchem/client';
import { getNFPA } from '../src/pubchem/nfpa';

describe('PubChem API Client', () => {
    let client: PubChemClient;

    beforeAll(() => {
        client = new PubChemClient();
    });

    it('should fetch NFPA number for a valid chemical name', async () => {
        const chemicalName = 'Acetone';
        const nfpaData = await getNFPA(chemicalName);
        expect(nfpaData).toHaveProperty('nfpaNumber');
        expect(nfpaData.nfpaNumber).toBeDefined();
    });

    it('should return null for an invalid chemical name', async () => {
        const chemicalName = 'InvalidChemicalName';
        const nfpaData = await getNFPA(chemicalName);
        expect(nfpaData).toBeNull();
    });
});