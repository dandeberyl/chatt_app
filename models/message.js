module.exports = (sequelize, DataTypes) => {
  const Message = sequelize.define(
    "Message",
    {
      username: {
        type: DataTypes.STRING(45),
        allowNull: false,
      },
      message: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
    },
    {
      tableName: "messages",
      underscored: true,
      timestamps: true,
    }
  );

  return Message;
};
