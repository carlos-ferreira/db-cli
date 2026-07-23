import { DatabaseEnvironmentConfig } from "../config/types.js";
import { DatabaseClient } from "./types.js";
import pg from "pg";

const { Client } = pg;
export class PostgresDatabase implements DatabaseClient {
    private readonly config: DatabaseEnvironmentConfig;

    constructor(config: DatabaseEnvironmentConfig) {
        this.config = config;
    }

    async query(sql: string, params?: any[]): Promise<any> {
        console.log(this.config);

        const client = new Client({
            host: this.config.host,
            port: this.config.port,
            database: this.config.database,
            user: this.config.user,
            password: this.config.password,
        });

        try {
            await client.connect();
            const result = await client.query(sql, params);
            console.log(`${result.rowCount ?? 0} row(s)`);
            return result.rows;
        } finally {
            await client.end();
        }
    }
}