document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href'))
      .scrollIntoView({ behavior: 'smooth' });
      document.getElementById("hireBtn").addEventListener("click", () => {
  alert("Thank you for visiting my portfolio!");
});


  

