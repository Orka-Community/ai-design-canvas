import type { Context, Next } from 'koa';

export async function errorMiddleware(ctx: Context, next: Next): Promise<void> {
  try {
    await next();
  } catch (error) {
    const err = error as Error & { status?: number; statusCode?: number };
    
    ctx.status = err.status || err.statusCode || 500;
    ctx.body = {
      success: false,
      error: err.message || 'Internal Server Error',
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
    };

    ctx.app.emit('error', err, ctx);
  }
}

export async function requestLogger(ctx: Context, next: Next): Promise<void> {
  const start = Date.now();
  
  await next();
  
  const ms = Date.now() - start;
  console.log(`${ctx.method} ${ctx.url} - ${ctx.status} - ${ms}ms`);
}
