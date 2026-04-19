(function () {
  const PROVIDERS = [
    { id: 1, name: "Nomsa Khumalo", area: "Gugulethu", cat: "nails", svc: "Nail Technician", tags: ["Gel Nails", "Nail Art", "Extensions"], r: 4.9, rv: 312, p: 180, v: true, d: 10, mob: true, rate: 1.2 },
    { id: 2, name: "Thandi Dube", area: "Khayelitsha", cat: "braiding", svc: "Braiding Specialist", tags: ["Box Braids", "Knotless", "Twists"], r: 4.8, rv: 198, p: 250, v: true, d: 0, mob: false },
    { id: 3, name: "Lerato Mokoena", area: "Mitchells Plain", cat: "lashes", svc: "Lash Artist", tags: ["Lash Lift", "Extensions", "Tint"], r: 4.9, rv: 445, p: 220, v: true, d: 15, mob: true },
    { id: 4, name: "Zanele Sithole", area: "Nyanga", cat: "makeup", svc: "Makeup Artist", tags: ["Bridal", "Events", "Natural Glam"], r: 4.7, rv: 156, p: 350, v: false, d: 0, mob: true },
    { id: 5, name: "Precious Ndlovu", area: "Philippi", cat: "hair", svc: "Hair Stylist", tags: ["Relaxer", "Colour", "Blow-dry"], r: 4.8, rv: 223, p: 150, v: true, d: 0, mob: false },
    { id: 6, name: "Kefilwe Tau", area: "Kraaifontein", cat: "skincare", svc: "Skincare Specialist", tags: ["Facials", "Waxing", "Threading"], r: 4.6, rv: 89, p: 280, v: true, d: 20, mob: false },
    { id: 7, name: "Buhle Zuma", area: "Khayelitsha", cat: "braiding", svc: "Braiding Artist", tags: ["Goddess", "Cornrows", "Fulani"], r: 4.7, rv: 167, p: 300, v: true, d: 0, mob: true },
    { id: 8, name: "Ayanda Cele", area: "Gugulethu", cat: "nails", svc: "Nail Technician", tags: ["Acrylic", "Ombre", "French"], r: 4.5, rv: 89, p: 140, v: false, d: 10, mob: false },
    { id: 9, name: "Siyanda Ntuli", area: "Mitchells Plain", cat: "hair", svc: "Hair Colourist", tags: ["Bleach", "Balayage", "Ombre"], r: 4.9, rv: 334, p: 400, v: true, d: 0, mob: false },
    { id: 10, name: "Naledi Kgosi", area: "Kraaifontein", cat: "lashes", svc: "Lash & Brow Specialist", tags: ["Lash Lift", "Brow Tint", "Lamination"], r: 4.8, rv: 201, p: 200, v: true, d: 0, mob: true },
    { id: 11, name: "Mpho Dlamini", area: "Nyanga", cat: "makeup", svc: "Makeup Pro", tags: ["Party Glam", "Natural", "Editorial"], r: 4.6, rv: 123, p: 280, v: false, d: 10, mob: true },
    { id: 12, name: "Sonia Adams", area: "Philippi", cat: "skincare", svc: "Skincare & Wax", tags: ["Brazilian Wax", "Facials", "Peels"], r: 4.7, rv: 77, p: 190, v: true, d: 0, mob: false },
  ];

  const SERVICE_MENU = {
    braiding: [
      { name: "Knotless Braids — Small Short", price: 350 }, { name: "Knotless Braids — Small Medium", price: 450 }, { name: "Knotless Braids — Small Long", price: 550 },
      { name: "Knotless Braids — Medium Short", price: 300 }, { name: "Knotless Braids — Medium Medium", price: 400 }, { name: "Knotless Braids — Medium Long", price: 500 },
      { name: "Knotless Braids — Large Short", price: 250 }, { name: "Knotless Braids — Large Medium", price: 350 }, { name: "Knotless Braids — Large Long", price: 450 },
      { name: "Goddess Braids — Small Medium", price: 500 }, { name: "Goddess Braids — Small Long", price: 650 },
      { name: "Goddess Braids — Medium Medium", price: 450 }, { name: "Goddess Braids — Medium Long", price: 600 },
      { name: "Goddess Braids — Large Medium", price: 400 }, { name: "Goddess Braids — Large Long", price: 550 },
      { name: "French Curls — Short", price: 450 }, { name: "French Curls — Medium", price: 550 }, { name: "French Curls — Long", price: 650 },
      { name: "Wig Lines — Straight Back", price: 100 }, { name: "Wig Lines — Custom Pattern", price: 150 },
      { name: "Straight Back Cornrows — Simple", price: 120 }, { name: "Straight Back Cornrows — Intricate", price: 180 },
      { name: "Tribal Braids — Medium", price: 450 }, { name: "Tribal Braids — Long", price: 600 },
      { name: "Special Style Request — Custom Design (from)", price: 200 },
    ],
    lashes: [
      { name: "Classic Lashes — Doll Eye", price: 180 }, { name: "Classic Lashes — Cat Eye", price: 180 }, { name: "Classic Lashes — Natural Eye", price: 180 }, { name: "Classic Lashes — Wispy", price: 200 },
      { name: "Hybrid Lashes — Doll Eye", price: 220 }, { name: "Hybrid Lashes — Cat Eye", price: 220 }, { name: "Hybrid Lashes — Natural Eye", price: 220 }, { name: "Hybrid Lashes — Wispy", price: 250 },
      { name: "Volume Lashes — Doll Eye", price: 260 }, { name: "Volume Lashes — Cat Eye", price: 260 }, { name: "Volume Lashes — Natural Eye", price: 260 }, { name: "Volume Lashes — Wispy", price: 300 },
      { name: "Refill — Classic (2-3 weeks)", price: 120 }, { name: "Refill — Hybrid (2-3 weeks)", price: 150 }, { name: "Refill — Volume (2-3 weeks)", price: 180 },
    ],
    nails: [
      { name: "Manicure (clean, shape, polish)", price: 80 }, { name: "Pedicure", price: 100 }, { name: "Soak-off (gel/acrylic removal)", price: 50 },
      { name: "Gel Overlay (natural nails)", price: 120 }, { name: "Gel Tips (extensions)", price: 180 }, { name: "Gel Refill", price: 150 },
      { name: "Acrylic Full Set — Short", price: 180 }, { name: "Acrylic Full Set — Medium", price: 220 }, { name: "Acrylic Full Set — Long", price: 260 }, { name: "Acrylic Refill", price: 150 },
      { name: "Simple Nail Art Add-on", price: 20 }, { name: "Detailed Nail Art Add-on", price: 50 }, { name: "Ombre / French Tips Add-on", price: 40 }, { name: "Rhinestones / Gems Add-on", price: 30 },
      { name: "Mani + Pedi Combo", price: 240 }, { name: "Full Set + Simple Nail Art Package", price: 220 },
    ],
    hair: [
      { name: "Wash & Blow Dry", price: 100 }, { name: "Deep Conditioning Treatment", price: 150 }, { name: "Protein Treatment", price: 180 },
      { name: "Blowout (straight)", price: 120 }, { name: "Curls / Styling", price: 150 }, { name: "Upstyle (events/formal)", price: 200 },
      { name: "Ladies Cut", price: 120 }, { name: "Trim", price: 80 }, { name: "Children's Cut", price: 70 },
      { name: "Relaxer — Short", price: 150 }, { name: "Relaxer — Medium", price: 200 }, { name: "Relaxer — Long", price: 250 },
      { name: "Full Colour", price: 350 }, { name: "Root Touch-up", price: 200 }, { name: "Highlights", price: 400 },
      { name: "Hairline / Edges Styling Add-on", price: 30 }, { name: "Extra Length / Thickness Add-on", price: 50 }, { name: "Consultation", price: 0 },
    ],
    makeup: [
      { name: "Natural Glam", price: 180 }, { name: "Soft Glam", price: 220 }, { name: "Full Glam", price: 350 }, { name: "Full Glam with Lashes", price: 450 },
      { name: "Bridal Makeup", price: 700 }, { name: "Bridesmaid Makeup", price: 550 }, { name: "Matric Dance / Formal Makeup", price: 500 },
      { name: "Strip Lashes Add-on", price: 50 }, { name: "Travel Fee — Local Area", price: 50 }, { name: "Travel Fee — Outside Area (from)", price: 100 },
      { name: "Touch-up Session", price: 100 }, { name: "Early Morning Fee Add-on", price: 50 },
    ],
    skincare: [
      { name: "Basic Facial (cleanse, exfoliate, mask)", price: 150 }, { name: "Deep Cleansing Facial", price: 200 }, { name: "Acne Treatment Facial", price: 250 }, { name: "Brightening / Glow Facial", price: 220 },
      { name: "Waxing — Eyebrows", price: 40 }, { name: "Waxing — Upper Lip", price: 30 }, { name: "Waxing — Underarms", price: 60 }, { name: "Waxing — Half Arm", price: 80 }, { name: "Waxing — Full Arm", price: 120 },
      { name: "Waxing — Half Leg", price: 120 }, { name: "Waxing — Full Leg", price: 180 }, { name: "Waxing — Bikini Line", price: 100 },
      { name: "Threading — Eyebrows", price: 30 }, { name: "Threading — Upper Lip", price: 20 }, { name: "Threading — Full Face", price: 80 },
    ],
  };

  const GRADS = [
    "linear-gradient(135deg,#3E0D37,#8B2A7A)",
    "linear-gradient(135deg,#0D373E,#2A8B7A)",
    "linear-gradient(135deg,#37200D,#8B5A2A)",
    "linear-gradient(135deg,#1A0D37,#5A2A8B)",
    "linear-gradient(135deg,#370D1A,#8B2A4F)",
    "linear-gradient(135deg,#0D2037,#2A5A8B)",
  ];

  function grad(id) {
    return GRADS[(id - 1) % GRADS.length];
  }

  function initials(name) {
    return name
      .split(/\s+/)
      .map((p) => p[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  }

  function photoUrl(id, w, h) {
    const p = PROVIDERS.find(function (x) {
      return x.id === id;
    });
    if (!p) return "";
    return "Images-Providers/" + encodeURIComponent(p.name) + ".jpg";
  }

  function providerPrice(p, base) {
    const rate = p.rate || 1;
    return Math.round((base * rate) / 10) * 10;
  }

  function providerDiscountedPrice(p, base) {
    const ratePrice = providerPrice(p, base);
    return p.d ? Math.round(ratePrice * (1 - p.d / 100)) : ratePrice;
  }

  function providerServices(p) {
    const menu = SERVICE_MENU[p.cat] || [];
    return menu.map(function (s) {
      const original = providerPrice(p, s.price);
      return {
        name: s.name,
        price: providerDiscountedPrice(p, s.price),
        orig: original,
        disc: p.d || 0,
      };
    });
  }

  function gc() {
    return JSON.parse(localStorage.getItem("glCart") || "[]");
  }
  function gs() {
    return JSON.parse(localStorage.getItem("glSaved") || "[]");
  }
  function sc(v) {
    localStorage.setItem("glCart", JSON.stringify(v));
  }
  function ss(v) {
    localStorage.setItem("glSaved", JSON.stringify(v));
  }

  function toast(m, d) {
    d = d || 2800;
    const t = document.getElementById("toast");
    if (!t) return;
    t.innerHTML = m;
    t.className = "show";
    clearTimeout(t._t);
    t._t = setTimeout(function () {
      t.className = "";
    }, d);
  }

  function updBadge() {
    const n = gc().length;
    const b = document.getElementById("cb");
    if (b) {
      b.textContent = n;
      b.style.display = n ? "flex" : "none";
    }
  }

  function toggleCart() {
    const dr = document.getElementById("dr");
    const ov = document.getElementById("ov");
    if (dr) dr.classList.toggle("open");
    if (ov) ov.classList.toggle("open");
    renderCart();
  }

  function renderCart() {
    const c = gc();
    const el = document.getElementById("di");
    if (!el) return;
    const dt = document.getElementById("dt");
    if (!c.length) {
      el.innerHTML =
        '<div class="d-empty"><p style="font-weight:700;color:var(--plum);margin-bottom:8px">Cart</p><p>Your cart is empty.<br>Find a service to book.</p></div>';
      if (dt) dt.textContent = "R0 | Deposit R0";
      return;
    }
    let tot = 0;
    el.innerHTML = c
      .map(function (it, i) {
        tot += it.price;
        const ini = initials(it.name);
        return (
          '<div class="ci"><div class="ci-av">' +
          ini +
          '</div><div class="ci-info"><div class="ci-name">' +
          escapeHtml(it.svc) +
          '</div><div class="ci-sub">' +
          escapeHtml(it.name) +
          " · " +
          escapeHtml(it.area) +
          '</div></div><div class="ci-price">R' +
          it.price +
          '</div><button type="button" class="ci-rm" onclick="window.rmCart(' +
          i +
          ')">Remove</button></div>'
        );
      })
      .join("");
    if (dt) dt.textContent = "R" + tot + " | Deposit R" + Math.round(tot * 0.3);
  }

  function rmCart(i) {
    const c = gc();
    c.splice(i, 1);
    sc(c);
    updBadge();
    renderCart();
  }

  function addCart(id) {
    const p = PROVIDERS.find(function (x) {
      return x.id === id;
    });
    if (!p) return;
    const c = gc();
    if (c.find(function (x) {
      return x.pid === id && x.svc === p.svc;
    })) {
      toast("Already in cart.");
      return;
    }
    const original = providerPrice(p, p.p);
    const price = providerDiscountedPrice(p, p.p);
    c.push({ pid: id, name: p.name, area: p.area, svc: p.svc, price: price, orig: original, disc: p.d || 0 });
    sc(c);
    updBadge();
    toast("<b>" + escapeHtml(p.name) + "</b> added to cart.");
  }

  function addServiceCart(providerId, serviceIndex) {
    const p = PROVIDERS.find(function (x) {
      return x.id === providerId;
    });
    if (!p) return;
    const menu = providerServices(p);
    const s = menu[serviceIndex];
    if (!s) return;
    const c = gc();
    if (c.find(function (x) {
      return x.pid === providerId && x.svc === s.name;
    })) {
      toast("This service is already in cart.");
      return;
    }
    c.push({ pid: providerId, name: p.name, area: p.area, svc: s.name, price: s.price, orig: s.orig, disc: s.disc });
    sc(c);
    updBadge();
    toast("<b>" + escapeHtml(s.name) + "</b> added.");
  }

  function toggleSave(id, btn) {
    const s = gs();
    const i = s.indexOf(id);
    if (i === -1) {
      s.push(id);
      ss(s);
      if (btn) {
        btn.textContent = "Saved";
        btn.classList.add("on");
      }
      toast("Saved to your list.");
    } else {
      s.splice(i, 1);
      ss(s);
      if (btn) {
        btn.textContent = "Save";
        btn.classList.remove("on");
      }
      toast("Removed from saved.");
    }
    if (typeof window.renderSavedPage === "function") window.renderSavedPage();
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function starString(r) {
    const n = Math.floor(r);
    let out = "";
    for (let i = 0; i < n; i++) out += "★";
    return out;
  }

  function pCard(p) {
    const inS = gs().includes(p.id);
    const dp = p.d ? Math.round(p.p * (1 - p.d / 100)) : p.p;
    const ini = initials(p.name);
    const loc =
      p.area + (p.mob ? " · Mobile visits" : "");
    return (
      '<div class="pcard">' +
      '<div class="pb" style="background:' +
      grad(p.id) +
      '">' +
      '<div class="pb-pat"></div><img class="pb-img" src="' +
      photoUrl(p.id, 900, 520) +
      '" alt="' +
      escapeHtml(p.name) +
      '">' +
      (p.v ? '<span class="pv-badge">Verified</span>' : "") +
      (p.d ? '<span class="pd-badge">' + p.d + "% OFF</span>" : "") +
      '<button type="button" class="save-btn ' +
      (inS ? "on" : "") +
      '" onclick="event.stopPropagation();window.toggleSave(' +
      p.id +
      ",this)\" title=\"Save stylist\">" +
      (inS ? "Saved" : "Save") +
      "</button>" +
      '</div><div class="pb-body">' +
      '<div class="pb-av"><img class="avatar-img" src="' +
      photoUrl(p.id, 160, 160) +
      '" alt="' +
      escapeHtml(p.name) +
      '"></div><div class="pb-nm">' +
      escapeHtml(p.name) +
      '</div><div class="pb-loc">' +
      escapeHtml(loc) +
      "</div>" +
      '<div class="pb-tags">' +
      p.tags.map(function (t) {
        return '<span class="tag">' + escapeHtml(t) + "</span>";
      }).join("") +
      "</div>" +
      '<div class="pb-rat"><span class="stars">' +
      starString(p.r) +
      "</span><strong>" +
      p.r +
      '</strong><span class="rc">(' +
      p.rv +
      ")</span></div>" +
      '<div class="pb-ft"><div><div class="pf">From</div><div class="pv">' +
      (p.d ? "<s>R" + p.p + "</s> " : "") +
      "R" +
      dp +
      '</div></div><button type="button" class="book-btn" onclick="event.stopPropagation();location.href=\'provider-profile.html?id=' +
      p.id +
      '\';">+ Book</button></div></div></div>'
    );
  }

  function toggleMob() {
    const m = document.getElementById("mob");
    if (m) m.classList.toggle("open");
  }

  function currentFile() {
    let f = (location.pathname || "").split("/").pop() || "index.html";
    f = f.split("?")[0].toLowerCase();
    if (!f) return "index.html";
    return f;
  }

  function setNavActive() {
    let cur = currentFile();
    if (cur === "provider-profile.html") cur = "providers.html";
    document.querySelectorAll(".nav .nl[href], .mob-menu .nl[href]").forEach(function (a) {
      if (a.classList.contains("nav-cta")) return;
      let h = a.getAttribute("href") || "";
      let file = h.split("?")[0].split("/").pop().toLowerCase();
      if (!file) file = "index.html";
      a.classList.toggle("active", file === cur);
    });
  }

  function filterProviders(opts) {
    opts = opts || {};
    let list = PROVIDERS.slice();
    if (opts.cat && opts.cat !== "all") {
      list = list.filter(function (p) {
        return p.cat === opts.cat;
      });
    }
    if (opts.q) {
      const q = opts.q.toLowerCase();
      list = list.filter(function (p) {
        return (
          p.name.toLowerCase().includes(q) ||
          p.svc.toLowerCase().includes(q) ||
          p.area.toLowerCase().includes(q) ||
          p.tags.some(function (t) {
            return t.toLowerCase().includes(q);
          })
        );
      });
    }
    if (opts.area) {
      const a = opts.area.toLowerCase();
      list = list.filter(function (p) {
        return p.area.toLowerCase().includes(a);
      });
    }
    return list;
  }

  function readQuery() {
    const u = new URLSearchParams(location.search);
    return {
      cat: (u.get("cat") || "").toLowerCase(),
      q: u.get("q") || "",
      area: u.get("area") || "",
    };
  }

  function doSearch() {
    const hq = document.getElementById("hq");
    const ha = document.getElementById("ha");
    const q = hq ? hq.value.trim() : "";
    const a = ha ? ha.value.trim() : "";
    const params = [];
    if (q) params.push("q=" + encodeURIComponent(q));
    if (a) params.push("area=" + encodeURIComponent(a));
    location.href = "services.html" + (params.length ? "?" + params.join("&") : "");
  }

  function initPage() {
    updBadge();
    setNavActive();
    const page = document.body.getAttribute("data-page");

    if (page === "home") {
      const g = document.getElementById("featGrid");
      if (g) {
        g.innerHTML = PROVIDERS.slice(0, 6)
          .map(function (p) {
            return (
              '<a href="provider-profile.html?id=' +
              p.id +
              '" style="text-decoration:none;display:block">' +
              pCard(p) +
              "</a>"
            );
          })
          .join("");
      }
    }

    if (page === "services") {
      const qy = readQuery();
      const sel = document.getElementById("svcCat");
      if (sel && qy.cat) sel.value = qy.cat;
      const iq = document.getElementById("svcQ");
      if (iq && qy.q) iq.value = qy.q;
      const ia = document.getElementById("svcArea");
      if (ia && qy.area) ia.value = qy.area;
      function run() {
        const cat = document.getElementById("svcCat") ? document.getElementById("svcCat").value : "all";
        const q = document.getElementById("svcQ") ? document.getElementById("svcQ").value.trim() : "";
        const area = document.getElementById("svcArea") ? document.getElementById("svcArea").value.trim() : "";
        const list = filterProviders({ cat: cat, q: q, area: area });
        const grid = document.getElementById("svcGrid");
        const info = document.getElementById("svcInfo");
        if (info) info.textContent = list.length + " provider" + (list.length === 1 ? "" : "s") + " match your filters.";
        if (grid) {
          grid.innerHTML = list.length
            ? list
                .map(function (p) {
                  return (
                    '<a href="provider-profile.html?id=' +
                    p.id +
                    '" style="text-decoration:none;display:block">' +
                    pCard(p) +
                    "</a>"
                  );
                })
                .join("")
            : '<div class="empty">No providers match. Try clearing filters.</div>';
        }
      }
      window.applySvcFilters = run;
      run();
    }

    if (page === "providers") {
      const grid = document.getElementById("allGrid");
      if (grid) {
        grid.innerHTML = PROVIDERS.map(function (p) {
          return (
            '<a href="provider-profile.html?id=' +
            p.id +
            '" style="text-decoration:none;display:block">' +
            pCard(p) +
            "</a>"
          );
        }).join("");
      }
    }

    if (page === "saved") {
      window.renderSavedPage = function () {
        const grid = document.getElementById("savedGrid");
        const ids = gs();
        const list = ids
          .map(function (id) {
            return PROVIDERS.find(function (p) {
              return p.id === id;
            });
          })
          .filter(Boolean);
        if (grid) {
          grid.innerHTML = list.length
            ? list
                .map(function (p) {
                  return (
                    '<a href="provider-profile.html?id=' +
                    p.id +
                    '" style="text-decoration:none;display:block">' +
                    pCard(p) +
                    "</a>"
                  );
                })
                .join("")
            : '<div class="empty">You have not saved any stylists yet. Browse <a href="providers.html" style="color:var(--plum);font-weight:700">providers</a> and tap Save.</div>';
        }
      };
      window.renderSavedPage();
    }

    if (page === "profile") {
      var u2 = new URLSearchParams(location.search);
      var profileId = parseInt(u2.get("id") || "0", 10);
      var p = PROVIDERS.find(function (x) { return x.id === profileId; });
      var root = document.getElementById("profileRoot");
      if (!root) return;
      if (!p) {
        root.innerHTML = '<div class="empty">Provider not found. <a href="providers.html" style="color:var(--plum);font-weight:700">Back to providers</a></div>';
        return;
      }
      localStorage.setItem("kasiLastProviderId", String(p.id));
      var dp = p.d ? Math.round(p.p * (1 - p.d / 100)) : p.p;
      var menu = providerServices(p);

      // ── Service list ─────────────────────────────────────────────────
      var servicesHtml = menu.map(function (s, i) {
        var priceLabel = s.disc > 0
          ? '<span><s style="color:var(--mid);font-size:12px">R' + s.orig + '</s> <strong style="color:var(--plum)">R' + s.price + '</strong></span>'
          : '<strong style="color:var(--plum)">R' + s.price + '</strong>';
        return '<div class="svc-item">' +
          '<div class="svc-meta"><strong>' + escapeHtml(s.name) + '</strong>' + priceLabel + '</div>' +
          '<button type="button" class="book-btn" onclick="window.selectProfileService(' + i + ')">Select</button>' +
          '</div>';
      }).join("");

      // ── Existing reviews from localStorage ───────────────────────────
      var allReviews = JSON.parse(localStorage.getItem("kasiReviews") || "{}");
      var provReviews = allReviews[String(p.id)] || [];
      var reviewsHtml = provReviews.length
        ? provReviews.map(function (rv) {
            var stars = "";
            for (var si = 0; si < rv.stars; si++) stars += "★";
            return '<div class="review-item">' +
              '<div class="review-header">' +
              '<strong class="review-name">' + escapeHtml(rv.name || "Anonymous") + '</strong>' +
              '<span class="review-stars">' + stars + '</span>' +
              '<span class="review-date">' + escapeHtml(rv.date) + '</span>' +
              '</div>' +
              '<p class="review-text">' + escapeHtml(rv.text) + '</p>' +
              '</div>';
          }).join("")
        : '<p style="color:var(--mid);font-size:14px">No reviews yet. Be the first!</p>';

      // ── Months helper ────────────────────────────────────────────────
      var MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];

      // ── Build full profile HTML ──────────────────────────────────────
      root.innerHTML =
        // Provider header
        '<div class="panel profile-head">' +
          '<div class="profile-hero"><img class="avatar-img" src="' + photoUrl(p.id, 360, 360) + '" alt="' + escapeHtml(p.name) + '"></div>' +
          '<div class="profile-meta">' +
            '<h2>' + escapeHtml(p.name) + '</h2>' +
            '<p class="meta">' + escapeHtml(p.svc) + ' · ' + escapeHtml(p.area) + (p.mob ? ' · Mobile visits available' : '') + '</p>' +
            '<span class="price-badge ' + ((p.rate || 1) > 1 ? "premium" : "standard") + '">' + ((p.rate || 1) > 1 ? "Premium pricing" : "Standard pricing") + '</span>' +
            '<div class="profile-actions">' +
              '<button type="button" class="btn btn-secondary" id="profSave" onclick="window.toggleSave(' + p.id + ',document.getElementById(\'profSave\'))">' + (gs().includes(p.id) ? "Saved" : "Save stylist") + '</button> ' +
              '<a class="btn btn-secondary" href="providers.html">All providers</a>' +
            '</div>' +
          '</div>' +
        '</div>' +

        // Services
        '<div class="panel">' +
          '<h3>Select a service</h3>' +
          '<p style="color:var(--mid);font-size:13px;margin-bottom:12px">Pick a service below, then choose your date and time.</p>' +
          '<div class="svc-list">' + servicesHtml + '</div>' +
          '<div id="selectedServiceInfo" style="display:none;margin-top:14px;padding:12px 16px;background:var(--blush);border-radius:10px;border:1.5px solid var(--border)">' +
            '<strong style="color:var(--plum)" id="selectedServiceName"></strong>' +
            '<span id="selectedServicePrice" style="float:right;font-weight:700;color:var(--plum)"></span>' +
          '</div>' +
        '</div>' +

        // ── Booking calendar ─────────────────────────────────────────
        '<div class="panel" id="bookingPanel">' +
          '<h3>Choose a date &amp; time</h3>' +
          '<p style="color:var(--mid);font-size:13px;margin-bottom:18px">Select an available date, then pick a time slot. Unavailable slots are greyed out.</p>' +

          // Calendar header
          '<div class="cal-wrap">' +
            '<div class="cal-nav-row">' +
              '<button type="button" class="cal-arrow" id="calPrev" onclick="window.profileCalPrev()">&#8249;</button>' +
              '<div class="cal-month-label" id="calMonthLabel"></div>' +
              '<button type="button" class="cal-arrow" id="calNext" onclick="window.profileCalNext()">&#8250;</button>' +
            '</div>' +
            '<div class="cal-day-headers">' +
              '<span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>' +
            '</div>' +
            '<div class="cal-days-grid" id="calDaysGrid"></div>' +
          '</div>' +

          // Time slots
          '<div id="timeSlotsSection" style="display:none;margin-top:18px">' +
            '<div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--mid);margin-bottom:10px">Available times for <span id="selectedDateLabel"></span></div>' +
            '<div class="time-slots-grid" id="timeSlotsGrid"></div>' +
          '</div>' +

          // Confirmed date/time banner
          '<div id="confirmedDateBanner" style="display:none;margin-top:14px;padding:12px 16px;background:var(--blush);border-radius:10px;border:1.5px solid var(--border);display:none">' +
            '<span style="font-size:14px;font-weight:700;color:var(--plum)">Appointment: </span>' +
            '<span id="confirmedDateText" style="font-size:14px;color:var(--ink)"></span>' +
            '<button type="button" onclick="window.profileClearDate()" style="float:right;background:none;border:none;color:var(--mid);font-size:12px;cursor:pointer;text-decoration:underline">Change</button>' +
          '</div>' +
        '</div>' +

        // ── Visit type ───────────────────────────────────────────────
        '<div class="panel">' +
          '<h3>Visit type</h3>' +
          '<p style="color:var(--mid);font-size:13px;margin-bottom:14px">Choose whether you will visit the provider or request a home visit.</p>' +
          '<div class="visit-options">' +
            '<label class="visit-opt" id="visitOptSalon">' +
              '<input type="radio" name="visitType" value="salon" onchange="window.profileVisitChange(this)" checked>' +
              '<div class="visit-opt-body">' +
                '<strong>Salon visit</strong>' +
                '<span>You travel to ' + escapeHtml(p.name) + ' in ' + escapeHtml(p.area) + '</span>' +
              '</div>' +
            '</label>' +
            (p.mob
              ? '<label class="visit-opt" id="visitOptHome">' +
                  '<input type="radio" name="visitType" value="home" onchange="window.profileVisitChange(this)">' +
                  '<div class="visit-opt-body">' +
                    '<strong>Home visit (+R80 travel fee)</strong>' +
                    '<span>Provider travels to your location</span>' +
                  '</div>' +
                  '<div id="homeAddressField" style="display:none;width:100%;margin-top:10px">' +
                    '<input type="text" id="homeAddress" class="home-address-input" placeholder="Enter your address for the home visit">' +
                  '</div>' +
                '</label>'
              : '<div class="visit-opt disabled"><div class="visit-opt-body"><strong>Home visit</strong><span>This provider does not offer mobile visits</span></div></div>'
            ) +
          '</div>' +
          '<div id="visitConfirmBanner" style="display:none;margin-top:12px;padding:10px 14px;background:var(--blush);border-radius:10px;font-size:13px;color:var(--ink);border:1.5px solid var(--border)">' +
            '<span id="visitConfirmText"></span>' +
          '</div>' +
        '</div>' +

        // ── Add to cart ──────────────────────────────────────────────
        '<div class="panel">' +
          '<h3>Confirm booking</h3>' +
          '<div id="bookingSummaryBox" style="background:var(--blush);border-radius:10px;padding:14px 16px;border:1.5px solid var(--border);margin-bottom:16px;font-size:14px;line-height:1.9;color:var(--ink)">' +
            'Choose a service and date above to see your booking summary.' +
          '</div>' +
          '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
            '<button type="button" class="btn btn-primary" onclick="window.profileAddToCart()">Add to cart</button>' +
            '<a href="checkout.html" class="btn btn-secondary">Go to checkout</a>' +
          '</div>' +
          '<p style="color:var(--mid);font-size:12px;margin-top:12px">A 30% deposit is required to confirm. Final price shown in cart.</p>' +
        '</div>' +

        // ── Pricing ──────────────────────────────────────────────────
        '<div class="panel">' +
          '<h3>Pricing</h3>' +
          '<p style="font-size:18px;font-weight:700;color:var(--plum)">From ' +
          (p.d ? '<s style="color:var(--lt);font-weight:400">R' + p.p + '</s> ' : '') +
          'R' + dp + '</p>' +
          '<p style="color:var(--mid);font-size:13px;margin-top:8px">30% deposit required to confirm. Travel fees apply for home visits.</p>' +
        '</div>' +

        // ── Reviews display ──────────────────────────────────────────
        '<div class="panel">' +
          '<h3>Reviews &amp; ratings</h3>' +
          '<p style="margin-bottom:16px"><span class="stars" style="font-size:18px">' + starString(p.r) + '</span>' +
          ' <strong>' + p.r + '</strong> <span class="rc">(' + p.rv + ' ratings)</span></p>' +
          '<div id="reviewsList">' + reviewsHtml + '</div>' +
        '</div>' +

        // ── Leave a review ───────────────────────────────────────────
        '<div class="panel">' +
          '<h3>Leave a review</h3>' +
          '<p style="color:var(--mid);font-size:13px;margin-bottom:16px">Had a session with ' + escapeHtml(p.name) + '? Share your experience.</p>' +
          '<div class="review-form">' +
            '<div style="margin-bottom:12px">' +
              '<label style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--mid);display:block;margin-bottom:5px">Your name</label>' +
              '<input type="text" id="reviewName" class="review-input" placeholder="e.g. Thandi D.">' +
            '</div>' +
            '<div style="margin-bottom:12px">' +
              '<label style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--mid);display:block;margin-bottom:8px">Rating</label>' +
              '<div class="star-picker" id="starPicker">' +
                '<button type="button" class="star-btn" data-val="1" onclick="window.profileSetStar(1)">★</button>' +
                '<button type="button" class="star-btn" data-val="2" onclick="window.profileSetStar(2)">★</button>' +
                '<button type="button" class="star-btn" data-val="3" onclick="window.profileSetStar(3)">★</button>' +
                '<button type="button" class="star-btn" data-val="4" onclick="window.profileSetStar(4)">★</button>' +
                '<button type="button" class="star-btn" data-val="5" onclick="window.profileSetStar(5)">★</button>' +
              '</div>' +
              '<input type="hidden" id="reviewStars" value="0">' +
            '</div>' +
            '<div style="margin-bottom:14px">' +
              '<label style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--mid);display:block;margin-bottom:5px">Your review</label>' +
              '<textarea id="reviewText" class="review-input" rows="3" placeholder="What was your experience like?"></textarea>' +
            '</div>' +
            '<button type="button" class="btn btn-primary" onclick="window.profileSubmitReview(' + p.id + ')">Submit review</button>' +
            '<div id="reviewError" style="display:none;color:var(--red);font-size:13px;margin-top:8px"></div>' +
          '</div>' +
        '</div>';

      // ── Calendar state ────────────────────────────────────────────
      var today = new Date();
      var calYear = today.getFullYear();
      var calMonth = today.getMonth();
      var selectedCalDate = null;
      var selectedCalTime = null;
      var selectedServiceIdx = null;
      var visitType = "salon";

      // Pre-booked slots: map "YYYY-M-D" -> array of taken times
      var TAKEN = {};
      (function () {
        var base = new Date(today.getFullYear(), today.getMonth(), today.getDate());
        function addTaken(offsetDays, times) {
          var d = new Date(base); d.setDate(d.getDate() + offsetDays);
          var k = d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
          TAKEN[k] = times;
        }
        addTaken(2, ["09:00","11:00"]);
        addTaken(3, ["10:00","14:00","16:00"]);
        addTaken(5, ["09:00","13:00"]);
        addTaken(7, ["11:00","15:00"]);
      }());

      var ALL_TIMES = ["08:00","09:00","10:00","11:00","12:00","13:00","14:00","15:00","16:00","17:00"];

      function renderCal() {
        var ml = document.getElementById("calMonthLabel");
        if (ml) ml.textContent = MONTHS[calMonth] + " " + calYear;
        var grid = document.getElementById("calDaysGrid");
        if (!grid) return;
        var firstDay = new Date(calYear, calMonth, 1).getDay();
        var daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
        var html = "";
        for (var bl = 0; bl < firstDay; bl++) html += '<div class="cal-day empty"></div>';
        for (var d = 1; d <= daysInMonth; d++) {
          var thisDate = new Date(calYear, calMonth, d);
          var isPast = thisDate < new Date(today.getFullYear(), today.getMonth(), today.getDate());
          var isSun = thisDate.getDay() === 0;
          var isUnavail = isPast || isSun;
          var dateKey = calYear + "-" + (calMonth + 1) + "-" + d;
          var isSel = selectedCalDate === dateKey;
          var cls = "cal-day";
          if (isUnavail) cls += " unavail";
          else if (isSel) cls += " selected";
          else cls += " avail";
          var onclick2 = isUnavail ? "" : ' onclick="window.profilePickDate(\'' + dateKey + '\', \'' + MONTHS[calMonth] + ' ' + d + ', ' + calYear + '\')"';
          html += '<div class="' + cls + '"' + onclick2 + '>' + d + '</div>';
        }
        grid.innerHTML = html;
      }

      function renderTimeSlots() {
        var section = document.getElementById("timeSlotsSection");
        var tg = document.getElementById("timeSlotsGrid");
        if (!section || !tg) return;
        if (!selectedCalDate) { section.style.display = "none"; return; }
        var taken = TAKEN[selectedCalDate] || [];
        section.style.display = "block";
        tg.innerHTML = ALL_TIMES.map(function (t) {
          var isTaken = taken.indexOf(t) !== -1;
          var isSel = selectedCalTime === t;
          var cls = "time-slot" + (isTaken ? " taken" : isSel ? " selected" : " avail");
          var onclick3 = isTaken ? "" : ' onclick="window.profilePickTime(\'' + t + '\')"';
          return '<button type="button" class="' + cls + '"' + onclick3 + (isTaken ? ' disabled title="Already booked"' : '') + '>' + t + '</button>';
        }).join("");
      }

      function updateSummaryBox() {
        var box = document.getElementById("bookingSummaryBox");
        if (!box) return;
        var svc = selectedServiceIdx !== null ? menu[selectedServiceIdx] : null;
        var travelFee = visitType === "home" ? 80 : 0;
        var total = svc ? svc.price + travelFee : null;
        if (!svc && !selectedCalDate) {
          box.innerHTML = "Choose a service and date above to see your booking summary.";
          return;
        }
        var lines = [];
        if (svc) lines.push('<strong>Service:</strong> ' + escapeHtml(svc.name) + ' — R' + svc.price);
        if (selectedCalDate && selectedCalTime) lines.push('<strong>Date &amp; time:</strong> ' + escapeHtml(selectedCalDate) + ' at ' + selectedCalTime);
        else if (selectedCalDate) lines.push('<strong>Date:</strong> ' + escapeHtml(selectedCalDate) + ' — please pick a time');
        lines.push('<strong>Visit type:</strong> ' + (visitType === "home" ? "Home visit (+R80 travel fee)" : "Salon visit"));
        if (total !== null) {
          lines.push('<strong>Deposit due now (30%):</strong> R' + Math.round(total * 0.3));
          lines.push('<strong style="font-size:16px;color:var(--plum)">Total: R' + total + '</strong>');
        }
        box.innerHTML = lines.join('<br>');
      }

      window.profileCalPrev = function () {
        if (calMonth === 0) { calMonth = 11; calYear--; } else calMonth--;
        renderCal();
      };
      window.profileCalNext = function () {
        if (calMonth === 11) { calMonth = 0; calYear++; } else calMonth++;
        renderCal();
      };
      window.profilePickDate = function (dateKey, label) {
        selectedCalDate = dateKey;
        selectedCalTime = null;
        var lbl = document.getElementById("selectedDateLabel");
        if (lbl) lbl.textContent = label;
        renderCal();
        renderTimeSlots();
        updateSummaryBox();
        var banner = document.getElementById("confirmedDateBanner");
        if (banner) banner.style.display = "none";
      };
      window.profilePickTime = function (t) {
        selectedCalTime = t;
        renderTimeSlots();
        // Show confirmed banner
        var banner = document.getElementById("confirmedDateBanner");
        var txt = document.getElementById("confirmedDateText");
        if (banner && txt && selectedCalDate) {
          txt.textContent = selectedCalDate + " at " + t;
          banner.style.display = "block";
        }
        updateSummaryBox();
        toast("Time " + t + " selected.");
      };
      window.profileClearDate = function () {
        selectedCalDate = null; selectedCalTime = null;
        renderCal();
        var section = document.getElementById("timeSlotsSection");
        if (section) section.style.display = "none";
        var banner = document.getElementById("confirmedDateBanner");
        if (banner) banner.style.display = "none";
        updateSummaryBox();
      };
      window.profileVisitChange = function (radio) {
        visitType = radio.value;
        var addrField = document.getElementById("homeAddressField");
        if (addrField) addrField.style.display = visitType === "home" ? "block" : "none";
        // Highlight selected visit option
        ["visitOptSalon","visitOptHome"].forEach(function (id) {
          var el = document.getElementById(id);
          if (el) el.classList.remove("selected");
        });
        var selOpt = document.getElementById(visitType === "home" ? "visitOptHome" : "visitOptSalon");
        if (selOpt) selOpt.classList.add("selected");
        var vb = document.getElementById("visitConfirmBanner");
        var vt = document.getElementById("visitConfirmText");
        if (vb && vt) {
          vt.textContent = visitType === "home"
            ? "Home visit selected. A R80 travel fee will be added. Enter your address above."
            : "Salon visit selected. You will travel to " + p.name + " in " + p.area + ".";
          vb.style.display = "block";
        }
        updateSummaryBox();
      };
      window.selectProfileService = function (idx) {
        selectedServiceIdx = idx;
        var svc = menu[idx];
        document.querySelectorAll(".svc-item .book-btn").forEach(function (btn, i) {
          btn.textContent = i === idx ? "Selected" : "Select";
          btn.style.background = i === idx ? "var(--green, #2ecc71)" : "";
        });
        var info = document.getElementById("selectedServiceInfo");
        var nm = document.getElementById("selectedServiceName");
        var pr = document.getElementById("selectedServicePrice");
        if (info && nm && pr) {
          nm.textContent = svc.name;
          pr.textContent = "R" + svc.price;
          info.style.display = "block";
        }
        updateSummaryBox();
        toast("<b>" + escapeHtml(svc.name) + "</b> selected.");
        // Scroll to booking panel
        var bp = document.getElementById("bookingPanel");
        if (bp) bp.scrollIntoView({ behavior: "smooth", block: "start" });
      };
      window.profileAddToCart = function () {
        if (selectedServiceIdx === null) { toast("Please select a service first."); return; }
        if (!selectedCalDate)            { toast("Please pick a date from the calendar."); return; }
        if (!selectedCalTime)            { toast("Please pick a time slot."); return; }
        var svc = menu[selectedServiceIdx];
        var travelFee = visitType === "home" ? 80 : 0;
        var totalPrice = svc.price + travelFee;
        var c = gc();
        c.push({
          pid: p.id,
          name: p.name,
          area: p.area,
          svc: svc.name,
          price: totalPrice,
          orig: svc.orig,
          disc: svc.disc,
          date: selectedCalDate,
          time: selectedCalTime,
          visitType: visitType
        });
        sc(c);
        updBadge();
        toast("<b>" + escapeHtml(svc.name) + "</b> added — " + selectedCalDate + " at " + selectedCalTime + ".");
      };

      // ── Star picker ──────────────────────────────────────────────
      window.profileSetStar = function (val) {
        document.getElementById("reviewStars").value = val;
        document.querySelectorAll(".star-btn").forEach(function (btn) {
          btn.classList.toggle("active", parseInt(btn.getAttribute("data-val")) <= val);
        });
      };

      // ── Submit review ────────────────────────────────────────────
      window.profileSubmitReview = function (providerId) {
        var name  = (document.getElementById("reviewName").value  || "").trim();
        var stars = parseInt(document.getElementById("reviewStars").value || "0", 10);
        var text  = (document.getElementById("reviewText").value  || "").trim();
        var err   = document.getElementById("reviewError");

        if (!name)  { err.textContent = "Please enter your name."; err.style.display = "block"; return; }
        if (!stars) { err.textContent = "Please select a star rating."; err.style.display = "block"; return; }
        if (!text)  { err.textContent = "Please write a short review."; err.style.display = "block"; return; }
        err.style.display = "none";

        var allRv = JSON.parse(localStorage.getItem("kasiReviews") || "{}");
        if (!allRv[String(providerId)]) allRv[String(providerId)] = [];
        var now = new Date();
        allRv[String(providerId)].unshift({
          name: name,
          stars: stars,
          text: text,
          date: now.toLocaleDateString("en-ZA", { day: "numeric", month: "short", year: "numeric" })
        });
        localStorage.setItem("kasiReviews", JSON.stringify(allRv));

        // Refresh review list
        var updatedReviews = allRv[String(providerId)];
        var rl = document.getElementById("reviewsList");
        if (rl) {
          rl.innerHTML = updatedReviews.map(function (rv) {
            var s = ""; for (var si = 0; si < rv.stars; si++) s += "★";
            return '<div class="review-item">' +
              '<div class="review-header"><strong class="review-name">' + escapeHtml(rv.name) + '</strong>' +
              '<span class="review-stars">' + s + '</span>' +
              '<span class="review-date">' + escapeHtml(rv.date) + '</span></div>' +
              '<p class="review-text">' + escapeHtml(rv.text) + '</p></div>';
          }).join("");
        }

        // Clear the form
        document.getElementById("reviewName").value = "";
        document.getElementById("reviewText").value = "";
        document.getElementById("reviewStars").value = "0";
        document.querySelectorAll(".star-btn").forEach(function (b) { b.classList.remove("active"); });

        toast("Review submitted. Thank you!");
      };

      // Kick off calendar render
      renderCal();
      updateSummaryBox();
    }

    if (page === "checkout") {
      function renderChk() {
        const c = gc();
        const box = document.getElementById("chkLines");
        const sum = document.getElementById("chkSum");
        if (!box) return;
        if (!c.length) {
          box.innerHTML =
            '<div class="empty">Your cart is empty. <a href="services.html" style="color:var(--plum);font-weight:700">Browse services</a></div>';
          if (sum) sum.textContent = "R0";
          const depEl = document.getElementById("chkDep");
          if (depEl) depEl.textContent = "R0";
          return;
        }
        let tot = 0;
        box.innerHTML = c
          .map(function (it) {
            tot += it.price;
            return (
              '<div class="ci" style="border:0;padding:12px 0"><div class="ci-av">' +
              initials(it.name) +
              '</div><div class="ci-info"><div class="ci-name">' +
              escapeHtml(it.svc) +
              '</div><div class="ci-sub">' +
              escapeHtml(it.name) +
              "</div></div><div class=\"ci-price\">R" +
              it.price +
              "</div></div>"
            );
          })
          .join("");
        if (sum) sum.textContent = "R" + tot;
        const depEl = document.getElementById("chkDep");
        if (depEl) depEl.textContent = "R" + Math.round(tot * 0.3);
      }
      window.renderCheckout = renderChk;
      renderChk();
    }

    if (page === "safety") {
      const verifySelect = document.getElementById("verifyProvider");
      if (verifySelect && verifySelect.options.length <= 1) { // Only populate if empty or just has default option
        verifySelect.innerHTML = '<option value="">Select a provider...</option>' + PROVIDERS.map(function (p) {
          return '<option value="' + p.id + '">' + escapeHtml(p.name) + "</option>";
        }).join("");
      }
      if (verifySelect) {
        const params = new URLSearchParams(location.search);
        const fromQuery = parseInt(params.get("providerId") || "0", 10);
        const fromStorage = parseInt(localStorage.getItem("kasiLastProviderId") || "0", 10);
        const chosen = fromQuery || fromStorage;
        if (chosen && PROVIDERS.find(function (p) { return p.id === chosen; })) {
          verifySelect.value = String(chosen);
        }
        // Add event listener for when selection changes
        verifySelect.addEventListener("change", checkProviderVerification);
        checkProviderVerification();
      }
    }

    if (page === "dashboard") {
      // Load confirmed bookings from localStorage
      const confirmedBookings = JSON.parse(localStorage.getItem("kasiConfirmedBookings") || "[]");
      const tbody = document.querySelector("#dashboard-bookings tbody");
      if (tbody) {
        if (confirmedBookings.length === 0) {
          tbody.innerHTML = '<tr><td colspan="4" style="text-align:center;color:var(--mid);padding:40px">No confirmed bookings yet. <a href="services.html" style="color:var(--plum);font-weight:700">Browse services</a> to make your first booking.</td></tr>';
        } else {
          tbody.innerHTML = confirmedBookings.map(function (booking) {
            // Parse booking string to extract service, provider, date, and time
            const parts = booking.split(" with ");
            if (parts.length === 2) {
              const service = parts[0];
              const rest = parts[1].split(" on ");
              if (rest.length === 2) {
                const provider = rest[0];
                const timeInfo = rest[1].split(" at ");
                if (timeInfo.length === 2) {
                  const date = timeInfo[0];
                  const time = timeInfo[1];
                  return '<tr><td>' + escapeHtml(service) + '</td><td>' + escapeHtml(provider) + '</td><td>' + escapeHtml(date + ' ' + time) + '</td><td>Confirmed</td></tr>';
                }
              }
            }
            // Fallback for unparseable booking strings
            return '<tr><td>' + escapeHtml(booking) + '</td><td>-</td><td>-</td><td>Confirmed</td></tr>';
          }).join("");
        }
      }
    }
  }

  let safetyTimerHandle = null;
  let safetyTimerEnd = 0;
  function formatDuration(ms) {
    const s = Math.max(0, Math.floor(ms / 1000));
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return m + "m " + (sec < 10 ? "0" : "") + sec + "s";
  }

  function sendTrustedContact() {
    const input = document.getElementById("trustedNumber");
    const status = document.getElementById("trustedStatus");
    if (!input || !status) return;
    const number = input.value.trim();
    if (!/^[0-9+\\s-]{8,15}$/.test(number)) {
      status.textContent = "Enter a valid phone number first.";
      return;
    }
    status.textContent = "Booking details sent to " + number + " via WhatsApp (demo).";
    toast("Trusted contact notified.");
  }

  function safetyCheckIn() {
    const status = document.getElementById("timerStatus");
    if (!status) return;
    if (safetyTimerHandle) clearInterval(safetyTimerHandle);
    safetyTimerEnd = Date.now() + 15 * 60 * 1000;
    status.textContent = "Check-in active. Time left: 15m 00s";
    safetyTimerHandle = setInterval(function () {
      const left = safetyTimerEnd - Date.now();
      if (left <= 0) {
        clearInterval(safetyTimerHandle);
        safetyTimerHandle = null;
        status.textContent = "Timer expired. Auto-alert would be sent to trusted contact (demo).";
        toast("Check-in timer expired.");
        return;
      }
      status.textContent = "Check-in active. Time left: " + formatDuration(left);
    }, 1000);
  }

  function safetyCheckOut() {
    const status = document.getElementById("timerStatus");
    if (!status) return;
    if (safetyTimerHandle) {
      clearInterval(safetyTimerHandle);
      safetyTimerHandle = null;
      status.textContent = "Checked out successfully. No auto-alert needed.";
      toast("Checked out safely.");
    } else {
      status.textContent = "No active timer to stop.";
    }
  }

  function checkProviderVerification() {
    const sel = document.getElementById("verifyProvider");
    const status = document.getElementById("verifyStatus");
    const text = document.getElementById("verifyText");
    if (!sel || !status || !text) return;
    const id = parseInt(sel.value || "0", 10);
    const p = PROVIDERS.find(function (x) { return x.id === id; });
    if (!p) return;
    text.textContent = p.name + " — rating " + p.r + " · bookings " + p.rv + ".";
    status.textContent = p.v ? "Verified: ID checks completed." : "Not verified yet: ID checks still pending.";
    toast(p.v ? "Provider is verified." : "Provider not verified.");
  }

  document.addEventListener("DOMContentLoaded", function () {
    try {
      initPage();
    } catch (err) {
      console.error("KasiGlow init:", err);
    }
  });

  window.rmCart = rmCart;
  window.addCart = addCart;
  window.toggleSave = toggleSave;
  window.toggleCart = toggleCart;
  window.toggleMob = toggleMob;
  window.doSearch = doSearch;
  window.toast = toast;
  window.sendTrustedContact = sendTrustedContact;
  window.safetyCheckIn = safetyCheckIn;
  window.safetyCheckOut = safetyCheckOut;
  window.checkProviderVerification = checkProviderVerification;
  window.PROVIDERS = PROVIDERS;
  window.addServiceCart = addServiceCart;
  window.initKasiGlowPage = initPage;
  window.renderCart = renderCart;
  window.updBadge = updBadge;
})();