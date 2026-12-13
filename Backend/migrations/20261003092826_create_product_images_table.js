/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
    return knex.schema.createTable("product_images", function (table) {
        table.bigIncrements("id").primary();

        table.bigInteger("product_id")
            .unsigned()
            .notNullable()
            .references("id")
            .inTable("products")
            .onDelete("RESTRICT");

        table.text("image_url").notNullable();
        table.string("alt_text", 255).nullable();
        table.integer("sort_order").unsigned().notNullable().defaultTo(0);

        table.timestamps(true, true);

        table.index(["product_id", "sort_order"]);
    });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
    return knex.schema.dropTableIfExists("product_images");
};