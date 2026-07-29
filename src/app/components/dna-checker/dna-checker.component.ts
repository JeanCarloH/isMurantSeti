import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MutantService } from '../../services/mutant.service';

@Component({
  selector: 'app-dna-checker',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dna-checker.component.html',
  styleUrl: './dna-checker.component.scss'
})
export class DnaCheckerComponent {
  dnaInput = '';
  result: boolean | null = null;
  error = '';

  private readonly mutantService = inject(MutantService);

  checkDna(): void {
    this.error = '';
    this.result = null;

    const dna = this.dnaInput
      .trim()
      .toUpperCase()
      .split('\n')
      .map(row => row.trim())
      .filter(row => row.length > 0);

    if (dna.length < 4) {
      this.error = 'Ingresa al menos 4 filas de ADN.';
      return;
    }

    const n = dna.length;
    const valid = dna.every(row => row.length === n && /^[ATCG]+$/.test(row));

    if (!valid) {
      this.error = `Cada fila debe tener ${n} caracteres y solo letras A, T, C, G.`;
      return;
    }

    this.result = this.mutantService.isMutant(dna);
  }

  reset(): void {
    this.dnaInput = '';
    this.result = null;
    this.error = '';
  }

  loadExample(): void {
    this.dnaInput = 'ATGCGA\nCAGTGC\nTTATGT\nAGAAGG\nCCCCTA\nTCACTG';
    this.result = null;
    this.error = '';
  }
}
