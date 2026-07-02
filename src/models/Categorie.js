import knex from "../lib/Knex.js";
import { Model } from "objection";
import Task from "./Task.js";

Model.knex(knex);

export default class Categorie extends Model {
  static get tableName() {
    return "categorie_items";
  }

  static get idColumn() {
    return "id";
  }

  static get jsonSchema() {
    return {
      type: "object",
      required: ["title"],
      properties: {
        id: { type: "integer" },
        title: { type: "string", minLength: 1, maxLength: 255 },
        homepage: { type: "boolean" },
      },
    };
  }

  static get relationMappings() {
    return {
      tasks: {
        relation: Model.HasManyRelation,
        modelClass: Task,
        join: {
          from: "categorie_items.id",
          to: "tasks_items.category_id",
        },
      },
    };
  }
}
