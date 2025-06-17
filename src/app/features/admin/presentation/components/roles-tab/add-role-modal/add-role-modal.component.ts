import { CommonModule } from '@angular/common';
import { Component, output } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ButtonComponent } from '@shared/components/button/button.component';
import { InputComponent } from '@shared/components/input/input.component';
import { CheckboxComponent } from '@shared/components/custom-checkbox/custom-checkbox.component';
import { LucideAngularModule, X } from 'lucide-angular';

@Component({
  selector: 'app-add-role-modal',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonComponent,
    InputComponent,
    CheckboxComponent,
    LucideAngularModule,
  ],
  templateUrl: './add-role-modal.component.html',
})
export class AddRoleModalComponent {
  closeModalEvent = output<void>();
  create = output<void>();

  public RoleName = new FormControl('');
  public RoleDescription = new FormControl('');
  public canViewRecordsPermission = new FormControl(false);
  public canDownloadRecordsPermission = new FormControl(false);
  public canManageSharing = new FormControl(false);
  public canCreateEmergencyContact = new FormControl(false);
  public canManagePatientPermission = new FormControl(false);
  public canMessageProviders = new FormControl(false);
  public canViewPatientsMedicalRecords = new FormControl(false);
  public canCreateNotes = new FormControl(false);
  public canUploadDocuments = new FormControl(false);
  public canMessagePatientsAndOtherProviders = new FormControl(false);
  public canExportData = new FormControl(false);

  public icons = { X };

  closeModal(): void {
    this.closeModalEvent.emit();
  }

  createRole(): void {
    this.create.emit();
  }

  resetFormControls(): void {
    this.RoleName.reset('');
    this.RoleDescription.reset('');
    this.canViewRecordsPermission.reset(false);
    this.canDownloadRecordsPermission.reset(false);
    this.canManageSharing.reset(false);
    this.canCreateEmergencyContact.reset(false);
    this.canManagePatientPermission.reset(false);
    this.canMessageProviders.reset(false);
    this.canViewPatientsMedicalRecords.reset(false);
    this.canCreateNotes.reset(false);
    this.canUploadDocuments.reset(false);
    this.canMessagePatientsAndOtherProviders.reset(false);
    this.canExportData.reset(false);
  }
}
