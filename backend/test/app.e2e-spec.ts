import { ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { hash } from 'bcryptjs';
import request from 'supertest';
import { DataSource } from 'typeorm';
import { AppModule } from '../src/app.module';
import { User } from '../src/modules/database/entities/user.entity';

describe('API integration (e2e)', () => {
  let app: any;
  let token: string;
  let categoryId: string;
  let wordId: string;

  beforeAll(async () => {
    process.env.DATABASE_URL =
      process.env.TEST_DATABASE_URL ??
      'postgresql://postgres:postgres@localhost:5432/chinois';
    process.env.JWT_SECRET = 'test-secret';

    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({ transform: true, whitelist: true, forbidNonWhitelisted: true }),
    );
    await app.init();
    const dataSource = app.get(DataSource);
    await dataSource.synchronize(true);

    const usersRepository = dataSource.getRepository(User);
    await usersRepository.save(
      usersRepository.create({
        email: 'user@example.com',
        passwordHash: await hash('password123', 10),
      }),
    );
  });

  afterAll(async () => {
    if (app) {
      await app.close();
    }
  });

  it('POST /auth/login succeeds', async () => {
    const res = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'user@example.com', password: 'password123' })
      .expect(201);
    token = res.body.accessToken;
    expect(token).toBeDefined();
  });

  it('POST /auth/login fails with wrong password', async () => {
    await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'user@example.com', password: 'wrongpass' })
      .expect(401);
  });

  it('protected routes fail without token', async () => {
    await request(app.getHttpServer()).get('/categories').expect(401);
  });

  it('categories CRUD flow', async () => {
    const create = await request(app.getHttpServer())
      .post('/categories')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Duolingo Unit Test' })
      .expect(201);
    categoryId = create.body.id;

    await request(app.getHttpServer())
      .get('/categories')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    await request(app.getHttpServer())
      .patch(`/categories/${categoryId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Updated Unit' })
      .expect(200);
  });

  it('vocabulary create/list/search/update/delete flow', async () => {
    await request(app.getHttpServer())
      .get('/chinese-dictionary/suggest?query=laoshi')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    const create = await request(app.getHttpServer())
      .post('/vocabulary')
      .set('Authorization', `Bearer ${token}`)
      .send({
        simplified: '老师',
        pinyinTone: 'lǎoshī',
        pinyinPlain: 'laoshi',
        meaning: 'teacher',
        categoryId,
      })
      .expect(201);
    wordId = create.body.id;

    await request(app.getHttpServer())
      .get('/vocabulary?search=laoshi')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    await request(app.getHttpServer())
      .patch(`/vocabulary/${wordId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        simplified: '学生',
        pinyinTone: 'xuéshēng',
        pinyinPlain: 'xuesheng',
        meaning: 'student',
        categoryId,
      })
      .expect(200);
  });

  it('review flow updates stats', async () => {
    const session = await request(app.getHttpServer())
      .get('/review/session?mode=CHINESE_TO_ENGLISH')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
    expect(Array.isArray(session.body)).toBe(true);

    await request(app.getHttpServer())
      .post('/review/submit')
      .set('Authorization', `Bearer ${token}`)
      .send({ wordId, mode: 'CHINESE_TO_ENGLISH', rating: 'GOOD' })
      .expect(201);

    const stats = await request(app.getHttpServer())
      .get('/stats/dashboard')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
    expect(stats.body.totalPoints).toBeGreaterThanOrEqual(5);
  });

  it('prevents deleting category used by words', async () => {
    await request(app.getHttpServer())
      .delete(`/categories/${categoryId}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(400);

    await request(app.getHttpServer())
      .delete(`/vocabulary/${wordId}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    await request(app.getHttpServer())
      .delete(`/categories/${categoryId}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
  });
});
