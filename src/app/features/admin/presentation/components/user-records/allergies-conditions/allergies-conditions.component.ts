import { CommonModule } from '@angular/common';
import { Component, signal, effect, inject } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import {
  ListContainerComponent,
  ModalComponent,
  BadgeListComponent,
  InputComponent,
} from '@shared/components';
import { allergies, conditions } from '@shared/constants/user';
import { LucideAngularModule } from 'lucide-angular';
import { AllegiesAndConditions } from '@shared/models';
import { ItemType, ModalAction } from '@shared/models';
import { DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-allergies-conditions',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule,
    ReactiveFormsModule,
    ListContainerComponent,
    BadgeListComponent,
    ModalComponent,
    InputComponent,
  ],
  templateUrl: './allergies-conditions.component.html',
})
export class AllergiesConditionsComponent {
  private document = inject(DOCUMENT);

  public allergies = allergies;
  public conditions = conditions;

  public selectedBadge = signal<AllegiesAndConditions | null>(null);
  public selectedType = signal<ItemType | null>(null);
  public modalAction = signal<ModalAction | null>(null);

  public isModalOpen = signal(false);

  constructor() {
    effect(() => {
      if (this.selectedBadge()) {
        this.document.addEventListener('click', this.handleOutsideClick);
      } else {
        this.document.removeEventListener('click', this.handleOutsideClick);
      }
    });
  }

  onSelectBadge(badge: AllegiesAndConditions, type: ItemType) {
    const isSame = this.selectedBadge()?.id === badge.id;
    this.selectedBadge.set(isSame ? null : badge);
    this.selectedType.set(isSame ? null : type);
  }

  onAction(action: ModalAction, badge: AllegiesAndConditions, type: ItemType) {
    this.selectedBadge.set(badge);
    this.selectedType.set(type);
    this.modalAction.set(action);
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.selectedBadge.set(null);
    this.selectedType.set(null);
    this.modalAction.set(null);
    this.isModalOpen.set(false);
  }

  editAction(item: AllegiesAndConditions) {
    return item;
  }

  deleteAction(item: AllegiesAndConditions) {
    return item.id;
  }

  private handleOutsideClick = (event: MouseEvent) => {
    const clickedElement = event.target as HTMLElement;
    const isInsideMenu = clickedElement.closest('.relative') !== null;
    if (!isInsideMenu) {
      this.selectedBadge.set(null);
    }
  };
}
