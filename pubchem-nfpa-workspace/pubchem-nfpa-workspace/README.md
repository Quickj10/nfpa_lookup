# PubChem NFPA Workspace

This project connects to the PubChem API to retrieve NFPA (National Fire Protection Association) numbers for a list of chemical names provided in a CSV file. The application processes the input data, fetches the relevant NFPA numbers, and outputs the results to a new CSV file.

## Project Structure

```
pubchem-nfpa-workspace
├── src
│   ├── index.ts               # Entry point of the application
│   ├── pubchem
│   │   ├── client.ts          # Handles API requests to the PubChem API
│   │   └── nfpa.ts            # Retrieves NFPA numbers using the PubChemClient
│   ├── csv
│   │   └── parser.ts          # Parses the input CSV file
│   ├── types
│   │   └── index.ts           # Defines data structures for chemicals and NFPA data
│   └── utils
│       └── rateLimiter.ts     # Implements rate limiting for API requests
├── data
│   ├── input
│   │   └── chemicals.csv      # Input file with chemical names
│   └── output
│       └── chemicals_with_nfpa.csv # Output file with NFPA numbers
├── tests
│   └── pubchem.test.ts        # Unit tests for the API client and NFPA retrieval
├── .devcontainer
│   ├── devcontainer.json       # Configuration for the development container
│   └── Dockerfile              # Docker image definition for the development environment
├── package.json                # npm configuration file
├── tsconfig.json              # TypeScript configuration file
├── .gitignore                  # Git ignore file
└── README.md                   # Project documentation
```

## Setup Instructions

1. **Clone the Repository**
   ```bash
   git clone <repository-url>
   cd pubchem-nfpa-workspace
   ```

2. **Install Dependencies**
   Ensure you have Node.js and npm installed. Then run:
   ```bash
   npm install
   ```

3. **Prepare Input Data**
   Place your CSV file containing chemical names in the `data/input` directory. The file should be named `chemicals.csv`.

4. **Run the Application**
   Execute the following command to start the application:
   ```bash
   npm start
   ```

5. **Output Data**
   After processing, the results will be saved in `data/output/chemicals_with_nfpa.csv`.

## Usage Example

To use the application, simply ensure your `chemicals.csv` file is formatted correctly with one chemical name per line. The application will handle the rest, fetching NFPA numbers and saving them alongside the chemical names in the output CSV file.

## Testing

Run the tests using:
```bash
npm test
```

This will execute the unit tests defined in `tests/pubchem.test.ts` to ensure the functionality of the API client and NFPA retrieval logic.

## License

This project is licensed under the MIT License.