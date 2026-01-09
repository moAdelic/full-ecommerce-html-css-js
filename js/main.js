let categoryList = document.querySelector(".category-nav-list");
let categorybtn = document.querySelector(".category-btn")
categorybtn.addEventListener("click",function(){
    categoryList.classList.toggle("active")
})


// open and close menu
let open_menu = document.querySelector(".open-menu")
let nav_links =  document.querySelector(".nav-links")

open_menu.addEventListener("click",function(){
    nav_links.classList.add("active-menu")
})

let close_menu = document.querySelector(".close-menu")


close_menu.addEventListener("click",function(){
    nav_links.classList.remove("active-menu")
})





fetch("products.json")
.then(response=>response.json())
.then(date=>{

    const cart = JSON.parse(localStorage.getItem("cart")) || []
    
    
    const swiper_items_sales = document.getElementById("swiper-items-sales")
    const swiper_electronics = document.getElementById("swiper-electronics")
    const swiper_appliances = document.getElementById("swiper-appliances")
    const swiper_mobiles = document.getElementById("swiper-mobiles")

    
    date.forEach(item => {

        if(item.old_price){

            const isincart = cart.some(product=> product.id === item.id  )

            const price_percent = Math.floor((item.old_price - item.price)/item.old_price *100)
        swiper_items_sales.innerHTML +=`

        <div class="swiper-slide product">
                        <span class="sale-present">%${price_percent}</span>
                        <div class="product-img">
                            <a href="#"><img src="${item.img}"></a>
                        </div>
                        <div class="stars">
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                        </div>
                        <p class="product-name"><a href="#">${item.name}</a></p>
                        <div class="price">
                            <p><span>${item.price}</span></p>
                            <p class="old-price">${item.old_price}</p>
                        </div>
                        <div class="icons">
                            <span class="btn-add-cart ${isincart?"active":""}" data-id="${item.id}"><i class="fa-solid fa-cart-shopping"></i> ${isincart?"item in cart ":"add to cart"}</span>
                            <span class="icon-favorate"><i class="fa-regular fa-heart"></i></span>
                        </div>
                    </div>
        `
    }
    
    
        
    })
    
    date.forEach(item=>{

        if(item.catetory == "electronics")
            {

                const isincart = cart.some(product=> product.id === item.id  )


            const price_percent_dev = item.old_price ? `<span class="sale-present">%${Math.floor((item.old_price - item.price)/item.old_price *100)}</span>`:""
            swiper_electronics.innerHTML +=`

        <div class="swiper-slide product">
                        ${price_percent_dev}
                        <div class="product-img">
                            <a href="#"><img src="${item.img}"></a>
                        </div>
                        <div class="stars">
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                        </div>
                        <p class="product-name"><a href="#">${item.name}</a></p>
                        <div class="price">
                            <p><span>${item.price}</span></p>
                            <p class="old-price">${item.old_price || ""}</p>
                        </div>
                        <div class="icons">
                            <span class="btn-add-cart ${isincart?"active":""}" data-id="${item.id}"><i class="fa-solid fa-cart-shopping"></i> ${isincart?"item in cart ":"add to cart"}</span>
                            <span class="icon-favorate"><i class="fa-regular fa-heart"></i></span>
                        </div>
                    </div>
        `
    
        }else if(item.catetory == "appliances")
            {
            const isincart = cart.some(product=> product.id === item.id  )

            const price_percent_dev = item.old_price ? `<span class="sale-present">%${Math.floor((item.old_price - item.price)/item.old_price *100)}</span>`:""
            swiper_appliances.innerHTML +=`

        <div class="swiper-slide product">
                        ${price_percent_dev}
                        <div class="product-img">
                            <a href="#"><img src="${item.img}"></a>
                        </div>
                        <div class="stars">
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                        </div>
                        <p class="product-name"><a href="#">${item.name}</a></p>
                        <div class="price">
                            <p><span>${item.price}</span></p>
                            <p class="old-price">${item.old_price || ""}</p>
                        </div>
                        <div class="icons">
                            <span class="btn-add-cart ${isincart?"active":""}" data-id="${item.id}"><i class="fa-solid fa-cart-shopping"></i> ${isincart?"item in cart ":"add to cart"}</span>
                            <span class="icon-favorate"><i class="fa-regular fa-heart"></i></span>
                        </div>
                    </div>
        `
        }
        else{

            const isincart = cart.some(product=> product.id === item.id  )

            const price_percent_dev = item.old_price ? `<span class="sale-present">%${Math.floor((item.old_price - item.price)/item.old_price *100)}</span>`:""
            swiper_mobiles.innerHTML +=`

        <div class="swiper-slide product">
                        ${price_percent_dev}
                        <div class="product-img">
                            <a href="#"><img src="${item.img}"></a>
                        </div>
                        <div class="stars">
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                        </div>
                        <p class="product-name"><a href="#">${item.name}</a></p>
                        <div class="price">
                            <p><span>${item.price}</span></p>
                            <p class="old-price">${item.old_price || ""}</p>
                        </div>
                        <div class="icons">
                            <span class="btn-add-cart ${isincart?"active":""}" data-id="${item.id}"><i class="fa-solid fa-cart-shopping"></i> ${isincart?"item in cart ":"add to cart"}</span>
                            <span class="icon-favorate"><i class="fa-regular fa-heart"></i></span>
                        </div>
                    </div>
        `

        }
    })

})

// cart

var cart = document.querySelector(".cart")
const close_cart = document.querySelector(".cart .top-cart .close-cart")
const carticon = document.querySelector(".top-header .cart-icon")
close_cart.addEventListener("click",function(){
cart.classList.toggle("active")
})

carticon.addEventListener("click",function(){
    cart.classList.toggle("active")
})



fetch("products.json")
.then(response=>response.json())
.then(date => {

    const addtocartbuttons = document.querySelectorAll(".btn-add-cart")


    addtocartbuttons.forEach((button=>{
        button.addEventListener("click",function(e){
            const productid = e.target.getAttribute("data-id");
            const selectedproduct = date.find(product=>product.id == productid)

            addtocart(selectedproduct)


            const allmatchingbuttons = document.querySelectorAll(`.btn-add-cart[data-id="${productid}"]`)
            allmatchingbuttons.forEach(btn=>{
                btn.classList.add("active")
                btn.innerHTML =`<i class="fa-solid fa-cart-shopping"></i> item in cart`
            })
        })
    }))
})

function addtocart(product){
    let cart = JSON.parse(localStorage.getItem("cart")) || []

    cart.push({...product,quantity:1})
    localStorage.setItem("cart",JSON.stringify(cart))

    updatecart()
}


function updatecart(){

    const cartitems = JSON.parse(localStorage.getItem("cart")) || []
    let cart_items_container = document.getElementById("cart-items")

    
var totalprice =0
var totalcount = 0

    cart_items_container.innerHTML =""
    cartitems.forEach((product,index)=>{
        let total_item_price = product.price * product.quantity

        totalprice += total_item_price 
        totalcount +=product.quantity


          cart_items_container.innerHTML += `
          <div class="item-body">
                <img src="${product.img}" alt="">
                <div class="content">
                    <h4>${product.name}</h4>
                    <p class="item-price">$${total_item_price}</p>
                    <div class="quantity-control">
                        <button class="decrease-quantity" data-index="${product.id}">-</button>
                        <span class="quantity">${product.quantity}</span>
                        <button class="increase-quantity" data-index="${index}" >+</button>
                    </div>
                </div>
                <button class="delete-item" data-index="${index}">
                <i class="fa-regular fa-trash-can"></i>
                
                </button>
            </div>
        `

    })
    const pricetotalincart = document.querySelector(".price-total")
    pricetotalincart.innerHTML =`${totalprice}$`

    const countheadercart = document.querySelector(".count-cart")
    countheadercart.innerHTML = `${totalcount}`

    let cart_items_count = document.querySelector(".cart-items-count")
    cart_items_count.innerHTML = totalcount


    const increasebuttons = document.querySelectorAll(".increase-quantity")
    const decresebuttons = document.querySelectorAll(".decrease-quantity")

    increasebuttons.forEach((btn)=>{
        btn.addEventListener("click",(e)=>{
            const itemindex = e.target.getAttribute("data-index")
            increasequantity(itemindex)
        })

        
    })

        let cart = JSON.parse(localStorage.getItem("cart")) || []


      decresebuttons.forEach((btn)=>{
        btn.addEventListener("click",(e)=>{
            
            let product = cart.find((item)=>item.id === + e.target.getAttribute("data-index"))

            if(product.quantity > 1){
            product.quantity-=1

            }
            localStorage.setItem("cart",JSON.stringify(cart))
            updatecart()


        })

        
    })

      
    const deletebuttons = document.querySelectorAll(".delete-item")
    deletebuttons.forEach((delbtn)=>{
        delbtn.addEventListener("click",(e)=>{

            const delindex = e.target.closest("button").getAttribute("data-index")
            removeitem(delindex)
        })
    })

}


function increasequantity(itemindex){
    let cart = JSON.parse(localStorage.getItem("cart")) || []
    cart[itemindex].quantity+=1
    localStorage.setItem("cart",JSON.stringify(cart))
    updatecart()
}







function removeitem(index){
    let cart = JSON.parse(localStorage.getItem("cart")) || []
    const removecart = cart.splice(index,1)[0] 
    localStorage.setItem("cart",JSON.stringify(cart))

    updatebuttonsstateremove(removecart.id)

    updatecart()
}
function updatebuttonsstateremove(removeid){
    const allmatchingbuttons = document.querySelectorAll(`.btn-add-cart[data-id="${removeid}"]`)
    allmatchingbuttons.forEach(btn=>{
        btn.classList.remove("active")
        btn.innerHTML =`<i class="fa-solid fa-cart-shopping"></i> add to cart`


        
    })
}

updatecart()