(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");
  if (!toggle || !nav) return;

  function setOpen(open) {
    toggle.setAttribute("aria-expanded", open);
    nav.classList.toggle("nav--open", open);
    document.body.style.overflow = open ? "hidden" : "";
  }

  toggle.addEventListener("click", function () {
    var open = toggle.getAttribute("aria-expanded") === "true";
    setOpen(!open);
  });

  nav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      setOpen(false);
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setOpen(false);
  });
})();

(function () {
  var form = document.getElementById("appointment-form");
  if (!form) return;

  var phoneDefault = (form.dataset.whatsapp || "").replace(/\D/g, "");
  if (!phoneDefault) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = (form.querySelector("[name=name]") && form.querySelector("[name=name]").value) || "";
    var phone = (form.querySelector("[name=phone]") && form.querySelector("[name=phone]").value) || "";
    var service = form.querySelector("[name=service]");
    var serviceText = service && service.options[service.selectedIndex] ? service.options[service.selectedIndex].text : "";
    var comment = (form.querySelector("[name=comment]") && form.querySelector("[name=comment]").value) || "";

    var text =
      "Здравствуйте! Хочу записаться на приём.\n" +
      (name ? "Имя: " + name + "\n" : "") +
      (phone ? "Телефон: " + phone + "\n" : "") +
      (serviceText ? "Услуга: " + serviceText + "\n" : "") +
      (comment ? "Комментарий: " + comment + "\n" : "");
    var url = "https://wa.me/" + phoneDefault + "?text=" + encodeURIComponent(text.trim());
    window.open(url, "_blank", "noopener,noreferrer");
  });
})();
