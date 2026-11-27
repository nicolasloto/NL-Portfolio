import { translate } from "../i18n/translations";

export function initContactForm(): void {
  const localize = (text: string) => translate(text, document.documentElement.lang === "es" ? "es" : "en");
  const form = document.getElementById("contact-form");
  if (!(form instanceof HTMLFormElement)) return;

  const nameInput = form.querySelector("#name");
  const emailInput = form.querySelector("#email");
  const emailSuggestions = form.querySelector("#email-suggestions");
  const messageInput = form.querySelector("#message");
  const nameError = form.querySelector("#name-error");
  const emailError = form.querySelector("#email-error");
  const messageError = form.querySelector("#message-error");
  const feedback = form.querySelector("#contact-feedback");
  const submitBtn = form.querySelector('button[type="submit"]');

  if (!(nameInput instanceof HTMLInputElement)) return;
  if (!(emailInput instanceof HTMLInputElement)) return;
  if (!(messageInput instanceof HTMLTextAreaElement)) return;
  if (!(submitBtn instanceof HTMLButtonElement)) return;
  const idleLabel = () => localize("Send Message");
  const loadingLabel = () => localize("Sending...");

  const setFeedback = (
    text = "",
    tone: "normal" | "ok" | "error" = "normal"
  ) => {
    if (!(feedback instanceof HTMLElement)) return;
    feedback.textContent = text;
    feedback.classList.remove("text-white/80", "text-emerald-300", "text-rose-300");
    feedback.setAttribute("aria-live", tone === "error" ? "assertive" : "polite");
    if (tone === "ok") feedback.classList.add("text-emerald-300");
    else if (tone === "error") feedback.classList.add("text-rose-300");
    else feedback.classList.add("text-white/80");
  };

  const setInlineError = (el: Element | null, message = "") => {
    if (!(el instanceof HTMLElement)) return;
    el.textContent = message;
  };

  const setNameMessage = () => {
    let msg = "";
    if (nameInput.validity.valueMissing) {
      msg = "Please enter your name.";
    } else if (nameInput.value.trim().length < 2) {
      msg = "Please enter at least 2 characters for your name.";
    }
    msg = localize(msg);
    nameInput.setCustomValidity(msg);
    nameInput.setAttribute("aria-invalid", String(Boolean(msg)));
    setInlineError(nameError, msg);
  };

  const setEmailMessage = () => {
    let msg = "";
    if (emailInput.validity.valueMissing) {
      msg = "Please enter your email.";
    } else if (emailInput.validity.typeMismatch) {
      msg = "Please enter a valid email address.";
    }
    msg = localize(msg);
    emailInput.setCustomValidity(msg);
    emailInput.setAttribute("aria-invalid", String(Boolean(msg)));
    setInlineError(emailError, msg);
  };

  const updateEmailSuggestions = () => {
    if (!(emailSuggestions instanceof HTMLElement)) return;
    const value = emailInput.value.trim();
    const hasAt = value.includes("@");
    const [localPart, domainPart] = value.split("@");
    const show = Boolean(localPart) && (!hasAt || !domainPart);
    emailSuggestions.classList.toggle("hidden", !show);
    emailSuggestions.classList.toggle("flex", show);
  };

  const applyDomainSuggestion = (domain: string) => {
    const value = emailInput.value.trim();
    const localPart = value.split("@")[0]?.trim();
    if (!localPart) return;
    emailInput.value = `${localPart}@${domain}`;
    emailInput.focus();
    setEmailMessage();
    updateEmailSuggestions();
  };

  const setMessageText = () => {
    let msg = "";
    if (messageInput.validity.valueMissing) {
      msg = "Please add a message.";
    } else if (messageInput.validity.tooShort) {
      msg = "Message must be at least 10 characters.";
    }
    msg = localize(msg);
    messageInput.setCustomValidity(msg);
    messageInput.setAttribute("aria-invalid", String(Boolean(msg)));
    setInlineError(messageError, msg);
  };

  nameInput.addEventListener("input", setNameMessage);
  nameInput.addEventListener("blur", setNameMessage);
  emailInput.addEventListener("input", () => {
    setEmailMessage();
    updateEmailSuggestions();
  });
  emailInput.addEventListener("blur", () => {
    setEmailMessage();
    updateEmailSuggestions();
  });
  messageInput.addEventListener("input", setMessageText);
  messageInput.addEventListener("blur", setMessageText);

  if (emailSuggestions instanceof HTMLElement) {
    emailSuggestions.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      const button = target.closest("button[data-domain]");
      if (!(button instanceof HTMLButtonElement)) return;
      const domain = button.dataset.domain;
      if (!domain) return;
      applyDomainSuggestion(domain);
    });
  }

  form.addEventListener("submit", async (event) => {
    setNameMessage();
    setEmailMessage();
    setMessageText();

    if (!form.checkValidity()) {
      event.preventDefault();
      const firstInvalid = form.querySelector(":invalid");
      if (firstInvalid instanceof HTMLElement) firstInvalid.focus();
      return;
    }

    event.preventDefault();
    setFeedback("Sending message...");
    submitBtn.disabled = true;
    submitBtn.classList.add("opacity-70", "cursor-not-allowed");
    submitBtn.textContent = loadingLabel();
    form.setAttribute("aria-busy", "true");

    try {
      const body = new URLSearchParams(new FormData(form) as any);
      const response = await fetch(form.action, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "X-Requested-With": "XMLHttpRequest",
          "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
        },
        body,
      });

      const data = await response.json().catch(() => ({}));
      if (response.ok && data?.ok) {
        setFeedback("Message sent successfully.", "ok");
        form.reset();
        [nameInput, emailInput, messageInput].forEach((input) => {
          input.setCustomValidity("");
          input.removeAttribute("aria-invalid");
        });
        setInlineError(nameError, "");
        setInlineError(emailError, "");
        setInlineError(messageError, "");
        updateEmailSuggestions();
      } else if (response.status === 400) {
        setFeedback("Please complete all required fields correctly.", "error");
      } else {
        const requestId = typeof data?.requestId === "string" ? ` [ref: ${data.requestId}]` : "";
        setFeedback(`Unable to send message right now. Please try again.${requestId}`, "error");
      }
    } catch {
      setFeedback("Network error. Please try again.", "error");
    } finally {
      submitBtn.disabled = false;
      submitBtn.classList.remove("opacity-70", "cursor-not-allowed");
      submitBtn.textContent = idleLabel();
      form.setAttribute("aria-busy", "false");
    }
  });

  document.addEventListener("languagechange", () => {
    if (nameInput.getAttribute("aria-invalid") === "true") setNameMessage();
    if (emailInput.getAttribute("aria-invalid") === "true") setEmailMessage();
    if (messageInput.getAttribute("aria-invalid") === "true") setMessageText();
  });
  updateEmailSuggestions();
}
