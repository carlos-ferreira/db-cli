export interface DatabaseClient {
    query: (sql: string) => Promise<any>;
}

