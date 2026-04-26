const Datastore = require('nedb-promises');
const path = require('path');

const dbDir = path.join(__dirname, '..', '..', 'data');

const users = Datastore.create({ filename: path.join(dbDir, 'users.db'), autoload: true });
const dishes = Datastore.create({ filename: path.join(dbDir, 'dishes.db'), autoload: true });
const ingredients = Datastore.create({ filename: path.join(dbDir, 'ingredients.db'), autoload: true });
const menu = Datastore.create({ filename: path.join(dbDir, 'menu.db'), autoload: true });
const stock = Datastore.create({ filename: path.join(dbDir, 'stock.db'), autoload: true });
const stockMovements = Datastore.create({ filename: path.join(dbDir, 'movements.db'), autoload: true });
const orders = Datastore.create({ filename: path.join(dbDir, 'orders.db'), autoload: true });

module.exports = { users, dishes, ingredients, menu, stock, stockMovements, orders };
