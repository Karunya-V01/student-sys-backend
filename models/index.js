const { Sequelize, DataTypes } = require('sequelize');

const sequelize = new Sequelize('testdb', 'root', '', {
  host: 'localhost',
  dialect: 'mysql'
});

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.Admin = require('./admin.model')(sequelize, DataTypes);
db.User = require('./user.model')(sequelize, DataTypes);
db.Student = require('./students')(sequelize, DataTypes);
db.UserLog = require('./userLog.model')(sequelize, DataTypes);  
db.adminLog = require('./adminLog.model')(sequelize, DataTypes);  

db.User.hasMany(db.UserLog, { foreignKey: 'userId' });
db.UserLog.belongsTo(db.User, { foreignKey: 'userId' });
db.adminLog.belongsTo(db.User, { foreignKey: 'userId' });

module.exports = db;
