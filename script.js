(() => {
  "use strict";

  const BRAND = {
    name: "RadheKrishna Kids",
    phoneDisplay: "+91 96620 20911",
    phoneRaw: "+919662020911",
    whatsappNumber: "919662020911",
    instagram: "https://www.instagram.com/radhekrishna_kids/",
    website: "https://radhekrishnakids.aceglory.in/",
    mapsLink: "https://maps.app.goo.gl/Updnhajwc2oWdWzk8",
    reviewLink:
      "https://www.google.com/maps/place/Radhekrishna+kids/@24.1735266,72.4315202,841m/data=!3m1!1e3!4m24!1m15!4m14!1m6!1m2!1s0x395ce92adedd80e3:0x705d35e550c7ed08!2sRadhekrishna+kids,+Delhigate+chowk,+opp.+HDFC+bank+ATM,+Palliviya+Nagar,+Parshvanath+Nagar,+Palanpur,+Gujarat+385001!2m2!1d72.4362863!2d24.1735264!1m6!1m2!1s0x395ce92adedd80e3:0x705d35e550c7ed08!2sRadhekrishna+kids,+Delhigate+chowk,+opp.+HDFC+bank+ATM,+Palliviya+Nagar,+Parshvanath+Nagar,+Palanpur,+Gujarat+385001!2m2!1d72.4362863!2d24.1735264!3m7!1s0x395ce92adedd80e3:0x705d35e550c7ed08!8m2!3d24.1734956!4d72.4363185!9m1!1b1!16s%2Fg%2F11yqnqq0hf?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
    address:
      "Delhigate Chowk, Parshvanath Nagar, Opposite HDFC Bank ATM, Palliviya Nagar, Palanpur - 385001, Gujarat",
  };

  // All varieties verified directly from storefront signboard & Google reviews
  const COLLECTIONS = [
    { en: "Kurta Pajama", gu: "કુર્તા પાયજામા", cat: "boys" },
    { en: "Boys Suits", gu: "શૂટ", cat: "boys" },
    { en: "Indo-Western", gu: "ઈન્ડોવેસ્ટર્ન", cat: "boys" },
    { en: "Koti / Waistcoat", gu: "કોટી", cat: "boys" },
    { en: "Choli / Chaniya", gu: "ચોલી", cat: "girls" },
    { en: "Sharara Set", gu: "સરારા", cat: "girls" },
    { en: "Gharara Set", gu: "ઘરારા", cat: "girls" },
    { en: "Party Frocks", gu: "ફ્રોક", cat: "girls" },
    { en: "Crop Top & Dress", gu: "ક્રોપ ટોપ / ડ્રેસ", cat: "girls" },
    { en: "Jeans & Top", gu: "જીન્સ-ટોપ", cat: "casual" },
    { en: "Kids Jeans", gu: "જીન્સ", cat: "casual" },
    { en: "T-Shirts", gu: "ટી-શર્ટ", cat: "casual" },
    { en: "Shirts", gu: "શર્ટ", cat: "casual" },
    { en: "Sweaters", gu: "સ્વેટર", cat: "casual" },
  ];

  const DAYS = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  const WA_ICON_SVG =
    '<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .09 5.37.09 11.97c0 2.11.55 4.17 1.6 5.99L0 24l6.21-1.63a11.94 11.94 0 0 0 5.85 1.49h.01c6.6 0 11.97-5.37 11.97-11.97 0-3.2-1.25-6.2-3.52-8.41zM12.07 21.84h-.01a9.89 9.89 0 0 1-5.04-1.38l-.36-.21-3.68.97.98-3.59-.24-.37a9.89 9.89 0 0 1-1.52-5.29c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.89 7c0 5.46-4.44 9.87-9.92 9.87zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35z"/></svg>';

  // Toast helper
  let toastTimer = null;
  function showToast(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
  }

  // Current IST time helper
  function getIstNow() {
    const now = new Date();
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    return new Date(utcMs + 5.5 * 3600000);
  }

  // Render live Open/Closed status & weekly hours (9:30 AM – 9:30 PM daily)
  function initStoreHours() {
    const ist = getIstNow();
    const minutes = ist.getHours() * 60 + ist.getMinutes();
    const openMin = 9 * 60 + 30;  // 9:30 AM
    const closeMin = 21 * 60 + 30; // 9:30 PM
    const isOpen = minutes >= openMin && minutes < closeMin;

    const pill = document.getElementById("openStatusPill");
    const text = document.getElementById("openStatusText");
    if (pill && text) {
      if (isOpen) {
        pill.classList.remove("is-closed");
        text.textContent = "Open Now · Closes 9:30 PM";
      } else {
        pill.classList.add("is-closed");
        text.textContent = "Closed · Opens 9:30 AM";
      }
    }

    const hoursList = document.getElementById("hoursList");
    if (hoursList) {
      const todayIdx = ist.getDay();
      // Start week from Monday for natural reading
      const order = [1, 2, 3, 4, 5, 6, 0];
      hoursList.innerHTML = order
        .map((dayIdx) => {
          const cls = dayIdx === todayIdx ? ' class="is-today"' : "";
          const label = dayIdx === todayIdx ? `${DAYS[dayIdx]} (Today)` : DAYS[dayIdx];
          return `<li${cls}><span>${label}</span><span>9:30 AM – 9:30 PM</span></li>`;
        })
        .join("");
    }

    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
      yearEl.textContent = String(ist.getFullYear());
    }
  }

  // Render interactive collection cards
  function renderCollections(filter) {
    const grid = document.getElementById("collectionGrid");
    if (!grid) return;

    const filtered =
      filter === "all"
        ? COLLECTIONS
        : COLLECTIONS.filter((item) => item.cat === filter);

    grid.innerHTML = filtered
      .map((item) => {
        const msg = encodeURIComponent(
          `Hello ${BRAND.name}! Please share latest photos & price details for ${item.en} (${item.gu}).`
        );
        const href = `https://wa.me/${BRAND.whatsappNumber}?text=${msg}`;
        return `
          <a href="${href}" target="_blank" rel="noopener noreferrer" class="item-chip">
            <span class="item-chip-body">
              <span class="item-en">${item.en}</span>
              <span class="item-gu" lang="gu">${item.gu}</span>
            </span>
            <span class="item-wa-dot" aria-label="Enquire on WhatsApp">${WA_ICON_SVG}</span>
          </a>`;
      })
      .join("");
  }

  function initCollectionTabs() {
    const tabs = document.querySelectorAll(".tab-btn");
    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        tabs.forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        renderCollections(btn.dataset.filter || "all");
      });
    });
    renderCollections("all");
  }

  // Generate & download real .vcf Contact Card
  function downloadVCard() {
    const vcf = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `FN:${BRAND.name}`,
      `ORG:${BRAND.name}`,
      "TITLE:Children's Clothing Store — Ethnic & Regular Wear",
      `TEL;TYPE=CELL,VOICE,WHATSAPP:${BRAND.phoneRaw}`,
      `URL:${BRAND.instagram}`,
      `URL;TYPE=WEBSITE:${BRAND.website}`,
      `ADR;TYPE=WORK:;;Delhigate Chowk\\, Parshvanath Nagar\\, Opp. HDFC Bank ATM\\, Palliviya Nagar;Palanpur;Gujarat;385001;India`,
      `NOTE:Ethnic Style For Every Smile | Open daily 9:30 AM - 9:30 PM | Google Maps: ${BRAND.mapsLink}`,
      "END:VCARD",
    ].join("\r\n");

    const blob = new Blob([vcf], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "RadheKrishna-Kids-Palanpur.vcf";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Contact card saved!");
  }

  // Copy text helper with fallback
  async function copyText(str, okMessage) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(str);
      } else {
        const ta = document.createElement("textarea");
        ta.value = str;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      showToast(okMessage);
    } catch {
      showToast("Unable to copy — please select manually");
    }
  }

  // Share Card
  async function shareCard() {
    const shareUrl =
      window.location.protocol.startsWith("http")
        ? window.location.href
        : BRAND.mapsLink;
    const shareData = {
      title: `${BRAND.name} | Palanpur`,
      text: `RadheKrishna Kids — Ethnic Style For Every Smile.\nCall / WhatsApp: ${BRAND.phoneDisplay}\nAddress: ${BRAND.address}`,
      url: shareUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }
    copyText(`${shareData.text}\n${shareUrl}`, "Business details copied to share!");
  }

  // Modals (QR Code + Lightbox)
  const QR_MODES = {
    card: {
      subtitle: "Open RadheKrishna Kids on Google Maps",
      url: BRAND.mapsLink,
    },
    whatsapp: {
      subtitle: "Start a WhatsApp chat with our store",
      url: `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
        "Hello RadheKrishna Kids! I found your digital card."
      )}`,
    },
    review: {
      subtitle: "Leave us a 5★ Google review — thank you!",
      url: BRAND.reviewLink,
    },
  };

  let currentQrUrl = QR_MODES.card.url;

  function buildQrSrc(url) {
    return `https://api.qrserver.com/v1/create-qr-code/?size=240x240&color=610F26&bgcolor=FFFFFF&margin=6&data=${encodeURIComponent(
      url
    )}`;
  }

  function setQrMode(modeKey) {
    const key = QR_MODES[modeKey] ? modeKey : "card";
    const cfg = QR_MODES[key];
    currentQrUrl = cfg.url;

    document.querySelectorAll(".qr-tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.qr === key);
    });

    const sub = document.getElementById("qrSubtitle");
    const img = document.getElementById("qrImage");
    if (sub) sub.textContent = cfg.subtitle;
    if (img) {
      const nextSrc = buildQrSrc(cfg.url);
      if (img.getAttribute("src") !== nextSrc) {
        img.classList.remove("loaded");
        img.onload = () => img.classList.add("loaded");
        img.src = nextSrc;
      } else if (img.complete && img.naturalWidth > 0) {
        img.classList.add("loaded");
      }
      img.alt = `QR code: ${cfg.subtitle}`;
    }
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = false;
    el.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = true;
    el.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function initModals() {
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
    });

    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal(backdrop.id);
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal("qrModal");
        closeModal("lightboxModal");
      }
    });

    const openQrBtn = document.getElementById("openQrBtn");
    if (openQrBtn) {
      openQrBtn.addEventListener("click", () => {
        setQrMode("card");
        openModal("qrModal");
      });
    }

    const qrTabs = document.querySelectorAll(".qr-tab");
    qrTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        setQrMode(tab.dataset.qr);
      });
    });

    // Preload QR codes lazily for instant tab switching
    Object.values(QR_MODES).forEach((m) => {
      const pre = new Image();
      pre.src = buildQrSrc(m.url);
    });

    const copyQrLinkBtn = document.getElementById("copyQrLinkBtn");
    if (copyQrLinkBtn) {
      copyQrLinkBtn.addEventListener("click", () => {
        copyText(currentQrUrl, "Link copied!");
      });
    }

    const openLightboxBtn = document.getElementById("openLightboxBtn");
    if (openLightboxBtn) {
      openLightboxBtn.addEventListener("click", () => openModal("lightboxModal"));
    }
  }

  // Wire all buttons
  document.addEventListener("DOMContentLoaded", () => {
    initStoreHours();
    initCollectionTabs();
    initModals();

    ["saveVcardTop", "saveVcardDock"].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener("click", downloadVCard);
    });

    ["shareTopBtn", "shareDockBtn"].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener("click", shareCard);
    });

    const copyAddressBtn = document.getElementById("copyAddressBtn");
    if (copyAddressBtn) {
      copyAddressBtn.addEventListener("click", () =>
        copyText(BRAND.address, "Store address copied!")
      );
    }
  });
})();
