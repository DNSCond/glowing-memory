import {Hono} from 'hono';
import {serve} from '@hono/node-server';
import {createServer, getServerPort} from '@devvit/web/server';
import {menu} from "./internal/menu.ts";
import {redditObjects} from "./api/redditObjects.ts";


const app = new Hono;
const api = new Hono;
const internal = new Hono;

internal.route('/menu', menu);

app.route('/api', api);
api.route('/reddit', redditObjects);
app.route('/internal', internal);

serve({fetch: app.fetch, createServer, port: getServerPort()});
