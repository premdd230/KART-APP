console.log("Hello World");
let getData;

let img_url = "http://100.99.155.11:3000/";
let url = "http://100.99.155.11:3000/shop.json";
console.log('url');

console.log(url);

function myData(change) {
    
    fetch(url)
    .then(res => res.json())
    .then(data => {
            
            getData = data; // data received here
            console.log("Fetched Data:", getData);
            
            for (let keys in data) {
                let check = document.querySelector("#select");
                console.log("length / "+ check.length);
                
            if (check.length < 3 || change.length == 0 ) {
                console.log("iterate keys to hold on the option tag  =>", keys);
                document.querySelector("#select").innerHTML += `<option value="${keys}">${keys}</option>`;   
            }
            // console.log("iterate keys to hold on the option tag  =>", keys);
            // document.querySelector("#select").innerHTML += `<option value="${keys}">${keys}</option>`;   
            }


            let obj;
            if (change == null) {
                obj = getData.mobile;
                console.log("pass");
                
            } else {
                document.querySelectorAll(".mob_past_area").forEach(el => el.remove());                
                obj = getData[change];
            }            
            // obj variable assign before the if statement
            for (const key in obj) {
                console.log(key);
                console.log(obj[key]);
                let mobile_name = key;
                let mobile_img = obj[key].img;
                let mobile_price = obj[key].price;
                let prd_id = obj[key].product_id;
                console.log("print => " + mobile_img + " / "  + mobile_name + " / " + mobile_price + " / " + prd_id);
                document.querySelector(".mobile").innerHTML += `
                <div class="mob_past_area">
                                    <div class="mob_card_container">
                                        <img src="${img_url + mobile_img}"  alt="">
                                        <h4>${mobile_name}</h4>
                                        <h5>Price: ${mobile_price}</h5>
                                        <button value="${prd_id}" class = "btn_pg_2_cart">Add to cart</button><br>
                                        <button value="${prd_id}" class = "btn_pg_2_buy">Buy</button>
                                    </div>
                </div> `  ;
            }
           
    })
    .catch(err => {
        console.log("error: " + err);
        document.querySelector(".mobile").innerHTML = `<img id="error_img" src="https://cdn.dribbble.com/userupload/24325882/file/original-d7650ec806f5426184dcd319c6d216a8.png?resize=1504x1128&vertical=center"  alt="">`;
        alert("unable to fetch data & please check ")
    });
}


myData();

// below add event listener for select opt dropdown list to get prd category
        document.querySelector("#select").addEventListener('change', e =>{
            let select_value =  e.target.value;
            console.log("add event listener => " + select_value);
            
            myData(select_value)
        })

let addToCart = []; 
let loc_get = localStorage.getItem('cartDetails');

//bellow variable count is a nav bar cart count & floatCartCount is a bottom cart count
let count = document.querySelector(".cart_count");
let floatCartCount = document.querySelector(".floatingCart");
// bellow code is used to reassign the cart data from local storage

if (loc_get !== null) {
    //alert('cart count is re-assign based on the loacl storage value');
    addToCart = loc_get.split(',')
    count.textContent = addToCart.length;
    floatCartCount.textContent = addToCart.length;
}



// onclick for for card btn     
document.querySelector(".mobile").addEventListener("click", (event) => {
    
  if (event.target.classList.contains("btn_pg_2_cart")) {
    event.preventDefault();
    let value = event.target.value;
    console.log("You clicked:  -- ", value);
    addToCart.push(value);
    console.log(addToCart);
    count.textContent = addToCart.length;

    floatCartCount.textContent = addToCart.length;
    localStorage.setItem("cartDetails" , addToCart)
    //console.log(count); 

  }
});

//localStorage.clear("cartDetails");

document.querySelector('#float').addEventListener('click',(e) =>{
        window.open("./cart.html", "_self");
});





