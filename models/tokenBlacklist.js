export default (sequelize, DataTypes) => {
  const TokenBlacklist = sequelize.define('TokenBlacklist', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    token: {
      type: DataTypes.TEXT,
      allowNull: false,
      unique: true
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'user_id'
    },
    expiresAt: {
      type: DataTypes.DATE,
      allowNull: false,
      field: 'expires_at'
    }
  }, {
    tableName: 'token_blacklist',
    underscored: true
  });

  TokenBlacklist.associate = function(models) {
    TokenBlacklist.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
  };

  return TokenBlacklist;
}; 