import type { RecipeSummary } from '../types';
import { getNextSkip, mergeUniqueById, PAGE_SIZE } from '../utils/pagination';

function recipe(id: number): RecipeSummary {
  return {
    id,
    name: `Recipe ${id}`,
    image: '',
    cuisine: 'Test',
    difficulty: 'Easy',
    rating: 4,
    cookTimeMinutes: 10,
  };
}

describe('getNextSkip', () => {
  it('moves forward by one page', () => {
    expect(getNextSkip({ skip: 0, limit: PAGE_SIZE, total: 50 })).toBe(10);
    expect(getNextSkip({ skip: 30, limit: PAGE_SIZE, total: 50 })).toBe(40);
  });

  it('stops after the last page', () => {
    expect(getNextSkip({ skip: 40, limit: PAGE_SIZE, total: 50 })).toBeUndefined();
  });

  it('stops when the server returns an empty page', () => {
    expect(getNextSkip({ skip: 50, limit: 0, total: 50 })).toBeUndefined();
  });
});

describe('mergeUniqueById', () => {
  it('flattens pages in order', () => {
    const pages = [{ recipes: [recipe(1), recipe(2)] }, { recipes: [recipe(3)] }];
    expect(mergeUniqueById(pages).map((r) => r.id)).toEqual([1, 2, 3]);
  });

  it('drops recipes that appear on more than one page', () => {
    const pages = [{ recipes: [recipe(1), recipe(2)] }, { recipes: [recipe(2), recipe(3)] }];
    expect(mergeUniqueById(pages).map((r) => r.id)).toEqual([1, 2, 3]);
  });

  it('returns an empty list when nothing has loaded', () => {
    expect(mergeUniqueById([])).toEqual([]);
  });
});
