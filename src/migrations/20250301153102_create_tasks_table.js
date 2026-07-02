const tableName = "tasks_items";

export function up(knex) {
  return knex.schema.createTable(tableName, function (table) {
    table.increments("id").primary();
    table.string("name").notNullable();
    table.boolean("completed").notNullable().defaultTo(false);
    table.integer("category_id")
      .unsigned()
      .references("id")
      .inTable("categorie_items")
      .onDelete("SET NULL"); // Si la catégorie est supprimée, la tâche garde category_id = NULL
  });
}

export function down(knex) {
  return knex.schema.dropTable(tableName);
}
