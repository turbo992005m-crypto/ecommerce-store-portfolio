/** @param { import("knex").Knex } knex */
exports.up = function (knex) {
    return knex.schema.createTable("payments", table => {
        table.bigIncrements("id").primary();

        table.bigInteger("order_id")
            .unsigned()
            .notNullable()
            .references("id")
            .inTable("orders")
            .onDelete("RESTRICT");

        // users.id is an integer in the existing schema.
        table.integer("user_id")
            .unsigned()
            .notNullable()
            .references("id")
            .inTable("users")
            .onDelete("RESTRICT");

        table.decimal("amount", 12, 2).notNullable();
        table.string("currency", 3).notNullable().defaultTo("EGP");
        table.string("payment_method", 30).notNullable();
        table.string("status", 30).notNullable().defaultTo("pending");
        table.string("transaction_id", 255).nullable().unique();
        table.timestamp("paid_at", { useTz: true }).nullable();
        table.timestamps(true, true);

        table.index("order_id", "payments_order_id_index");
        table.index(["user_id", "created_at"], "payments_user_created_index");
        table.index("status", "payments_status_index");
    });
};

/** @param { import("knex").Knex } knex */
exports.down = function (knex) {
    return knex.schema.dropTableIfExists("payments");
};
