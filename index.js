// Set body background color and hide scroll
document.body.style.backgroundColor = "rgb(236, 236, 236)";
document.body.style.overflow = "hidden";

// Create the header div that holds the logo and the nav links
let header = document.createElement("div");
header.style.display = "flex";
header.style.justifyContent = "space-between";
header.style.alignItems = "center";
header.style.padding = "10px 20px";
header.style.backgroundColor = "white";

// Create the logo
let logo = document.createElement("span");
logo.textContent = "Mazen.</>.JS";
logo.style.color = "green";
logo.style.marginLeft = "7px";
logo.style.fontSize = "18px";
logo.style.fontWeight = "bold";
header.appendChild(logo);

// Create the nav links container
let options = document.createElement("ul");
options.style.listStyle = "none";
options.style.display = "flex";

// First link (Home)
let option_Home = document.createElement("li");
option_Home.innerHTML = "Home";
option_Home.style.marginRight = "7px";
option_Home.style.cursor = "pointer";
option_Home.style.color = "#555";

// Second link (About)
let option_About = document.createElement("li");
option_About.innerHTML = "About";
option_About.style.marginRight = "7px";
option_About.style.cursor = "pointer";
option_About.style.color = "#555";

// Third link (Service)
let option_Servise = document.createElement("li");
option_Servise.innerHTML = "Servise";
option_Servise.style.marginRight = "7px";
option_Servise.style.cursor = "pointer";
option_Servise.style.color = "#555";

// Fourth link (Contact)
let option_Contact = document.createElement("li");
option_Contact.innerHTML = "Contact";
option_Contact.style.marginRight = "7px";
option_Contact.style.cursor = "pointer";
option_Contact.style.color = "#555";

// Append all nav links to the nav container
options.appendChild(option_Home);
options.appendChild(option_About);
options.appendChild(option_Servise);
options.appendChild(option_Contact);

// Append the nav container and logo to the header
header.appendChild(options);

// Append the full header to the body
document.body.append(header);

// Start creating the product boxes section
// Create a container div for all product items
let body_Dom = document.createElement("div");
body_Dom.style.display = "grid";
body_Dom.style.gridTemplateColumns = "repeat(3, 1fr)";
body_Dom.style.gap = "20px";
body_Dom.style.padding = "10px";

// Create 15 product boxes using a loop
for (let i = 0; i < 15; i++) {
  let div_Dad = document.createElement("div");
  div_Dad.style.display = "flex";
  div_Dad.style.alignItems = "center";
  div_Dad.style.justifyContent = "center";
  div_Dad.style.flexDirection = "column";
  div_Dad.style.height = "95px";
  div_Dad.style.borderRadius = "7px";
  div_Dad.style.backgroundColor = "white";
  div_Dad.style.textAlign = "center";

  // Span that holds the number
  let span_num = document.createElement("span");
  span_num.innerHTML = `${i + 1}`;
  span_num.style.fontSize = "18px";
  span_num.style.fontWeight = "bold";
  span_num.style.display = "block";
  span_num.style.marginBottom = "7px";
  div_Dad.appendChild(span_num);

  // Span that holds the text "Product"
  let span_product = document.createElement("span");
  span_product.innerHTML = "Product";
  span_product.style.fontSize = "15px";
  span_product.style.color = "#555";
  span_product.style.display = "block";
  div_Dad.appendChild(span_product);

  body_Dom.appendChild(div_Dad);
}

// Append the product section to the body
document.body.append(body_Dom);

// Create the footer
let flooter = document.createElement("div");
flooter.innerHTML = "CopyRight 2025";
flooter.style.width = "100%";
flooter.style.height = "35px";
flooter.style.color = "white";
flooter.style.display = "flex";
flooter.style.alignItems = "center";
flooter.style.justifyContent = "center";
flooter.style.backgroundColor = "green";

// Append the footer to the body
document.body.append(flooter);
