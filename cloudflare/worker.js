// Sermon Notes on Cloudflare. Files in dist/ are served directly; only other addresses reach this Worker.
import admin from '../server/admin.mjs';
import seriesImage from '../server/series-image.mjs';
import series from '../server/series.mjs';
import sermons from '../server/sermons.mjs';

const API = [[/^\/api\/admin\//, admin], [/^\/api\/series-image\//, seriesImage], [/^\/api\/series(\/|$)/, series], [/^\/api\/sermons(\/|$)/, sermons]];
const APP = /^\/(sermons(\/.*)?|series\/.*|admin)$/; // pages the app draws itself

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const api = API.find(([re]) => re.test(url.pathname));
    if (api) return api[1](request);
    if (url.pathname === '/archive') return Response.redirect(new URL('/sermons', url), 301);
    if (APP.test(url.pathname)) return env.ASSETS.fetch(new Request(new URL('/', url), request));
    return env.ASSETS.fetch(request);
  },
};
