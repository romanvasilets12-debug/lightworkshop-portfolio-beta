// Перемикання стану лампочки при натисканні
const bulbToggle = document.getElementById("bulb-toggle");
const lampStage = document.getElementById("lamp-stage");
const lampCaption = document.getElementById("lamp-caption");

if (bulbToggle) {
  bulbToggle.addEventListener("click", () => {
    const isTurnedOn = !bulbToggle.classList.contains("is-on");

    bulbToggle.classList.toggle("is-on", isTurnedOn);
    bulbToggle.classList.toggle("is-off", !isTurnedOn);
    bulbToggle.setAttribute("aria-pressed", String(isTurnedOn));

    if (lampStage) {
      lampStage.classList.toggle("is-on", isTurnedOn);
    }
    if (lampCaption) {
      lampCaption.textContent = isTurnedOn
        ? "Світло увімкнено — натисніть ще раз"
        : "Натисніть — світло вимкнено";
    }
  });
}

// Підстановка обраного тарифного пакета у форму заявки та плавний скрол до форми
const choosePlanButtons = document.querySelectorAll(".choose-plan-btn");
const leadPlanSelect = document.getElementById("lead-plan");
const requestSection = document.getElementById("request");

choosePlanButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const planValue = btn.dataset.plan;
    if (leadPlanSelect && planValue) {
      leadPlanSelect.value = planValue;
    }
    if (requestSection) {
      requestSection.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Розкриття відповідей у блоці FAQ
const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach((questionBtn) => {
  questionBtn.addEventListener("click", () => {
    const item = questionBtn.closest(".faq-item");
    const answer = item ? item.querySelector(".faq-answer") : null;
    const plusIcon = questionBtn.querySelector(".faq-plus");
    if (!answer) return;

    const isExpanded = questionBtn.getAttribute("aria-expanded") === "true";
    questionBtn.setAttribute("aria-expanded", String(!isExpanded));
    answer.classList.toggle("hidden", isExpanded);
    if (plusIcon) {
      plusIcon.textContent = isExpanded ? "+" : "−";
    }
  });
});

// Перевірка та обробка демо-заявки
const leadForm = document.getElementById("lead-form");
const leadName = document.getElementById("lead-name");
const leadContact = document.getElementById("lead-contact");
const leadError = document.getElementById("lead-error");
const leadSuccess = document.getElementById("lead-success");

if (leadForm) {
  leadForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameVal = leadName ? leadName.value.trim() : "";
    const contactVal = leadContact ? leadContact.value.trim() : "";

    if (!nameVal || !contactVal) {
      if (leadError) {
        leadError.textContent = "Будь ласка, вкажіть ваше ім'я та контакт для зв'язку.";
        leadError.classList.remove("hidden");
      }
      if (leadSuccess) leadSuccess.classList.add("hidden");
      return;
    }

    if (leadError) leadError.classList.add("hidden");
    if (leadSuccess) leadSuccess.classList.remove("hidden");
    leadForm.reset();
  });
}