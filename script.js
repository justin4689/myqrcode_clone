function toggleAccordion(button) {
  button.classList.toggle("active");
  const content = button.nextElementSibling;
  const isOpening = button.classList.contains("active");

  if (isOpening) {
    content.style.maxHeight = content.scrollHeight + "px";

    const onEnd = (e) => {
      if (e.propertyName !== "max-height") return;
      content.removeEventListener("transitionend", onEnd);
      if (button.classList.contains("active")) {
        content.style.maxHeight = "none";
      }
    };

    content.addEventListener("transitionend", onEnd);
  } else {
    if (content.style.maxHeight === "none") {
      content.style.maxHeight = content.scrollHeight + "px";
    }

    // Force reflow
    void content.offsetHeight;
    content.style.maxHeight = null;
  }
}
