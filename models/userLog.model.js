module.exports = (sequelize, DataTypes) => {
  return sequelize.define('userLog', {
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
