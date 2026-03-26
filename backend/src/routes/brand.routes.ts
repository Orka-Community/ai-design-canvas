import Router from '@koa/router';
import { brandController } from '../controllers/brand.controller.js';

const router = new Router({ prefix: '/api/brands' });

router.post('/analyze', (ctx) => brandController.analyzeBrand(ctx));
router.get('/', (ctx) => brandController.getAllBrands(ctx));
router.get('/:id', (ctx) => brandController.getBrand(ctx));
router.delete('/:id', (ctx) => brandController.deleteBrand(ctx));

export { router as brandRoutes };
