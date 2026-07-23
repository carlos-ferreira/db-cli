
import { DatabaseEnvironmentConfig, DatabaseProvider } from "../config/types.js";
import { PostgresDatabase } from "./postgres.js";
import { MySqlDatabase } from "./mysql.js";
import { DatabaseClient } from "./types.js";


export class DatabaseFactory {
    static createDatabase(provider: DatabaseProvider, config: DatabaseEnvironmentConfig): DatabaseClient {
        switch (provider) {
            case "postgres":
                return new PostgresDatabase(config);
            case 'mysql':
                return new MySqlDatabase(config);
            default:
                throw new Error(`Unsupported database provider: ${provider}`);
        }
    }
}