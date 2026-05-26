import 'reflect-metadata';
import { hash } from 'bcryptjs';
import { DataSource } from 'typeorm';
import { HSK_THEMES } from '../modules/chinese-dictionary/hsk/types';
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

const FORCE_PURGE = process.env.SEED_PURGE === 'true';

async function main() {
  await datasource.initialize();
  const usersRepository = datasource.getRepository(User);
  const categoriesRepository = datasource.getRepository(Category);
  const wordsRepository = datasource.getRepository(VocabularyWord);
  const reviewEventsRepository = datasource.getRepository(ReviewEvent);

  // Detect legacy data: any category whose name is not part of the new HSK
  // taxonomy means this DB still holds the old starter/duolingo seed.
  const existingCategories = await categoriesRepository.find();
  const validNames = new Set<string>(HSK_THEMES);
  const hasLegacyData = existingCategories.some((c) => !validNames.has(c.name));

  if (FORCE_PURGE || hasLegacyData) {
    console.warn(
      `[seed] ${FORCE_PURGE ? 'SEED_PURGE=true' : 'Legacy categories detected'} — wiping vocabulary_words, review_events and categories for a clean HSK base.`,
    );
    await reviewEventsRepository.createQueryBuilder().delete().execute();
    await wordsRepository.createQueryBuilder().delete().execute();
    await categoriesRepository.createQueryBuilder().delete().execute();
  }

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

  for (const name of HSK_THEMES) {
    const existing = await categoriesRepository.findOne({ where: { name } });
    if (!existing) {
      await categoriesRepository.save(categoriesRepository.create({ name }));
    }
  }

  console.log(
    `[seed] Done. User ${user.email} ready. ${HSK_THEMES.length} categories ensured.`,
  );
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
