module.exports = (sequelize, DataTypes) => {
  const Upload = sequelize.define("Upload", {
    filename: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    url: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    uploader: {
      type: DataTypes.STRING(45),
      allowNull: false,
    },
  }, {
    tableName: "uploads",
    underscored: true,
    timestamps: true,
  });

  return Upload;
};
