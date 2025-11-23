export interface Berita {
    id: String;
    name: String;
    tanggal: String;
    isi: String;
}

export const beritaList: Berita[] = [
    {
        id: '1',
        name: 'Berita Pertama',
        tanggal: '2024-06-01',
        isi: 'Ini adalah isi dari berita pertama.'
    }
]