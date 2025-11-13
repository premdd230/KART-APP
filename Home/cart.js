console.log("Hello World");

let getData;
let img_url = "http://100.99.155.11:3000/";
let url = "http://100.99.155.11:3000/shop.json";

function fetchDataInCart() {
  fetch(url)
    .then(res => res.json())
    .then(data => {
      getData = data;

      let getCartDetails = localStorage.getItem("cartDetails");
      console.log("local storage details: ", getCartDetails);

      let seperate = getCartDetails.split(",");
      console.log("Split values(use , to seperate localStorage Item):", seperate);

      let temp = [];

      seperate.forEach(e => {
        let val = e.split("_");
        let branName = val[1];
        let modelName = data[val[0]][val[1]].model_name;
        let color = data[val[0]][val[1]].color;
        let price = data[val[0]][val[1]].price;
        let url = data[val[0]][val[1]].img;

        console.log(`Processing ${modelName}...`);

        // already  have exists — increase quantity
        if (temp.includes(modelName)) {
          let element = document.querySelector(`#${modelName}`);
          let calc_price =document.querySelector(`.getPrice${modelName}`)

          if (element) {
            let count = parseInt(element.innerHTML) || 0;
            count += 1;
            element.innerHTML = count;
            let calcMulti = parseInt(calc_price.innerHTML);
            calcMulti = price * count;
            calc_price.innerHTML = calcMulti;
            
            console.log(`Updated count for ${modelName}: ${count}`);
          } // this if dont have a else
        } else {
          // new value for temp — create the cart card
          temp.push(modelName);

          document.querySelector(".container").innerHTML += `
            <div class="img_container">
                <div>
                    <img src="${img_url + url}" alt="${modelName}">
                </div>
                <div>
                    <h2>${branName}</h2>
                    <h3>${modelName}</h3>
                    <p>${color}</p>
                </div>
            </div>

            <div class="cart_btn_conatiner">
                <button class="btn" value="-=${modelName}">-</button>
                <p>Quantity: <span class="quantity" id="${modelName}">1</span></p>
                <button class="btn" value="+=${modelName}=">+</button>
            </div>

            <div>
                <p class="ele">Price: <span class=" all_price getPrice${modelName}">${price}</span> <span class="basePrice${modelName}" style="display: none;">${price}</span></p>
            </div>`;

        } // if close here
      }); // forEach close
    }) //then close here
    .catch(err => console.log("Fetch error:", err));
}

fetchDataInCart();

//+ - btn click event code write here

document.querySelector('.container').addEventListener('click',(e)=>{
    if (e.target.classList.contains("btn")) {
        console.log('you clicked btn');
        let value = e.target.value;
        let sep = value.split('=');
        let calc = document.querySelector(`#${sep[1]}`);
        let price_val = document.querySelector(`.getPrice${sep[1]}`) ;
        let base_rate = document.querySelector(`.basePrice${sep[1]}`);


        if ((sep[0] == "-") && (parseInt(calc.innerHTML)>0) ) {
            console.log(base_rate.innerHTML);
            
            calc.innerHTML = parseInt(calc.innerHTML) - 1;
            price_val.innerHTML = parseInt(price_val.innerHTML) - parseInt(base_rate.innerHTML);

        }
        else if(sep[0] == "+"){
            calc.innerHTML = parseInt(calc.innerHTML) + 1;
            price_val.innerHTML = parseInt(price_val.innerHTML) + parseInt(base_rate.innerHTML);
            
        }else{
            console.log("false");
            
        }
    }
})





document.querySelector('#clearAll').addEventListener('click', e=>{
    let confirmClear = confirm("Do you want to clear localStorage?");
    if (confirmClear) {
    localStorage.removeItem('cartDetails');
    location.reload();
    alert("LocalStorage cleared ✅");
    } else {
        alert("Cart Clear Action canceled ❌");
    }
});

function buySubmit() {
  let confirmClear = confirm("Do you want to Buy All these Products?");
    if (confirmClear) {
        alert("Order Conformed ✅");
        window.print();
        localStorage.removeItem('cartDetails');
        location.reload();

    } else {
        alert("Buy canceled ❌");
    }
}



    









