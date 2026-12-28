const Sequelize = require('sequelize');
console.log("MYSQL2 PATH:", require.resolve("mysql2"));

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.RDS_ENDPOINT,
    port: Number(process.env.DB_PORT || 4000),
    dialect: 'mysql',
    dialectOptions: {
      ssl: {
        minVersion: 'TLSv1.2',
        rejectUnauthorized: true
      }
    },
    logging: console.log
  }
);

module.exports = sequelize;
