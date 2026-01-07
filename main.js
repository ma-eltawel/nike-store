let trending_swiper = new Swiper('.trending .swiper',{
    loop: true,
    slidesPerView: 'auto',
    spaceBetween: 50
});
const testimonial_swiper = new Swiper('.testimonial .swiper',{
    loop: true,
    spaceBetween: 30,
    navigation:{
        nextEl: '.testimonial .swiper .sec-nav .swiper-next',
        prevEl: '.testimonial .swiper .sec-nav .swiper-prev'
    }
})