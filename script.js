const form = document.getElementById("loginForm");
const message = document.getElementById("message");
const cart = document.getElementById("cart");

form.addEventListener("submit", function(e){
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if(email === "test@gmail.com" && password === "123456"){
    message.innerText = "Login Successful";
    message.style.color = "green";
  } else {
    message.innerText = "Invalid Credentials";
    message.style.color = "red";
  }
});

function addToCart(item){
  const li = document.createElement("li");
  li.innerText = item;
  cart.appendChild(li);
}