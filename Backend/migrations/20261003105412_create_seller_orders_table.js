/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
    return knex.schema.createTable("seller_orders", function (table) {
        table.bigIncrements("id").primary();

        table.bigInteger("order_id")
            .unsigned()
            .notNullable()
            .references("id")
            .inTable("orders")
            .onDelete("RESTRICT");

        table.bigInteger("seller_id")
            .unsigned()
            .notNullable()
            .references("id")
            .inTable("sellers")
            .onDelete("RESTRICT");

        table.decimal("subtotal", 12, 2).notNullable();

        table.string("status", 30)
            .notNullable()
            .defaultTo("pending");

        table.timestamps(true, true);

        table.unique(["order_id", "seller_id"]);
        table.index("seller_id");
    });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
    return knex.schema.dropTableIfExists("seller_orders");
};