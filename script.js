// Simple FAQ accordion interaction
document.addEventListener('DOMContentLoaded', function () {
  const faqHeaders = document.querySelectorAll('dt');
  faqHeaders.forEach(header => {
    header.addEventListener('click', function () {
      const isActive = header.classList.contains('active');
      // Close all
      faqHeaders.forEach(h => {
        h.classList.remove('active');
        const dd = h.nextElementSibling;
        if (dd) dd.classList.remove('open');
      });
      // Toggle current
      if (!isActive) {
        header.classList.add('active');
        const dd = header.nextElementSibling;
        if (dd) dd.classList.add('open');
      }
    });
  });
});