import { DataSource, DataSourceOptions } from 'typeorm';
import { isProduction } from '../../config';
import { Category } from './entities/category.entity';
import { DailyStat } from './entities/daily-stat.entity';
import { ReviewEvent } from './entities/review-event.entity';
import { User } from './entities/user.entity';
import { VocabularyWord } from './entities/vocabulary-word.entity';

/**
 * Development follows the entities. Production only runs the versioned migrations:
 * `synchronize` drops a column when it is renamed.
 */
export const getDataSourceOptions = (): DataSourceOptions => ({
  type: 'postgres',
  url: process.env.DATABASE_URL ?? 'postgresql://postgres:postgres@localhost:5432/chinois',
  entities: [User, Category, VocabularyWord, ReviewEvent, DailyStat],
  migrations: [`${__dirname}/migrations/*.{ts,js}`],
  synchronize: !isProduction(),
  migrationsRun: isProduction(),
});

/** For the TypeORM command line (`npm run migration:generate`). */
export default new DataSource({ ...getDataSourceOptions(), synchronize: false });
