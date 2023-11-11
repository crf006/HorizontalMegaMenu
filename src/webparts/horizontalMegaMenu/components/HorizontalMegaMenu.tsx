import * as React from 'react';
import { IHorizontalMegaMenuProps } from './IHorizontalMegaMenuProps';
import * as $ from 'jquery'; 
require('../css/stylemenu.css');

const logo: any = require('../assets/car.png');
export default class HorizontalMegaMenu extends React.Component<IHorizontalMegaMenuProps, {}> {
  public render(): React.ReactElement<IHorizontalMegaMenuProps> {
    return (
      
      <div>
          ${$.fn.jquery}
         <div className = "main-wrapper">
      <nav className = "navbar">
        <div className = "brand-and-icon">
          <a href = "index.html" className = "navbar-brand">ESHOP</a>
          <button type = "button" className = "navbar-toggler">
            <i className = "fas fa-bars"></i>
          </button>
        </div>

        <div className = "navbar-collapse">
          <ul className = "navbar-nav">
            <li>
              <a href = "#">home</a>
            </li>

            <li>
              <a href = "#" className = "menu-link">
                electronics
                <span className = "drop-icon">
                  <i className = "fas fa-chevron-down"></i>
                </span>
              </a>
              <div className = "sub-menu">
               
                <div className = "sub-menu-item">
                  <h4>top categories</h4>
                  <ul>
                    <li><a href = "#">cell phones & accessories</a></li>
                    <li><a href = "#">smart tv</a></li>
                    <li><a href = "#">computer & laptops</a></li>
                    <li><a href = "#">digital cameras</a></li>
                    <li><a href = "#">video games & accessories</a></li>
                  </ul>
                </div>
               
                <div className = "sub-menu-item">
                  <h4>other categories</h4>
                  <ul>
                    <li><a href = "#">iphones</a></li>
                    <li><a href = "#">speakers</a></li>
                    <li><a href = "#">samsung devices</a></li>
                    <li><a href = "#">audio & headphones</a></li>
                    <li><a href = "#">vehicles electronics & GPS</a></li>
                  </ul>
                </div>
                <div className = "sub-menu-item">
                  <h2>all essential devices and tools for home</h2>
                  <button type = "button" className = "btn">shop here</button>
                </div>
               
                <div className = "sub-menu-item">
                  <img src ={logo} alt = "product image" /> 
                </div>
               
              </div>
            </li>

            <li>
              <a href = "#" className = "menu-link">
                fashion
                <span className = "drop-icon">
                  <i className = "fas fa-chevron-down"></i>
                </span>
              </a>
              <div className = "sub-menu">
           
                <div className = "sub-menu-item">
                  <h4>top categories</h4>
                  <ul>
                    <li><a href = "#">men's clothing</a></li>
                    <li><a href = "#">women's clothing</a></li>
                    <li><a href = "#">men's shoes</a></li>
                    <li><a href = "#">women's shoes</a></li>
                    <li><a href = "#">clothing deals</a></li>
                  </ul>
                </div>
              
                <div className = "sub-menu-item">
                  <h4>other categories</h4>
                  <ul>
                    <li><a href = "#">fine jewelry</a></li>
                    <li><a href = "#">fashion jewelry</a></li>
                    <li><a href = "#">men's accessories</a></li>
                    <li><a href = "#">handbags & bags</a></li>
                    <li><a href = "#">kid's clothing</a></li>
                  </ul>
                </div>
             
                <div className = "sub-menu-item">
                  <h2>stylish and modern fashion clothing</h2>
                  <button type = "button" className = "btn">shop here</button>
                </div>
             
                <div className = "sub-menu-item">
                  <img src={logo} alt = "product image" />
                </div>
            
              </div>
            </li>

            <li>
              <a href = "#" className = "menu-link">
                health & beauty
                <span className = "drop-icon">
                  <i className = "fas fa-chevron-down"></i>
                </span>
              </a>
              <div className = "sub-menu">
               
                <div className = "sub-menu-item">
                  <h4>top categories</h4>
                  <ul>
                    <li><a href = "#">makeup</a></li>
                    <li><a href = "#">health care</a></li>
                    <li><a href = "#">fragrance</a></li>
                    <li><a href = "#">hair care & stylings</a></li>
                    <li><a href = "#">manicure & pedicure</a></li>
                  </ul>
                </div>
               
                <div className = "sub-menu-item">
                  <h4>other categories</h4>
                  <ul>
                    <li><a href = "#">skin care</a></li>
                    <li><a href = "#">vitamins</a></li>
                    <li><a href = "#">vision care</a></li>
                    <li><a href = "#">oral care</a></li>
                    <li><a href = "#">shaving & hair removal</a></li>
                  </ul>
                </div>
               
                <div className = "sub-menu-item">
                  <h2>the latest product is here</h2>
                  <button type = "button" className = "btn">shop here</button>
                </div>
             
                <div className = "sub-menu-item">
                  <img src={logo} alt = "product image" />
                </div>
             
              </div>
            </li>

            <li>
              <a href = "#" className = "menu-link">
                sports
                <span className = "drop-icon">
                  <i className = "fas fa-chevron-down"></i>
                </span>
              </a>
              <div className = "sub-menu">
              
                <div className = "sub-menu-item">
                  <h4>top categories</h4>
                  <ul>
                    <li><a href = "#">cycling</a></li>
                    <li><a href = "#">outdoor sports</a></li>
                    <li><a href = "#">hunting</a></li>
                    <li><a href = "#">fishing</a></li>
                    <li><a href = "#">fitness & yoga</a></li>
                  </ul>
                </div>
            
                <div className = "sub-menu-item">
                  <h4>other categories</h4>
                  <ul>
                    <li><a href = "#">tennis</a></li>
                    <li><a href = "#">swimming</a></li>
                    <li><a href = "#">winter sports</a></li>
                    <li><a href = "#">fitness technology</a></li>
                    <li><a href = "#">sports wear</a></li>
                  </ul>
                </div>
              
                <div className = "sub-menu-item">
                  <h2>gear up for sports & adventures</h2>
                  <button type = "button" className = "btn">shop here</button>
                </div>
             
                <div className = "sub-menu-item">
                  <img src={logo} alt = "product image" />
                </div>
             
              </div>
            </li>

            <li>
              <a href = "#">deals</a>
            </li>
          </ul>
        </div>
      </nav>
    </div>

      </div>
    );
  }
  componentDidMount() {
    this.GetDocumentsLibrary();
  }
  GetDocumentsLibrary = async () =>{
  
  }
}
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