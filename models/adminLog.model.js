module.exports = (sequelize, DataTypes) => {
  return sequelize.define('adminLog', {
    action: {
      type: DataTypes.STRING,
      allowNull: false
    },
    timestamp: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }
  });
};
