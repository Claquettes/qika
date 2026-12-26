export const createRepositoryMock = () => ({
  findOne: jest.fn(),
  findOneBy: jest.fn(),
  findOneByOrFail: jest.fn(),
  existsBy: jest.fn(),
  findOneOrFail: jest.fn(),
  find: jest.fn(),
  count: jest.fn(),
  save: jest.fn(),
  create: jest.fn((v) => v),
  delete: jest.fn(),
  createQueryBuilder: jest.fn(),
});
