// الوضع الليلي والصباحي
const themeBtn = document.getElementById("themeBtn");

themeBtn.onclick = () => {
  document.body.classList.toggle("light");

  if (document.body.classList.contains("light")) {
    themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
  } else {
    themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
  }
};

// تأثير ظهور العناصر عند التمرير
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

document
  .querySelectorAll(
    ".card,.food-card,.review,.why-box div,.about,.contact"
  )
  .forEach((el) => {
    el.classList.add("hidden");
    observer.observe(el);
  });

// تغيير اللغات
const language = document.getElementById("language");

const texts = {
  ar: {
    home: "الرئيسية",
    menu: "المنيو",
    about: "عن المطعم",
    reviews: "الآراء",
    contact: "التواصل"
  },

  en: {
    home: "Home",
    menu: "Menu",
    about: "About",
    reviews: "Reviews",
    contact: "Contact"
  },

  ku: {
    home: "سەرەکی",
    menu: "مێنیو",
    about: "دەربارەی چێشتخانە",
    reviews: "بۆچوونی میوانەکان",
    contact: "پەیوەندی"
  },

  tr: {
    home: "Ana Sayfa",
    menu: "Menü",
    about: "Restoran Hakkında",
    reviews: "Yorumlar",
    contact: "İletişim"
  }
};

language.addEventListener("change", () => {
  const lang = language.value;

  const links = document.querySelectorAll(".nav-links a");

  links[0].innerText = texts[lang].home;
  links[1].innerText = texts[lang].menu;
  links[2].innerText = texts[lang].about;
  links[3].innerText = texts[lang].reviews;
  links[4].innerText = texts[lang].contact;

  if (lang === "ar" || lang === "ku") {
    document.documentElement.dir = "rtl";
  } else {
    document.documentElement.dir = "ltr";
  }
});
