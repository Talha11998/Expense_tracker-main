const Sequelize=require('sequelize');
const sequelize=require('../util/database');

const Forgotpassword = sequelize.define("forgotpassword", {
  id: {
    type: Sequelize.STRING(64),
    allowNull: false,
    primaryKey: true
  },
  active: Sequelize.BOOLEAN,
  expiresby: Sequelize.DATE,
  userId: Sequelize.INTEGER
});

module.exports = Forgotpassword;


