/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
    return knex.schema.alterTable("products", function (table) {
        table.bigInteger("category_id")
            .unsigned()
            .nullable()
            .references("id")
            .inTable("categories")
            .onDelete("RESTRICT");

        table.index("category_id");
    });
};
/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
    return knex.schema.alterTable("products", function (table) {
        table.dropColumn("category_id");
    });
};