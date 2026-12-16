import { afterEach, describe, expect, it, vi } from 'vitest';
import { hostOf, levelGroup, linkedinHref, pad, telegramHref, yearsOfExperience } from '../lib/utils';

describe('levelGroup', () => {
  it.each([
    ['senior', 'senior'],
    ['Middle', 'middle'],
    ['middle', 'middle'],
    ['Junior', 'junior'],
    ['C1', 'language'],
    ['b2', 'language'],
    ['', 'other'],
    [undefined, 'other'],
    ['ninja', 'other'],
  ])('%s -> %s', (input, expected) => {
    expect(levelGroup(input)).toBe(expected);
  });
});

describe('yearsOfExperience', () => {
  afterEach(() => vi.useRealTimers());

  it('eng erta yildan hisoblaydi', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-09'));
    expect(yearsOfExperience([{ year: '2025 - 2026' }, { year: '2024 – hozir' }])).toBe(2);
  });

  it('kamida 1 yil qaytaradi', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-09'));
    expect(yearsOfExperience([{ year: '2026 - 2026' }])).toBe(1);
  });

  it('yil topilmasa null', () => {
    expect(yearsOfExperience([{ year: 'hozir' }])).toBeNull();
    expect(yearsOfExperience([])).toBeNull();
  });
});

describe('havolalar', () => {
  it('telegram', () => {
    expect(telegramHref('https://t.me/user')).toBe('https://t.me/user');
    expect(telegramHref('@user')).toBe('https://t.me/user');
    expect(telegramHref('user')).toBe('https://t.me/user');
  });

  it('linkedin', () => {
    expect(linkedinHref('https://linkedin.com/in/user')).toBe('https://linkedin.com/in/user');
    expect(linkedinHref('linkedin.com/in/user')).toBe('https://linkedin.com/in/user');
    expect(linkedinHref('www.linkedin.com/in/user')).toBe('https://www.linkedin.com/in/user');
    expect(linkedinHref('/linkedin.com/in/user')).toBe('https://linkedin.com/in/user');
    expect(linkedinHref('user')).toBe('https://www.linkedin.com/in/user');
  });

  it('hostOf va pad', () => {
    expect(hostOf('https://www.example.uz/path')).toBe('example.uz');
    expect(hostOf(undefined)).toBe('');
    expect(pad(3)).toBe('03');
  });
});
