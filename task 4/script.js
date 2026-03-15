// -------- TO DO LIST --------

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function showTasks(){

let list=document.getElementById("taskList");
if(!list) return;

list.innerHTML="";

tasks.forEach((task,index)=>{

let li=document.createElement("li");

li.innerHTML =
task + " <button onclick='deleteTask("+index+")'>Delete</button>";

list.appendChild(li);

});

}

function addTask(){

let input=document.getElementById("taskInput");
if(!input) return;

tasks.push(input.value);

localStorage.setItem("tasks",JSON.stringify(tasks));

input.value="";

showTasks();

}

function deleteTask(index){

tasks.splice(index,1);

localStorage.setItem("tasks",JSON.stringify(tasks));

showTasks();

}

showTasks();


// -------- PRODUCTS --------

let products=[
{name:"Phone",category:"electronics",price:15000},
{name:"Headphones",category:"electronics",price:2000},
{name:"Shoes",category:"fashion",price:1200},
{name:"Shirt",category:"fashion",price:800}
];

function displayProducts(list){

let container=document.getElementById("productContainer");
if(!container) return;

container.innerHTML="";

list.forEach(p=>{

let card=document.createElement("div");

card.className="card";

card.innerHTML=`
<h3>${p.name}</h3>
<p>Category: ${p.category}</p>
<p>Price: ₹${p.price}</p>
`;

container.appendChild(card);

});

}

function filterProducts(){

let category=document.getElementById("categoryFilter").value;

if(category==="all"){
displayProducts(products);
}
else{
displayProducts(products.filter(p=>p.category===category));
}

}

function sortProducts(type){

let sorted=[...products];

if(type==="low") sorted.sort((a,b)=>a.price-b.price);
if(type==="high") sorted.sort((a,b)=>b.price-a.price);

displayProducts(sorted);

}

displayProducts(products);