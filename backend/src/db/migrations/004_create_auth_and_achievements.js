export async function up(knex) {
  await knex.schema.createTable('password_reset_tokens', (table) => {
    table.increments('id').primary();
    table
      .integer('user_id').unsigned().notNullable()
      .references('id').inTable('users').onDelete('CASCADE');
    table.string('token_hash', 255).notNullable().unique();
    table.timestamp('expires_at').notNullable();
    table.timestamp('used_at').nullable();
    table.timestamp('created_at').notNullable().defaultTo(knex.fn.now());
    table.index(['user_id']);
    table.index(['expires_at']);
  });

  await knex.schema.createTable('achievements', (table) => {
    table.increments('id').primary();
    table.string('key').notNullable().unique();
    table.string('name_uk').notNullable();
    table.string('name_en').notNullable();
    table.string('description_uk').nullable();
    table.string('description_en').nullable();
    table.string('category').notNullable();
    table.integer('threshold').nullable();
    table.timestamps(true, true);
  });

  await knex.schema.createTable('user_achievements', (table) => {
    table.increments('id').primary();
    table
      .integer('user_id').notNullable()
      .references('id').inTable('users').onDelete('CASCADE');
    table
      .integer('achievement_id').notNullable()
      .references('id').inTable('achievements').onDelete('CASCADE');
    table.timestamp('unlocked_at').notNullable().defaultTo(knex.fn.now());
    table.unique(['user_id', 'achievement_id']);
  });
}

export async function down(knex) {
  await knex.schema.dropTableIfExists('user_achievements');
  await knex.schema.dropTableIfExists('achievements');
  await knex.schema.dropTableIfExists('password_reset_tokens');
}
