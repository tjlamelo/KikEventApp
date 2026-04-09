import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { finalize } from 'rxjs';
import { IonContent, IonIcon, IonSpinner } from '@ionic/angular/standalone';
import { BottomNavComponent } from '../../shared/components/bottom-nav/bottom-nav.component';
import { AppTopHeaderComponent } from '../../shared/components/app-top-header/app-top-header.component';
import { OrganizerVerificationPayload, UserService } from '../../core/services/user.service';
import { 
  ribbonOutline, 
  time, 
  checkmarkDone, 
  closeCircle, 
  cloudUploadOutline, 
  arrowForward, 
  business, 
  person, 
  linkOutline, 
  documentTextOutline, 
  chevronForwardOutline 
} from 'ionicons/icons';
import { addIcons } from 'ionicons';
@Component({
  selector: 'app-organizer-requests',
  standalone: true,
  templateUrl: './organizer-requests.page.html',
  styleUrls: ['./organizer-requests.page.scss'],
  imports: [IonSpinner, IonIcon, IonContent, CommonModule, FormsModule, BottomNavComponent, AppTopHeaderComponent]
})
export class OrganizerRequestsPage implements OnInit {
  organizerType: 'INDIVIDUAL' | 'COMPANY' = 'INDIVIDUAL';
  organizerDisplayName = '';
  organizerBiography = '';
  organizerWebsiteUrl = '';
  organizerDocumentType = '';
  organizerFileUrl = '';
  organizerDocumentNumber = '';

  companyLegalName = '';
  companyRegistrationNumber = '';
  companyTaxIdentificationNumber = '';
  companyHeadOfficeAddress = '';
  companyContactEmail = '';
  companyPhoneNumber = '';
  companyLegalRepresentativeName = '';

  requests: any[] = [];
  organizerStatus: string | null = null;
  organizerRejectionReason: string | null = null;

  isLoading = false;
  isSubmitting = false;
  message = '';
  error = '';

  constructor(private readonly userService: UserService) {


addIcons({ 
  ribbonOutline, 
  time, 
  checkmarkDone, 
  closeCircle, 
  cloudUploadOutline, 
  arrowForward, 
  business, 
  person, 
  linkOutline, 
  documentTextOutline, 
  chevronForwardOutline 
});

  }

  ngOnInit(): void {
    this.loadRequests();
  }

  get canSubmitNewRequest(): boolean {
    return this.organizerStatus == null || this.organizerStatus === 'REJECTED';
  }

  loadRequests(forceRefresh = false): void {
    this.isLoading = true;
    this.error = '';
    this.userService
      .getMyOrganizerRequest(forceRefresh)
      .pipe(finalize(() => (this.isLoading = false)))
      .subscribe({
        next: (res) => {
          const data = res.data ?? {};
          const document = data.document ?? {};
          this.requests = Array.isArray(data.requests) ? data.requests : [];
          this.organizerStatus = document.status ?? null;
          this.organizerRejectionReason = document.rejectionReason ?? null;
        },
        error: (err: HttpErrorResponse) => {
          this.error = err?.error?.message || 'Impossible de charger vos demandes.';
        }
      });
  }

  onSubmitOrganizerRequest(form: NgForm): void {
    if (!this.canSubmitNewRequest) {
      this.error = 'Vous avez deja une demande en cours. Veuillez attendre la reponse.';
      return;
    }
    if (form.invalid || this.isSubmitting) {
      return;
    }
    if (this.organizerType === 'COMPANY' && (!this.companyLegalName.trim() || !this.companyRegistrationNumber.trim())) {
      this.error = 'Pour COMPANY, legalName et registrationNumber sont obligatoires.';
      return;
    }

    this.isSubmitting = true;
    this.message = '';
    this.error = '';

    const payload: OrganizerVerificationPayload = {
      type: this.organizerType,
      displayName: this.organizerDisplayName.trim(),
      biography: this.organizerBiography.trim() || undefined,
      websiteUrl: this.organizerWebsiteUrl.trim() || undefined,
      documentType: this.organizerDocumentType.trim(),
      fileUrl: this.organizerFileUrl.trim(),
      documentNumber: this.organizerDocumentNumber.trim() || undefined
    };

    if (this.organizerType === 'COMPANY') {
      payload.companyDetails = {
        legalName: this.companyLegalName.trim(),
        registrationNumber: this.companyRegistrationNumber.trim(),
        taxIdentificationNumber: this.companyTaxIdentificationNumber.trim() || undefined,
        headOfficeAddress: this.companyHeadOfficeAddress.trim() || undefined,
        contactEmail: this.companyContactEmail.trim() || undefined,
        phoneNumber: this.companyPhoneNumber.trim() || undefined,
        legalRepresentativeName: this.companyLegalRepresentativeName.trim() || undefined
      };
    }

    this.userService
      .submitOrganizerRequest(payload)
      .pipe(finalize(() => (this.isSubmitting = false)))
      .subscribe({
        next: (res) => {
          this.message = res.message || 'Demande soumise avec succes.';
          this.userService.clearOrganizerRequestCache();
          this.loadRequests(true);
        },
        error: (err: HttpErrorResponse) => {
          this.error = err?.error?.message || 'Echec de soumission de la demande.';
          this.loadRequests(true);
        }
      });
  }
}
