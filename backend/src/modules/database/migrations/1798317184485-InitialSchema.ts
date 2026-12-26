import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchema1798317184485 implements MigrationInterface {
    name = 'InitialSchema1798317184485'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "daily_stats" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "userId" uuid NOT NULL, "date" date NOT NULL, "points" integer NOT NULL DEFAULT '0', "reviewedCount" integer NOT NULL DEFAULT '0', "correctCount" integer NOT NULL DEFAULT '0', CONSTRAINT "UQ_1f38f1396e1393491569d15c66e" UNIQUE ("userId", "date"), CONSTRAINT "PK_d1830b57aa5fafc5cb26a09aa73" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "vocabulary_words" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "userId" uuid NOT NULL, "categoryId" uuid NOT NULL, "simplified" character varying NOT NULL, "traditional" character varying, "pinyinTone" character varying NOT NULL, "pinyinPlain" character varying NOT NULL, "meaning" character varying NOT NULL, "notes" text, "audioUrl" character varying, "hskLevel" integer, "partOfSpeech" character varying, "unlockedAt" TIMESTAMP NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "timesSeen" integer NOT NULL DEFAULT '0', "timesCorrect" integer NOT NULL DEFAULT '0', "timesWrong" integer NOT NULL DEFAULT '0', "difficultyScore" double precision NOT NULL DEFAULT '1', "lastReviewedAt" TIMESTAMP, "nextReviewAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_42640041259fba5995938198ace" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."review_events_mode_enum" AS ENUM('CHINESE_TO_FRENCH', 'FRENCH_TO_CHINESE', 'PINYIN_TO_CHINESE', 'CHINESE_TO_ENGLISH', 'AUDIO_TO_MEANING')`);
        await queryRunner.query(`CREATE TYPE "public"."review_events_rating_enum" AS ENUM('AGAIN', 'HARD', 'GOOD', 'EASY')`);
        await queryRunner.query(`CREATE TABLE "review_events" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "userId" uuid NOT NULL, "wordId" uuid NOT NULL, "mode" "public"."review_events_mode_enum" NOT NULL, "rating" "public"."review_events_rating_enum" NOT NULL, "isCorrect" boolean NOT NULL, "pointsAwarded" integer NOT NULL, "reviewedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_56256411bd89756b5d504504f59" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "users" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "email" character varying NOT NULL, "passwordHash" character varying NOT NULL, "firstName" character varying(40), "pointsTotal" integer NOT NULL DEFAULT '0', "streakCurrent" integer NOT NULL DEFAULT '0', "streakBest" integer NOT NULL DEFAULT '0', "lastReviewDate" TIMESTAMP, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3" UNIQUE ("email"), CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "categories" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "userId" uuid, "name" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_c9e95d6cdc8663c1a22269cb54a" UNIQUE ("userId", "name"), CONSTRAINT "PK_24dbc6126a28ff948da33e97d3b" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "daily_stats" ADD CONSTRAINT "FK_7318887a99eebd5b331bef46705" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "vocabulary_words" ADD CONSTRAINT "FK_b6bbd2dcde2991028e8c382ff0c" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "vocabulary_words" ADD CONSTRAINT "FK_75652c172bc7294d1c1efe6ebdb" FOREIGN KEY ("categoryId") REFERENCES "categories"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "review_events" ADD CONSTRAINT "FK_ea8500351ebe00eaa28a16b71e3" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "review_events" ADD CONSTRAINT "FK_e9b57e06adb248e67d31b47bed6" FOREIGN KEY ("wordId") REFERENCES "vocabulary_words"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "categories" ADD CONSTRAINT "FK_13e8b2a21988bec6fdcbb1fa741" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "categories" DROP CONSTRAINT "FK_13e8b2a21988bec6fdcbb1fa741"`);
        await queryRunner.query(`ALTER TABLE "review_events" DROP CONSTRAINT "FK_e9b57e06adb248e67d31b47bed6"`);
        await queryRunner.query(`ALTER TABLE "review_events" DROP CONSTRAINT "FK_ea8500351ebe00eaa28a16b71e3"`);
        await queryRunner.query(`ALTER TABLE "vocabulary_words" DROP CONSTRAINT "FK_75652c172bc7294d1c1efe6ebdb"`);
        await queryRunner.query(`ALTER TABLE "vocabulary_words" DROP CONSTRAINT "FK_b6bbd2dcde2991028e8c382ff0c"`);
        await queryRunner.query(`ALTER TABLE "daily_stats" DROP CONSTRAINT "FK_7318887a99eebd5b331bef46705"`);
        await queryRunner.query(`DROP TABLE "categories"`);
        await queryRunner.query(`DROP TABLE "users"`);
        await queryRunner.query(`DROP TABLE "review_events"`);
        await queryRunner.query(`DROP TYPE "public"."review_events_rating_enum"`);
        await queryRunner.query(`DROP TYPE "public"."review_events_mode_enum"`);
        await queryRunner.query(`DROP TABLE "vocabulary_words"`);
        await queryRunner.query(`DROP TABLE "daily_stats"`);
    }

}
