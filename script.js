/* Renders Jonah's page from the JONAH object in data.js. */

(function () {
  "use strict";

  const data = typeof JONAH !== "undefined" ? JONAH : {};
  const MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  function isMonthOnlyDate(value) {
    return typeof value === "string" && /^\d{4}-\d{2}$/.test(value);
  }

  function parseISODate(value) {
    if (!value || typeof value !== "string") return null;
    var parts = value.split("-").map(Number);
    if (parts.length < 2 || parts.some(function (n) { return !Number.isFinite(n); })) {
      return null;
    }
    // Month-only dates ("2026-07") use the 15th for age and sorting.
    var day = parts.length === 2 ? 15 : parts[2];
    var date = new Date(parts[0], parts[1] - 1, day);
    if (Number.isNaN(date.getTime())) return null;
    return date;
  }

  function dateSortValue(value) {
    var d = parseISODate(value);
    return d ? d.getTime() : 0;
  }

  function startOfDay(date) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  }

  function plural(n, word) {
    return n + " " + word + (n === 1 ? "" : "s");
  }

  function formatLongDate(date, original) {
    if (!date) return "";
    if (original && isMonthOnlyDate(original)) {
      return MONTHS[date.getMonth()] + " " + date.getFullYear();
    }
    return MONTHS[date.getMonth()] + " " + date.getDate() + ", " + date.getFullYear();
  }

  function daysBetween(a, b) {
    return Math.round((startOfDay(b) - startOfDay(a)) / 86400000);
  }

  function ageParts(birth, now) {
    var years = now.getFullYear() - birth.getFullYear();
    var months = now.getMonth() - birth.getMonth();
    var days = now.getDate() - birth.getDate();
    if (days < 0) {
      months -= 1;
      var prior = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
      days += prior;
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }
    return { years: years, months: months, days: days };
  }

  function formatAge(parts) {
    if (parts.years === 0 && parts.months === 0) {
      return plural(parts.days, "day") + " old";
    }
    var bits = [];
    if (parts.years > 0) bits.push(plural(parts.years, "year"));
    if (parts.months > 0) bits.push(plural(parts.months, "month"));
    if (bits.length === 0) bits.push(plural(parts.days, "day"));
    return bits.join(", ");
  }

  function nextBirthday(birth, now) {
    var today = startOfDay(now);
    var next = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());
    if (next < today) {
      next = new Date(today.getFullYear() + 1, birth.getMonth(), birth.getDate());
    }
    return {
      date: next,
      days: daysBetween(today, next),
      turning: next.getFullYear() - birth.getFullYear()
    };
  }

  function isBirthday(birth, now) {
    return now.getMonth() === birth.getMonth() && now.getDate() === birth.getDate();
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function setHidden(id, hidden) {
    var el = document.getElementById(id);
    if (el) el.hidden = hidden;
  }

  function renderHero() {
    var tagline = document.getElementById("tagline");
    if (tagline && data.tagline) tagline.textContent = data.tagline;

    var birth = parseISODate(data.birthdate);
    var ageValue = document.getElementById("age-value");
    var countValue = document.getElementById("countdown-value");
    var countLabel = document.getElementById("countdown-label");
    var countCard = document.getElementById("countdown-card");
    if (!birth || !ageValue || !countValue) return;

    var now = new Date();
    var parts = ageParts(birth, now);
    ageValue.textContent = formatAge(parts);

    if (isBirthday(birth, now)) {
      countLabel.textContent = "Today";
      countValue.textContent = "Happy birthday! He turns " + parts.years + " today.";
      countCard.classList.add("is-birthday");
      document.getElementById("age-card").classList.add("is-birthday");
      return;
    }

    var upcoming = nextBirthday(birth, now);
    countLabel.textContent = "Until he turns " + upcoming.turning;
    countValue.textContent = upcoming.days === 0
      ? "That's today!"
      : plural(upcoming.days, "day");
  }

  function formatInches(n) {
    if (n == null || n === "") return "—";
    return Number(n) + " in";
  }

  function formatPounds(n) {
    if (n == null || n === "") return "—";
    return Number(n) + " lb";
  }

  function renderGrowth() {
    var rows = Array.isArray(data.growth) ? data.growth.slice() : [];
    rows.sort(function (a, b) {
      return dateSortValue(a.date) - dateSortValue(b.date);
    });

    var hasData = rows.length > 0;
    setHidden("growth-empty", hasData);
    setHidden("growth-content", !hasData);
    if (!hasData) return;

    var latest = rows[rows.length - 1];
    var latestWhen = formatLongDate(parseISODate(latest.date), latest.date) || "—";
    var latestAge = formatPhotoAge(parseISODate(data.birthdate), parseISODate(latest.date));
    var latestEl = document.getElementById("growth-latest");
    if (latestEl) {
      latestEl.innerHTML =
        '<div class="growth-stat">' +
          '<p class="label">Height</p>' +
          '<p class="value">' + escapeHtml(formatInches(latest.heightIn)) + "</p>" +
        "</div>" +
        '<div class="growth-stat">' +
          '<p class="label">Weight</p>' +
          '<p class="value">' + escapeHtml(formatPounds(latest.weightLb)) + "</p>" +
        "</div>" +
        '<div class="growth-stat">' +
          '<p class="label">As of</p>' +
          '<p class="value">' + escapeHtml(latestWhen) + "</p>" +
          (latestAge ? '<p class="sub">' + escapeHtml(latestAge) + "</p>" : "") +
        "</div>";
    }

    var enoughForChart = rows.length >= 2;
    setHidden("growth-chart-note", enoughForChart);
    var charts = document.getElementById("growth-charts");
    if (charts) charts.hidden = !enoughForChart;

    var tbody = document.querySelector("#growth-table tbody");
    tbody.innerHTML = rows.map(function (row) {
      var d = parseISODate(row.date);
      return "<tr>" +
        "<td>" + escapeHtml(d ? formatLongDate(d, row.date) : (row.date || "—")) + "</td>" +
        "<td>" + escapeHtml(formatInches(row.heightIn)) + "</td>" +
        "<td>" + escapeHtml(formatPounds(row.weightLb)) + "</td>" +
        "<td>" + escapeHtml(row.notes || "—") + "</td>" +
        "</tr>";
    }).join("");

    if (enoughForChart) {
      drawChart(
        document.getElementById("height-chart"),
        rows.map(function (r) { return { date: r.date, value: r.heightIn }; }),
        "in",
        "#1E4E8C"
      );
      drawChart(
        document.getElementById("weight-chart"),
        rows.map(function (r) { return { date: r.date, value: r.weightLb }; }),
        "lb",
        "#2F7D4A"
      );
    }
  }

  function niceTicks(min, max, count) {
    if (min === max) {
      var pad = min === 0 ? 1 : Math.abs(min) * 0.15;
      min -= pad;
      max += pad;
    }
    var span = max - min;
    var raw = span / count;
    var mag = Math.pow(10, Math.floor(Math.log10(raw)));
    var nice = [1, 2, 2.5, 5, 10];
    var step = nice[0] * mag;
    for (var i = 0; i < nice.length; i++) {
      if (nice[i] * mag >= raw) {
        step = nice[i] * mag;
        break;
      }
    }
    var start = Math.floor(min / step) * step;
    var end = Math.ceil(max / step) * step;
    var ticks = [];
    for (var v = start; v <= end + step / 10; v += step) {
      ticks.push(Number(v.toFixed(6)));
    }
    return { min: start, max: end, ticks: ticks };
  }

  function formatTick(n) {
    if (Math.abs(n - Math.round(n)) < 1e-6) return String(Math.round(n));
    return String(n);
  }

  function drawChart(svg, points, unit, color) {
    if (!svg) return;
    var usable = points.filter(function (p) {
      return parseISODate(p.date) && typeof p.value === "number" && Number.isFinite(p.value);
    });

    var width = 520;
    var height = 260;
    var pad = { top: 18, right: 18, bottom: 48, left: 48 };

    if (usable.length === 0) {
      svg.innerHTML = '<text x="260" y="130" text-anchor="middle" fill="#5A6573" font-size="14" font-family="Nunito, sans-serif">No ' + unit + " values yet</text>";
      return;
    }

    var times = usable.map(function (p) { return parseISODate(p.date).getTime(); });
    var values = usable.map(function (p) { return p.value; });
    var minT = Math.min.apply(null, times);
    var maxT = Math.max.apply(null, times);
    if (minT === maxT) {
      minT -= 86400000 * 14;
      maxT += 86400000 * 14;
    }
    var scale = niceTicks(Math.min.apply(null, values), Math.max.apply(null, values), 4);
    var innerW = width - pad.left - pad.right;
    var innerH = height - pad.top - pad.bottom;

    function xPos(t) {
      return pad.left + ((t - minT) / (maxT - minT)) * innerW;
    }
    function yPos(v) {
      return pad.top + (1 - (v - scale.min) / (scale.max - scale.min)) * innerH;
    }

    var parts = [];
    scale.ticks.forEach(function (tick) {
      var y = yPos(tick);
      parts.push(
        '<line x1="' + pad.left + '" y1="' + y + '" x2="' + (width - pad.right) + '" y2="' + y + '" stroke="#E6DCC8" stroke-width="1"/>'
      );
      parts.push(
        '<text x="' + (pad.left - 8) + '" y="' + (y + 4) + '" text-anchor="end" fill="#5A6573" font-size="11" font-family="Nunito, sans-serif">' + formatTick(tick) + "</text>"
      );
    });

    parts.push(
      '<line x1="' + pad.left + '" y1="' + (height - pad.bottom) + '" x2="' + (width - pad.right) + '" y2="' + (height - pad.bottom) + '" stroke="#14315A" stroke-width="1.4"/>'
    );

    var coords = usable.map(function (p) {
      return { x: xPos(parseISODate(p.date).getTime()), y: yPos(p.value), label: formatLongDate(parseISODate(p.date), p.date) };
    });

    if (coords.length > 1) {
      var d = coords.map(function (c, i) {
        return (i === 0 ? "M" : "L") + c.x.toFixed(1) + " " + c.y.toFixed(1);
      }).join(" ");
      parts.push('<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>');
    }

    coords.forEach(function (c) {
      parts.push('<circle cx="' + c.x.toFixed(1) + '" cy="' + c.y.toFixed(1) + '" r="5" fill="#FFF8EE" stroke="' + color + '" stroke-width="2.4"/>');
    });

    // Evenly show first, last, and a middle date label when needed.
    var labels = coords.length <= 3
      ? coords
      : [coords[0], coords[Math.floor(coords.length / 2)], coords[coords.length - 1]];
    var seen = {};
    labels.forEach(function (c) {
      if (seen[c.label]) return;
      seen[c.label] = true;
      parts.push(
        '<text x="' + c.x.toFixed(1) + '" y="' + (height - 16) + '" text-anchor="middle" fill="#5A6573" font-size="11" font-family="Nunito, sans-serif">' + c.label + "</text>"
      );
    });

    svg.setAttribute("viewBox", "0 0 " + width + " " + height);
    svg.innerHTML = parts.join("");
  }

  var PLACEHOLDERS = [];

  function photoDateLabel(photo) {
    var d = parseISODate(photo.date);
    if (d) return formatLongDate(d, photo.date);
    if (photo.date) return String(photo.date);
    return "";
  }

  function formatPhotoAge(birth, taken) {
    if (!birth || !taken || taken < birth) return "";
    var parts = ageParts(birth, taken);
    if (parts.years === 0 && parts.months === 0) {
      if (parts.days < 7) return "newborn";
      return plural(Math.floor(parts.days / 7), "week") + " old";
    }
    var bits = [];
    if (parts.years > 0) bits.push(plural(parts.years, "year"));
    if (parts.months > 0) bits.push(plural(parts.months, "month"));
    return bits.join(", ") + " old";
  }

  function photoMetaLabel(photo) {
    var when = photoDateLabel(photo);
    var age = formatPhotoAge(parseISODate(data.birthdate), parseISODate(photo.date));
    if (when && age) return when + " · " + age;
    return when || age || "";
  }

  function safeObjectPosition(value) {
    if (!value || typeof value !== "string") return "";
    if (!/^[\w\s.%+-]+$/.test(value)) return "";
    return value.trim();
  }

  function renderPhotos() {
    var grid = document.getElementById("photo-grid");
    if (!grid) return;
    var photos = Array.isArray(data.photos) ? data.photos.slice() : [];
    photos.sort(function (a, b) {
      return dateSortValue(b.date) - dateSortValue(a.date);
    });
    var html = photos.map(function (photo, index) {
      var cap = photo.caption || "Photo";
      var meta = photoMetaLabel(photo);
      var featured = index === 0 ? " is-featured" : "";
      var label = "View " + cap + " full size";
      var pos = safeObjectPosition(photo.objectPosition);
      var posAttr = pos ? ' style="object-position: ' + escapeHtml(pos) + ';"' : "";
      return '<figure class="photo-card is-real' + featured + '">' +
        '<button type="button" class="photo-open" data-src="' + escapeHtml(photo.src) +
          '" data-caption="' + escapeHtml(cap) +
          '" data-date="' + escapeHtml(meta) +
          '" aria-haspopup="dialog" aria-label="' + escapeHtml(label) + '">' +
          '<img src="' + escapeHtml(photo.src) + '" alt="' + escapeHtml(cap) + '"' + posAttr + ">" +
        "</button>" +
        "<figcaption>" +
          '<p class="caption">' + escapeHtml(cap) + "</p>" +
          (meta ? '<p class="date">' + escapeHtml(meta) + "</p>" : "") +
        "</figcaption>" +
      "</figure>";
    }).join("");

    html += PLACEHOLDERS.map(function (ph) {
      return '<figure class="photo-card is-placeholder">' +
        '<img class="placeholder-art" src="' + ph.src + '" alt="">' +
        '<div class="photo-label"><strong>Add a photo</strong><span>' + escapeHtml(ph.hint) + "</span></div>" +
      "</figure>";
    }).join("");

    grid.innerHTML = html;
  }

  function lightboxCaption(caption, date) {
    if (caption && date) return caption + " · " + date;
    return caption || date || "";
  }

  function bindLightbox() {
    var dialog = document.getElementById("lightbox");
    var image = document.getElementById("lightbox-image");
    var caption = document.getElementById("lightbox-caption");
    var closeBtn = dialog && dialog.querySelector(".lightbox-close");
    if (!dialog || !image || !caption) return;

    function openFromButton(button) {
      var src = button.getAttribute("data-src");
      var cap = button.getAttribute("data-caption") || "";
      var when = button.getAttribute("data-date") || "";
      if (!src) return;
      image.src = src;
      image.alt = cap;
      caption.textContent = lightboxCaption(cap, when);
      dialog.showModal();
    }

    function closeLightbox() {
      if (dialog.open) dialog.close();
    }

    document.addEventListener("click", function (event) {
      var button = event.target.closest(".photo-open");
      if (button) {
        openFromButton(button);
        return;
      }
      if (event.target === dialog) closeLightbox();
    });

    var panel = dialog.querySelector(".lightbox-panel");
    if (panel) {
      panel.addEventListener("click", function (event) {
        event.stopPropagation();
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", closeLightbox);
    }

    dialog.addEventListener("close", function () {
      image.removeAttribute("src");
      image.alt = "";
      caption.textContent = "";
    });
  }

  function renderMilestones() {
    var items = Array.isArray(data.milestones) ? data.milestones.slice() : [];
    items.sort(function (a, b) {
      return dateSortValue(a.date) - dateSortValue(b.date);
    });
    var hasData = items.length > 0;
    setHidden("milestones-empty", hasData);
    var list = document.getElementById("timeline");
    if (!list) return;
    list.hidden = !hasData;
    if (!hasData) return;

    list.innerHTML = items.map(function (item) {
      var d = parseISODate(item.date);
      return "<li>" +
        '<p class="when">' + escapeHtml(d ? formatLongDate(d, item.date) : (item.date || "")) + "</p>" +
        "<h3>" + escapeHtml(item.title || "Milestone") + "</h3>" +
        (item.detail ? '<p class="detail">' + escapeHtml(item.detail) + "</p>" : "") +
      "</li>";
    }).join("");
  }

  function renderGolf() {
    var rounds = Array.isArray(data.golf) ? data.golf.slice() : [];
    rounds.sort(function (a, b) {
      return String(a.date || "").localeCompare(String(b.date || ""));
    });
    var hasData = rounds.length > 0;
    setHidden("golf-empty", hasData);
    setHidden("golf-content", !hasData);
    if (!hasData) return;

    var bestByHoles = {};
    rounds.forEach(function (round) {
      var holes = Number(round.holes);
      var score = Number(round.score);
      if (!Number.isFinite(holes) || !Number.isFinite(score)) return;
      if (!bestByHoles[holes] || score < bestByHoles[holes].score) {
        bestByHoles[holes] = round;
      }
    });

    var stats = document.getElementById("golf-stats");
    var holeKeys = Object.keys(bestByHoles).sort(function (a, b) { return Number(a) - Number(b); });
    stats.innerHTML = holeKeys.map(function (holes) {
      var best = bestByHoles[holes];
      var d = parseISODate(best.date);
      return '<div class="best-card">' +
        '<p class="label">Best ' + escapeHtml(String(holes)) + "-hole score</p>" +
        '<p class="value">' + escapeHtml(String(best.score)) + "</p>" +
        '<p class="date">' + escapeHtml((best.course ? best.course + " · " : "") + (d ? formatLongDate(d) : "")) + "</p>" +
      "</div>";
    }).join("") || '<div class="best-card"><p class="label">Best score</p><p class="value">Add a round to see it here.</p></div>';

    var tbody = document.querySelector("#golf-table tbody");
    tbody.innerHTML = rounds.map(function (round) {
      var d = parseISODate(round.date);
      return "<tr>" +
        "<td>" + escapeHtml(d ? formatLongDate(d) : (round.date || "—")) + "</td>" +
        "<td>" + escapeHtml(round.course || "—") + "</td>" +
        "<td>" + escapeHtml(round.holes == null ? "—" : String(round.holes)) + "</td>" +
        "<td>" + escapeHtml(round.score == null ? "—" : String(round.score)) + "</td>" +
        "<td>" + escapeHtml(round.notes || "—") + "</td>" +
        "</tr>";
    }).join("");
  }

  function init() {
    if (!data || !data.birthdate) {
      console.error("data.js did not load, or JONAH.birthdate is missing.");
      return;
    }
    renderHero();
    renderGrowth();
    renderPhotos();
    bindLightbox();
    renderMilestones();
    renderGolf();
  }

  init();
})();
