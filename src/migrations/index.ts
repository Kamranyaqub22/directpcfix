import * as migration_20260702_154757_initial from './20260702_154757_initial';
import * as migration_20260702_154800_seed from './20260702_154800_seed';

export const migrations = [
  {
    up: migration_20260702_154757_initial.up,
    down: migration_20260702_154757_initial.down,
    name: '20260702_154757_initial'
  },
  {
    up: migration_20260702_154800_seed.up,
    down: migration_20260702_154800_seed.down,
    name: '20260702_154800_seed'
  },
];
