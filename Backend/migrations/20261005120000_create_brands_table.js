/** @param { import("knex").Knex } knex */
exports.up = async function (knex) {
    await knex.schema.createTable("brands", table => {
        table.bigIncrements("id").primary();
        table.string("name", 150).notNullable().unique();
        table.string("slug", 160).notNullable().unique();
        table.text("description").nullable();
        table.string("logo", 2048).nullable();
        table.boolean("is_active").notNullable().defaultTo(true);
        table.timestamps(true, true);

        table.index(["is_active", "name"], "brands_active_name_idx");
    });

    await knex.schema.alterTable("products", table => {
        table.bigInteger("brand_id").unsigned().nullable();
        table.foreign("brand_id", "products_brand_id_foreign")
            .references("id")
            .inTable("brands")
            .onDelete("SET NULL");
        table.index("brand_id", "products_brand_id_idx");
    });
};

/** @param { import("knex").Knex } knex */
exports.down = async function (knex) {
    await knex.schema.alterTable("products", table => {
        table.dropForeign("brand_id", "products_brand_id_foreign");
        table.dropIndex("brand_id", "products_brand_id_idx");
        table.dropColumn("brand_id");
    });

    await knex.schema.dropTableIfExists("brands");
};
