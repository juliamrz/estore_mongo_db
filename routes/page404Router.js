import express from 'express';
const router = express.Router();

import { getGoods, getCategoryList } from '../db/helper.js';

router.use(async (req, res) => {
  const goods = await getGoods({}, {limit: 3});
  const categories = await getCategoryList();

  res.status(404).render('page404', { goods, categories });
})

export default router;
