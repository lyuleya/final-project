export async function up(knex) {
  await knex.schema.createTable('movements', (table) => {
    table.increments('id').primary();
    table
      .integer('dance_id').unsigned().notNullable()
      .references('id').inTable('dances').onDelete('CASCADE');
    table.string('movement_name_uk', 255).notNullable();
    table.string('movement_name_en', 255).notNullable();
    table.string('difficulty_level_uk').notNullable();
    table.string('difficulty_level_en').notNullable();
    table.jsonb('steps_leader_uk').nullable();
    table.jsonb('steps_leader_en').nullable();
    table.jsonb('steps_follower_uk').nullable();
    table.jsonb('steps_follower_en').nullable();
    table.text('tip_uk').nullable();
    table.text('tip_en').nullable();
    table.string('rhythm', 50).nullable();
    table.string('direction_uk', 100).nullable();
    table.string('direction_en', 100).nullable();
    table.timestamps(true, true);
  });

  await knex.schema.createTable('user_movement_progress', (table) => {
    table.increments('id').primary();
    table
      .integer('user_id').unsigned().notNullable()
      .references('id').inTable('users').onDelete('CASCADE');
    table
      .integer('movement_id').unsigned().notNullable()
      .references('id').inTable('movements').onDelete('CASCADE');
    table.boolean('is_completed').notNullable().defaultTo(false);
    table.timestamp('completed_at').nullable();
    table.timestamps(true, true);
    table.unique(['user_id', 'movement_id']);
  });
}

export async function down(knex) {
  await knex.schema.dropTableIfExists('user_movement_progress');
  await knex.schema.dropTableIfExists('movements');
}
