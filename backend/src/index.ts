import Koa from 'koa';
import bodyParser from 'koa-bodyparser';
import cors from '@koa/cors';
import { config } from './config/env.js';
import { designRoutes } from './routes/design.routes.js';
import { brandRoutes } from './routes/brand.routes.js';
import { streamRoutes } from './routes/stream.routes.js';
import { errorMiddleware, requestLogger } from './middleware/error.middleware.js';

const app = new Koa();

app.use(cors({
  origin: config.cors.origin,
  credentials: true,
}));

app.use(bodyParser());

app.use(errorMiddleware);
app.use(requestLogger);

app.use(designRoutes.routes());
app.use(designRoutes.allowedMethods());
app.use(brandRoutes.routes());
app.use(brandRoutes.allowedMethods());
app.use(streamRoutes.routes());
app.use(streamRoutes.allowedMethods());

app.use(async (ctx) => {
  if (ctx.path === '/health') {
    ctx.body = { status: 'ok', timestamp: new Date().toISOString() };
    return;
  }
  
  if (ctx.path === '/') {
    ctx.body = {
      name: 'AI Design Canvas API',
      version: '1.0.0',
      description: 'Powered by OrkaJS - Create beautiful, on-brand designs with AI',
      endpoints: {
        designs: '/api/designs',
        brands: '/api/brands',
        health: '/health',
      },
    };
    return;
  }
});

app.listen(config.server.port, () => {
  console.log(`
╔═══════════════════════════════════════════════════════════╗
║                                                           ║
║   🎨 AI Design Canvas Backend                             ║
║   Powered by OrkaJS                                       ║
║                                                           ║
║   Server running on http://localhost:${config.server.port}               ║
║   Environment: ${config.server.nodeEnv.padEnd(40)}║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
  `);
});

export { app };
