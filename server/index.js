const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

// Create data dir
const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'client')));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/dishes', require('./routes/dishes'));
app.use('/api/menu', require('./routes/menu'));
app.use('/api/stock', require('./routes/stock'));
app.use('/api/orders', require('./routes/orders'));

const PORT = process.env.PORT || 3500;
app.listen(PORT, () => console.log('АИС Столовая: http://localhost:' + PORT));
