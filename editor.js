/* =====================================================================
   EDITOR.JS — lets you edit text right on the page.
   It only switches on when the site is opened through "Edit site.cmd"
   (edit-server.js). On the live website it does nothing.
   ===================================================================== */
(function () {
  if (!["localhost", "127.0.0.1"].includes(location.hostname)) return;
  fetch("/__edit/ping", { cache: "no-store" })
    .then((r) => (r.ok ? r.text() : ""))
    .then((t) => { if (t === "site-editor") init(); })
    .catch(() => {});

  function init() {
    const S = window.SITE;
    let dirty = false;

    /* ---------- Reading and writing a spot in content.js, e.g. "projects.2.summary" ---------- */
    const parts = (path) => path.split(".");
    const get = (path) => parts(path).reduce((o, k) => o[k], S);
    const set = (path, value) => {
      const ks = parts(path), last = ks.pop();
      ks.reduce((o, k) => o[k], S)[last] = value;
    };
    // An item belongs to a list only if it's a direct entry (e.g. "...tools.3"),
    // not something nested deeper like a tool group's title.
    const listOf = (el) => {
      const list = el.parentElement && el.parentElement.closest("[data-edit-list]");
      if (!list) return null;
      const rest = el.dataset.edit.slice(list.dataset.editList.length);
      return el.dataset.edit.startsWith(list.dataset.editList + ".") && /^\.\d+$/.test(rest) ? list : null;
    };
    const indexOf = (el) => Number(parts(el.dataset.edit).pop());

    /* ---------- Toolbar ---------- */
    const bar = document.createElement("div");
    bar.className = "edit-bar";
    bar.innerHTML = `
      <span class="edit-status" aria-live="polite"></span>
      <button type="button" class="edit-save" hidden>Save</button>
      <button type="button" class="edit-toggle">Edit text</button>`;
    document.body.append(bar);
    const status = bar.querySelector(".edit-status");
    const saveBtn = bar.querySelector(".edit-save");
    const toggleBtn = bar.querySelector(".edit-toggle");

    function showState(msg) {
      status.textContent = msg || (dirty ? "Unsaved changes" : window.SITE_EDITING ? "Click any outlined text" : "");
      saveBtn.hidden = !window.SITE_EDITING && !dirty;
      saveBtn.disabled = !dirty;
    }
    function markDirty() { dirty = true; showState(); }

    function rerender(focusPath) {
      window.siteRender();
      if (focusPath) {
        const el = document.querySelector(`[data-edit="${focusPath}"]`) || document.querySelector(`[data-edit^="${focusPath}."]`);
        if (el) { el.focus(); placeCaretAtEnd(el); }
      }
    }
    function placeCaretAtEnd(el) {
      const r = document.createRange(); r.selectNodeContents(el); r.collapse(false);
      const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
    }

    /* ---------- Turn editing on for the current page ---------- */
    function decorate() {
      if (!window.SITE_EDITING) return;
      document.querySelectorAll("[data-edit]").forEach((el) => {
        el.setAttribute("contenteditable", "plaintext-only");
        if (el.contentEditable !== "plaintext-only") el.setAttribute("contenteditable", "true");
        el.spellcheck = true;
      });
      document.querySelectorAll("[data-edit-list]").forEach((list) => {
        const add = document.createElement("button");
        add.type = "button";
        add.className = "edit-add";
        add.textContent = list.dataset.editAdd || "+ Add";
        add.addEventListener("click", () => {
          const arr = get(list.dataset.editList);
          arr.push(list.dataset.editNew ? JSON.parse(list.dataset.editNew) : "");
          markDirty();
          rerender(`${list.dataset.editList}.${arr.length - 1}`);
        });
        list.after(add);
      });
    }
    document.addEventListener("site:rendered", decorate);

    /* ---------- Typing ---------- */
    document.addEventListener("input", (e) => {
      const el = e.target.closest && e.target.closest("[data-edit]");
      if (!el) return;
      set(el.dataset.edit, el.innerText.replace(/\s*\n\s*/g, " ").trim());
      markDirty();
    });
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        if (window.SITE_EDITING || dirty) { e.preventDefault(); save(); }
        return;
      }
      const el = e.target.closest && e.target.closest("[data-edit]");
      if (!el || e.key !== "Enter") return;
      e.preventDefault();
      const list = listOf(el);
      if (!list) { el.blur(); return; }
      // Enter in a list starts a new item right after this one.
      const arr = get(list.dataset.editList), n = indexOf(el) + 1;
      arr.splice(n, 0, "");
      markDirty();
      rerender(`${list.dataset.editList}.${n}`);
    });
    // Emptying a list item and clicking away removes it.
    document.addEventListener("focusout", (e) => {
      const el = e.target.closest && e.target.closest("[data-edit]");
      if (!el || el.innerText.trim()) return;
      const list = listOf(el);
      if (!list) return;
      setTimeout(() => {
        if (!el.isConnected) return; // the page was redrawn meanwhile
        get(list.dataset.editList).splice(indexOf(el), 1);
        markDirty();
        rerender();
      });
    });
    // Links shouldn't fire while you're clicking into text to edit it.
    document.addEventListener("click", (e) => {
      if (window.SITE_EDITING && e.target.closest("[data-edit]") && e.target.closest("a")) e.preventDefault();
    }, true);

    /* ---------- Save / on / off ---------- */
    // Blank list items (e.g. an added tool you never typed in) aren't saved.
    function dropBlanks(v) {
      if (Array.isArray(v)) {
        for (let n = v.length - 1; n >= 0; n--) {
          if (typeof v[n] === "string" && !v[n].trim()) v.splice(n, 1); else dropBlanks(v[n]);
        }
      } else if (v && typeof v === "object") Object.values(v).forEach(dropBlanks);
    }

    async function save() {
      if (!dirty) return;
      dropBlanks(S);
      rerender();
      showState("Saving…");
      try {
        const r = await fetch("/__edit/save", {
          method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(S),
        });
        if (!r.ok) throw new Error(await r.text());
        dirty = false;
        showState("Saved to content.js ✓");
        setTimeout(() => showState(), 2500);
      } catch (err) {
        showState("Couldn't save: " + err.message + " Is the Edit site window still open?");
      }
    }
    saveBtn.addEventListener("click", save);
    toggleBtn.addEventListener("click", () => {
      window.SITE_EDITING = !window.SITE_EDITING;
      document.body.classList.toggle("editing", window.SITE_EDITING);
      toggleBtn.textContent = window.SITE_EDITING ? "Done editing" : "Edit text";
      rerender();
      showState();
    });
    window.addEventListener("beforeunload", (e) => { if (dirty) { e.preventDefault(); e.returnValue = ""; } });
    showState();
  }
})();
