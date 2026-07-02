const tableName = "users-items";
const seed = async function (knex) {
  // Deletes ALL existing entries
  await knex(tableName).truncate();
  await knex(tableName).insert([
    {
      username: "admin",
      email: "admin@info.be",
      password: "admin123",
      is_admin: true,
    },
    {
      username: "user",
      email: "user@info.be",
      password: "user123",
      is_admin: false,
    },
  ]);
};

export { seed };
