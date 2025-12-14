import express from 'express';
const router = express.Router();

import { getPageByUrl } from '../db/helper.js';

router.get('/', async (req, res) => {
  const info = await getPageByUrl('about');

  res.render('about', { info });
})

export default router;
