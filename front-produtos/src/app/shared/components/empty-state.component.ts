import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from './button.component';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [CommonModule, ButtonComponent],
  template: `
    <div class="empty-state">
      <span class="empty-state__icon">{{ icon }}</span>
      <h3 class="empty-state__title">{{ title }}</h3>
      <p class="empty-state__text">{{ text }}</p>
      <app-button 
        *ngIf="actionLabel" 
        variant="primary" 
        (onClick)="onAction.emit()">
        {{ actionLabel }}
      </app-button>
    </div>
  `
})
export class EmptyStateComponent {
  @Input() icon = '📦';
  @Input() title = 'Nenhum item encontrado';
  @Input() text = '';
  @Input() actionLabel = '';
  
  @Output() onAction = new EventEmitter<void>();
}
