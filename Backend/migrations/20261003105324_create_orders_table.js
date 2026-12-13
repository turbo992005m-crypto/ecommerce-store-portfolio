/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
    return knex.schema.createTable("orders", function (table) {
        table.bigIncrements("id").primary();

        table.bigInteger("user_id")
            .unsigned()
            .notNullable()
            .references("id")
            .inTable("users")
            .onDelete("RESTRICT");

        table.decimal("total", 12, 2).notNullable();

        table.string("status", 30)
            .notNullable()
            .defaultTo("pending");

        table.string("payment_method", 30)
            .notNullable();

        table.timestamps(true, true);

        table.index(["user_id", "created_at"]);
        table.index("status");
    });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
    return knex.schema.dropTableIfExists("orders");
};