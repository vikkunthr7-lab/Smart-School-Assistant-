/* Smart School: shared storage through server.js.
   When app.html is opened from the school server (http://...), every ssa_* record is kept on the server,
   so all laptops share it. Opened as a plain file (file://), nothing changes and each browser keeps its own data.
   Kept on each device only: the login session, dark mode and the AI keys. */
(function(){
  if(!/^https?:$/.test(location.protocol)) return;
  var real; try { real = window.localStorage; } catch(e){ return; }
  var LOCAL = { ssa_session:1, ssa_dark:1, ssa_ai_key:1, ssa_openai_model:1, ssa_gemini_model:1 };
  function isLocal(k){ return k.indexOf("ssa_") !== 0 || LOCAL[k] === 1; }

  /* 1) load everything from the server before the app starts */
  var first;
  try {
    var x = new XMLHttpRequest(); x.open("GET", "/api/store", false); x.send(null);
    if(x.status !== 200) return;
    first = JSON.parse(x.responseText);
  } catch(e){ return; }
  var cache = first.items || {}, version = first.version || 0;

  /* 2) first time: the server is empty, so move this browser's existing data up to it */
  if(first.empty){
    var seed = {}, n = 0;
    for(var i = 0; i < real.length; i++){ var k = real.key(i); if(k && !isLocal(k)){ seed[k] = real.getItem(k); n++; } }
    if(n){
      try {
        var y = new XMLHttpRequest(); y.open("POST", "/api/batch", false); y.setRequestHeader("Content-Type", "application/json");
        y.send(JSON.stringify({ sets: seed }));
        if(y.status === 200){ cache = seed; var r = JSON.parse(y.responseText); if(r.version) version = r.version; }
      } catch(e){}
    }
  }

  /* 3) write-through queue */
  var pend = { sets: {}, removes: {} }, timer = null, busy = false;
  function schedule(ms){ if(!timer) timer = setTimeout(flush, ms == null ? 120 : ms); }
  function flush(){
    timer = null;
    var sets = pend.sets, removes = Object.keys(pend.removes);
    if(!Object.keys(sets).length && !removes.length) return;
    if(busy){ schedule(300); return; }
    busy = true; pend = { sets: {}, removes: {} };
    fetch("/api/batch", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ sets: sets, removes: removes }), keepalive: sets && JSON.stringify(sets).length < 60000 })
      .then(function(r){ if(!r.ok) throw 0; })
      .catch(function(){ /* server unreachable: put the changes back and retry */
        Object.keys(sets).forEach(function(k){ if(!(k in pend.sets) && !(k in pend.removes)) pend.sets[k] = sets[k]; });
        removes.forEach(function(k){ if(!(k in pend.sets) && !(k in pend.removes)) pend.removes[k] = 1; });
        schedule(3000);
      })
      .then(function(){ busy = false; if(Object.keys(pend.sets).length || Object.keys(pend.removes).length) schedule(); });
  }
  window.addEventListener("pagehide", function(){ if(timer){ clearTimeout(timer); flush(); } });

  /* 4) storage object the app uses instead of the browser one */
  function sharedKeys(){ return Object.keys(cache); }
  function localKeys(){ var a = []; for(var i = 0; i < real.length; i++){ var k = real.key(i); if(k && isLocal(k)) a.push(k); } return a; }
  var shim = {
    get length(){ return sharedKeys().length + localKeys().length; },
    key: function(i){ var a = sharedKeys().concat(localKeys()); return i >= 0 && i < a.length ? a[i] : null; },
    getItem: function(k){ k = String(k); if(isLocal(k)) return real.getItem(k); return Object.prototype.hasOwnProperty.call(cache, k) ? cache[k] : null; },
    setItem: function(k, v){ k = String(k); v = String(v); if(isLocal(k)) return real.setItem(k, v); cache[k] = v; delete pend.removes[k]; pend.sets[k] = v; schedule(); },
    removeItem: function(k){ k = String(k); if(isLocal(k)) return real.removeItem(k); if(k in cache){ delete cache[k]; delete pend.sets[k]; pend.removes[k] = 1; schedule(); } },
    clear: function(){ sharedKeys().forEach(function(k){ delete cache[k]; delete pend.sets[k]; pend.removes[k] = 1; }); localKeys().forEach(function(k){ real.removeItem(k); }); schedule(); }
  };
  try { Object.defineProperty(window, "localStorage", { value: shim, configurable: true, writable: true }); }
  catch(e){ return; }

  /* 5) pick up changes made on other laptops every few seconds */
  function notify(k, nv, ov){
    try { window.dispatchEvent(new StorageEvent("storage", { key: k, newValue: nv, oldValue: ov, url: location.href })); } catch(e){}
  }
  function poll(){
    fetch("/api/changes?since=" + version, { cache: "no-store" }).then(function(r){ return r.json(); }).then(function(d){
      if(!d || typeof d.version !== "number") return;
      Object.keys(d.changed || {}).forEach(function(k){
        if(k in pend.sets || k in pend.removes) return;           /* this laptop's newer change wins */
        var nv = d.changed[k]; if(cache[k] === nv) return;
        var ov = Object.prototype.hasOwnProperty.call(cache, k) ? cache[k] : null;
        cache[k] = nv; notify(k, nv, ov);
      });
      (d.removed || []).forEach(function(k){
        if(k in pend.sets || !(k in cache)) return;
        var ov = cache[k]; delete cache[k]; notify(k, null, ov);
      });
      version = d.version;
    }).catch(function(){});
  }
  setInterval(poll, 3000);
  window.SSA_SERVER_SYNC = true;
})();
