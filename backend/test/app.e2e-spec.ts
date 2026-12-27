import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { Test, TestingModule } from '@nestjs/testing';
import { JwtService } from '@nestjs/jwt';
import { hash } from 'bcryptjs';
import request from 'supertest';
import { DataSource } from 'typeorm';
import { AppModule } from '../src/app.module';
import { configureApp } from '../src/app.setup';
import { User } from '../src/modules/database/entities/user.entity';

describe('API integration (e2e)', () => {
  let app: any;
  let token: string;
  let categoryId: string;
  let wordId: string;

  beforeAll(async () => {
    // The schema is dropped below: never point this at a database that holds real data.
    const url =
      process.env.TEST_DATABASE_URL ??
      'postgresql://postgres:postgres@localhost:5432/chinois_test';
    if (!new URL(url).pathname.endsWith('_test')) {
      throw new Error('The integration tests only run on a database whose name ends in _test');
    }
    process.env.DATABASE_URL = url;
    process.env.JWT_SECRET = 'test-secret';

    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    configureApp(app);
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

  it('@nr POST /auth/login ignores the case of the email', async () => {
    await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'User@Example.com', password: 'password123' })
      .expect(201);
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

  describe('attacks', () => {
    const email = 'second@example.com';
    let other: string;
    let otherCategoryId: string;
    const as = (jwt: string, method: 'get' | 'post' | 'patch' | 'delete', path: string) =>
      request(app.getHttpServer())[method](path).set('Authorization', `Bearer ${jwt}`);

    it('registers with a first name and private categories, without the password hash', async () => {
      const res = await request(app.getHttpServer())
        .post('/auth/register')
        .send({ email, password: 'a-long-password', firstName: '  Mei ' })
        .expect(201);
      other = res.body.accessToken;
      expect(res.body.user.firstName).toBe('Mei');
      const categories = await as(other, 'get', '/categories').expect(200);
      expect(categories.body).toHaveLength(30);
      otherCategoryId = categories.body[0].id;
    });

    it('@nr never returns the password hash', async () => {
      const me = await as(other, 'patch', '/users/me').send({ firstName: 'Lin' }).expect(200);
      expect(me.body.firstName).toBe('Lin');
      const loaded = await app.get(DataSource).getRepository(User).findOneBy({ email });
      expect(loaded.id).toBeDefined();
      expect(JSON.stringify([me.body, loaded])).not.toMatch(/passwordHash|\$2[aby]\$/);
    });

    it('@nr refuses fields the client must not set', async () => {
      await as(other, 'patch', '/users/me').send({ pointsTotal: 9999 }).expect(400);
      await as(other, 'patch', '/users/me').send({ firstName: 'x'.repeat(41) }).expect(400);
      await request(app.getHttpServer())
        .post('/auth/register')
        .send({ email: 'x@example.com', password: 'a-long-password', role: 'admin' })
        .expect(400);
    });

    it('@nr keeps categories and words private to their account', async () => {
      await as(token, 'patch', `/categories/${otherCategoryId}`).send({ name: 'Hacked' }).expect(404);
      await as(token, 'delete', `/categories/${otherCategoryId}`).expect(404);
      const word = { simplified: '书', pinyinTone: 'shū', meaning: 'livre' };
      await as(token, 'post', '/vocabulary')
        .send({ ...word, categoryId: otherCategoryId })
        .expect(400);

      const mine = await as(other, 'post', '/vocabulary')
        .send({ ...word, categoryId: otherCategoryId })
        .expect(201);
      const path = `/vocabulary/${mine.body.id}`;
      await as(token, 'get', path).expect(404);
      await as(token, 'patch', path).send({ ...word, categoryId: otherCategoryId }).expect(404);
      await as(token, 'delete', path);
      await as(token, 'post', '/review/submit')
        .send({ wordId: mine.body.id, mode: 'CHINESE_TO_FRENCH', rating: 'GOOD' })
        .expect(404);
      await as(other, 'get', path).expect(200);
    });

    it('imports a whole HSK level once', async () => {
      const first = await as(other, 'post', '/vocabulary/import-hsk').send({ hskLevel: 6 }).expect(201);
      expect(first.body.imported).toBe(first.body.total);
      const again = await as(other, 'post', '/vocabulary/import-hsk').send({ hskLevel: 6 }).expect(201);
      expect(again.body.imported).toBe(0);
      await as(other, 'post', '/vocabulary/import-hsk').send({ hskLevel: 7 }).expect(400);
    });

    it('@nr removes everything with the account, and refuses its token afterwards', async () => {
      await as(other, 'delete', '/users/me').expect(204);
      await as(other, 'get', '/categories').expect(401);
      const left = await app
        .get(DataSource)
        .query('SELECT count(*)::int AS n FROM categories WHERE id = $1', [otherCategoryId]);
      expect(left[0].n).toBe(0);
    });

    it('@nr refuses unsigned tokens and tokens signed with the former public secret', async () => {
      const [, payload] = token.split('.');
      const none = Buffer.from('{"alg":"none","typ":"JWT"}').toString('base64url');
      await as(`${none}.${payload}.`, 'get', '/users/me').expect(401);
      const forged = new JwtService({ secret: 'dev-secret' }).sign({ sub: 'x', email });
      await as(forged, 'get', '/users/me').expect(401);
    });

    it('@nr blocks password guessing on one account, but not on the others', async () => {
      const guess = (target: string) =>
        request(app.getHttpServer())
          .post('/auth/login')
          .send({ email: target, password: 'wrong-guess' });
      const statuses: number[] = [];
      for (let i = 0; i < 11; i += 1) statuses.push((await guess('victim@example.com')).status);
      expect(statuses.slice(0, 10)).toEqual(Array(10).fill(401));
      expect(statuses[10]).toBe(429);
      expect((await guess('someone@example.com')).status).toBe(401);
    });
  });

  describe('GET /speech', () => {
    const received: string[] = [];
    const voice = createServer((req, res) => {
      let body = '';
      req.on('data', (chunk) => (body += chunk));
      req.on('end', () => {
        received.push(body);
        res.statusCode = body === '坏' ? 500 : 200;
        res.end('RIFF-sound');
      });
    });
    const speak = (text?: string) =>
      request(app.getHttpServer())
        .get('/speech')
        .query(text === undefined ? {} : { text })
        .set('Authorization', `Bearer ${token}`);

    beforeAll(async () => {
      await new Promise<void>((ok) => voice.listen(0, '127.0.0.1', ok));
      process.env.VOICE_URL = `http://127.0.0.1:${(voice.address() as AddressInfo).port}`;
    });
    afterAll(async () => {
      delete process.env.VOICE_URL;
      await new Promise((ok) => voice.close(ok));
    });

    it('returns the sound of a word or a sentence', async () => {
      for (const text of ['茶', '卡拉OK', '昨天爸爸喝了六杯茶。']) {
        const res = await speak(text).expect(200);
        expect(res.headers['content-type']).toBe('audio/wav');
        expect(res.headers['cache-control']).toMatch(/^private/);
        expect(res.body.toString()).toBe('RIFF-sound');
        expect(received.at(-1)).toBe(text);
      }
    });

    it('@nr is closed to visitors without an account', async () => {
      received.length = 0;
      await request(app.getHttpServer()).get('/speech').query({ text: '茶' }).expect(401);
      expect(received).toEqual([]);
    });

    it('@nr refuses long, empty or foreign texts before they reach the voice', async () => {
      received.length = 0;
      for (const text of [
        undefined,
        '',
        'hello',
        '茶'.repeat(61),
        '茶<break/>',
        '茶\n茶',
        'http://10.0.0.1/茶',
        '../茶',
      ]) {
        await speak(text).expect(400);
      }
      await request(app.getHttpServer())
        .get('/speech?text=茶&text=茶'.replace(/茶/g, encodeURIComponent('茶')))
        .set('Authorization', `Bearer ${token}`)
        .expect(400);
      expect(received).toEqual([]);
    });

    it('@nr answers 503 without details when the voice is broken or absent', async () => {
      const broken = await speak('坏').expect(503);
      // A failure kept by the phone would mute the word for a month.
      expect(broken.headers['cache-control'] ?? '').not.toMatch(/max-age/);
      expect(JSON.stringify(broken.body)).not.toMatch(/127\.0\.0\.1|500/);
      const url = process.env.VOICE_URL;
      delete process.env.VOICE_URL;
      await speak('茶').expect(503);
      process.env.VOICE_URL = url;
    });

    it('@nr limits how much one visitor can ask for', async () => {
      const statuses: number[] = [];
      for (let i = 0; i < 61; i += 1) statuses.push((await speak('茶')).status);
      expect(statuses[0]).toBe(200);
      expect(statuses.at(-1)).toBe(429);
    });
  });
});
