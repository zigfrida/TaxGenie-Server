import { dbConfig } from "./config/db.config";
import { Sequelize } from "sequelize-typescript";

import TaxProfileModel from "./models/taxprofile.model";

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
    host: dbConfig.HOST,
    dialect: "postgres",
    port: dbConfig.PORT,
    models: [TaxProfileModel],
    pool: {
        max: dbConfig.pool.max,
        min: dbConfig.pool.min,
        acquire: dbConfig.pool.acquire,
        idle: dbConfig.pool.idle,
    },
    logging: false,
});

export { sequelize };
