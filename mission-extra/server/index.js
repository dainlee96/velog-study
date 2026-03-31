const Koa = require('koa');
const Router = require('@koa/router');
const cors = require('@koa/cors');

const app = new Koa();
const router = new Router();

app.use(cors());

router.get('/api/hello', (ctx) => {
  ctx.body = {
    message: 'Hello World from Koa REST API!'
  };
});

app.use(router.routes()).use(router.allowedMethods());

const PORT = 4001;
app.listen(PORT, () => {
  console.log(`Koa server is running on port ${PORT}`);
});
