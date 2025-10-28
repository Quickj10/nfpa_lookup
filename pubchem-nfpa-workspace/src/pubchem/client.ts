class PubChemClient {
    private baseUrl: string;

    constructor() {
        this.baseUrl = 'https://pubchem.ncbi.nlm.nih.gov/rest/pug';
    }

    async fetchNFPA(chemicalName: string): Promise<number | null> {
        const url = `${this.baseUrl}/compound/name/${encodeURIComponent(chemicalName)}/property/NFPA/JSON`;
        
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`Error fetching data for ${chemicalName}: ${response.statusText}`);
            }
            const data = await response.json();
            return data.PropertyTable.Properties[0]?.NFPA || null;
        } catch (error) {
            console.error(error);
            return null;
        }
    }
}

export default PubChemClient;