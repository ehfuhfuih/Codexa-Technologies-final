/* ===========================
   CODEXA ACADEMY SCRIPT - FINAL
=========================== */

/* ========== Loader ========== */
window.addEventListener("load", () => {
  const loader = document.querySelector(".loader");

  if (loader) {
    loader.style.opacity = "0";

    setTimeout(() => {
      loader.style.display = "none";
    }, 600);
  }
});

/* ========== Sticky Navbar ========== */
const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {
  if (!nav) return;

  if (window.scrollY > 80) {
    nav.style.background = "rgba(2,6,23,.95)";
    nav.style.boxShadow = "0 10px 25px rgba(0,0,0,.35)";
  } else {
    nav.style.background = "rgba(2,6,23,.75)";
    nav.style.boxShadow = "none";
  }
});

/* ========== Scroll Animation ========== */
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

document.querySelectorAll(".fade-up,.left,.right,.zoom").forEach((el) => {
  observer.observe(el);
});

/* ========== Counter ========== */
document.querySelectorAll(".stats h2").forEach((counter) => {
  const update = () => {
    const target = parseInt(counter.innerText) || 0;
    let count = 0;
    const speed = Math.max(10, Math.floor(target / 80));

    const timer = setInterval(() => {
      count += speed;

      if (count >= target) {
        counter.innerText = target + "+";
        clearInterval(timer);
      } else {
        counter.innerText = count + "+";
      }
    }, 20);
  };

  update();
});

/* ========== Back To Top ========== */
const topBtn = document.querySelector(".top");

if (topBtn) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      topBtn.classList.add("active");
    } else {
      topBtn.classList.remove("active");
    }
  });

  topBtn.onclick = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
}

/* ========== Dark Mode ========== */
const theme = document.querySelector(".theme-toggle");

if (theme) {
  theme.onclick = () => {
    document.body.classList.toggle("light-mode");
  };
}

/* ========== Smooth Scroll ========== */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
      });
    }
  });
});

/* ========== Typing Effect ========== */
const typing = document.querySelector(".typing");

if (typing) {
  const words = [
    "Programming",
    "Artificial Intelligence",
    "Cyber Security",
    "Robotics",
    "Flutter",
    "Web Development",
  ];

  let i = 0;
  let j = 0;
  let deleting = false;

  function type() {
    const current = words[i];

    typing.textContent = current.substring(0, j);

    if (!deleting) {
      j++;

      if (j > current.length) {
        deleting = true;
        setTimeout(type, 1200);
        return;
      }
    } else {
      j--;

      if (j === 0) {
        deleting = false;
        i = (i + 1) % words.length;
      }
    }

    setTimeout(type, deleting ? 50 : 120);
  }

  type();
}

/* ========== Current Year ========== */
const year = document.querySelector(".year");

if (year) {
  year.innerHTML = new Date().getFullYear();
}

/* ========== Active Navbar Links ========== */
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;

    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

/* ========== Mouse Glow ========== */
const glow = document.createElement("div");
glow.className = "cursor-glow";
document.body.appendChild(glow);

document.addEventListener("mousemove", (e) => {
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});

/* ========== Card Hover ========== */
document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.background = `radial-gradient(circle at ${x}px ${y}px,#2563eb33,#1e293b)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.background = "#1e293b";
  });
});

/* ========== Lazy Images ========== */
document.querySelectorAll("img").forEach((img) => {
  img.loading = "lazy";
});

/* ========== Ripple Effect ========== */
document.querySelectorAll("button,.register,.buttons a").forEach((btn) => {
  btn.addEventListener("click", function (e) {
    const ripple = document.createElement("span");
    const rect = this.getBoundingClientRect();

    ripple.style.left = e.clientX - rect.left + "px";
    ripple.style.top = e.clientY - rect.top + "px";
    ripple.className = "ripple";

    this.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
    }, 600);
  });
});

/* ========== Login Username System ========== */
const usernameBox = document.querySelector("#username");

const savedUser = localStorage.getItem("username");

if (usernameBox && savedUser) {
  usernameBox.textContent = savedUser;
}

/* Save username on login page */
const loginForm = document.querySelector("#loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.querySelector('input[type="email"]').value;

    localStorage.setItem("username", email.split("@")[0]);

    window.location.href = "12.html";
  });
}

/* ========== Coming Soon Button ========== */
document.querySelectorAll("a").forEach((a) => {
  if (a.textContent.trim().toLowerCase().includes("return now")) {
    a.addEventListener("click", () => {
      window.location.href = "coming-soon.html";
    });
  }
});

/* ========== Support WhatsApp Form ========== */
const supportForm = document.querySelector("#supportForm");

if (supportForm) {
  supportForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.querySelector("#name")?.value || "";
    const email = document.querySelector("#email")?.value || "";
    const phone = document.querySelector("#phone")?.value || "";

    const message = `Support Request:%0AName: ${name}%0AEmail: ${email}%0APhone: ${phone}`;

    const whatsappNumber = "201226700389";

    window.open(
      `https://wa.me/${whatsappNumber}?text=${message}`,
      "_blank"
    );
  });
}

/* ========== Console ========== */
console.log("%cCODEXA ACADEMY", "color:#2563eb;font-size:28px;font-weight:bold");
console.log("🚀 Welcome To Codexa Academy");