export default (sequelize, DataTypes) => {
  const Category = sequelize.define('Category', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    }
  }, {
    tableName: 'categories',
    underscored: true
  });

  Category.associate = function(models) {
    Category.hasMany(models.Product, { foreignKey: 'categoryId', as: 'products' });
  };
  return Category;
};
