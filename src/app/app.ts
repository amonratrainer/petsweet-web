import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { WaitPanel } from '@shared/wait-panel/wait-panel';

@Component({
  imports: [
    RouterOutlet, 
    WaitPanel,
  ],
  selector: 'app-root',
  styles: [],
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('PetSweetWeb');
}
