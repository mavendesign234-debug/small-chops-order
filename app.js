(function () {
  const config = window.SMALL_CHOPS_CONFIG;
  if (!config) return;

  const homeView = document.getElementById("home-view");
  const thankYouView = document.getElementById("thank-you-view");
  const businessNameEl = document.getElementById("business-name");
  const businessIntroEl = document.getElementById("business-intro");
  const footerNameEl = document.getElementById("footer-business-name");
  const packsListEl = document.getElementById("packs-list");
  const sliderPrevBtn = document.getElementById("slider-prev");
  const sliderNextBtn = document.getElementById("slider-next");
  const sliderDotsEl = document.getElementById("slider-dots");

  const orderSection = document.getElementById("order-section");
  const form = document.getElementById("order-form");
  const packSelect = document.getElementById("pack-select");
  const qtyInput = document.getElementById("quantity-input");
  const qtyMinus = document.getElementById("qty-minus");
  const qtyPlus = document.getElementById("qty-plus");
  const totalPill = document.getElementById("total-pill");
  const orderTotalEl = document.getElementById("order-total");
  const nameInput = document.getElementById("customer-name");
  const phoneInput = document.getElementById("customer-phone");
  const dateInput = document.getElementById("delivery-date");
  const areaSelect = document.getElementById("delivery-area");

  const thankYouHeading = document.getElementById("thank-you-heading");
  const summaryEl = document.getElementById("order-summary");
  const whatsappLink = document.getElementById("whatsapp-link");
  const copyOrderBtn = document.getElementById("copy-order-btn");
  const editOrderBtn = document.getElementById("edit-order-btn");
  const copyStatusEl = document.getElementById("copy-status");

  let latestOrderMessage = "";
  let currentSlideIndex = 0;
  let autoSlideTimer = null;
  let userInteractedWithSlider = false;

  function formatNaira(amount) {
    return `${config.currency}${Number(amount).toLocaleString("en-NG")}`;
  }

  function getTodayLocalISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function formatDisplayDate(isoDate) {
    const [y, m, d] = isoDate.split("-").map(Number);
    const localDate = new Date(y, m - 1, d);
    return localDate.toLocaleDateString("en-NG", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  function getPackById(packId) {
    return config.packs.find((p) => p.id === packId) || null;
  }

  function triggerAnimationClass(el, className) {
    if (!el) return;
    el.classList.remove(className);
    void el.offsetWidth;
    el.classList.add(className);
  }

  function initHeaderAndFooter() {
    document.title = `${config.businessName} — Order Small Chops`;
    if (businessNameEl) businessNameEl.textContent = config.businessName;
    if (businessIntroEl) businessIntroEl.textContent = config.intro;
    if (footerNameEl) footerNameEl.textContent = config.businessName;
  }

  function renderPacks() {
    packsListEl.innerHTML = "";
    sliderDotsEl.innerHTML = "";

    config.packs.forEach((pack, index) => {
      const card = document.createElement("article");
      card.className = "pack-card";
      card.dataset.packId = pack.id;

      const itemsHtml = pack.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("");

      card.innerHTML = `
        <div class="pack-photo-wrap">
          <img
            class="pack-photo"
            src="${escapeHtml(pack.photo)}"
            alt="${escapeHtml(pack.photoAlt || pack.name)}"
            loading="${index === 0 ? "eager" : "lazy"}"
          />
        </div>
        <div class="pack-body">
          <div class="pack-top">
            <h3 class="pack-title">${escapeHtml(pack.name)}</h3>
            <span class="pack-price">${formatNaira(pack.price)}</span>
          </div>
          <ul class="pack-items">${itemsHtml}</ul>
          <button type="button" class="btn btn-select btn-block" data-select-pack="${escapeHtml(pack.id)}">
            Select this pack
          </button>
        </div>
      `;
      packsListEl.appendChild(card);

      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `slider-dot${index === 0 ? " is-active" : ""}`;
      dot.setAttribute("aria-label", `View ${pack.name}`);
      dot.dataset.slideIndex = String(index);
      sliderDotsEl.appendChild(dot);
    });
  }

  function updateSliderDots(index) {
    currentSlideIndex = index;
    const dots = sliderDotsEl.querySelectorAll(".slider-dot");
    dots.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === index);
    });
  }

  function scrollToSlide(index) {
    const cards = packsListEl.querySelectorAll(".pack-card");
    if (!cards.length) return;
    const safeIndex = (index + cards.length) % cards.length;
    const targetCard = cards[safeIndex];
    const targetLeft =
      targetCard.offsetLeft - (packsListEl.clientWidth - targetCard.clientWidth) / 2;

    packsListEl.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });
    updateSliderDots(safeIndex);
  }

  function stopAutoSlide() {
    userInteractedWithSlider = true;
    if (autoSlideTimer) {
      clearInterval(autoSlideTimer);
      autoSlideTimer = null;
    }
  }

  function startMobileAutoSlide() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.innerWidth >= 640) return;

    autoSlideTimer = setInterval(() => {
      if (userInteractedWithSlider || homeView.hidden) {
        stopAutoSlide();
        return;
      }
      if (window.innerWidth >= 640) return;
      scrollToSlide(currentSlideIndex + 1);
    }, 4200);
  }

  function initScrollReveal() {
    if (!("IntersectionObserver" in window)) {
      orderSection.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    observer.observe(orderSection);
  }

  function populateDropdowns() {
    config.packs.forEach((pack) => {
      const opt = document.createElement("option");
      opt.value = pack.id;
      opt.textContent = `${pack.name} — ${formatNaira(pack.price)}`;
      packSelect.appendChild(opt);
    });

    config.deliveryAreas.forEach((area) => {
      const opt = document.createElement("option");
      opt.value = area;
      opt.textContent = area;
      areaSelect.appendChild(opt);
    });
  }

  function syncSelectedCard(packId) {
    const cards = packsListEl.querySelectorAll(".pack-card");
    cards.forEach((card) => {
      const isMatch = card.dataset.packId === packId;
      card.classList.toggle("is-selected", isMatch);
      if (isMatch) {
        triggerAnimationClass(card, "is-pulsing");
      }
      const btn = card.querySelector("[data-select-pack]");
      if (btn) {
        btn.textContent = isMatch ? "Selected ✓" : "Select this pack";
      }
    });
  }

  function updateOrderTotal(animate) {
    const pack = getPackById(packSelect.value);
    const qty = Math.max(1, parseInt(qtyInput.value, 10) || 0);
    if (!pack) {
      orderTotalEl.textContent = `${config.currency}0`;
      return;
    }
    orderTotalEl.textContent = formatNaira(pack.price * qty);
    if (animate) {
      triggerAnimationClass(totalPill, "is-popped");
    }
  }

  function setError(inputEl, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (errorEl) errorEl.textContent = message || "";
    if (inputEl) inputEl.classList.toggle("has-error", Boolean(message));
  }

  function clearAllErrors() {
    setError(packSelect, "error-pack", "");
    setError(qtyInput, "error-quantity", "");
    setError(nameInput, "error-name", "");
    setError(phoneInput, "error-phone", "");
    setError(dateInput, "error-date", "");
    setError(areaSelect, "error-area", "");
  }

  function validateForm() {
    clearAllErrors();
    let firstInvalid = null;

    const pack = getPackById(packSelect.value);
    if (!pack) {
      setError(packSelect, "error-pack", "Please choose a small-chops pack.");
      firstInvalid = firstInvalid || packSelect;
    }

    const qty = parseInt(qtyInput.value, 10);
    if (!Number.isInteger(qty) || qty < 1 || qty > 99) {
      setError(qtyInput, "error-quantity", "Enter a quantity between 1 and 99.");
      firstInvalid = firstInvalid || qtyInput;
    }

    const name = nameInput.value.trim();
    if (name.length < 2) {
      setError(nameInput, "error-name", "Please enter your name.");
      firstInvalid = firstInvalid || nameInput;
    }

    const phone = phoneInput.value.trim();
    const digitsOnly = phone.replace(/\D/g, "");
    if (digitsOnly.length < 7) {
      setError(phoneInput, "error-phone", "Please enter a valid phone number.");
      firstInvalid = firstInvalid || phoneInput;
    }

    const dateVal = dateInput.value;
    if (!dateVal) {
      setError(dateInput, "error-date", "Please pick a delivery date.");
      firstInvalid = firstInvalid || dateInput;
    } else if (dateVal < getTodayLocalISO()) {
      setError(dateInput, "error-date", "Delivery date cannot be in the past.");
      firstInvalid = firstInvalid || dateInput;
    }

    const area = areaSelect.value;
    if (!area) {
      setError(areaSelect, "error-area", "Please select your delivery area.");
      firstInvalid = firstInvalid || areaSelect;
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return null;
    }

    return {
      pack,
      quantity: qty,
      total: pack.price * qty,
      name,
      phone,
      deliveryDate: dateVal,
      deliveryDateLabel: formatDisplayDate(dateVal),
      area,
    };
  }

  function buildWhatsAppMessage(order) {
    return [
      `Hello ${config.businessName}, I'd like to place a small-chops order:`,
      "",
      `*Pack:* ${order.pack.name} (${formatNaira(order.pack.price)} each)`,
      `*Quantity:* ${order.quantity}`,
      `*Total:* ${formatNaira(order.total)}`,
      `*Delivery Date:* ${order.deliveryDateLabel}`,
      `*Delivery Area:* ${order.area}`,
      `*Customer Name:* ${order.name}`,
      `*Phone Number:* ${order.phone}`,
    ].join("\n");
  }

  function renderOrderSummary(order) {
    const rows = [
      ["Pack", `${order.pack.name} × ${order.quantity}`],
      ["Total", formatNaira(order.total)],
      ["Delivery Date", order.deliveryDateLabel],
      ["Delivery Area", order.area],
      ["Name", order.name],
      ["Phone", order.phone],
    ];

    summaryEl.innerHTML = rows
      .map(
        ([label, value]) => `
          <div class="summary-row">
            <dt>${escapeHtml(label)}</dt>
            <dd>${escapeHtml(value)}</dd>
          </div>
        `
      )
      .join("");
  }

  function showThankYouScreen(order) {
    latestOrderMessage = buildWhatsAppMessage(order);
    const cleanNumber = String(config.whatsappNumber).replace(/\D/g, "");
    whatsappLink.href = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(
      latestOrderMessage
    )}`;

    renderOrderSummary(order);
    copyStatusEl.textContent = "";

    homeView.hidden = true;
    thankYouView.hidden = false;
    triggerAnimationClass(thankYouView, "is-entering");
    window.scrollTo({ top: 0, behavior: "smooth" });
    thankYouHeading.focus();
  }

  function showHomeScreen() {
    thankYouView.hidden = true;
    homeView.hidden = false;
    orderSection.classList.add("is-visible");
    triggerAnimationClass(homeView, "is-entering");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Slider events
  sliderPrevBtn.addEventListener("click", () => {
    stopAutoSlide();
    scrollToSlide(currentSlideIndex - 1);
  });

  sliderNextBtn.addEventListener("click", () => {
    stopAutoSlide();
    scrollToSlide(currentSlideIndex + 1);
  });

  sliderDotsEl.addEventListener("click", (event) => {
    const dot = event.target.closest("[data-slide-index]");
    if (!dot) return;
    stopAutoSlide();
    scrollToSlide(parseInt(dot.dataset.slideIndex, 10));
  });

  packsListEl.addEventListener(
    "touchstart",
    () => {
      stopAutoSlide();
    },
    { passive: true }
  );

  packsListEl.addEventListener(
    "scroll",
    () => {
      if (window.innerWidth >= 640) return;
      const cards = packsListEl.querySelectorAll(".pack-card");
      if (!cards.length) return;
      const containerCenter = packsListEl.scrollLeft + packsListEl.clientWidth / 2;
      let closestIndex = 0;
      let minDist = Infinity;

      cards.forEach((card, i) => {
        const cardCenter = card.offsetLeft + card.clientWidth / 2;
        const dist = Math.abs(containerCenter - cardCenter);
        if (dist < minDist) {
          minDist = dist;
          closestIndex = i;
        }
      });
      updateSliderDots(closestIndex);
    },
    { passive: true }
  );

  // Pack selection & form events
  packsListEl.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-select-pack]");
    if (!btn) return;
    stopAutoSlide();
    const packId = btn.getAttribute("data-select-pack");
    packSelect.value = packId;
    syncSelectedCard(packId);
    updateOrderTotal(true);
    setError(packSelect, "error-pack", "");

    orderSection.classList.add("is-visible");
    orderSection.scrollIntoView({ behavior: "smooth" });
    triggerAnimationClass(packSelect, "is-highlighted");
  });

  packSelect.addEventListener("change", () => {
    syncSelectedCard(packSelect.value);
    updateOrderTotal(true);
    setError(packSelect, "error-pack", "");
  });

  qtyMinus.addEventListener("click", () => {
    const current = parseInt(qtyInput.value, 10) || 1;
    qtyInput.value = String(Math.max(1, current - 1));
    updateOrderTotal(true);
    setError(qtyInput, "error-quantity", "");
  });

  qtyPlus.addEventListener("click", () => {
    const current = parseInt(qtyInput.value, 10) || 1;
    qtyInput.value = String(Math.min(99, current + 1));
    updateOrderTotal(true);
    setError(qtyInput, "error-quantity", "");
  });

  qtyInput.addEventListener("input", () => {
    updateOrderTotal(false);
    setError(qtyInput, "error-quantity", "");
  });

  nameInput.addEventListener("input", () => setError(nameInput, "error-name", ""));
  phoneInput.addEventListener("input", () => setError(phoneInput, "error-phone", ""));
  dateInput.addEventListener("change", () => setError(dateInput, "error-date", ""));
  areaSelect.addEventListener("change", () => setError(areaSelect, "error-area", ""));

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const order = validateForm();
    if (!order) return;
    showThankYouScreen(order);
  });

  copyOrderBtn.addEventListener("click", async () => {
    if (!latestOrderMessage) return;
    try {
      await navigator.clipboard.writeText(latestOrderMessage);
      copyStatusEl.textContent = "Order text copied! You can paste it into WhatsApp.";
    } catch {
      copyStatusEl.textContent = "Could not copy automatically — please tap Send Order on WhatsApp.";
    }
  });

  editOrderBtn.addEventListener("click", () => {
    showHomeScreen();
  });

  // Initialize page
  initHeaderAndFooter();
  renderPacks();
  populateDropdowns();
  dateInput.min = getTodayLocalISO();
  updateOrderTotal(false);
  initScrollReveal();
  startMobileAutoSlide();
})();
