// Sincronia entre a janela dos slides e a do prompter.
// Três canais, todos com o mesmo formato de mensagem; vale sempre o comando mais recente:
//  1. postMessage direto entre o prompter e a janela que ele abriu (funciona até abrindo o arquivo do disco);
//  2. BroadcastChannel (mesmo endereço, mesmo navegador);
//  3. evento "storage" do localStorage, como reserva.
const Sync = (() => {
  const KEY = 'defesa:cur', BEAT = 'defesa:beat:', TAG = 'defesa-tcc';
  const now = () => Date.now();
  let ch = null;
  try { ch = new BroadcastChannel(TAG); } catch (e) {}
  let last = null, lastT = 0, popup = null;
  const known = new WeakSet();
  const onGo = [], onBeat = [], onPeer = [], onAsk = [];

  function peers() {
    const list = [];
    try { if (window.opener && !window.opener.closed) list.push(window.opener); } catch (e) {}
    try { if (popup && !popup.closed) list.push(popup); } catch (e) {}
    return list;
  }
  function post(msg) {
    msg.tag = TAG;
    if (ch) { try { ch.postMessage(msg); } catch (e) {} }
    for (const p of peers()) { try { p.postMessage(msg, '*'); } catch (e) {} }
  }
  function receive(d, source) {
    if (!d || d.tag !== TAG) return;
    if (source && source !== window && !known.has(source)) {
      known.add(source);                    // primeira mensagem desta janela (aberta agora ou após recarregar)
      if (source !== window.opener) popup = source;
      onPeer.forEach(fn => fn());
    }
    if (d.type === 'go') {
      if (!Number.isInteger(d.i) || !(d.t >= lastT)) return;   // aviso atrasado: ignora
      lastT = d.t;
      if (d.i !== last) { last = d.i; onGo.forEach(fn => fn(d.i)); }
    } else if (d.type === 'beat') onBeat.forEach(fn => fn(d.name));
    else if (d.type === 'ask') onAsk.forEach(fn => fn());
  }
  if (ch) ch.addEventListener('message', e => receive(e.data, null));
  window.addEventListener('message', e => receive(e.data, e.source));
  window.addEventListener('storage', e => {
    if (e.key === KEY && e.newValue) { try { const v = JSON.parse(e.newValue); receive({ tag: TAG, type: 'go', i: v.i, t: v.t }, null); } catch (x) {} }
  });

  function load(d) { try { const v = JSON.parse(localStorage.getItem(KEY)); return v && Number.isInteger(v.i) ? v.i : d; } catch (e) { return d; } }
  function send(i) {
    const t = now();
    last = i; lastT = t;
    post({ type: 'go', i, t });
    try { localStorage.setItem(KEY, JSON.stringify({ i, t })); } catch (e) {}
  }
  function listen(fn) { onGo.push(fn); }
  function heartbeat(name) {
    const beat = () => { post({ type: 'beat', name }); try { localStorage.setItem(BEAT + name, String(now())); } catch (e) {} };
    beat(); setInterval(beat, 1000);
  }
  function watch(name, fn) {
    let seen = 0;
    onBeat.push(n => { if (n === name) seen = now(); });
    setInterval(() => {
      let t = seen; try { t = Math.max(t, +localStorage.getItem(BEAT + name) || 0); } catch (e) {}
      fn(now() - t < 3000);
    }, 1000);
  }
  function setPopup(w) { popup = w; }
  function onNewPeer(fn) { onPeer.push(fn); }
  function ask() { post({ type: 'ask' }); }
  function onAskState(fn) { onAsk.push(fn); }
  return { load, send, listen, heartbeat, watch, setPopup, onNewPeer, ask, onAskState };
})();
