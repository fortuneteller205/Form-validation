const inputBox = document.getElementById("input-box")
const listcontainer = document.getElementById("list-container")

function addTask(){
  if(inputBox.value ===''){
    alert("You must write something!");
  }
  else{
    let li=document.createElement("li");
    li.innerHTML=inputBox.value;
    listcontainer.appendChild(li);
    let span=document.createElement("span");
    span.innerHTML="\u00d7";
    li.appendChild(span);
  
 
  Toastify({
    text: "List Added Successfully!",
    className: "info",
    style: {
      background: "linear-gradient(to right, #00b09b, #96c93d)",
    }
  }).showToast();
}

function validateForm(){
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const terms = document.getElementById("terms").checked;
    return false; }
}
  inputBox.value = "";
  saveData();


listcontainer.addEventListener("click", function(e){
  if(e.target.tagName === "LI"){
    e.target.classList.toggle("checked"); 
  }
  else if(e.target.tagName === "SPAN"){
    e.target.parentElement.remove();
    saveData();
  }

},false);
function saveData(){
  localStorage.setItem("data", listcontainer.innerHTML);
}
function showTask(){
  listcontainer.innerHTML = localStorage.getItem("data");
}
showTask();

function validateForm(){
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const terms = document.getElementById("terms").checked;
  if(name ===""){
    alert("Name must be filled out");
    return false;
  } 
  if(email ===""){
    alert("Email must be filled out");
    return false;
  }
  if(password ===""){
    alert("Password must be filled out");
    return false;
  }
  
  if(!terms){
    alert("You must agree to the terms and conditions");
    return false;
  }
  alert("Form submitted successfully!");
  return true;
    }
