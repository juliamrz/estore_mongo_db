import { Router } from 'express';
const router = Router();

import { getGoods } from '../db/helper.js';

router.get('/', async (req, res) => {
  const data = await getGoods();
  res.render('main', { 'goods': data });
})

export default router;
