import { WEDDING_INFO } from '../../shared/constants/identity/wedding.constant';
import { formatModelDate, formatModelTime } from '../../shared/utils/wedding-datetime';

const ceremony = WEDDING_INFO.events.ceremony;
const party = WEDDING_INFO.events.party;

export const MODEL_02_IDENTITY = {
  monogram: {
    letter1: WEDDING_INFO.couple.husbandName.charAt(0).toUpperCase(),
    letter2: WEDDING_INFO.couple.wifeName.charAt(0).toUpperCase(),
  },

  date: formatModelDate(ceremony.startsAt),

  events: {
    ceremony: {
      time: formatModelTime(ceremony.startsAt),
      place: ceremony.place,
      address: ceremony.address,
      mapsUrl: ceremony.mapsUrl,
    },
    reception: {
      time: formatModelTime(party.startsAt),
      place: party.place,
      address: party.address,
      mapsUrl: party.mapsUrl,
    },
  },

  timeline: [
    { time: formatModelTime(ceremony.startsAt), icon: 'church' },
    { time: '6:30 PM', icon: 'cocktail' },
    { time: '7:45 PM', icon: 'fireworks' },
    { time: '8:00 PM', icon: 'dinner' },
    { time: '9:00 PM', icon: 'party' },
    { time: '3:30 AM', icon: 'clock' },
  ],
} as const;
