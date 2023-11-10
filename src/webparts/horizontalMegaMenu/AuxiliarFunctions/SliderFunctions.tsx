import * as $ from 'jquery';

$(document).ready(function(){
    $('.navbar-toggler').click(function(){
        $('.navbar-collapse').slideToggle(300);
    });
    
    smallScreenMenu();
    let temp:any;
    function resizeEnd(){
        smallScreenMenu();
    }

    $(window).resize(function(){
        clearTimeout(temp);
        temp = setTimeout(resizeEnd, 100);
        resetMenu();
    });
});


const subMenus = $('.sub-menu');
const menuLinks = $('.menu-link');

function smallScreenMenu(){
    const widthValue=$(window).innerWidth();
    let width :any | undefined = widthValue ? widthValue : undefined;
    if(width <= 992){
        menuLinks.each(function(item){
            $(this).click(function(){
                $(this).next().slideToggle();
            });
        });
    } else {
        menuLinks.each(function(item){
            $(this).off('click');
        });
    }
}

function resetMenu(){
    const widthValue=$(window).innerWidth();
    let width :any | undefined = widthValue ? widthValue : undefined;
    if(width > 992){
        subMenus.each(function(item){
            $(this).css('display', 'none');
        });
    }
}