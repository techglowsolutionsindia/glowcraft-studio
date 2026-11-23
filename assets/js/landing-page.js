/* GLOWCRAFT STUDIO — HOMEPAGE JAVASCRIPT */
(() => {
  "use strict";
  function initLandingPage() {
    const lightbox = document.getElementById("portfolio-lightbox");
    if (!lightbox) return;
    const image = lightbox.querySelector(".portfolio-lightbox-image");
    const title = lightbox.querySelector(".portfolio-lightbox-title");
    const counter = lightbox.querySelector(".portfolio-lightbox-counter");
    const closeButton = lightbox.querySelector(".portfolio-lightbox-close");
    const previousButton = lightbox.querySelector(".portfolio-lightbox-prev");
    const nextButton = lightbox.querySelector(".portfolio-lightbox-next");
    const categories = {
      "hair-styling": "Hair Styling",
      "facial-skincare": "Facial Skincare",
      "massage-therapy": "Massage Therapy",
      "makeup-artistry": "Makeup Artistry",
    };
    let category = "";
    let currentIndex = 0;
    let opener = null;
    let touchStartX = null;
    const total = 4;
    function showImage(index) {
      currentIndex = (index + total) % total;
      const slug = `${category}-${String(currentIndex + 1).padStart(2, "0")}`;
      image.src = `assets/images/portfolio/${category}/${slug}.webp`;
      image.alt = `${categories[category]} portfolio photograph ${currentIndex + 1} of ${total}`;
      title.textContent = categories[category];
      counter.textContent = `${currentIndex + 1} / ${total}`;
    }
    function openGallery(selectedCategory, trigger) {
      if (!Object.hasOwn(categories, selectedCategory)) return;
      category = selectedCategory;
      opener = trigger;
      showImage(0);
      lightbox.hidden = false;
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("portfolio-lightbox-active");
      closeButton.focus();
    }
    function closeGallery() {
      lightbox.hidden = true;
      lightbox.setAttribute("aria-hidden", "true");
      document.body.classList.remove("portfolio-lightbox-active");
      image.removeAttribute("src");
      if (opener) opener.focus();
    }
    document.querySelectorAll(".portfolio-card-open").forEach((button) => {
      button.addEventListener("click", () =>
        openGallery(button.dataset.portfolioCategory, button),
      );
    });
    closeButton.addEventListener("click", closeGallery);
    previousButton.addEventListener("click", () => showImage(currentIndex - 1));
    nextButton.addEventListener("click", () => showImage(currentIndex + 1));
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeGallery();
    });
    document.addEventListener("keydown", (event) => {
      if (lightbox.hidden) return;
      if (event.key === "Escape") {
        event.preventDefault();
        closeGallery();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        showImage(currentIndex - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showImage(currentIndex + 1);
      } else if (event.key === "Tab") {
        const controls = [closeButton, previousButton, nextButton];
        const index = controls.indexOf(document.activeElement);
        if (event.shiftKey && index <= 0) {
          event.preventDefault();
          nextButton.focus();
        } else if (!event.shiftKey && index === controls.length - 1) {
          event.preventDefault();
          closeButton.focus();
        }
      }
    });
    lightbox.addEventListener(
      "touchstart",
      (event) => {
        touchStartX = event.changedTouches[0]?.screenX ?? null;
      },
      { passive: true },
    );
    lightbox.addEventListener(
      "touchend",
      (event) => {
        if (touchStartX === null) return;
        const delta =
          (event.changedTouches[0]?.screenX ?? touchStartX) - touchStartX;
        if (Math.abs(delta) > 50)
          showImage(currentIndex + (delta < 0 ? 1 : -1));
        touchStartX = null;
      },
      { passive: true },
    );
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLandingPage, {
      once: true,
    });
  } else initLandingPage();
})();

/* =================================================
   08. CUSTOMER TESTIMONIALS SECTION STARTED
================================================= */
(() => {
  "use strict";
  const initTestimonials = () => {
    const section = document.getElementById("testimonials");
    if (!section) return;
    const viewport = section.querySelector(".testimonials-viewport");
    const track = section.querySelector(".testimonials-grid");
    const cards = [...section.querySelectorAll(".testimonial-card")];
    const previous = section.querySelector(".testimonials-prev");
    const next = section.querySelector(".testimonials-next");
    const dotsContainer = section.querySelector(".testimonials-dots");
    const status = section.querySelector(".testimonials-status");
    const currentLabel = section.querySelector(".testimonials-current");
    const totalLabel = section.querySelector(".testimonials-total");
    if (
      !viewport ||
      !track ||
      !cards.length ||
      !previous ||
      !next ||
      !dotsContainer
    )
      return;

    let currentIndex = 0;
    let visibleCards = 0;
    const getVisibleCards = () =>
      window.matchMedia("(max-width: 600px)").matches
        ? 1
        : window.matchMedia("(max-width: 1100px)").matches
          ? 2
          : 3;
    const getMaxIndex = () => Math.max(0, cards.length - visibleCards);
    const updateCarousel = () => {
      currentIndex = Math.max(0, Math.min(currentIndex, getMaxIndex()));
      const step =
        cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : 0;
      track.style.transform = `translate3d(${-currentIndex * step}px, 0, 0)`;
      previous.disabled = currentIndex === 0;
      next.disabled = currentIndex === getMaxIndex();
      [...dotsContainer.children].forEach((dot, index) => {
        const active = index === currentIndex;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-pressed", String(active));
        if (active) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
      cards.forEach((card, index) => {
        const visible =
          index >= currentIndex && index < currentIndex + visibleCards;
        card.setAttribute("aria-hidden", String(!visible));
        if ("inert" in card) card.inert = !visible;
      });
      if (currentLabel)
        currentLabel.textContent = String(currentIndex + 1).padStart(2, "0");
      if (totalLabel)
        totalLabel.textContent = String(cards.length).padStart(2, "0");
      if (status)
        status.textContent = `Showing testimonials ${currentIndex + 1} to ${Math.min(currentIndex + visibleCards, cards.length)} of ${cards.length}.`;
    };
    const createDots = () => {
      dotsContainer.replaceChildren();
      for (let index = 0; index <= getMaxIndex(); index++) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "testimonials-dot";
        dot.setAttribute(
          "aria-label",
          `Show testimonials starting at ${index + 1}`,
        );
        dot.setAttribute("aria-controls", "testimonials-grid");
        dot.addEventListener("click", () => {
          currentIndex = index;
          updateCarousel();
        });
        dotsContainer.appendChild(dot);
      }
    };
    const refresh = () => {
      const count = getVisibleCards();
      if (count !== visibleCards) {
        visibleCards = count;
        createDots();
      }
      updateCarousel();
    };
    previous.addEventListener("click", () => {
      currentIndex--;
      updateCarousel();
    });
    next.addEventListener("click", () => {
      currentIndex++;
      updateCarousel();
    });
    section.addEventListener("keydown", (event) => {
      if (
        !(event.target instanceof HTMLElement) ||
        !event.target.closest(".testimonials-carousel")
      )
        return;
      if (
        event.target.isContentEditable ||
        ["INPUT", "TEXTAREA", "SELECT"].includes(event.target.tagName)
      )
        return;
      if (event.key === "ArrowLeft" && currentIndex > 0) {
        event.preventDefault();
        currentIndex--;
        updateCarousel();
      }
      if (event.key === "ArrowRight" && currentIndex < getMaxIndex()) {
        event.preventDefault();
        currentIndex++;
        updateCarousel();
      }
    });
    window.addEventListener("resize", refresh);
    refresh();
  };
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", initTestimonials, {
      once: true,
    });
  else initTestimonials();
})();
/* =================================================
   08. CUSTOMER TESTIMONIALS SECTION ENDED
================================================= */

/* =================================================
   09. CONTACT / CTA SECTION STARTED
================================================== */

(() => {
  "use strict";

  const SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbwX4G2AtYzQxhuNKBAMasGjzHg8WXeRjHlZoTTvw_Nlqt5QRYKjWljjAa4jV7S-8yBSHw/exec";

  function initAppointmentForm() {
    const form = document.getElementById("appointment-form");
    if (!form) return;

    const dateInput = form.querySelector("#appointment-date");
    const phoneInput = form.querySelector("#appointment-phone");
    const status = document.getElementById("appointment-form-status");
    const submitButton = form.querySelector('button[type="submit"]');

    if (!dateInput || !phoneInput || !status || !submitButton) return;

    const originalButtonHTML = submitButton.innerHTML;

    let submitting = false;
    let pendingSubmission = null;
    let successTimer = null;

    function getLocalToday() {
      const now = new Date();

      return [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, "0"),
        String(now.getDate()).padStart(2, "0"),
      ].join("-");
    }

    function updateMinimumDate() {
      dateInput.min = getLocalToday();

      if (dateInput.value && dateInput.value < dateInput.min) {
        dateInput.value = "";
      }
    }

    function validatePhone(value) {
      const phone = value.trim();
      const match = phone.match(/^\+([1-9]\d{0,2}) ([0-9]{4,14})$/);

      if (!match) {
        return "Enter a valid phone number with country code, for example +91 9876543210.";
      }

      const countryCode = match[1];
      const number = match[2];

      if (countryCode === "91") {
        if (!/^[6-9]\d{9}$/.test(number)) {
          return "Enter a valid 10-digit Indian mobile number after +91.";
        }
      } else {
        const totalDigits = countryCode.length + number.length;

        if (totalDigits < 8 || totalDigits > 15) {
          return "Enter a valid international phone number.";
        }
      }

      return "";
    }

    function showStatus(message, type = "info") {
      clearTimeout(successTimer);
      status.textContent = message;
      status.style.fontWeight = "600";

      status.style.color =
        type === "success"
          ? "#16723D"
          : type === "error"
            ? "#B42318"
            : "#292026";

      if (type === "success") {
        successTimer = setTimeout(() => {
          status.textContent = "";
        }, 5000);
      }
    }

    function setSubmitting(active) {
      submitting = active;
      submitButton.disabled = active;
      submitButton.setAttribute("aria-busy", String(active));

      if (active) {
        submitButton.textContent = "Submitting...";
        submitButton.style.cursor = "wait";
        submitButton.style.opacity = "0.8";
      } else {
        submitButton.innerHTML = originalButtonHTML;
        submitButton.style.cursor = "";
        submitButton.style.opacity = "";
      }
    }

    function getFormData() {
      const values = new FormData(form);

      return {
        name: String(values.get("name") || "").trim(),
        phone: String(values.get("phone") || "").trim(),
        email: String(values.get("email") || "").trim(),
        service: String(values.get("service") || "").trim(),
        date: String(values.get("date") || "").trim(),
        time: String(values.get("time") || "").trim(),
      };
    }

    function fingerprint(data) {
      return JSON.stringify(data);
    }

    function delay(milliseconds) {
      return new Promise((resolve) => setTimeout(resolve, milliseconds));
    }

    function checkReceipt(requestId) {
      return new Promise((resolve) => {
        const callbackName =
          "bookingCallback_" +
          Math.random().toString(36).slice(2) +
          "_" +
          Date.now();

        const script = document.createElement("script");
        let finished = false;

        const timeout = setTimeout(() => finish(false), 7000);

        function finish(saved) {
          if (finished) return;
          finished = true;

          clearTimeout(timeout);
          script.remove();
          delete window[callbackName];
          resolve(saved);
        }

        window[callbackName] = (response) => {
          finish(response?.saved === true);
        };

        script.onerror = () => finish(false);

        const url = new URL(SCRIPT_URL);
        url.searchParams.set("callback", callbackName);
        url.searchParams.set("requestId", requestId);
        url.searchParams.set("_", Date.now());

        script.src = url.toString();
        document.head.appendChild(script);
      });
    }

    async function confirmSaved(requestId) {
      for (let attempt = 0; attempt < 6; attempt++) {
        if (attempt > 0) await delay(1500);

        if (await checkReceipt(requestId)) {
          return true;
        }
      }

      return false;
    }

    async function sendAppointment(payload) {
      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams(payload),
      });
    }

    function clearStatus() {
      if (!submitting) {
        clearTimeout(successTimer);
        status.textContent = "";
      }
    }

    if (!phoneInput.value.trim()) {
      phoneInput.value = "+91 ";
    }

    phoneInput.addEventListener("focus", () => {
      if (!phoneInput.value.trim()) {
        phoneInput.value = "+91 ";
      }
    });

    phoneInput.addEventListener("blur", () => {
      if (!phoneInput.value.trim()) {
        phoneInput.value = "+91 ";
      }
    });

    phoneInput.addEventListener("input", () => {
      phoneInput.setCustomValidity("");
    });

    dateInput.addEventListener("focus", updateMinimumDate);
    dateInput.addEventListener("change", updateMinimumDate);

    form.addEventListener("input", clearStatus);
    form.addEventListener("change", clearStatus);

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      if (submitting) return;

      updateMinimumDate();
      phoneInput.setCustomValidity("");

      const phoneError = validatePhone(phoneInput.value);

      if (phoneError) {
        phoneInput.setCustomValidity(phoneError);
        phoneInput.reportValidity();
        showStatus(phoneError, "error");
        return;
      }

      if (!form.reportValidity()) return;

      const data = getFormData();
      const currentFingerprint = fingerprint(data);

      if (
        pendingSubmission &&
        pendingSubmission.fingerprint !== currentFingerprint
      ) {
        showStatus(
          "Your previous enquiry has an unconfirmed status. Please verify it before submitting different details.",
          "error",
        );
        return;
      }

      if (!pendingSubmission) {
        pendingSubmission = {
          requestId: crypto.randomUUID(),
          fingerprint: currentFingerprint,
          payload: data,
          postAttempted: false,
        };
      }

      setSubmitting(true);
      showStatus("Submitting your appointment enquiry...");

      try {
        const submission = pendingSubmission;

        // First check whether an earlier attempt was already saved.
        if (await checkReceipt(submission.requestId)) {
          pendingSubmission = null;
          form.reset();
          phoneInput.value = "+91 ";
          updateMinimumDate();

          showStatus(
            "Your appointment enquiry has been received successfully!",
            "success",
          );
          return;
        }

        // Only send the POST once for this request ID.
        if (!submission.postAttempted) {
          submission.postAttempted = true;

          try {
            await sendAppointment({
              ...submission.payload,
              requestId: submission.requestId,
              website: "",
            });
          } catch (error) {
            console.warn("Submission transport could not be confirmed:", error);
          }
        }

        const saved = await confirmSaved(submission.requestId);

        if (saved) {
          pendingSubmission = null;
          form.reset();
          phoneInput.value = "+91 ";
          updateMinimumDate();

          showStatus(
            "Your appointment enquiry has been received successfully!",
            "success",
          );
        } else {
          showStatus(
            "We could not confirm whether your enquiry was saved. Your details have been kept. Please check your email or contact the studio before submitting another enquiry.",
            "error",
          );
        }
      } catch (error) {
        console.error("Appointment form error:", error);

        showStatus(
          "We could not confirm your submission. Please contact the studio before trying again.",
          "error",
        );
      } finally {
        setSubmitting(false);
      }
    });

    updateMinimumDate();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAppointmentForm, {
      once: true,
    });
  } else {
    initAppointmentForm();
  }
})();

/* =================================================
   09. CONTACT / CTA SECTION ENDED
================================================== */
