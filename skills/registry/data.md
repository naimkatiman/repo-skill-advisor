---
category: data
description: Database, migrations, caching, and data management
count: 8
---

# Data Skills

- name: migration-setup
  display: Database Migration Setup
  description: Configure version-controlled database schema migrations
  category: data
  stacks: [all]
  stages: [setup, build]
  complexity: intermediate
  tags: [data, database, migrations]
  solves: Schema changes applied manually, different on each environment
  evidence_signals: [database without migration files, manual SQL changes, no migration tool]
  anti_signals: [migrations/ directory, prisma/knex/alembic configured, sequelize migrations]

- name: orm-setup
  display: ORM/Query Builder Setup
  description: Set up type-safe database access with Prisma, Drizzle, or SQLAlchemy
  category: data
  stacks: [typescript, javascript, python]
  stages: [setup, build]
  complexity: intermediate
  tags: [data, database, orm, types]
  solves: Raw SQL strings scattered through the codebase
  evidence_signals: [raw SQL in application code, no ORM, no query builder]
  anti_signals: [prisma schema, drizzle config, sqlalchemy models defined]

- name: seed-data
  display: Database Seed Data
  description: Create reproducible seed data for development and testing
  category: data
  stacks: [all]
  stages: [build]
  complexity: beginner
  tags: [data, development, testing]
  solves: Developers start with empty databases, can't test features
  evidence_signals: [database without seed scripts, no test fixtures, empty dev database]
  anti_signals: [seed script in package.json, fixtures/ directory, factory files]

- name: backup-strategy
  display: Database Backup Strategy
  description: Implement automated backups with retention and restore procedures
  category: data
  stacks: [all]
  stages: [ship, maintain]
  complexity: intermediate
  tags: [data, backup, reliability]
  solves: Data loss risk with no backup or untested restore
  evidence_signals: [production database without backup config, no backup scripts]
  anti_signals: [backup cron configured, pg_dump scripts, cloud backup enabled]

- name: connection-pooling
  display: Database Connection Pooling
  description: Configure connection pooling for efficient database access
  category: data
  stacks: [all]
  stages: [ship]
  complexity: intermediate
  tags: [data, database, performance]
  solves: Connection exhaustion under load, slow queries
  evidence_signals: [database connections without pooling, connection timeout errors]
  anti_signals: [PgBouncer configured, pool settings in connection config]

- name: cache-layer
  display: Application Cache Layer
  description: Add Redis or in-memory caching for frequently accessed data
  category: data
  stacks: [all]
  stages: [build, ship]
  complexity: intermediate
  tags: [data, caching, redis, performance]
  solves: Same expensive queries run repeatedly
  evidence_signals: [repeated DB queries for same data, no caching middleware, slow responses]
  anti_signals: [Redis configured, cache middleware, memoization layer]

- name: data-validation
  display: Data Validation Layer
  description: Validate data at ingestion boundaries with schema validation
  category: data
  stacks: [all]
  stages: [build]
  complexity: intermediate
  tags: [data, validation, schemas]
  solves: Bad data enters the system and causes downstream errors
  evidence_signals: [no input validation on data paths, data quality issues]
  anti_signals: [zod/yup schemas on data boundaries, validation middleware]

- name: query-optimization
  display: Query Optimization
  description: Analyze and optimize database queries with indexes and query plans
  category: data
  stacks: [all]
  stages: [ship, maintain]
  complexity: advanced
  tags: [data, database, performance, optimization]
  solves: Slow queries causing performance bottlenecks
  evidence_signals: [slow API responses, no query analysis, missing indexes, N+1 queries]
  anti_signals: [explain analyze in tests, proper indexing, query monitoring]
