import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { EMPTY } from 'rxjs';
import { catchError, filter, switchMap } from 'rxjs/operators';
import { MODEL_02_ASSETS } from '../../constants/assets/m02.constant';
import { MODEL_02_INFO } from '../../constants/copy/m02.constant';
import { APP_ROUTES, PREVIEW_QUERY_PARAM, PREVIEW_QUERY_VALUE, TOKEN_QUERY_PARAM } from '../../shared/constants/navigation/app-routes.constant';
import { M02HeroComponent } from '../../components/hero/m02-hero.component';
import { M02InvitationComponent } from '../../components/invitation/m02-invitation.component';
import { M02EventsComponent } from '../../components/events/m02-events.component';
import { M02TimelineComponent } from '../../components/timeline/m02-timeline.component';
import { M02PassesComponent } from '../../components/passes/m02-passes.component';
import { M02GiftsComponent } from '../../components/gifts/m02-gifts.component';
import { M02RsvpComponent } from '../../components/rsvp/m02-rsvp.component';
import { M02AdultsOnlyComponent } from '../../components/adults-only/m02-adults-only.component';
import { M02FooterComponent } from '../../components/footer/m02-footer.component';
import { ModalComponent } from '../../shared/components/common/modal/modal.component';
import { ConfirmationModalHostComponent } from '../../shared/components/confirmations/confirmation-modal-host.component';
import { ConfirmationGuideStore } from '../../shared/services/confirmation-guide.store';
import { ModalFlowService } from '../../shared/services/modal-flow.service';
import { InvitationStateService } from '../../shared/services/invitation-state.service';
import { InvitationInfoResponse, hasResponded } from '../../shared/interfaces/invitation.interface';
import { shouldShowExpiredInvitationPage } from '../../shared/utils/confirmation-deadline';

@Component({
  selector: 'app-m02-page',
  standalone: true,
  imports: [
    CommonModule,
    M02HeroComponent,
    M02InvitationComponent,
    M02EventsComponent,
    M02TimelineComponent,
    M02PassesComponent,
    M02GiftsComponent,
    M02RsvpComponent,
    M02AdultsOnlyComponent,
    M02FooterComponent,
    ModalComponent,
    ConfirmationModalHostComponent,
  ],
  templateUrl: './m02-page.component.html',
})
export class M02PageComponent implements OnInit {
  readonly assets = MODEL_02_ASSETS;
  readonly guide = MODEL_02_INFO.confirmationGuide;

  showConfirmationGuide = false;
  showConfirmationModal = false;

  private readonly destroyRef = inject(DestroyRef);
  private welcomeAccepted = false;
  private invitationLoadPending = false;
  private isPreviewMode = false;

  constructor(
    private modalFlowService: ModalFlowService,
    private invitationStateService: InvitationStateService,
    private confirmationGuideStore: ConfirmationGuideStore,
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.route.queryParams
      .pipe(
        switchMap((params) => {
          this.isPreviewMode = params[PREVIEW_QUERY_PARAM] === PREVIEW_QUERY_VALUE;
          const invitationToken = typeof params[TOKEN_QUERY_PARAM] === 'string' ? params[TOKEN_QUERY_PARAM] : undefined;

          if (!invitationToken) {
            this.invitationLoadPending = false;
            if (this.welcomeAccepted) {
              this.tryShowConfirmationGuide();
            }
            return EMPTY;
          }

          this.invitationLoadPending = true;
          return this.invitationStateService.load(invitationToken).pipe(
            catchError(() => {
              this.invitationLoadPending = false;
              if (this.welcomeAccepted) {
                this.tryShowConfirmationGuide();
              }
              return EMPTY;
            }),
          );
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe();

    this.modalFlowService.welcomeModalAccepted$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.welcomeAccepted = true;
        this.tryShowConfirmationGuide();
      });

    this.invitationStateService.invitationData$
      .pipe(
        filter((data): data is InvitationInfoResponse => data !== null),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((data) => this.handleInvitation(data));

    this.invitationStateService.error$
      .pipe(
        filter((error): error is string => !!error),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => {
        this.showConfirmationModal = false;
      });
  }

  openConfirmation(): void {
    this.dismissConfirmationGuide();
    this.openConfirmationFromSection();
  }

  openConfirmationFromSection(): void {
    const status = this.invitationStateService.getInvitationData()?.data.invitation.status;
    if (hasResponded(status) || this.invitationStateService.getError()) {
      return;
    }

    this.showConfirmationModal = true;
  }

  closeConfirmationModal(): void {
    this.showConfirmationModal = false;
  }

  closeGuide(): void {
    this.dismissConfirmationGuide();
  }

  private handleInvitation(data: InvitationInfoResponse): void {
    this.invitationLoadPending = false;

    const status = data.data.invitation.status;
    if (!this.isPreviewMode && shouldShowExpiredInvitationPage(status)) {
      void this.router.navigate([APP_ROUTES.expired], {
        queryParamsHandling: 'preserve',
        replaceUrl: true,
      });
      return;
    }

    if (hasResponded(status)) {
      this.dismissConfirmationGuide();
      return;
    }

    if (this.welcomeAccepted) {
      this.tryShowConfirmationGuide();
    }
  }

  private shouldShowConfirmationGuide(): boolean {
    if (this.confirmationGuideStore.hasBeenDismissed()) {
      return false;
    }

    const status = this.invitationStateService.getInvitationData()?.data.invitation.status;
    if (hasResponded(status)) {
      return false;
    }

    return !this.invitationLoadPending;
  }

  private tryShowConfirmationGuide(): void {
    if (this.shouldShowConfirmationGuide()) {
      this.showConfirmationGuide = true;
    }
  }

  private dismissConfirmationGuide(): void {
    this.showConfirmationGuide = false;
    this.confirmationGuideStore.markDismissed();
  }
}
