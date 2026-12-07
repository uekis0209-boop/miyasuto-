// MIYA STRIKE Service Worker
// 更新のたびに VERSION を1つ上げる。上げないと端末に古い版が残る。
const VERSION = 'v19';
const CACHE = 'miyasuto-' + VERSION;
const FONT_CACHE = 'miyasuto-fonts';
// BGM（assets/bgm/）は CORE に入れない。聴いた曲だけ、この別のキャッシュに保存する（版を上げても消さない）
const BGM_CACHE = 'miyasuto-bgm-1';
const CORE = [
  './',
  'index.html',
  'manifest.webmanifest',
  'icon-192.png',
  'icon-512.png',
  'icon-maskable-512.png',
  'apple-touch-icon.png',
  "img/b_brass.webp",
  "img/b_dashi.webp",
  "img/b_gyoza.webp",
  "img/b_icho.webp",
  "img/b_icho_kare.webp",
  "img/b_iwakura.webp",
  "img/b_mitsumon.webp",
  "img/b_mizuchi.webp",
  "img/b_onryo.webp",
  "img/b_raiki.webp",
  "img/bg_eki.webp",
  "img/bg_eki2.webp",
  "img/bg_jutaku.webp",
  "img/bg_kamagawa.webp",
  "img/bg_oya1.webp",
  "img/bg_oya2.webp",
  "img/bg_sando.webp",
  "img/c_hayate.webp",
  "img/c_hayate_k.webp",
  "img/c_hiyori_k.webp",
  "img/c_homura_k.webp",
  "img/c_hijiri.webp",
  "img/c_hiyori.webp",
  "img/c_homura.webp",
  "img/c_kokona.webp",
  "img/c_mio.webp",
  "img/c_mio_k.webp",
  "img/c_mitsuki.webp",
  "img/c_ritsu.webp",
  "img/c_souma.webp",
  "img/c_tesshin.webp",
  "img/e_bike.webp",
  "img/e_domeki.webp",
  "img/e_golem.webp",
  "img/e_gyoza.webp",
  "img/e_hanabi.webp",
  "img/e_horimogu.webp",
  "img/e_ichigo.webp",
  "img/e_ishikoro.webp",
  "img/e_kabuto.webp",
  "img/e_lemon.webp",
  "img/e_magabuna.webp",
  "img/e_mikoshi.webp",
  "img/e_mitsuboshi.webp",
  "img/e_mitsuboshi1.webp",
  "img/e_musha.webp",
  "img/e_raiju.webp",
  "img/e_rappa.webp",
  "img/e_rinne.webp",
  "img/e_shaker.webp",
  "img/e_shutter.webp",
  "img/e_takenoko.webp",
  "img/e_uminashi.webp",
  "img/e_yakisoba.webp",
  "img/e_yugao.webp",
  "img/gc_bell.webp",
  "img/gc_coin.webp",
  "img/gc_raijin.webp",
  "img/gc_shrine.webp",
  "img/gc_shrine2.webp",
  "img/gw_gyozaken.webp",
  "img/gw_hamaya.webp",
  "img/gw_kanpyo.webp",
  "img/gw_mizudeppo.webp",
  "img/gw_oyaishi.webp",
  "img/gw_taiko.webp",
  "img/gw_tetsunabe.webp",
  "img/gw_kinuhou.webp",
  "img/gw_kibuna.webp",
  "img/gw_ichoogi.webp",
  "img/gw_remongyu.webp",
  "img/hayate.webp",
  "img/hayate_f.webp",
  "img/hayate_k.webp",
  "img/hayate_kf.webp",
  "img/hiyori_k.webp",
  "img/hiyori_kf.webp",
  "img/homura_k.webp",
  "img/homura_kf.webp",
  "img/hijiri.webp",
  "img/hijiri_f.webp",
  "img/hiyori.webp",
  "img/hiyori_f.webp",
  "img/homura.webp",
  "img/homura_f.webp",
  "img/kokona.webp",
  "img/kokona_f.webp",
  "img/kv.webp",
  "img/logo.webp",
  "img/map.webp",
  "img/mio.webp",
  "img/mio_f.webp",
  "img/mio_k.webp",
  "img/mio_kf.webp",
  "img/mitsuki.webp",
  "img/mitsuki_f.webp",
  "img/ritsu.webp",
  "img/ritsu_f.webp",
  "img/souma.webp",
  "img/t_bike.webp",
  "img/t_domeki.webp",
  "img/t_drone.webp",
  "img/t_gunner.webp",
  "img/t_gyoza.webp",
  "img/t_hanabi.webp",
  "img/t_horimogu.webp",
  "img/t_hound.webp",
  "img/t_ichigo.webp",
  "img/t_kabuto.webp",
  "img/t_lemon.webp",
  "img/t_mikoshi.webp",
  "img/t_mitsuboshi.webp",
  "img/t_musha.webp",
  "img/t_rappa.webp",
  "img/t_rinne.webp",
  "img/t_shaker.webp",
  "img/t_shutter.webp",
  "img/t_takenoko.webp",
  "img/t_tank.webp",
  "img/t_uminashi.webp",
  "img/t_yakisoba.webp",
  "img/t_yugao.webp",
  "img/tesshin.webp",
  "img/tesshin_f.webp",
  "img/ui_best.webp",
  "img/ui_d1.webp",
  "img/ui_d2.webp",
  "img/ui_d3.webp",
  "img/ui_d4.webp",
  "img/ui_go.webp",
  "img/ui_panel.webp",
  "img/ui_pill.webp",
  "img/ui_pill_on.webp",
  "img/ui_round.webp",
  "img/c_honoka.webp",
  "img/c_reiji.webp",
  "img/honoka.webp",
  "img/honoka_f.webp",
  "img/reiji.webp",
  "img/reiji_f.webp",
];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    // 1枚失敗しても全体を止めない。読めない画像はゲーム側のコード描画で補う。
    await Promise.all(CORE.map(u => c.add(new Request(u, {cache: 'reload'})).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE && k !== FONT_CACHE && k !== BGM_CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Google Fonts：手元にあれば即返し、裏で更新する
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith((async () => {
      const c = await caches.open(FONT_CACHE);
      const hit = await c.match(req);
      const net = fetch(req).then(r => { if (r && (r.ok || r.type === 'opaque')) c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    })());
    return;
  }
  if (url.origin !== location.origin) return;

  // ページ本体：ネット優先（更新を早く届ける）、圏外ならキャッシュ
  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      try {
        // 電波が弱いときは3秒で見切ってキャッシュを使う
        const r = await Promise.race([fetch(req), new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 3000))]);
        if (r && r.ok) { const c = await caches.open(CACHE); c.put('index.html', r.clone()); }
        return r;
      } catch (_) {
        return (await caches.match('index.html')) || (await caches.match('./')) || Response.error();
      }
    })());
    return;
  }

  // BGM：キャッシュ優先。なければ取りに行って保存（ゲームは曲を丸ごと読むので、ふつうは Range なし）
  if (url.pathname.indexOf('/assets/bgm/') >= 0) {
    e.respondWith((async () => {
      const c = await caches.open(BGM_CACHE);
      const key = url.origin + url.pathname;
      const hit = await c.match(key);
      const range = req.headers.get('range');
      if (hit && range) {
        // Range つきで来たときは、保存した曲から切り出して 206 で返す（Safari 対策）
        const buf = await hit.arrayBuffer(), m = /bytes=(\d*)-(\d*)/.exec(range) || [];
        const st = m[1] ? +m[1] : 0, en = m[2] ? Math.min(+m[2], buf.byteLength - 1) : buf.byteLength - 1;
        return new Response(buf.slice(st, en + 1), {status: 206, headers: {'Content-Type': 'audio/mpeg', 'Content-Range': `bytes ${st}-${en}/${buf.byteLength}`, 'Content-Length': String(en - st + 1), 'Accept-Ranges': 'bytes'}});
      }
      if (hit) return hit;
      if (range) return fetch(req);
      try {
        const r = await fetch(key);
        if (r && r.ok && r.status === 200) c.put(key, r.clone());
        return r;
      } catch (_) {
        return Response.error();
      }
    })());
    return;
  }

  // 画像など：キャッシュ優先、なければ取りに行って保存
  e.respondWith((async () => {
    const hit = await caches.match(req, {ignoreSearch: true});
    if (hit) return hit;
    try {
      const r = await fetch(req);
      if (r && r.ok) { const c = await caches.open(CACHE); c.put(req, r.clone()); }
      return r;
    } catch (_) {
      return Response.error();
    }
  })());
});
