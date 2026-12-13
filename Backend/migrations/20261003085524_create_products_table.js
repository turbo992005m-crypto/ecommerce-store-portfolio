/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
    return knex.schema.createTable("products", function (table) {
        table.bigIncrements("id").primary();

        table
            .bigInteger("seller_id")
            .unsigned()
            .notNullable()
            .references("id")
            .inTable("sellers")
            .onDelete("RESTRICT");

        table.string("name", 150).notNullable();

        table.text("description").nullable();

        table
            .decimal("price", 12, 2)
            .notNullable();

        table
            .integer("stock")
            .unsigned()
            .notNullable()
            .defaultTo(0);

        table.boolean("is_active").notNullable().defaultTo(true);

        table.timestamps(true, true);

        table.index("seller_id");
        table.index(["seller_id", "is_active"]);
    });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
      return knex.schema.dropTableIfExists("products");
};
