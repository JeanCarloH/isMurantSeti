import { Component } from '@angular/core';
import { DnaCheckerComponent } from './components/dna-checker/dna-checker.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DnaCheckerComponent],
  template: '<app-dna-checker />'
})
export class AppComponent {}
