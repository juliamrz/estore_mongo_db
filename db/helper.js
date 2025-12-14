import { getDb } from './db.js';

export const Collections = Object.freeze({
  GOODS: 'goods',
  CATEGORIES: 'cats',
  PAGES: 'pages',
});

export const getGoods = async (filter = {}, props = {}) => {
  const { limit = Infinity } = props;
  const db = getDb(process.env.DB_NAME);
  const collection = db.collection(Collections.GOODS);

  const cursor = collection.find(filter).limit(limit);
  return await cursor.toArray();
}

export const getCategoryList = async () => {
  const db = getDb(process.env.DB_NAME);
  const collection = db.collection(Collections.CATEGORIES);

  return await collection.find().toArray();
}

export const getPageByUrl = async (url) => {
  const db = getDb(process.env.DB_NAME);
  const collection = db.collection(Collections.PAGES);

  return await collection.findOne({ 'url': url });
}
