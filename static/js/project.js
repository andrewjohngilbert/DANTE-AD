// Shared by every project page: "Copy BibTeX" and "Copy link" buttons.
document.addEventListener('DOMContentLoaded', function () {
  function copy(button, text) {
    navigator.clipboard.writeText(text).then(function () {
      var label = button.textContent;
      button.textContent = 'Copied!';
      button.disabled = true;
      setTimeout(function () { button.textContent = label; button.disabled = false; }, 1500);
    });
  }
  document.querySelectorAll('[data-copy-bibtex]').forEach(function (button) {
    button.addEventListener('click', function () {
      copy(button, document.getElementById('bibtex').textContent.trim());
    });
  });
  document.querySelectorAll('[data-copy-link]').forEach(function (button) {
    button.addEventListener('click', function () {
      var canonical = document.querySelector('link[rel="canonical"]');
      copy(button, canonical ? canonical.href : location.href);
    });
  });
});
