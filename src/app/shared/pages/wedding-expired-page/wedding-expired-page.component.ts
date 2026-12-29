import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs/operators';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import FavouriteIcon from '@hugeicons/core-free-icons/FavouriteIcon';
import { ExpiredBannerComponent } from '../../components/expired-banner/expired-banner.component';
import { InvitationCardComponent } from '../../components/invitation-card/invitation-card.component';
import { APP_ROUTES, INVITATION_PREVIEW_PATH, TOKEN_QUERY_PARAM } from '../../constants/navigation/app-routes.constant';
import { EXPIRED_INVITATION_COPY } from '../../constants/copy/expired-invitation.constant';
import { WEDDING_INFO } from '../../constants/identity/wedding.constant';
import { InvitationStateService } from '../../services/invitation-state.service';
import { InvitationInfoResponse } from '../../interfaces/invitation.interface';
import { shouldShowExpiredInvitationPage } from '../../utils/confirmation-deadline';

@Component({
  selector: 'app-wedding-expired-page',
  standalone: true,
  imports: [CommonModule, HugeiconsIconComponent, ExpiredBannerComponent, InvitationCardComponent],
  templateUrl: './wedding-expired-page.component.html',
  styleUrl: './wedding-expired-page.component.css',
})
export class WeddingExpiredPageComponent implements OnInit {
  readonly copy = EXPIRED_INVITATION_COPY;
  readonly heartIcon = FavouriteIcon;
  readonly coupleName = WEDDING_INFO.couple.fullName;
  readonly deadline = WEDDING_INFO.confirmation.deadlineLabel;
  readonly inviteeName$ = inject(InvitationStateService).hostName$.pipe(
    map((name) => name?.split(' ')[0] || EXPIRED_INVITATION_COPY.fallbackName),
  );

  invitationUrl = '';

  private readonly destroyRef = inject(DestroyRef);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private invitationStateService: InvitationStateService,
  ) {}

  ngOnInit(): void {
    this.invitationStateService.invitationData$
      .pipe(
        filter((data): data is InvitationInfoResponse => data !== null),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((data) => {
        if (!shouldShowExpiredInvitationPage(data.data.invitation.status)) {
          void this.router.navigate([APP_ROUTES.home], {
            queryParamsHandling: 'preserve',
            replaceUrl: true,
          });
        }
      });

    this.route.queryParams.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      const token =
        (params[TOKEN_QUERY_PARAM] as string | undefined) ??
        this.invitationStateService.getToken() ??
        undefined;

      if (!token) {
        return;
      }

      this.invitationUrl = `${window.location.origin}${INVITATION_PREVIEW_PATH}?${TOKEN_QUERY_PARAM}=${encodeURIComponent(token)}`;
      this.invitationStateService.load(token).pipe(takeUntilDestroyed(this.destroyRef)).subscribe();
    });
  }
}
