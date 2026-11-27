document.addEventListener("DOMContentLoaded", () => {
  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }

  const header = document.querySelector("header");

  if (header) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 20) {
        header.classList.add("navbar-fixed");
      } else {
        header.classList.remove("navbar-fixed");
      }
    });
  }

  const wadahRadial = document.getElementById("wadah-radial");
  const btnMenu = document.getElementById("btn-menu");
  const daftarMenu = document.getElementById("daftar-menu");
  const iconMenu = document.getElementById("icon-menu");
  const items = Array.from(document.querySelectorAll(".item-radial"));

  if (!btnMenu || !daftarMenu || !items.length) return;

  let terbuka = false;
  const radius = 90;
  const sudutAwal = 180;
  const sudutAkhir = 270;

  function aturMenu(buka) {
    terbuka = buka;
    btnMenu.setAttribute("aria-expanded", String(buka));
    daftarMenu.classList.toggle("pointer-events-none", !buka);
    daftarMenu.classList.toggle("pointer-events-auto", buka);

    if (iconMenu) {
      iconMenu.classList.toggle("rotate-45", buka);
    }

    const jumlah = items.length;
    const jarakSudut = jumlah > 1 ? (sudutAkhir - sudutAwal) / (jumlah - 1) : 0;

    items.forEach((item, i) => {
      const delayMs = buka ? i * 45 : (jumlah - 1 - i) * 25;
      item.style.transitionDelay = `${delayMs}ms`;

      item.classList.toggle("pointer-events-none", !buka);
      item.classList.toggle("pointer-events-auto", buka);

      if (buka) {
        const sudutDeg = sudutAwal + jarakSudut * i;
        const sudutRad = (sudutDeg * Math.PI) / 180;
        const x = Math.cos(sudutRad) * radius;
        const y = Math.sin(sudutRad) * radius;

        item.style.transform = `translate(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px)) scale(1)`;
        item.classList.remove("opacity-0", "scale-90");
        item.classList.add("opacity-100", "scale-100");
      } else {
        item.style.transform = "translate(-50%, -50%) scale(0.9)";
        item.classList.remove("opacity-100", "scale-100");
        item.classList.add("opacity-0", "scale-90");
      }
    });
  }

  aturMenu(false);

  btnMenu.addEventListener("click", (e) => {
    e.stopPropagation();
    aturMenu(!terbuka);
  });

  document.addEventListener("click", (e) => {
    if (terbuka && wadahRadial && !wadahRadial.contains(e.target)) {
      aturMenu(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && terbuka) {
      aturMenu(false);
    }
  });
});