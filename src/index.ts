import process from "node:process";
import { loadConfig } from "./config/config.js";

import type { QueryOptions } from "./config/types.js";
import { Command } from "commander";
import { DatabaseFactory } from "./database/factory.js";

async function main() {
  const config = await loadConfig("./config.json");
  console.log(config.databases);

  const program = new Command();

  program
    .name("db")
    .description("Query configured databases")
    .version("0.1.0");

  program
    .command("query")
    .argument("<database>", "database name")
    .argument("<sql>", "SQL query")
    .option("-e, --env <environment>", "environment", "dev")
    .action(async (database: string, sql: string, options: QueryOptions) => {
      console.log({
        database,
        environment: options.env,
        sql,
      });

      console.log({
        provider: config.databases[database].provider,
        config: config.databases[database].environments[options.env],
      });

      DatabaseFactory.createDatabase(config.databases[database].provider, config.databases[database].environments[options.env])
        .query(sql)
        .then((result) => {
          console.log("Query result:", result);
        });
    });

  program.parse();

}

await main().catch((error) => {
  console.error(error);
  process.exit(1);
});