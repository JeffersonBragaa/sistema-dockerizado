import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-feedback',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="feedback" [ngClass]="'feedback--' + type" *ngIf="message">
      {{ message }}
    </div>
  `
})
export class FeedbackComponent {
  @Input() message: string | null = null;
  @Input() type: 'erro' | 'sucesso' | 'info' = 'info';
}
