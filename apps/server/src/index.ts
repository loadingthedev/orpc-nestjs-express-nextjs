import 'dotenv/config';
import { RPCHandler } from '@orpc/server/node';
import { toNodeHandler } from 'better-auth/node';
import cors from 'cors';
import express from 'express';
import { auth } from './lib/auth';
import { createContext } from './lib/context';
import { openapiHandler } from './lib/orpc-openapi';
import { appRouter } from './routers';

const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || '',
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  })
);

app.all('/api/auth{/*path}', toNodeHandler(auth));

app.use('/api{*path}', async (req, res, next) => {
  const result = await openapiHandler.handle(req, res, {
    prefix: '/api',
    context: await createContext({ req }),
  });
  if (!result.matched) {
    res.statusCode = 404;
    res.end('No procedure matched');
  }
  next();
});

const handler = new RPCHandler(appRouter);
app.use('/rpc{*path}', async (req, res, next) => {
  const { matched } = await handler.handle(req, res, {
    prefix: '/rpc',
    context: await createContext({ req }),
  });
  if (matched) {
    return;
  }
  next();
});

app.use(express.json());

app.get('/', (_req, res) => {
  res.status(200).send('OK');
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  // biome-ignore lint/suspicious/noConsole: not needed
  console.log(`Server is running on port ${port}`);
});
