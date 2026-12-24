/* Pratinjau tautan twibbon (WhatsApp, dll): menyisipkan judul + gambar kampanye ke tag Open Graph.
   Isi halaman tetap sama; tampilan dirender oleh js/halaman.js seperti biasa. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const BASE = 'https://osis-smkn1sintang.vercel.app';
const SB = 'https://pwujkopkwbzpsbwswzdv.supabase.co', KEY = 'sb_publishable_CFDNmt8BkjnNuVV4vHoejg_QMUP7d3h';
const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const abs = (u) => !u ? BASE + '/assets/img/og-default.jpg' : /^https?:/.test(u) ? u : BASE + '/' + u.replace(/^\//, '');

async function cari(id) {
  try {
    const r = await fetch(SB + '/rest/v1/osis_konten?select=data&jenis=eq.twibbon&aktif=eq.true&data-%3E%3Eid=eq.' + encodeURIComponent(id), { headers: { apikey: KEY, Authorization: 'Bearer ' + KEY } });
    if (r.ok) { const a = await r.json(); if (a[0]) return a[0].data; }
  } catch (e) {}
  try {
    const ctx = { window: {} }; ctx.window.fetch = undefined; vm.createContext(ctx);
    vm.runInContext(fs.readFileSync(path.join(process.cwd(), 'js/data.js'), 'utf8'), ctx);
    return (ctx.window.OSIS.twibbon || []).filter((b) => b.id === id)[0] || null;
  } catch (e) { return null; }
}

module.exports = async (req, res) => {
  let html = fs.readFileSync(path.join(process.cwd(), 'pages/twibbon.html'), 'utf8');
  const id = (req.query && req.query.id) || '';
  const b = id ? await cari(id) : null;
  if (b) {
    const url = BASE + '/twibbon/' + encodeURIComponent(id), desc = (b.deskripsi || '').slice(0, 200), title = b.judul + ' | Twibbon OSIS SMK Negeri 1 Sintang';
    const set = (re, v) => { html = html.replace(re, v); };
    set(/<title>.*?<\/title>/, '<title>' + esc(title) + '</title>');
    set(/(<meta name="description" content=")[^"]*(")/, '$1' + esc(desc) + '$2');
    set(/(<meta property="og:title" content=")[^"]*(")/, '$1' + esc(b.judul) + '$2');
    set(/(<meta property="og:description" content=")[^"]*(")/, '$1' + esc(desc) + '$2');
    set(/(<meta property="og:image" content=")[^"]*(")/, '$1' + esc(abs(b.preview || (b.bingkai && (b.bingkai[0].src || b.bingkai[0])))) + '$2');
    set(/(<meta property="og:url" content=")[^"]*(")/, '$1' + esc(url) + '$2');
    set(/(<meta property="og:type" content=")[^"]*(")/, '$1website$2');
  }
  html = html.replace('<base href="../">', '<base href="/">');
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=3600');
  res.status(200).send(html);
};
