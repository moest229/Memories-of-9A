function goToPage(pageNumber) {
  const pages = document.querySelectorAll('.container');
  pages.forEach(page => page.classList.remove('active'));
  const targetPage = document.getElementById(`page${pageNumber}`);
  if (targetPage) {
    targetPage.classList.add('active');
  }
}