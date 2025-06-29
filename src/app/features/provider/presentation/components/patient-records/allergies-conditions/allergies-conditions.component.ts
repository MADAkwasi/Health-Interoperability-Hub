import { CommonModule, DOCUMENT } from '@angular/common';
import { Component, signal, effect, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  ListContainerComponent,
  ModalComponent,
  BadgeListComponent,
  InputComponent,
} from '@shared/components';
import { allergies, conditions } from '@shared/constants/user';
import { LucideAngularModule } from 'lucide-angular';
import { ItemType, ModalAction, AllegiesAndConditions } from '@shared/models';
import { checkFieldErrors } from '@shared/utils/helpers/errorHandlers';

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
export class AllergiesConditionsComponent implements OnInit {
  private document = inject(DOCUMENT);

  public allergies = allergies;
  public conditions = conditions;
  protected readonly checkFieldError = checkFieldErrors;
  public selectedBadge = signal<AllegiesAndConditions | null>(null);
  public selectedType = signal<ItemType | null>(null);
  public modalAction = signal<ModalAction | null>(null);
  public nameForm!: FormGroup;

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

  initializeFrom(): void {
    const name = this.selectedBadge()?.name ?? '';
    this.nameForm = new FormGroup({
      name: new FormControl(name, Validators.required),
    });
  }
  get nameControl(): FormControl {
    return this.nameForm.get('name') as FormControl;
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
    this.initializeFrom();
  }

  handleAddAction(action: ModalAction, event: Event, type: ItemType) {
    this.selectedType.set(type);
    this.modalAction.set(action);
    this.isModalOpen.set(true);
    return { action, event, type };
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

  add(item: AllegiesAndConditions) {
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

  ngOnInit(): void {
    this.initializeFrom();
  }
}
