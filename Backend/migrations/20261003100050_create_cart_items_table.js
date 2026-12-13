/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
    return knex.schema.createTable("cart_items", function (table) {
        table.bigIncrements("id").primary();

        table.bigInteger("cart_id")
            .unsigned()
            .notNullable()
            .references("id")
            .inTable("carts")
            .onDelete("CASCADE");

        table.bigInteger("product_id")
            .unsigned()
            .notNullable()
            .references("id")
            .inTable("products")
            .onDelete("RESTRICT");

        table.integer("quantity").unsigned().notNullable();

        table.timestamps(true, true);

        table.unique(["cart_id", "product_id"]);
    });
};
/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
    return knex.schema.dropTableIfExists("cart_items");
};