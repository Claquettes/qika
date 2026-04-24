import 'reflect-metadata';
import { hash } from 'bcryptjs';
import { DataSource } from 'typeorm';
import { DUOLINGO_CHINESE_LEVELS } from '../modules/chinese-dictionary/duolingo-chinese-seed';
import { STARTER_DICTIONARY } from '../modules/chinese-dictionary/starter-dictionary';
import { CasinoTransaction } from '../modules/database/entities/casino-transaction.entity';
import { Category } from '../modules/database/entities/category.entity';
import { DailyStat } from '../modules/database/entities/daily-stat.entity';
import { ReviewEvent } from '../modules/database/entities/review-event.entity';
import { User } from '../modules/database/entities/user.entity';
import { VocabularyWord } from '../modules/database/entities/vocabulary-word.entity';

const datasource = new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL,
  entities: [
    User,
    Category,
    VocabularyWord,
    ReviewEvent,
    DailyStat,
    CasinoTransaction,
  ],
  synchronize: true,
});

async function main() {
  await datasource.initialize();
  const usersRepository = datasource.getRepository(User);
  const categoriesRepository = datasource.getRepository(Category);
  const wordsRepository = datasource.getRepository(VocabularyWord);

  const email = process.env.DEFAULT_USER_EMAIL ?? 'user@example.com';
  const password = process.env.DEFAULT_USER_PASSWORD ?? 'password123';
  const passwordHash = await hash(password, 10);

  let user = await usersRepository.findOne({ where: { email } });
  if (!user) {
    user = usersRepository.create({ email, passwordHash, chipsBalance: 1000 });
  } else {
    user.passwordHash = passwordHash;
    if (user.chipsBalance < 1000) user.chipsBalance = 1000;
  }
  user = await usersRepository.save(user);

  const categoryNames = [
    'People',
    'Food',
    'Places',
    'Verbs',
    'Numbers',
    'Duolingo Unit 1',
    'Duolingo Unit 2',
    ...DUOLINGO_CHINESE_LEVELS.map((l) => l.categoryName),
  ];

  const categories: Category[] = [];
  for (const name of categoryNames) {
    let category = await categoriesRepository.findOne({ where: { name } });
    if (!category) {
      category = await categoriesRepository.save(
        categoriesRepository.create({ name }),
      );
    }
    categories.push(category);
  }

  const defaultCategory = categories[0];
  const now = new Date();

  for (const item of STARTER_DICTIONARY) {
    const exists = await wordsRepository.findOne({
      where: { userId: user.id, simplified: item.simplified },
    });
    if (!exists) {
      await wordsRepository.save(
        wordsRepository.create({
          userId: user.id,
          categoryId: defaultCategory.id,
          simplified: item.simplified,
          traditional: item.traditional ?? null,
          pinyinTone: item.pinyinTone,
          pinyinPlain: item.pinyinPlain,
          meaning: item.meaningFr,
          unlockedAt: now,
          nextReviewAt: now,
        }),
      );
    }
  }

  const categoryByName = new Map(categories.map((c) => [c.name, c]));

  for (const level of DUOLINGO_CHINESE_LEVELS) {
    const category = categoryByName.get(level.categoryName);
    if (!category) {
      throw new Error(
        `Missing category for Duolingo seed: ${level.categoryName}`,
      );
    }
    for (const item of level.entries) {
      const exists = await wordsRepository.findOne({
        where: { userId: user.id, simplified: item.simplified },
      });
      if (!exists) {
        await wordsRepository.save(
          wordsRepository.create({
            userId: user.id,
            categoryId: category.id,
            simplified: item.simplified,
            traditional: item.traditional ?? null,
            pinyinTone: item.pinyinTone,
            pinyinPlain: item.pinyinPlain,
            meaning: item.meaningFr,
            unlockedAt: now,
            nextReviewAt: now,
          }),
        );
      }
    }
  }
}

main()
  .then(async () => {
    await datasource.destroy();
  })
  .catch(async (error) => {
    console.error(error);
    if (datasource.isInitialized) {
      await datasource.destroy();
    }
    process.exit(1);
  });
