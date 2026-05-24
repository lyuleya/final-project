export async function up(knex) {
  await knex.schema.createTable('conversations', (table) => {
    table.increments('id').primary();
    table.timestamps(true, true);
  });

  await knex.schema.createTable('conversation_participants', (table) => {
    table.increments('id').primary();
    table
      .integer('conversation_id').unsigned().notNullable()
      .references('id').inTable('conversations').onDelete('CASCADE');
    table
      .integer('user_id').unsigned().notNullable()
      .references('id').inTable('users').onDelete('CASCADE');
    table.timestamp('created_at').notNullable().defaultTo(knex.fn.now());
    table.unique(['conversation_id', 'user_id']);
  });

  await knex.schema.createTable('messages', (table) => {
    table.increments('id').primary();
    table
      .integer('conversation_id').unsigned().notNullable()
      .references('id').inTable('conversations').onDelete('CASCADE');
    table
      .integer('sender_user_id').unsigned().notNullable()
      .references('id').inTable('users').onDelete('CASCADE');
    table.text('text').notNullable();
    table.timestamps(true, true);
  });

  await knex.schema.createTable('conversation_read_states', (table) => {
    table.integer('conversation_id').notNullable();
    table.integer('user_id').notNullable();
    table.integer('last_read_message_id').nullable();
    table.timestamp('read_at').notNullable().defaultTo(knex.fn.now());
    table.primary(['conversation_id', 'user_id']);
    table.foreign('conversation_id').references('id').inTable('conversations').onDelete('CASCADE');
    table.foreign('user_id').references('id').inTable('users').onDelete('CASCADE');
    table.foreign('last_read_message_id').references('id').inTable('messages').onDelete('SET NULL');
  });
}

export async function down(knex) {
  await knex.schema.dropTableIfExists('conversation_read_states');
  await knex.schema.dropTableIfExists('messages');
  await knex.schema.dropTableIfExists('conversation_participants');
  await knex.schema.dropTableIfExists('conversations');
}
