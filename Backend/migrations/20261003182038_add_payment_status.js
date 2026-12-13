/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
    return knex.schema.alterTable("orders", function (table) {
        table
            .string("payment_status", 30)
            .notNullable()
            .defaultTo("pending");

        table.index(["payment_status"], "orders_payment_status_index");
    });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
    return knex.schema.alterTable("orders", function (table) {
        table.dropIndex(["payment_status"], "orders_payment_status_index");
        table.dropColumn("payment_status");
    });
};