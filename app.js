(function () {
  var D = window.SITE_DATA || {};
  var apps = D.apps || [];
  var posts = (D.posts || []).slice().sort(function (a, b) {
    return (b.date || "").localeCompare(a.date || "");
  });
  var links = (D.profile && D.profile.links ? D.profile.links : []).filter(function (l) {
    return l.url && /^https?:\/\//i.test(l.url);
  });

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  var BN_DATE = new Intl.DateTimeFormat("bn-BD", { day: "numeric", month: "long", year: "numeric" });
  function niceDate(iso) {
    if (!iso) return "";
    var d = new Date(iso + "T00:00:00");
    return isNaN(d) ? iso : BN_DATE.format(d);
  }

  /* ---------- apps ---------- */

  var appList = document.getElementById("app-list");
  var appsCount = document.getElementById("apps-count");
  var activeFilter = "ALL";
  var KIND_LABEL = { APK: "Android", EXE: "Windows", ZIP: "Archive" };

  function appCard(app) {
    var card = el("article", "app-card");
    card.dataset.kind = app.kind || "";

    var top = el("div", "app-top");
    top.appendChild(el("h3", "app-name", app.name));
    var badge = el("span", "badge mono", KIND_LABEL[app.kind] || app.kind || "File");
    badge.dataset.kind = app.kind || "";
    top.appendChild(badge);
    card.appendChild(top);

    if (app.desc) card.appendChild(el("p", "app-desc", app.desc));

    var meta = el("dl", "app-meta mono");
    [["Version", app.version], ["Size", app.size], ["আপডেট", niceDate(app.date)]].forEach(function (row) {
      if (!row[1]) return;
      var wrap = el("div", "meta-row");
      wrap.appendChild(el("dt", null, row[0]));
      wrap.appendChild(el("dd", null, row[1]));
      meta.appendChild(wrap);
    });
    if (meta.children.length) card.appendChild(meta);

    if (app.url) {
      var a = el("a", "btn btn-primary btn-download", "ডাউনলোড");
      a.href = app.url;
      a.setAttribute("download", "");
      a.rel = "noopener";
      card.appendChild(a);
    } else {
      var b = el("span", "btn btn-off", "লিংক যোগ হয়নি");
      b.setAttribute("aria-disabled", "true");
      card.appendChild(b);
    }
    return card;
  }

  function renderApps() {
    appList.textContent = "";
    var shown = activeFilter === "ALL" ? apps : apps.filter(function (a) {
      return (a.kind || "").toUpperCase() === activeFilter;
    });

    if (!shown.length) {
      appList.appendChild(el("p", "empty", "এই ধরনের কোনো ফাইল এখনো নেই।"));
      appList.appendChild(el("p", "empty empty-sub mono", "নতুন অ্যাপ যোগ করতে Qoder-কে বলুন — সাইট আপডেট করে দেবে।"));
    } else {
      shown.forEach(function (a) { appList.appendChild(appCard(a)); });
    }

    var ready = apps.filter(function (a) { return !!a.url; }).length;
    appsCount.textContent = apps.length + " টি · " + ready + " টি রেডি";
  }

  function buildFilters() {
    var kinds = [];
    apps.forEach(function (a) {
      var k = (a.kind || "").toUpperCase();
      if (k && kinds.indexOf(k) === -1) kinds.push(k);
    });
    if (kinds.length < 2) return;

    var bar = el("div", "filter-bar mono");
    bar.setAttribute("role", "group");
    bar.setAttribute("aria-label", "অ্যাপ ফিল্টার");
    ["ALL"].concat(kinds).forEach(function (k) {
      var btn = el("button", "filter-btn" + (k === activeFilter ? " is-on" : ""),
        k === "ALL" ? "সব" : (KIND_LABEL[k] || k));
      btn.type = "button";
      btn.addEventListener("click", function () {
        activeFilter = k;
        bar.querySelectorAll(".filter-btn").forEach(function (n) { n.classList.remove("is-on"); });
        btn.classList.add("is-on");
        renderApps();
      });
      bar.appendChild(btn);
    });
    appList.parentNode.insertBefore(bar, appList);
  }

  buildFilters();
  renderApps();

  /* ---------- posts ---------- */

  var postList = document.getElementById("post-list");
  var postsCount = document.getElementById("posts-count");

  posts.forEach(function (p, i) {
    var li = el("li", "post");
    if (i === 0) li.classList.add("is-latest");

    var aside = el("div", "post-aside");
    aside.appendChild(el("time", "mono", niceDate(p.date)));
    if (i === 0) aside.appendChild(el("span", "tag-new mono", "new"));
    li.appendChild(aside);

    var body = el("div", "post-body");
    if (p.title) body.appendChild(el("h3", "post-title", p.title));
    body.appendChild(el("p", "post-text", p.body || ""));
    if (p.image) {
      var img = el("img", "post-image");
      img.src = p.image;
      img.alt = p.title || "পোস্টের ছবি";
      img.loading = "lazy";
      body.appendChild(img);
    }
    li.appendChild(body);
    postList.appendChild(li);
  });

  postsCount.textContent = posts.length + " টি পোস্ট";

  /* ---------- about + links ---------- */

  document.getElementById("about-text").textContent = (D.profile && D.profile.about) || "";
  var linkList = document.getElementById("link-list");
  if (!links.length) {
    linkList.appendChild(el("li", "empty", "সোশ্যাল লিঙ্ক এখনো যোগ করা হয়নি।"));
  } else {
    links.forEach(function (l) {
      var li = el("li");
      var a = el("span", "link-row", l.label);
      a.appendChild(el("span", "mono link-arrow", "↗"));
      var wrap = el("a", "link-anchor");
      wrap.href = l.url;
      wrap.rel = "noopener noreferrer";
      wrap.appendChild(a);
      li.appendChild(wrap);
      linkList.appendChild(li);
    });
  }

  document.getElementById("year").textContent = new Date().getFullYear();
})();
