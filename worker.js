export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/config') {
      return Response.json({ clientId: env.DERIV_CLIENT_ID || 'YOUR_DERIV_CLIENT_ID' }, {
        headers: { 'Cache-Control': 'no-store', 'Access-Control-Allow-Origin': url.origin }
      });
    }
    if (url.pathname === '/api/health') {
      return Response.json({ ok: true, service: 'Deriv Cloud Bot', hosting: 'Cloudflare Workers' });
    }
    return env.ASSETS.fetch(request);
  }
};
