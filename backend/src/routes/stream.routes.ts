import Router from '@koa/router';
import { streamController } from '../controllers/stream.controller.js';

const router = new Router({ prefix: '/api/stream' });

router.post('/design', (ctx) => streamController.streamDesign(ctx));

export { router as streamRoutes };
