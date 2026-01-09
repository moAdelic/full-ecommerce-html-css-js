var swiper = new Swiper(".slide-swp", {
    spaceBetween: 30,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
        dynamicBullets:true,
        },
        autoplay:{
            delay:2500,
        },
        loop:true
    });

// swiper product
    var swiper = new Swiper(".slide-product", {
    slidesPerView: 5,
    spaceBetween: 30,
        autoplay:{
            delay:1500,
        },
        navigation:{
            nextEl:".swiper-button-next",
            prevEl:".swiper-button-prev"
        },
        loop:true,
        breakpoints:{
            1200:{
                slidesPerView:5,
                spaceBetween:20
            },
            1000:{
                slidesPerView:4,
                spaceBetween:20
            },
            700:{
                slidesPerView:3,
                spaceBetween:20
            },
          
            0:{
                slidesPerView:1,
                spaceBetween:10
            }
        }
    });