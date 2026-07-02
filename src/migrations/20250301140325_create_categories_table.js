const tableName = "categorie_items";

export function up(knex) {
  return knex.schema.createTable(tableName, function (table) {
    table.increments("id").primary();
    table.string("title").notNullable();
    table.boolean("homepage").notNullable().defaultTo(false);
  });
}

export function down(knex) {
  return knex.schema.dropTable(tableName);
}
