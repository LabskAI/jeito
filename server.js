import { createServer } from './vendor/server/simple-server.js';
const port = Number(process.env.PORT || 2211), host = process.env.HOST || '127.0.0.1';
createServer({ publicDir: new URL('./public', import.meta.url).pathname, spa: false }).listen(port, host, () => console.log(`http://${host}:${port}`));
