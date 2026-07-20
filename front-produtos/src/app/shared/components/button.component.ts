import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button 
      class="btn" 
      [ngClass]="'btn--' + variant"
      [type]="type"
      [disabled]="disabled || loading"
      (click)="onClick.emit($event)">
      <span *ngIf="loading" class="spinner"></span>
      <span *ngIf="!loading"><ng-content></ng-content></span>
      <span *ngIf="loading && loadingText" class="loading-text">{{ loadingText }}</span>
    </button>
  `,
  styles: [`
    .spinner {
      display: inline-block;
      width: 1rem;
      height: 1rem;
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-radius: 50%;
      border-top-color: #fff;
      animation: spin 1s ease-in-out infinite;
      margin-right: 0.5rem;
      vertical-align: middle;
    }
    .loading-text {
      vertical-align: middle;
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `]
})
export class ButtonComponent {
  @Input() variant: 'primary' | 'secondary' | 'ghost' | 'danger' | 'success' = 'primary';
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() disabled = false;
  @Input() loading = false;
  @Input() loadingText = '';
  
  @Output() onClick = new EventEmitter<Event>();
}
