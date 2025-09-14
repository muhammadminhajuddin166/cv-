document.getElementById("show-img-btn").addEventListener("click", function() {
  const img = document.getElementById("profile-img");
  img.style.display = "block";
  this.style.display = "none";
});


document.getElementById("obj-btn").addEventListener("click", function() {
  const obj = document.getElementById("obj-details");
  if(obj.style.display === "none"){
    obj.style.display = "block";
    this.textContent = "Hide Objective";
  } else {
    obj.style.display = "none";
    this.textContent = "Show Objective";
  }
});


document.getElementById("edu-btn").addEventListener("click", function() {
  const details = document.getElementById("edu-details");
  if(details.style.display === "none"){
    details.style.display = "block";
    this.textContent = "Hide Education";
  } else {
    details.style.display = "none";
    this.textContent = "Show Education";
  }
});


document.getElementById("contact-btn").addEventListener("click", function() {
  const form = document.getElementById("contact-form");
  if(form.style.display === "none"){
    form.style.display = "flex";
    this.textContent = "Hide Contact Form";
  } else {
    form.style.display = "none";
    this.textContent = "Show Contact Form";
  }
});


document.getElementById("exp-btn").addEventListener("click", function() {
  const exp = document.getElementById("exp-details");
  if(exp.style.display === "none"){
    exp.style.display = "block";
    this.textContent = "Hide Experience";
  } else {
    exp.style.display = "none";
    this.textContent = "Show Experience";
  }
});



document.getElementById("contact-form").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Thank you! Your message has been submitted.");
  this.reset(); 
});
 