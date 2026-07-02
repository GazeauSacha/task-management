const tableName = "navigation_items";

const seed = async function (knex) {
  // Deletes ALL existing entries
  await knex(tableName).truncate();
  await knex(tableName).insert([{ label: "Login", url: "/login" }]);
};

export { seed };
