// Mobile navigation: open and close the menu when the button or a link is clicked.
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.textContent = isOpen ? "×" : "☰";
    });
    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
      });
    });

    // Demo admission form: validates required fields and displays a local confirmation.
    document.getElementById("admissionForm").addEventListener("submit", event => {
      event.preventDefault();
      const name = document.getElementById("parentName").value.trim();
      const student = document.getElementById("studentName").value.trim();
      const className = document.getElementById("classSelect").value;
      document.getElementById("formMessage").textContent =
        `Thank you, ${name}! Your enquiry for ${student} (${className}) has been recorded in this demo. Please contact the school directly to complete the process.`;
      event.target.reset();
    });

    // Footer year and back-to-top button.
    document.getElementById("year").textContent = new Date().getFullYear();
    const backTop = document.getElementById("backTop");
    window.addEventListener("scroll", () => {
      backTop.classList.toggle("show", window.scrollY > 450);
    });
    backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
