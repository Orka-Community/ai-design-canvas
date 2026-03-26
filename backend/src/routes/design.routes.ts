import Router from '@koa/router';
import { designController } from '../controllers/design.controller.js';

const router = new Router({ prefix: '/api/designs' });

router.post('/', (ctx) => designController.createDesign(ctx));
router.get('/', (ctx) => designController.getAllDesigns(ctx));
router.get('/:id', (ctx) => designController.getDesign(ctx));
router.post('/:id/improve', (ctx) => designController.improveDesign(ctx));
router.get('/:id/suggestions', (ctx) => designController.getSuggestions(ctx));
router.delete('/:id', (ctx) => designController.deleteDesign(ctx));

export { router as designRoutes };
