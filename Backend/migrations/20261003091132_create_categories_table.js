/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
    return knex.schema.createTable("categories", function (table) {
        table.bigIncrements("id").primary();

        table.string("name", 100).notNullable();
        table.string("slug", 120).notNullable().unique();

        table.bigInteger("parent_id")
            .unsigned()
            .nullable()
            .references("id")
            .inTable("categories")
            .onDelete("RESTRICT");

        table.boolean("is_active").notNullable().defaultTo(true);

        table.timestamps(true, true);

        table.index("parent_id");
    });
};


/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
    return knex.schema.dropTableIfExists("categories");
};

