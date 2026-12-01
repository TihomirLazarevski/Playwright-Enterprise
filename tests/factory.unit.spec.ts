import { test, expect } from '@playwright/test';
import { UserFactory } from '../factories/user.factory';

test('FACTORY-001 generates valid user data', () => {
  const user = UserFactory.create();
  expect(user.firstName).toBeTruthy();
  expect(user.lastName).toBeTruthy();
  expect(user.email).toContain('@example.test');
  expect(user.password.length).toBeGreaterThanOrEqual(12);
});

test('FACTORY-002 generates unique email addresses', () => {
  const users = UserFactory.createMany(100);
  expect(new Set(users.map((user) => user.email)).size).toBe(100);
});

test('FACTORY-003 supports custom overrides', () => {
  const user = UserFactory.create({
    firstName: 'Test',
    country: 'Germany',
  });
  expect(user.firstName).toBe('Test');
  expect(user.country).toBe('Germany');
});

test('FACTORY-004 supports empty datasets', () => {
  expect(UserFactory.createMany(0)).toEqual([]);
});

test('FACTORY-005 generates requested dataset size', () => {
  expect(UserFactory.createMany(10)).toHaveLength(10);
});
