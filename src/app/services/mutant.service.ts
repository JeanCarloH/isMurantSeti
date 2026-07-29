import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class MutantService {

  isMutant(dna: string[]): boolean {
    const n = dna.length;
    let sequences = 0;

    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        const letter = dna[i][j];

        if (j + 3 < n &&
          dna[i][j + 1] === letter &&
          dna[i][j + 2] === letter &&
          dna[i][j + 3] === letter) {
          sequences++;
        }

        if (i + 3 < n &&
          dna[i + 1][j] === letter &&
          dna[i + 2][j] === letter &&
          dna[i + 3][j] === letter) {
          sequences++;
        }

        if (i + 3 < n && j + 3 < n &&
          dna[i + 1][j + 1] === letter &&
          dna[i + 2][j + 2] === letter &&
          dna[i + 3][j + 3] === letter) {
          sequences++;
        }

        if (sequences > 1) {
          return true;
        }
      }
    }

    return false;
  }
}
