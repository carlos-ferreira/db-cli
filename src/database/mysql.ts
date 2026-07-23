import mysql from "mysql2/promise";
import type { DatabaseClient } from "./types.js";
import type { DatabaseEnvironmentConfig } from "../config/types.js";

export class MySqlDatabase implements DatabaseClient {
    constructor(
        private readonly config: DatabaseEnvironmentConfig,
    ) { }

    async query(sql: string,): Promise<unknown> {
        const connection = await mysql.createConnection({
            host: this.config.host,
            port: this.config.port,
            user: this.config.user,
            password: this.config.password,
            database: this.config.database,
        });

        try {
            const [rows] = await connection.execute(sql);
            return rows;
        } finally {
            await connection.end();
        }
    }
}