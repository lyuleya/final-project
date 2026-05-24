export async function up(knex) {
  await knex.schema.createTable('dances', (table) => {
    table.increments('id').primary();
    table.string('name_uk', 255).notNullable();
    table.string('name_en', 255).nullable();
    table.string('description_short_uk', 500).notNullable();
    table.string('description_short_en', 500).nullable();
    table.text('description_long_uk').notNullable();
    table.text('description_long_en').nullable();
    table.string('difficulty_level_uk').notNullable();
    table.string('difficulty_level_en').notNullable();
    table.timestamps(true, true);
  });

  await knex.schema.createTable('users', (table) => {
    table.increments('id').primary();
    table.string('email', 255).notNullable().unique();
    table.string('password_hash', 255).notNullable();
    table.string('name', 100).notNullable();
    table.string('nickname', 50).notNullable().unique();
    table.string('preferred_language', 2).notNullable().defaultTo('uk');
    table.timestamps(true, true);
  });

  await knex.schema.createTable('friendships', (table) => {
    table.increments('id').primary();
    table
      .integer('requester_user_id').unsigned().notNullable()
      .references('id').inTable('users').onDelete('CASCADE');
    table
      .integer('addressee_user_id').unsigned().notNullable()
      .references('id').inTable('users').onDelete('CASCADE');
    table.string('status', 20).notNullable().defaultTo('pending');
    table.timestamps(true, true);
    table.unique(['requester_user_id', 'addressee_user_id']);
  });
}

export async function down(knex) {
  await knex.schema.dropTableIfExists('friendships');
  await knex.schema.dropTableIfExists('users');
  await knex.schema.dropTableIfExists('dances');
}
