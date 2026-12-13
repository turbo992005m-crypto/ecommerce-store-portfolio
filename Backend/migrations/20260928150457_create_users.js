/**
 * Squashed initial schema for a new installation.
 * Later migration files remain as guarded compatibility steps because their
 * names are already recorded by existing databases.
 */
exports.up = async function (knex) {
    if (!(await knex.schema.hasTable("users"))) {
        await knex.schema.createTable("users", (table) => {
            table.increments("id").primary();
            table.string("name", 100).notNullable();
            table.string("email", 255).notNullable().unique();
            table.string("password_hash", 255).notNullable();
            table.string("role", 30).notNullable().defaultTo("customer");
            table.boolean("is_email_verified").notNullable().defaultTo(false);
            table.string("email_verification_code_hash", 64).nullable();
            table.timestamp("email_verification_expires_at", { useTz: true }).nullable();
            table.string("password_reset_token_hash", 64).nullable();
            table.timestamp("password_reset_expires_at", { useTz: true }).nullable();
            table.timestamps(true, true);
        });
    }

    if (!(await knex.schema.hasTable("refresh_tokens"))) {
        await knex.schema.createTable("refresh_tokens", (table) => {
            table.bigIncrements("id").primary();
            table.integer("user_id").notNullable()
                .references("id").inTable("users").onDelete("CASCADE");
            table.string("token_hash", 64).notNullable().unique();
            table.timestamp("expires_at", { useTz: true }).notNullable();
            table.timestamp("revoked_at", { useTz: true }).nullable();
            table.text("user_agent").nullable();
            table.string("ip_address", 45).nullable();
            table.timestamps(true, true);
            table.index("user_id");
            table.index("expires_at");
            table.index(["user_id", "expires_at"], "refresh_tokens_user_expiry_index");
        });
    }
};

// This migration owns the complete schema, so rolling it back drops both tables.
exports.down = async function (knex) {
    await knex.schema.dropTableIfExists("refresh_tokens");
    await knex.schema.dropTableIfExists("users");
};
