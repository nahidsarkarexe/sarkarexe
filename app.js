(function () {
  var data = window.SITE_DATA || { profile: {}, apps: [], posts: [] };
  var apps = (data.apps || []).slice().sort(function (a, b) { return (b.date || "").localeCompare(a.date || ""); });
  var posts = (data.posts || []).slice().sort(function (a, b) { return (b.date || "").localeCompare(a.date || ""); });
  var links = data.profile.links || [];
  var activeFilter = "ALL";

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function fmtDate(value) {
    if (!value) return "";
    var date = new Date(value + "T00:00:00");
    if (isNaN(date)) return value;
    return date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
  }

  function pad(n) { return String(n).padStart(2, "0"); }

  /* Real profile photo when data.js names one, otherwise a monogram tile. */
  function avatarNode(link, cls) {
    if (link.avatar) {
      var img = el("img", cls);
      img.src = link.avatar;
      img.alt = link.label + " profile photo";
      img.width = 128;
      img.height = 128;
      img.loading = "lazy";
      img.decoding = "async";
      return img;
    }
    return el("span", cls + " avatar-mono", (link.label || "?").charAt(0));
  }

  function renderShell() {
    var top = document.getElementById("social-top");
    if (top) {
      links.forEach(function (link) {
        var li = el("li");
        var a = el("a", null, link.label);
        a.href = link.url;
        a.target = "_blank";
        a.rel = "noopener";
        li.appendChild(a);
        top.appendChild(li);
      });
    }

    var meta = document.getElementById("nav-meta");
    if (meta) meta.textContent = apps.length + " apps / " + posts.length + " posts";

    var about = document.getElementById("about-text");
    if (about) about.textContent = data.profile.about || "";

    var year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());

    var follow = document.getElementById("follow-list");
    if (follow) {
      links.forEach(function (link) {
        var li = el("li");
        var a = el("a", "link-row");
        a.href = link.url;
        a.target = "_blank";
        a.rel = "noopener";
        a.appendChild(avatarNode(link, "link-avatar"));
        a.appendChild(el("span", "link-name", link.label));
        a.appendChild(el("span", "link-handle", link.handle || ""));
        a.appendChild(el("span", "link-go", "Open ↗"));
        li.appendChild(a);
        follow.appendChild(li);
      });
    }

    var list = document.getElementById("link-list");
    if (list) {
      links.forEach(function (link) {
        var li = el("li");
        var a = el("a", "link-anchor");
        a.href = link.url;
        a.target = "_blank";
        a.rel = "noopener";
        var lead = el("span", "link-lead");
        lead.appendChild(avatarNode(link, "link-avatar link-avatar-sm"));
        lead.appendChild(el("span", null, link.label));
        a.appendChild(lead);
        a.appendChild(el("span", "link-arrow", "↗"));
        li.appendChild(a);
        list.appendChild(li);
      });
    }
  }

  function appCard(app) {
    var card = el("article", "app-card");
    card.appendChild(el("span", "app-kind", app.kind || "FILE"));
    card.appendChild(el("h3", "app-name", app.name));
    card.appendChild(el("p", "app-desc", app.desc || ""));

    var meta = el("dl", "app-meta");
    [["Version", app.version], ["Size", app.size], ["Released", fmtDate(app.date)]].forEach(function (row) {
      if (!row[1]) return;
      var wrap = el("div");
      wrap.appendChild(el("dt", null, row[0]));
      wrap.appendChild(el("dd", null, row[1]));
      meta.appendChild(wrap);
    });
    if (meta.childNodes.length) card.appendChild(meta);

    if (app.url) {
      var btn = el("a", "btn btn-solid", "Download " + (app.kind || "file"));
      btn.href = app.url;
      btn.setAttribute("download", "");
      card.appendChild(btn);
    } else {
      card.appendChild(el("span", "btn btn-off", "Link coming soon"));
    }
    return card;
  }

  function renderApps() {
    var grid = document.getElementById("app-grid");
    if (!grid) return;
    grid.textContent = "";

    var shown = activeFilter === "ALL" ? apps : apps.filter(function (app) { return app.kind === activeFilter; });

    if (!shown.length) {
      grid.appendChild(el("p", "empty", apps.length
        ? "Nothing uploaded for this platform yet. Check back soon."
        : "No apps listed yet. The first build lands here."));
      return;
    }
    shown.forEach(function (app) { grid.appendChild(appCard(app)); });
  }

  function setFilter(kind) {
    activeFilter = kind;
    var buttons = document.querySelectorAll(".filter-btn");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].classList.toggle("is-on", buttons[i].dataset.filter === kind);
    }
    renderApps();
  }

  function renderFilters() {
    var holder = document.getElementById("filters");
    if (!holder) return;
    var kinds = [["ALL", "All"], ["APK", "Android"], ["EXE", "Windows"]];
    kinds.forEach(function (kind) {
      var btn = el("button", "filter-btn", kind[1]);
      btn.type = "button";
      btn.dataset.filter = kind[0];
      if (kind[0] === activeFilter) btn.classList.add("is-on");
      btn.addEventListener("click", function () { setFilter(kind[0]); });
      holder.appendChild(btn);
    });

    var catLinks = document.querySelectorAll(".cat-link");
    for (var i = 0; i < catLinks.length; i++) {
      catLinks[i].addEventListener("click", function (event) {
        setFilter(event.currentTarget.dataset.filter);
      });
    }
  }

  function renderPosts() {
    var note = document.getElementById("posts-count");
    if (note) note.textContent = posts.length ? pad(posts.length) + " entries" : "";

    var list = document.getElementById("post-list");
    if (!list) return;
    if (!posts.length) {
      list.appendChild(el("li", "empty", "Nothing written yet."));
      return;
    }

    posts.forEach(function (post, index) {
      var li = el("li", "post");
      var aside = el("div", "post-aside", fmtDate(post.date));
      if (index === 0) aside.appendChild(el("span", "tag-new", "Latest"));
      li.appendChild(aside);

      var body = el("div");
      body.appendChild(el("h3", "post-title", post.title));
      body.appendChild(el("p", "post-text", post.body));
      if (post.image) {
        var img = el("img", "post-image");
        img.src = post.image;
        img.alt = post.title;
        img.loading = "lazy";
        body.appendChild(img);
      }
      li.appendChild(body);
      li.appendChild(el("span", "post-num", pad(index + 1)));
      list.appendChild(li);
    });
  }

  /* The hero film only downloads when motion is welcome and the hero is on screen. */
  function initFilm() {
    var clip = document.querySelector(".hero-clip");
    if (!clip || !clip.dataset.src) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    function start() {
      if (!clip.currentSrc) clip.src = clip.dataset.src;
      var p = clip.play();
      if (p && p.catch) p.catch(function () {});
      clip.classList.add("is-live");
    }

    if (window.IntersectionObserver) {
      new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) start(); else clip.pause();
      }, { threshold: 0.05 }).observe(clip.parentNode);
    } else {
      start();
    }
  }

  renderShell();
  renderFilters();
  renderApps();
  renderPosts();
  initFilm();
})();
