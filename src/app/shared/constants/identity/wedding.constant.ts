import { ACTIVE_THEME } from '../../themes/active-theme';
import { formatLongDate } from '../../utils/wedding-datetime';

const HUSBAND_NAME = 'Jorge';
const WIFE_NAME = 'Yina';

const CEREMONY_START = '2026-09-12T17:00:00-05:00';
const PARTY_START = '2026-09-12T19:30:00-05:00';
const CONFIRMATION_DEADLINE = '2026-11-20T23:59:59-05:00';

const CEREMONY_PLACE = 'Parroquia Cristo Sacerdote - Los Alpes';
const CEREMONY_ADDRESS = 'Tv. 73, Los Alpes, Cartagena de Indias, Bolívar';
const PARTY_PLACE = 'Los Alpes Social Hall';
const PARTY_ADDRESS = 'Tv. 74 #31C-59, Los Alpes, Cartagena de Indias, Bolívar';

export const WEDDING_INFO = {
  couple: {
    husbandName: HUSBAND_NAME,
    wifeName: WIFE_NAME,
    fullName: `${HUSBAND_NAME} & ${WIFE_NAME}`,
  },

  confirmation: {
    deadline: CONFIRMATION_DEADLINE,
    deadlineLabel: formatLongDate(CONFIRMATION_DEADLINE),
  },

  events: {
    ceremony: {
      place: CEREMONY_PLACE,
      address: CEREMONY_ADDRESS,
      startsAt: CEREMONY_START,
      mapsUrl:
        'https://www.google.com/maps/place/Parroquia+Cristo+Sacerdote+-+Los+Alpes/@10.3966981,-75.4813256,17z/data=!3m1!4b1!4m6!3m5!1s0x8ef625caadc0d713:0x5c81f0948bd2590e!8m2!3d10.3966981!4d-75.4813256!16s%2Fg%2F1ydddld33?entry=ttu&g_ep=EgoyMDI2MDIxNy4wIKXMDSoASAFQAw%3D%3D',
    },
    party: {
      place: PARTY_PLACE,
      address: PARTY_ADDRESS,
      startsAt: PARTY_START,
      mapsUrl:
        'https://www.google.com/maps/place/LOS+ALPES+Social+Hall/data=!4m2!3m1!1s0x0:0x63d05aebcd7f42ff?sa=X&ved=1t:2428&ictx=111',
    },
  },

  music: {
    url: ACTIVE_THEME.assets.music,
    volume: 0.3,
    loop: true,
  },

  animations: ACTIVE_THEME.animations,
};
