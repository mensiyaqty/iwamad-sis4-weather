import { describe, expect, it } from 'vitest';
import { addRecent, removeRecent } from './recentSearches';

describe('recentSearches', () => {
  it('adds a new city to the front', () => {
    expect(addRecent(['Oslo', 'Kyoto'], 'Almaty')).toEqual([
      'Almaty',
      'Oslo',
      'Kyoto',
    ]);
  });

  it('deduplicates case-insensitively and moves to front', () => {
    expect(addRecent(['Oslo', 'Almaty', 'Kyoto'], 'almaty')).toEqual([
      'almaty',
      'Oslo',
      'Kyoto',
    ]);
  });

  it('caps the list at 5 cities', () => {
    expect(addRecent(['1', '2', '3', '4', '5'], '6')).toEqual([
      '6',
      '1',
      '2',
      '3',
      '4',
    ]);
  });

  it('removes a city case-insensitively', () => {
    expect(removeRecent(['Almaty', 'Oslo'], 'almaty')).toEqual(['Oslo']);
  });
});
