import type {PredictionDetails} from './types.ts'

export default async (details: PredictionDetails) => {
    const [x, y, z] = details.coord
    const pdbIon = [
        'HETATM'.padEnd(6),
        ' 9999  ',
        'ZN'.padEnd(4),
        'ZN'.padEnd(4),
        'Z',
        '   1    ',
        String(x).padStart(8),
        String(y).padStart(8),
        String(z).padStart(8),
        '1.00'.padStart(6),
        '1.00'.padStart(6),
        ''.padEnd(10),
        'Zn'.padStart(2)
    ].join('')

    const url = `https://alphafold.ebi.ac.uk/files/AF-${details.uniprot}-F1-model_v6.pdb`
    const pdbRows = (await (await fetch(url)).text()).split('\n')
    const terIndex = pdbRows.findIndex(row => row.startsWith('TER'))
    pdbRows.splice(terIndex + 1, 0, pdbIon)
    return pdbRows.join('\n')
}