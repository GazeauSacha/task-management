const tableName = "categorie_items";

const seed = async function (knex) {
  // Supprime les anciennes données
  await knex(tableName).truncate();

  // Insère les nouvelles catégories avec la bonne valeur de `homepage`
  await knex(tableName).insert([
    {
      title: "Default",
      homepage: true, // ✅ La catégorie "Default" a `homepage = true`
    },
    {
      title: "Huishouden",
      homepage: false,
    },
    {
      title: "Werk",
      homepage: false,
    },
    {
      title: "Gezondheid",
      homepage: false,
    },
    {
      title: "Persoonlijk",
      homepage: false,
    },
    {
      title: "Ontspanning",
      homepage: false,
    },
    {
      title: "Studie",
      homepage: false,
    },
    {
      title: "Financiën",
      homepage: false,
    },
  ]);
};

export { seed };
