import { Router } from 'express';
const router = Router();

import { getGoods, getCategoryList } from '../db/helper.js';

router.get('/', async (req, res) => {
  const categoryList = await getCategoryList();
  res.render('category_list', { 'categories': categoryList});
});

router.get('/:categoryName', async (req, res) => {
  const { categoryName } = req.params;

  const data = await getGoods({ 'category': categoryName });
  res.render('category_single', { 'goods': data });
})

export default router;
