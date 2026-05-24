export async function up(knex) {
  await knex.schema.createTable('challenge_templates', (table) => {
    table.increments('id').primary();
    table
      .integer('creator_id').unsigned().nullable()
      .references('id').inTable('users').onDelete('SET NULL');
    table
      .enu('type', ['dance_completion', 'moves_count', 'mixed_moves'])
      .notNullable();
    table.string('title_uk').notNullable();
    table.string('title_en').notNullable();
    table
      .integer('dance_id').unsigned().nullable()
      .references('id').inTable('dances').onDelete('CASCADE');
    table.integer('moves_target').unsigned().nullable();
    table.integer('duration_days').unsigned().notNullable();
    table.timestamps(true, true);
  });

  await knex.schema.createTable('challenge_template_dance_targets', (table) => {
    table.increments('id').primary();
    table
      .integer('template_id').unsigned().notNullable()
      .references('id').inTable('challenge_templates').onDelete('CASCADE');
    table
      .integer('dance_id').unsigned().notNullable()
      .references('id').inTable('dances').onDelete('CASCADE');
    table.integer('moves_target').unsigned().notNullable();
  });

  await knex.schema.createTable('challenge_duels', (table) => {
    table.increments('id').primary();
    table
      .integer('template_id').unsigned().notNullable()
      .references('id').inTable('challenge_templates').onDelete('CASCADE');
    table
      .integer('initiator_id').unsigned().notNullable()
      .references('id').inTable('users').onDelete('CASCADE');
    table
      .integer('opponent_id').unsigned().notNullable()
      .references('id').inTable('users').onDelete('CASCADE');
    table
      .enu('status', ['pending', 'active', 'completed', 'declined', 'expired', 'cancelled'])
      .notNullable()
      .defaultTo('pending');
    table.timestamp('started_at').nullable();
    table.timestamp('ends_at').nullable();
    table
      .integer('winner_id').unsigned().nullable()
      .references('id').inTable('users').onDelete('SET NULL');
    table.timestamps(true, true);
  });
}

export async function down(knex) {
  await knex.schema.dropTableIfExists('challenge_duels');
  await knex.schema.dropTableIfExists('challenge_template_dance_targets');
  await knex.schema.dropTableIfExists('challenge_templates');
}
