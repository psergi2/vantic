import { Track } from '../../types';
import { moneyBasics } from './path1-money-basics';
import { investingFoundations } from './path2-investing';
import { taxesPaychecks } from './path3-taxes';
import { advancedConcepts } from './path4-advanced';
import { creditAndDebt } from './path5-credit-debt';

export const financeTrack: Track = {
  id: 'track-finance',
  title: 'Personal Finance',
  subject: 'finance',
  paths: [
    moneyBasics,
    investingFoundations,
    taxesPaychecks,
    advancedConcepts,
    creditAndDebt,
  ],
};
