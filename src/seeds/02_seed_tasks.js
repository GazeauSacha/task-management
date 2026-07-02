const tableName = "tasks_items";

const seed = async function (knex) {
  // Deletes ALL existing entries
  await knex(tableName).truncate();

  // Sélectionne les catégories avec id et title (pas de slug)
  const categories = await knex("categorie_items").select("id", "title");

  const categoryMap = {};
  categories.forEach((category) => {
    categoryMap[category.title.toLowerCase()] = category.id; // Utilisation de title au lieu de slug
  });

  await knex(tableName).insert([
    {
      name: "Boodschappen doen",
      completed: false,
      category_id: categoryMap["huishouden"], // "huishouden" correspond à un titre de catégorie
    },
    {
      name: "E-mails beantwoorden",
      completed: true,
      category_id: categoryMap["werk"],
    },
    {
      name: "Sporten",
      completed: false,
      category_id: categoryMap["gezondheid"],
    },
    {
      name: "Presentatie voorbereiden",
      completed: true,
      category_id: categoryMap["werk"],
    },
    {
      name: "Hond uitlaten",
      completed: false,
      category_id: categoryMap["persoonlijk"],
    },
    {
      name: "Boek lezen",
      completed: true,
      category_id: categoryMap["ontspanning"],
    },
    {
      name: "Website updaten",
      completed: false,
      category_id: categoryMap["werk"],
    },
    {
      name: "Avondeten koken",
      completed: true,
      category_id: categoryMap["huishouden"],
    },
    {
      name: "Studeren voor examen",
      completed: false,
      category_id: categoryMap["studie"],
    },
    {
      name: "Facturen betalen",
      completed: true,
      category_id: categoryMap["financiën"],
    },
    {
      name: "Auto wassen",
      completed: false,
      category_id: categoryMap["huishouden"],
    },
    {
      name: "Social media beheren",
      completed: true,
      category_id: categoryMap["werk"],
    },
    {
      name: "Vriend bellen",
      completed: false,
      category_id: categoryMap["persoonlijk"],
    },
    {
      name: "Dagboek bijwerken",
      completed: true,
      category_id: categoryMap["persoonlijk"],
    },
    {
      name: "Meditatie",
      completed: false,
      category_id: categoryMap["gezondheid"],
    },
    {
      name: "Kast opruimen",
      completed: true,
      category_id: categoryMap["huishouden"],
    },
    {
      name: "Nieuwe recepten uitproberen",
      completed: false,
      category_id: categoryMap["ontspanning"],
    },
    {
      name: "Online cursus volgen",
      completed: true,
      category_id: categoryMap["studie"],
    },
    {
      name: "Tuin onderhouden",
      completed: false,
      category_id: categoryMap["huishouden"],
    },
    {
      name: "Spelletjesavond organiseren",
      completed: true,
      category_id: categoryMap["ontspanning"],
    },
  ]);
};

export { seed };
