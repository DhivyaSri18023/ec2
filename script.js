let products=[

{
name:"Shoes",
price:1200,
image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300"
},

{
name:"Watch",
price:900,
image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300"
},

{
name:"Bag",
price:700,
image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300"
},

{
name:"Headphones",
price:1500,
image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300"
}

];


let cart=[];


let productBox=document.getElementById("products");


products.forEach((p,index)=>{

productBox.innerHTML += `

<div class="card">

<img src="${p.image}">

<h2>${p.name}</h2>

<p>₹${p.price}</p>

<button onclick="addCart(${index})">
Add Cart
</button>

</div>

`;

});



function addCart(index){

cart.push(products[index]);

document.getElementById("count").innerHTML=cart.length;

showCart();

}



function showCart(){

let box=document.getElementById("cartItems");

box.innerHTML="";

let total=0;


cart.forEach(item=>{

box.innerHTML +=

`<p>${item.name} - ₹${item.price}</p>`;

total+=item.price;

});


document.getElementById("total").innerHTML=total;

}



function openCart(){

document.getElementById("cart").scrollIntoView();

}



function checkout(){

if(cart.length==0){

alert("Cart is empty");

}
else{

alert("Order placed successfully 🎉");

cart=[];

document.getElementById("count").innerHTML=0;

showCart();

}

}