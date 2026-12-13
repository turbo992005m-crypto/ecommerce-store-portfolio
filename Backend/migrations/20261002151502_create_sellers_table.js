/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
    return knex.schema.createTable("sellers", function (table) {
        table.increments("id").primary();

        table.integer("user_id")
            .unsigned()
            .notNullable()
            .unique()
            .references("id")
            .inTable("users")
            .onDelete("CASCADE");

        table.string("store_name", 150).notNullable();

        table.text("store_description").nullable();

        table.enum("status", [
            "pending",
            "approved",
            "suspended",
            "rejected"
        ])
            .notNullable()
            .defaultTo("pending");

        table.decimal("commission_rate", 5, 2)
            .notNullable()
            .defaultTo(10.00);

        table.timestamps(true, true);

        table.index(["status"], "sellers_status_index");
    });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
    return knex.schema.dropTableIfExists("sellers");
};