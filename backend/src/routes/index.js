import { Router } from 'express';
import pool from '../config/db.js';
import newCollectionsRouter from './newCollections.js';
import whyChooseUsRouter from './whyChooseUs.js';
import roomsRouter from './rooms.js';
import categoriesRouter from './categories.js';
import reviewsRouter from './reviews.js';
import heroRouter from './hero.js';
import premiumBannerRouter from './premiumBanner.js';
import footerRouter from './footer.js';

const router = Router();

router.use('/new-collections', newCollectionsRouter);
router.use('/collections', newCollectionsRouter);
router.use('/why-choose-us', whyChooseUsRouter);
router.use('/rooms', roomsRouter);
router.use('/categories', categoriesRouter);
router.use('/reviews', reviewsRouter);
router.use('/hero', heroRouter);
router.use('/premium-banners', premiumBannerRouter);
router.use('/footer', footerRouter);

// Diagnostics: check DB connection and table existence
router.get('/_diagnostics/db', async (req, res, next) => {
  try {
    const [ok] = await pool.query('SELECT 1 AS ok');
    const [tables] = await pool.query("SHOW TABLES FROM `" + (process.env.DB_NAME || 'assign_db') + "`");
    res.json({ ok, tables });
  } catch (err) {
    next(err);
  }
});

export default router;



