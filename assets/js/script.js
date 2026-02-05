$(document).ready(function () {
    $(".phone").mask('(999)-999-999');
});

$(document).ready(function () {
    var time = 0;
    $('.open-menu').on('click', function () {
        $(this).toggleClass('close-menu');
        if (window.innerHeight < 380) {
        }
        if ($(this).hasClass('close-menu')) {
            $('.menu-cnt').addClass('transition-menu');
            $('.menu-header-mobile').css({'width': '100%', transition: '0.3s'});
            $('body').addClass('body_fix');
        } else {
            $('.menu-cnt').addClass('menu-width');
            $('body').removeClass('body_fix');
            $('.menu-cnt').removeClass('transition-menu');
            time = 0;
        }
    });
    $('.for-mobile-bg').on('click', function () {
        if ($('.open-menu').hasClass('close-menu')) {
            $('.open-menu').removeClass('close-menu')
        }
        $('.menu-cnt').removeClass('transition-menu');
        $('.menu-cnt').css({width: '0%!important'});
        $('body').removeClass('body_fix');
        time = 0;
    })
});


$('.adress__data span').on('click',function (e) {
    $(this).parent().toggleClass('adress__data_act');
    e.stopPropagation();
});


$('.adress__data_drop').on('click',function (e) {
    e.stopPropagation()
});

$(window).on('click', function (e) {
    let menuSort = $('.adress__data');
    if (e.target !== menuSort) {
        menuSort.removeClass('adress__data_act')
    }
});




let clients = new Swiper(".our-clients__slider", {
    slidesPerView: 4,
    loop: true,
    spaceBetween: 15,
    breakpoints: {
        '1300': {
            slidesPerView: 4,
            slidesPerGroup: 1,
        },
        '1000': {
            slidesPerView: 3,
            slidesPerGroup: 1,
        },
        '570': {
            slidesPerView: 2,
            slidesPerGroup: 1,
        },
        '320': {
            slidesPerView: 1,
            slidesPerGroup: 1,
        },
    },
    navigation: {
        nextEl: ".clients-button-next",
        prevEl: ".clients-button-prev",
    },

});


let projects = new Swiper(".key-projects__slider", {
    slidesPerView: 4,
    loop: true,
    spaceBetween: 15,
    breakpoints: {
        '1499': {
            slidesPerView: 4,
            slidesPerGroup: 1,
        },
        '1099': {
            slidesPerView: 3,
            slidesPerGroup: 1,
        },
        '760': {
            slidesPerView: 2,
            slidesPerGroup: 1,
        },
        '320': {
            slidesPerView: 1,
            slidesPerGroup: 1,
        },
    },
    navigation: {
        nextEl: ".projects-button-next",
        prevEl: ".projects-button-prev",
    },
 });

let reviews = new Swiper(".reviews__slider", {
    slidesPerView: 1,
    loop: true,
    navigation: {
        nextEl: ".reviews-button-next",
        prevEl: ".reviews-button-prev",
    },
 });




let letters = new Swiper(".letters__slider", {
    slidesPerView: 4,
    loop: true,
    spaceBetween: 15,
    breakpoints: {
        '1499': {
            slidesPerView: 4,
            slidesPerGroup: 1,
        },
        '1099': {
            slidesPerView: 3,
            slidesPerGroup: 1,
        },
        '760': {
            slidesPerView: 2,
            slidesPerGroup: 1,
        },
        '320': {
            slidesPerView: 1,
            slidesPerGroup: 1,
        },
    },
    navigation: {
        nextEl: ".letters-button-next",
        prevEl: ".letters-button-prev",
    },
});



let possibil = new Swiper(".possibil__slider", {
    slidesPerView: 3,
    loop: true,
    spaceBetween: 10,
    breakpoints: {
        '1200': {
            slidesPerView: 3,
            slidesPerGroup: 1,
        },
        '1099': {
            slidesPerView: 3,
            slidesPerGroup: 1,
        },
        '760': {
            slidesPerView: 2,
            slidesPerGroup: 1,
        },
        '320': {
            slidesPerView: 1,
            slidesPerGroup: 1,
        },
    },
    navigation: {
        nextEl: ".possibil-button-next",
        prevEl: ".possibil-button-prev",
    },
});



$(function () {
    var Accordion = function (el, multiple) {
        this.el = el || {};
        this.multiple = multiple || false;
        var links = this.el.find('.link');
        links.on('click', {el: this.el, multiple: this.multiple}, this.dropdown)
    };
    Accordion.prototype.dropdown = function (e) {
        var $el = e.data.el;
        $this = $(this),
            $next = $this.next();
        $next.slideToggle();
        if (!e.data.multiple) {

            $el.find('.submenu').not($next).slideUp();
        }
        if (!$this.hasClass('open')) {
            $('.link').each(function () {
                $(this).removeClass('open')
            })
            $this.addClass('open')
        } else {
            $this.removeClass('open')
        }
    }
    var accordion = new Accordion($('.accordion'), false);
});



$('.more__text').on('click', function () {
    $(this).parent().toggleClass('product-list__active')
});