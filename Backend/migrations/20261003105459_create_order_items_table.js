/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
    return knex.schema.createTable("order_items", function (table) {
        table.bigIncrements("id").primary();

        table.bigInteger("seller_order_id")
            .unsigned()
            .notNullable()
            .references("id")
            .inTable("seller_orders")
            .onDelete("RESTRICT");

        table.bigInteger("product_id")
            .unsigned()
            .notNullable()
            .references("id")
            .inTable("products")
            .onDelete("RESTRICT");

        table.string("product_name", 150).notNullable();

        table.decimal("price", 12, 2).notNullable();

        table.integer("quantity")
            .unsigned()
            .notNullable();

        table.decimal("subtotal", 12, 2).notNullable();

        table.timestamps(true, true);

        table.index("product_id");
        table.index("seller_order_id");
    });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
    return knex.schema.dropTableIfExists("order_items");
};