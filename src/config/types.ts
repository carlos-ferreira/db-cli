export type DatabaseProvider = "postgres" | "sqlserver" | "mysql";

export interface DatabaseEnvironmentConfig {
  host: string;
  port: number;
  database: string;
  user: string;
  password: string;
}

export interface DatabaseConfig {
  provider: DatabaseProvider;
  environments: Record<string, DatabaseEnvironmentConfig>;
}

export interface AppConfig {
  databases: Record<string, DatabaseConfig>;
}

export type QueryOptions = {
  env: string;
};