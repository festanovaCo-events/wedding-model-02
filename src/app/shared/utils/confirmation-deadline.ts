import { WEDDING_INFO } from '../constants/identity/wedding.constant';
import { InvitationStatus } from '../interfaces/invitation.interface';

export function isConfirmationDeadlinePassed(
  referenceDate: Date = new Date(),
): boolean {
  return (
    referenceDate.getTime() >
    new Date(WEDDING_INFO.confirmation.deadline).getTime()
  );
}

export function shouldShowExpiredInvitationPage(
  status: InvitationStatus | undefined,
  referenceDate: Date = new Date(),
): boolean {
  if (!isConfirmationDeadlinePassed(referenceDate)) {
    return false;
  }

  switch (status) {
    case 'PENDING':
    case 'DECLINED':
      return true;
    case 'ACCEPTED':
    case undefined:
      return false;
    default: {
      const unexpectedStatus: never = status;
      return unexpectedStatus;
    }
  }
}
