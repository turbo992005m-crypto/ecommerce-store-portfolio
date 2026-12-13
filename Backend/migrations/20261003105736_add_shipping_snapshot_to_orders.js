/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
    return knex.schema.alterTable("orders", function (table) {
        table.string("shipping_name", 100).notNullable();
        table.string("shipping_phone", 30).notNullable();

        table.string("shipping_country", 100).notNullable();
        table.string("shipping_city", 100).notNullable();
        table.string("shipping_area", 100).notNullable();

        table.string("shipping_street", 255).notNullable();
        table.string("shipping_building", 50).nullable();
        table.string("shipping_apartment", 50).nullable();
        table.string("shipping_postal_code", 20).nullable();
    });
};


/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
    return knex.schema.alterTable("orders", function (table) {
        table.dropColumn("shipping_name");
        table.dropColumn("shipping_phone");
        table.dropColumn("shipping_country");
        table.dropColumn("shipping_city");
        table.dropColumn("shipping_area");
        table.dropColumn("shipping_street");
        table.dropColumn("shipping_building");
        table.dropColumn("shipping_apartment");
        table.dropColumn("shipping_postal_code");
    });
};
