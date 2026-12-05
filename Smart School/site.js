/* Smart School Assistant - shared behaviour for the public pages */
(function(){
  /* ---------- theme + sidebar ---------- */
  document.body.classList.toggle("dark", localStorage.getItem("ssa_dark") === "true");
  var side = document.getElementById("siteSidebar"), scrim = document.getElementById("siteScrim");
  window.toggleSite = function(force){
    var open = typeof force === "boolean" ? force : !side.classList.contains("open");
    side.classList.toggle("open", open); scrim.classList.toggle("show", open);
  };
  window.toggleSiteTheme = function(){
    var dark = !document.body.classList.contains("dark");
    document.body.classList.toggle("dark", dark);
    localStorage.setItem("ssa_dark", dark);
  };
  document.querySelectorAll(".site-links a").forEach(function(a){ a.addEventListener("click", function(){ toggleSite(false); }); });

  /* ---------- Read Aloud with language choice ---------- */
  var LANGS = [
    {code:"en", tag:"en-IN", native:"English", name:"English"},
    {code:"ta", tag:"ta-IN", native:"தமிழ்",   name:"Tamil"},
    {code:"te", tag:"te-IN", native:"తెలుగు",  name:"Telugu"},
    {code:"hi", tag:"hi-IN", native:"हिन्दी",   name:"Hindi"}
  ];
  var NO_VOICE = {
    en: "No voice found for this language on this device.",
    ta: "இந்தச் சாதனத்தில் தமிழ்க் குரல் இல்லை. சாதன அமைப்புகளில் தமிழ் text-to-speech ஐ நிறுவவும்.",
    te: "ఈ పరికరంలో తెలుగు వాయిస్ లేదు. పరికర సెట్టింగ్స్‌లో తెలుగు text-to-speech ఇన్‌స్టాల్ చేయండి.",
    hi: "इस डिवाइस पर हिन्दी आवाज़ उपलब्ध नहीं है। डिवाइस सेटिंग्स में हिन्दी text-to-speech इंस्टॉल करें।"
  };
  var SEL = "h1,h2,h3,p,.intro-badge,.intro-stat,.portal-action,.intro-primary,.intro-secondary,.intro-footer";
  var T = window.SSA_TRANSLATIONS || {};
  var modal = null, idleLabel = null;

  function clean(t){ return t.replace(/\p{Extended_Pictographic}|\uFE0F/gu, "").replace(/\s+/g, " ").trim(); }
  function byCode(c){ return LANGS.filter(function(l){ return l.code === c; })[0] || LANGS[0]; }
  function savedLang(){ return byCode(localStorage.getItem("smartSchoolLanguage") || "en"); }

  /* the page text, one string per block, in the chosen language */
  function pageText(lang){
    var out = [];
    document.querySelectorAll(".site-main").forEach(function(root){
      root.querySelectorAll(SEL).forEach(function(el){
        var html = el.innerHTML.replace(/<br\s*\/?>/gi, " ").replace(/<\/(b|span|div|strong)>/gi, "$& ");
        var tmp = document.createElement("div"); tmp.innerHTML = html;
        var en = clean(tmp.textContent); if(!en) return;
        var text = en;
        if(lang.code !== "en"){
          var tr = T[en];
          if(!tr || !tr[lang.code]){ console.warn("No " + lang.name + " translation for:", en); return; }
          text = tr[lang.code];
        }
        out.push(text.replace(/[•→]/g, ", "));
      });
    });
    return out;
  }

  function loadVoices(){
    return new Promise(function(resolve){
      var v = speechSynthesis.getVoices();
      if(v.length) return resolve(v);
      var done = false;
      function fin(){ if(done) return; done = true; resolve(speechSynthesis.getVoices()); }
      speechSynthesis.addEventListener("voiceschanged", fin, {once:true});
      setTimeout(fin, 1500);
    });
  }
  function pickVoice(voices, lang){
    var norm = function(v){ return v.lang.toLowerCase().replace("_", "-"); };
    var exact = voices.filter(function(v){ return norm(v) === lang.tag.toLowerCase(); });
    var loose = voices.filter(function(v){ return norm(v).indexOf(lang.code) === 0; });
    return exact[0] || loose[0] || null;
  }

  function setStatus(msg){
    var s = document.getElementById("raStatus"); if(!s) return;
    if(idleLabel === null) idleLabel = s.textContent;
    s.textContent = msg || idleLabel;
  }

  function speak(lang){
    if(!("speechSynthesis" in window)){ alert("Read Aloud is not supported in this browser."); return Promise.resolve(false); }
    speechSynthesis.cancel();
    return loadVoices().then(function(voices){
      var voice = pickVoice(voices, lang);
      if(voices.length && !voice){ showNotice(lang); return false; }        /* voices exist, none for this language */
      var parts = pageText(lang); if(!parts.length) return false;
      localStorage.setItem("smartSchoolLanguage", lang.code);
      parts.forEach(function(text, i){
        var u = new SpeechSynthesisUtterance(text);
        u.lang = lang.tag; if(voice) u.voice = voice;
        u.rate = .9; u.pitch = 1;
        if(i === parts.length - 1){ u.onend = u.onerror = function(){ setStatus(); }; }
        speechSynthesis.speak(u);
      });
      setStatus("🔊 " + lang.native + "…");
      return true;
    });
  }

  function showNotice(lang){
    if(!modal) return;
    var n = modal.querySelector(".ra-notice");
    n.innerHTML = "";
    var a = document.createElement("div"); a.textContent = NO_VOICE[lang.code]; n.appendChild(a);
    if(lang.code !== "en"){ var b = document.createElement("div"); b.textContent = NO_VOICE.en.replace("this language", lang.name); n.appendChild(b); }
    n.style.display = "block";
  }

  function closeModal(){ if(modal){ modal.remove(); modal = null; document.removeEventListener("keydown", onKey); } }
  function onKey(e){ if(e.key === "Escape") closeModal(); }

  /* "▶ Read" -> ask which language first */
  window.readAloud = function(){
    if(modal) return;
    var current = savedLang().code;
    modal = document.createElement("div");
    modal.className = "ra-overlay";
    modal.innerHTML =
      '<div class="ra-box" role="dialog" aria-modal="true" aria-labelledby="raTitle">' +
        '<h2 id="raTitle">🔊 Read Aloud</h2>' +
        '<p class="ra-sub">Choose language<br>மொழியைத் தேர்ந்தெடுக்கவும் • భాషను ఎంచుకోండి • भाषा चुनें</p>' +
        '<div class="ra-grid">' +
          LANGS.map(function(l){
            return '<button type="button" class="ra-lang' + (l.code === current ? " selected" : "") + '" data-code="' + l.code + '">' +
                   '<b>' + l.native + '</b><small>' + l.name + '</small></button>';
          }).join("") +
        '</div>' +
        '<div class="ra-notice" role="alert" style="display:none"></div>' +
        '<button type="button" class="ra-cancel">Cancel</button>' +
      '</div>';
    document.body.appendChild(modal);
    modal.addEventListener("click", function(e){ if(e.target === modal) closeModal(); });
    modal.querySelector(".ra-cancel").onclick = closeModal;
    modal.querySelectorAll(".ra-lang").forEach(function(btn){
      btn.onclick = function(){
        modal.querySelector(".ra-notice").style.display = "none";
        speak(byCode(btn.dataset.code)).then(function(ok){ if(ok) closeModal(); });
      };
    });
    document.addEventListener("keydown", onKey);
    var sel = modal.querySelector(".ra-lang.selected"); if(sel) sel.focus();
  };
  window.stopReadAloud = function(){ if("speechSynthesis" in window) speechSynthesis.cancel(); setStatus(); };
  window.addEventListener("beforeunload", function(){ if("speechSynthesis" in window) speechSynthesis.cancel(); });
})();
