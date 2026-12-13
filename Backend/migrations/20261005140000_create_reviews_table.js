/** @param { import("knex").Knex } knex */
exports.up = async function (knex) {
    await knex.schema.createTable("reviews", table => {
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

        table.bigInteger("order_id")
            .unsigned()
            .notNullable()
            .references("id")
            .inTable("orders")
            .onDelete("RESTRICT");

        table.smallint("rating").notNullable();
        table.string("title", 160).notNullable();
        table.text("comment").notNullable();
        table.boolean("is_verified_purchase").notNullable().defaultTo(false);
        table.boolean("is_approved").notNullable().defaultTo(false);
        table.timestamps(true, true);

        table.unique(["user_id", "product_id"], "reviews_user_product_unique");
        table.index(["product_id", "is_approved", "created_at"], "reviews_public_list_index");
    });

    await knex.raw(
        "ALTER TABLE reviews ADD CONSTRAINT reviews_rating_range_check CHECK (rating BETWEEN 1 AND 5)"
    );
};

/** @param { import("knex").Knex } knex */
exports.down = function (knex) {
    return knex.schema.dropTableIfExists("reviews");
};
