import 'reflect-metadata';
import { hash } from 'bcryptjs';
import { DataSource, IsNull } from 'typeorm';
import { isProduction } from '../config';
import { HSK_THEMES } from '../modules/chinese-dictionary/hsk/types';
import { getDataSourceOptions } from '../modules/database/data-source';
import { Category } from '../modules/database/entities/category.entity';
import { User } from '../modules/database/entities/user.entity';

/** Prepares the local account. Runs at every start: it only ever adds, never deletes. */
async function main() {
  if (isProduction()) {
    throw new Error('The seed creates a known account: it must not run in production');
  }
  const email = process.env.DEFAULT_USER_EMAIL;
  const password = process.env.DEFAULT_USER_PASSWORD;
  if (!email || !password) {
    throw new Error('DEFAULT_USER_EMAIL and DEFAULT_USER_PASSWORD are required');
  }

  const datasource = await new DataSource(getDataSourceOptions()).initialize();
  try {
    const users = datasource.getRepository(User);
    const categories = datasource.getRepository(Category);

    const passwordHash = await hash(password, 10);
    const existing = await users.findOneBy({ email });
    const user = await users.save(
      existing ? { ...existing, passwordHash } : users.create({ email, passwordHash }),
    );

    // Categories used to be shared by every account.
    await categories.update({ userId: IsNull() }, { userId: user.id });
    if (!(await categories.existsBy({ userId: user.id }))) {
      await categories.save(
        HSK_THEMES.map((name) => categories.create({ name, userId: user.id })),
      );
    }
    console.log('[seed] Local account ready.');
  } finally {
    await datasource.destroy();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
