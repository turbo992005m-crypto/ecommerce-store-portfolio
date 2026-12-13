/** @param { import("knex").Knex } knex */
exports.up = function (knex) {
    return knex.schema.createTable("wishlist_items", table => {
        table.bigIncrements("id").primary();

        // users.id is an integer in the existing schema.
        table.integer("user_id")
            .unsigned()
            .notNullable()
            .references("id")
            .inTable("users")
            .onDelete("CASCADE");

        table.bigInteger("product_id")
            .unsigned()
            .notNullable()
            .references("id")
            .inTable("products")
            .onDelete("CASCADE");

        table.timestamp("created_at", { useTz: true })
            .notNullable()
            .defaultTo(knex.fn.now());
        table.unique(["user_id", "product_id"], "wishlist_user_product_unique");
        table.index("product_id", "wishlist_product_id_index");
    });
};

/** @param { import("knex").Knex } knex */
exports.down = function (knex) {
    return knex.schema.dropTableIfExists("wishlist_items");
};
