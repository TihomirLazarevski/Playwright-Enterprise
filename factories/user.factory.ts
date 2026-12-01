import { faker } from '@faker-js/faker';

export interface TestUser {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
}

export class UserFactory {
  static create(overrides: Partial<TestUser> = {}): TestUser {
    return {
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      email: `qa-${faker.string.uuid()}@example.test`,
      password: `Qa!9${faker.string.alphanumeric(16)}`,
      phone: faker.phone.number(),
      address: faker.location.streetAddress(),
      city: faker.location.city(),
      postalCode: faker.location.zipCode(),
      country: faker.location.country(),
      ...overrides,
    };
  }

  static createMany(count: number): TestUser[] {
    return Array.from({ length: count }, () => this.create());
  }
}
