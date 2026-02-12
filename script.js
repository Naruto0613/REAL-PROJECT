window.onscroll = function () {
  const header = this.document.querySelector("#home .header-container");
  const companyLogoWords = this.document.querySelector(".company-logo-words");
  const menuA = this.document.querySelectorAll(".menu-a");
  const navItem = this.document.querySelectorAll(".nav-item");
  const feedBack = this.document.querySelector(".contact-me");
  const facebook = this.document.querySelector(".facebook");
  const google = this.document.querySelector(".google");
  if (window.scrollY > 60) {
    header.classList.add("active");
    companyLogoWords.classList.add("active");
    menuA.forEach((el) => el.classList.add("active"));
    navItem.forEach((el) => el.classList.add("active"));
    feedBack.classList.add("active");
    facebook.classList.add("active");
    google.classList.add("active");
  } else {
    header.classList.remove("active");
    companyLogoWords.classList.remove("active");
    menuA.forEach((el) => el.classList.remove("active"));
    navItem.forEach((el) => el.classList.remove("active"));
    feedBack.classList.remove("active");
    facebook.classList.remove("active");
    google.classList.remove("active");
  }
};

const Kinds = document.querySelectorAll(".Kinds");
const KindsImgs = document.querySelectorAll(".Our-Services-Icons");
const KindsHeaderSpans = document.querySelectorAll(".Kinds-Header-Spans");
const KindsIntroSpans = document.querySelectorAll(".Kinds-Intro-Spans");
