(function () {
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");

  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", open ? "Zatvori meni" : "Otvori meni");
  }

  burger.addEventListener("click", function () {
    setMenu(!nav.classList.contains("is-open"));
  });
  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () { setMenu(false); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      setMenu(false);
      closeModal();
    }
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > 860) setMenu(false);
  });

  const apartments = {
    sva: { name: "Sva 3 apartmana", price: "" },
    aqua1: {
      name: "Apartman Aqua 1",
      price: "od 60 € / noć",
      spec: "35 m² · do 2 osobe · privatni đakuzi i balkon",
      img: "images/apartman-aqua-1.jpg",
      alt: "Apartman Aqua 1, spavaća soba sa đakuzijem u sobi",
      details: ["35 m², do 2 osobe", "Privatni đakuzi u sobi", "Balkon", "Besplatan Wi-Fi, klima, minibar i aparat za kafu", "Bade-mantili, papuče, privatan ulaz"]
    },
    aqua2: {
      name: "Apartman Aqua 2",
      price: "od 75 € / noć",
      spec: "42 m² · do 2 osobe · đakuzi, infracrvena sauna i terasa",
      img: "images/apartman-aqua-2.jpg",
      alt: "Apartman Aqua 2, hidromasažni đakuzi pored prozora",
      details: ["42 m², do 2 osobe", "Privatni đakuzi", "Infracrvena sauna", "Terasa", "Besplatan Wi-Fi, klima, minibar i aparat za kafu"]
    },
    spa3: {
      name: "Apartman Aqua Spa 3",
      price: "od 85 € / noć",
      spec: "45 m² · do 2–3 osobe · veliki hidromasažni đakuzi, sauna i terasa",
      img: "images/apartman-aqua-spa-3.jpg",
      alt: "Apartman Aqua Spa 3, veliki đakuzi i spavaći deo",
      details: ["45 m², do 2–3 osobe", "Veliki hidromasažni đakuzi", "Sauna", "Terasa", "Bade-mantili, papuče, zvučna izolacija"]
    }
  };

  const heroIn = document.getElementById("heroIn");
  const heroOut = document.getElementById("heroOut");
  const heroApt = document.getElementById("heroApt");
  const heroGuests = document.getElementById("heroGuests");
  const inqIn = document.getElementById("inqIn");
  const inqOut = document.getElementById("inqOut");
  const inqApt = document.getElementById("inqApt");
  const inqGuests = document.getElementById("inqGuests");
  const inqName = document.getElementById("inqName");
  const inqNote = document.getElementById("inqNote");

  function isoToday(offset) {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + offset);
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + day;
  }

  const minDate = isoToday(0);
  [heroIn, heroOut, inqIn, inqOut].forEach(function (el) { el.min = minDate; });

  function formatDate(value) {
    if (!value) return "nije izabrano";
    const p = value.split("-");
    if (p.length !== 3) return value;
    return p[2] + "." + p[1] + "." + p[0] + ".";
  }

  function guestLabel(n) {
    n = String(n);
    if (n === "1") return "1 gost";
    if (n === "2") return "2 gosta";
    return n + " gosta";
  }

  function syncFromHero() {
    inqIn.value = heroIn.value;
    inqOut.value = heroOut.value;
    inqApt.value = heroApt.value;
    inqGuests.value = heroGuests.value;
  }

  function syncFromInquiry() {
    heroIn.value = inqIn.value;
    heroOut.value = inqOut.value;
    heroApt.value = inqApt.value;
    heroGuests.value = inqGuests.value;
  }

  function buildMessage() {
    const apt = apartments[inqApt.value] ? apartments[inqApt.value].name : "Sva 3 apartmana";
    const lines = [
      "Zdravo, zanima me dostupnost u AquaVista Apartments.",
      "Dolazak: " + formatDate(inqIn.value),
      "Odlazak: " + formatDate(inqOut.value),
      "Apartman: " + apt,
      "Gosti: " + guestLabel(inqGuests.value)
    ];
    if (inqName.value.trim()) lines.push("Ime: " + inqName.value.trim());
    if (inqNote.value.trim()) lines.push("Napomena: " + inqNote.value.trim());
    return lines.join("\n");
  }

  function showSummary() {
    const apt = apartments[inqApt.value] ? apartments[inqApt.value].name : "Sva 3 apartmana";
    document.getElementById("sumIn").textContent = formatDate(inqIn.value);
    document.getElementById("sumOut").textContent = formatDate(inqOut.value);
    document.getElementById("sumApt").textContent = apt;
    document.getElementById("sumGuests").textContent = guestLabel(inqGuests.value);
    const msg = buildMessage();
    document.getElementById("sumMsg").textContent = msg;
    document.getElementById("sumWa").href = "https://wa.me/381638361026?text=" + encodeURIComponent(msg);
    document.getElementById("sumVb").href = "viber://forward?text=" + encodeURIComponent(msg);
    document.getElementById("summary").hidden = false;
  }

  function goToInquiry() {
    showSummary();
    document.getElementById("upit").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  document.getElementById("heroBook").addEventListener("submit", function (e) {
    e.preventDefault();
    if (heroIn.value && heroOut.value && heroOut.value <= heroIn.value) {
      heroOut.setCustomValidity("Datum odlaska mora biti posle datuma dolaska.");
      heroOut.reportValidity();
      return;
    }
    heroOut.setCustomValidity("");
    syncFromHero();
    goToInquiry();
  });

  document.getElementById("inqForm").addEventListener("submit", function (e) {
    e.preventDefault();
    if (inqIn.value && inqOut.value && inqOut.value <= inqIn.value) {
      inqOut.setCustomValidity("Datum odlaska mora biti posle datuma dolaska.");
      inqOut.reportValidity();
      return;
    }
    inqOut.setCustomValidity("");
    syncFromInquiry();
    showSummary();
  });

  [heroIn, heroOut, heroApt, heroGuests].forEach(function (el) {
    el.addEventListener("change", syncFromHero);
  });

  function selectApartment(id) {
    heroApt.value = id;
    inqApt.value = id;
    goToInquiry();
  }

  document.querySelectorAll("[data-book]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      selectApartment(btn.getAttribute("data-book"));
    });
  });

  const modal = document.getElementById("aptModal");
  let modalApt = "aqua1";

  function openModal(id) {
    const apt = apartments[id];
    if (!apt) return;
    modalApt = id;
    const img = document.getElementById("modalImg");
    img.src = apt.img;
    img.alt = apt.alt;
    document.getElementById("modalTitle").textContent = apt.name;
    document.getElementById("modalSpec").textContent = apt.spec;
    document.getElementById("modalPrice").textContent = apt.price;
    const list = document.getElementById("modalList");
    list.innerHTML = "";
    apt.details.forEach(function (item) {
      const li = document.createElement("li");
      li.textContent = item;
      list.appendChild(li);
    });
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-open]").forEach(function (btn) {
    btn.addEventListener("click", function () { openModal(btn.getAttribute("data-open")); });
  });
  modal.querySelectorAll("[data-close]").forEach(function (el) {
    el.addEventListener("click", closeModal);
  });
  document.getElementById("modalBook").addEventListener("click", function () {
    closeModal();
    selectApartment(modalApt);
  });
})();
