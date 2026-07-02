import knex from "../lib/Knex.js";
import { Model } from "objection";
import Categorie from "./Categorie.js";

Model.knex(knex);

export default class Task extends Model {
  static get tableName() {
    return "tasks_items";
  }

  static get idColumn() {
    return "id";
  }

  static get jsonSchema() {
    return {
      type: "object",
      required: ["name"],
      properties: {
        id: { type: "integer" },
        name: { type: "string", minLength: 1, maxLength: 255 },
        completed: { type: "boolean" },
        category_id: { type: "integer" },
      },
    };
  }

  static get relationMappings() {
    return {
      category: {
        relation: Model.BelongsToOneRelation,
        modelClass: Categorie,
        join: {
          from: "tasks_items.category_id",
          to: "categorie_items.id",
        },
      },
    };
  }
}
