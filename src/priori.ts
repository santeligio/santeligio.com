/**
 * The Priori of the Compagnia, oldest first, from the register that starts in
 * 1913 (photographed in 2019), then from the yearly registers in the news.
 * Names follow the register: surname first, with spellings made uniform.
 *
 * To add a year, append `[year, name]`. The link to that year's register
 * appears by itself once src/content/news/soci-<year>.md exists.
 */
type Entry = [year: number, name: string | null, deduced?: 'deduced'];

// null: the Priore is known but has not consented to being named. Do not put
// the name here either: this repository is public.
// 'deduced': the page does not mark the Priore. The name comes from the order
// of the members, who take turns: the Priore is first, last year's is at the end.
const ENTRIES: Entry[] = [
  [1913, 'Risso Nicolao'],
  [1914, 'Macario Sebastiano'],
  [1919, 'Macario Antonio'],
  [1920, 'Risso Stefano'],
  [1924, 'Macario Giuseppe'],
  [1925, 'Risso Nicola'],
  [1926, 'Risso Francesco'],
  [1927, 'Carletto Stefano'],
  [1928, 'Macario Giovanni Battista'],
  [1929, 'Berutti Francesco'],
  [1930, 'Giordano Umberto'],
  [1931, 'Giordano Umberto'],
  [1932, 'Bertaina Severino', 'deduced'],
  [1933, 'Berutti Andrea'],
  [1934, 'Macario Carlo'],
  [1935, 'Macario Giovanni'],
  [1936, 'Macario Giovanni Battista'],
  [1937, 'Macario Giuseppe'],
  [1938, 'Risso Giovanni'],
  [1939, 'Berutti Francesco'],
  [1942, 'Macario Carlo'],
  [1945, 'Cordero Lorenzo'],
  [1946, 'Macario Battista'],
  [1947, 'Macario Macario'],
  [1948, 'Macario Giuseppe'],
  [1949, 'Macario Aldo'],
  [1950, 'Berutti Francesco'],
  [1951, 'Berutti Andrea', 'deduced'],
  [1952, 'Bertaina Giovanni'],
  [1953, 'Bassignano Sebastiano'],
  [1954, 'Macario Carlo'],
  [1955, 'Cordero Lorenzo'],
  [1956, 'Macario Giovanni Battista'],
  [1957, 'Macario Macario'],
  [1958, 'Macario Macario', 'deduced'],
  [1959, 'Macario Elio', 'deduced'],
  [1960, 'Berutti Francesco', 'deduced'],
  [1961, 'Berutti Stefano', 'deduced'],
  [1962, 'Macario Giovanni', 'deduced'],
  [1973, 'Macario Aldo'],
  [1974, 'Vallauri Francesca'],
  [1975, 'Bassignano Sebastiano'],
  [1976, 'Macario Carlo'],
  [1977, 'Macario Franco'],
  [1978, 'Macario Livio'],
  [1979, 'Berutti Stefano'],
  [1980, 'Macario (eredi Carin)'],
  [1981, 'Cordero Lorenzo'],
  [1982, 'Risso Giovanni'],
  [1983, 'Pettavino Sebastiano'],
  [1984, 'Macario Aldo'],
  [1985, 'Vallauri Francesca'],
  [1986, 'Bassignano Sebastiano'],
  [1987, 'Macario Carlo'],
  [1988, 'Macario Franco'],
  [1989, 'Macario Livio'],
  [1990, 'Berutti Stefano'],
  [1991, 'Macario Loris'],
  [1992, 'Risso Francesco', 'deduced'],
  [1993, 'Pettavino Sebastiano', 'deduced'],
  [1994, 'Vallauri Francesca'],
  [1995, 'Vallauri Francesca'],
  [1996, 'Bassignano Sebastiano'],
  [1997, 'Macario Carlo'],
  [1998, 'Macario Franco'],
  [1999, 'Macario Livio'],
  [2000, 'Berutti Stefano'],
  [2001, 'Macario Loris'],
  [2002, 'Risso Francesco'],
  [2003, 'Pettavino Piero'],
  [2004, 'Macario Gianpaolo', 'deduced'],
  [2005, 'Vallauri Francesca'],
  [2006, null],
  [2007, 'Macario Antonio'],
  [2008, 'Macario Livio'],
  [2009, 'Macario Fulvio'],
  [2010, 'Macario Loris'],
  [2011, 'Risso Francesco'],
  [2012, 'Pettavino Piero'],
  [2013, 'Macario Gianpaolo'],
  [2014, 'Vallauri Francesca'],
  [2015, null],
  [2016, 'Macario Gianmarco'],
  [2017, 'Macario Livio'],
  [2018, 'Macario Fulvio'],
  [2019, 'Macario Giovanni'],
  [2020, 'Macario Loris'],
  [2021, 'Risso Francesco'],
  [2022, 'Pettavino Paolo'],
  [2023, 'Macario Gianpaolo'],
  [2024, 'Bertaina Mario'],
  [2025, 'Macario Gianmarco'],
  [2026, 'Macario Livio'],
];

export type PrioriRow =
  | { kind: 'priore'; year: number; name: string | null; deduced: boolean }
  | { kind: 'gap'; from: number; to: number };

/** The list as shown on the page, with a row for each run of missing years. */
export const PRIORI: PrioriRow[] = ENTRIES.flatMap(
  ([year, name, deduced], i): PrioriRow[] => {
    const next = ENTRIES[i + 1]?.[0] ?? year + 1;
    const row: PrioriRow = {
      kind: 'priore',
      year,
      name,
      deduced: deduced === 'deduced',
    };
    return next > year + 1
      ? [row, { kind: 'gap', from: year + 1, to: next - 1 }]
      : [row];
  },
);
