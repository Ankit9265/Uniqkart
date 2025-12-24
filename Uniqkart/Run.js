// Reusable function to load HTML files into a div
function loadHTML(divID, file) {
  fetch(file)
    .then((response) => response.text())
    .then((data) => {
      document.getElementById(divID).innerHTML = data;
    })
    .catch((err) => console.log("Error loading " + file));
}

// Load all sections
loadHTML("header", "header.html");
loadHTML("Banner", "Banner.html");
loadHTML("Product", "Product.html");
loadHTML("footer", "footer.html");
