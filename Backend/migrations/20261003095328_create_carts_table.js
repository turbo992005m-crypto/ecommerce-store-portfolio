/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
    return knex.schema.createTable("carts", function (table) {
        table.bigIncrements("id").primary();

        table.bigInteger("user_id")
            .unsigned()
            .notNullable()
            .unique()
            .references("id")
            .inTable("users")
            .onDelete("CASCADE");

        table.timestamps(true, true);
    });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
    return knex.schema.dropTableIfExists("carts");
};