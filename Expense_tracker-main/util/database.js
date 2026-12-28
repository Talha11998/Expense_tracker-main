const Sequelize = require("sequelize");
const mysql2 = require("mysql2");

console.log("MYSQL2 LOADED:", require.resolve("mysql2"));
console.log("MYSQL2 VERSION:", require("mysql2/package.json").version);

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.RDS_ENDPOINT,
        port: 4000,
        dialect: "mysql",

        // Explicitly provide the MySQL driver to Sequelize
        dialectModule: mysql2,

        dialectOptions: {
            ssl: {
                minVersion: "TLSv1.2",
                rejectUnauthorized: true
            }
        },

        logging: false
    }
);

module.exports = sequelize;