import express from 'express';
import dotenv from 'dotenv';

import { MongoClient } from 'mongodb';
import { setClient } from './db/db.js';

// import routes
import mainRouter from './routes/mainRouter.js';
import categoryRouter from './routes/categoryRouter.js';
import aboutRouter from './routes/aboutRouter.js';
import page404Router from './routes/page404Router.js';

dotenv.config();

const PORT = process.env.PORT || 4200;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017';

const app = express();

// setup express app
app.set('view engine', 'pug');
app.set('views', './views');

// connect to DB
const client = new MongoClient(MONGO_URI);
await client.connect();
setClient(client);
console.debug('debug connect to mongoDb: OK');

app.use(express.static('public'));

app.use('/', mainRouter);
app.use('/category', categoryRouter);
app.use('/about', aboutRouter);
app.use(page404Router);

app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
})

import './db/shutdown.js';
