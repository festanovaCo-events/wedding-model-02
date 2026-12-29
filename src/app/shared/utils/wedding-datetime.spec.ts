import { WEDDING_INFO } from '../constants/identity/wedding.constant';
import { MODEL_02_IDENTITY } from '../../constants/identity/m02.constant';
import {
  formatLongDate,
  formatModelTime,
} from './wedding-datetime';

describe('wedding datetime', () => {
  const ceremonyStart = '2026-09-12T17:00:00-05:00';
  const partyStart = '2026-09-12T19:30:00-05:00';

  it('builds the confirmation deadline label from the deadline instant', () => {
    expect(formatLongDate('2026-11-20T23:59:59-05:00')).toBe('20 de noviembre de 2026');
    expect(WEDDING_INFO.confirmation.deadlineLabel).toBe('20 de noviembre de 2026');
  });

  it('derives the model 02 date and event times from the ceremony and party', () => {
    expect(formatModelTime(ceremonyStart)).toBe('5:00 PM');
    expect(formatModelTime(partyStart)).toBe('7:30 PM');
    expect(MODEL_02_IDENTITY.date).toEqual({
      month: 'SEPTIEMBRE',
      dayOfWeek: 'SÁBADO',
      day: '12',
      year: '2026',
    });
    expect(MODEL_02_IDENTITY.events.ceremony.time).toBe('5:00 PM');
    expect(MODEL_02_IDENTITY.events.reception.time).toBe('7:30 PM');
    expect(MODEL_02_IDENTITY.events.ceremony.place).toBe(WEDDING_INFO.events.ceremony.place);
  });
});
