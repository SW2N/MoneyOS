// The app's own page. It holds no records and no key: both arrive only after you connect the phone with a code from your Google page.
// The key is stored so that no script can read it back out, and the last records are stored locked with a second key like it.
(async () => {
  if (window.top !== window.self) return;                                    // never inside another site
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => { });
  const $ = (s) => document.querySelector(s), enc = new TextEncoder(), dec = new TextDecoder();
  const store = await new Promise((ok, no) => { const r = indexedDB.open("money", 1); r.onupgradeneeded = () => r.result.createObjectStore("kv"); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }).catch(() => null);
  const kv = (mode, f) => new Promise((ok, no) => { const t = store.transaction("kv", mode), r = f(t.objectStore("kv")); t.oncomplete = () => ok(r.result); t.onerror = t.onabort = () => no(t.error); });
  const get = (k) => kv("readonly", (s) => s.get(k)), put = (k, v) => kv("readwrite", (s) => s.put(v, k));
  const b64 = (b) => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const post = async (to, body) => { const r = await fetch("https://script.google.com/macros/s/" + to + "/exec", { method: "POST", body: JSON.stringify(body), credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store" }); if (!r.ok) throw Error("Google did not answer"); return r.json(); };
  let me = store && await get("me").catch(() => null), late = 0;

  // ---------- asking Google ----------
  async function ask(q, again) {
    const id = me.id, at = Date.now() + late, once = b64(crypto.getRandomValues(new Uint8Array(16)));
    const r = await post(me.to, { id, at, once, q, sign: b64(await crypto.subtle.sign("HMAC", me.key, enc.encode([id, at, once, q].join("\n")))) });
    if (r.error?.code === "clock" && !again) { late = r.error.now - Date.now(); return ask(q, true); }
    if (r.error?.code === "phone") { await forget(); throw Error(r.error.message); }
    if (r.error && r.error.code !== "refused") throw Error(r.error.message);
    if (r.state) keep(r);
    return JSON.stringify(r);
  }
  const runner = (ok, no) => ({ withSuccessHandler: (f) => runner(f, no), withFailureHandler: (f) => runner(ok, f), api: (q) => { ask(q).then(ok, no); } });
  window.google = { script: { run: runner(() => { }, () => { }) } };

  // ---------- the last records, for opening at once and without internet ----------
  async function keep({ state, about }) { try { const iv = crypto.getRandomValues(new Uint8Array(12)); await put("kept", { iv, data: await crypto.subtle.encrypt({ name: "AES-GCM", iv }, me.box, enc.encode(JSON.stringify({ state, about }))) }); } catch (e) { console.warn("No quick copy", e?.message); } }
  async function kept() { try { const k = await get("kept"); return k && JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: k.iv }, me.box, k.data))); } catch { return null; } }
  async function forget() { await kv("readwrite", (s) => s.clear()); try { localStorage.clear(); } catch { } location.replace(location.pathname); }
  window.PHONE = { forget };
  async function start() { document.body.classList.remove("join"); window.KEPT = await kept(); const s = document.createElement("script"); s.src = "app.js"; document.body.append(s); }
  if (me) return start();

  // ---------- connecting ----------
  // Only the installed app connects. A phone keeps its storage apart from the browser, so no other site can reach the key.
  const CODE = /[\w-]{40,120}\.[\w-]{24}/, found = (t) => (String(t).match(CODE) || [""])[0], linked = found(location.hash);
  const app = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const say = (t) => { $("#why").textContent = t; };
  async function join(code) {
    const [to, one] = code.split("."); if (!one) return say("That is not a code. Get one in Settings on your Google page, under Your phone.");
    for (const b of document.querySelectorAll("#app button")) b.disabled = true; say("Connecting…");
    try {
      const r = await post(to, { code: one, name: /iPhone/.test(navigator.userAgent) ? "iPhone" : /iPad/.test(navigator.userAgent) ? "iPad" : /Android/.test(navigator.userAgent) ? "Android phone" : "Computer" });
      if (r.error) throw r.error;
      const next = { to, id: r.data.id, key: await crypto.subtle.importKey("raw", enc.encode(r.data.key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]), box: await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]) };
      await put("me", next); me = next; navigator.storage?.persist?.(); history.replaceState(null, "", location.pathname); $("#app").innerHTML = '<p class="s">Loading your records…</p>'; start();
    } catch (e) { for (const b of document.querySelectorAll("#app button")) b.disabled = false; say(e?.code === "refused" ? e.message : "Google did not answer. Check your connection and try again."); }
  }
  const form = `<label>Code<input id="code" autocomplete="off" autocapitalize="off" spellcheck="false" type="password"></label><div class="grid2"><button class="pill glass" id="paste">Paste</button><button class="pill black" id="join">Connect</button></div>`;
  $("#app").innerHTML = `<h1>${app ? "Connect this phone" : "Add this page to your Home Screen"}</h1>` + (!store ? '<p class="s">Private browsing cannot keep the key. Open this page in a normal tab.</p>' : app
    ? `<p class="s">Your records are in your own Google account. Get a code in Settings on your Google page, under Your phone.</p>${form}`
    : `<ol class="steps"><li>On your phone, tap Share, then Add to Home Screen.</li><li>Open the new MoneyOS icon.</li><li>If it asks for the code, tap Paste.</li></ol>`) + '<p class="s" id="why" role="status"></p>';
  if (!$("#join")) return;
  $("#join").onclick = () => join(found($("#code").value));
  $("#paste").onclick = async () => { try { $("#code").value = await navigator.clipboard.readText(); $("#join").click(); } catch { say("Hold the box above and choose Paste."); } };
  if (linked) join(linked);
})();
