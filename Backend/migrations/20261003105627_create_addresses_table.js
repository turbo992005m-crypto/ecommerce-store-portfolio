/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.schema.createTable("addresses", (table) => {
    table.bigIncrements("id").primary();

    table.bigInteger("user_id")
      .unsigned()
      .notNullable()
      .references("id")
      .inTable("users")
      .onDelete("CASCADE");

    table.string("full_name", 100).notNullable();
    table.string("phone", 20).notNullable();

    table.string("country", 100).notNullable();
    table.string("city", 100).notNullable();
    table.string("area", 100).notNullable();
    table.string("street", 255).notNullable();

    table.string("building", 50).nullable();
    table.string("apartment", 50).nullable();
    table.string("postal_code", 20).nullable();

    table.boolean("is_default").notNullable().defaultTo(false);

    table.timestamps(true, true);

    table.index("user_id");
    table.index(["user_id", "is_default"]);
  });
};
/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
    return knex.schema.dropTableIfExists("addresses");
};
