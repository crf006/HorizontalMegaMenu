import * as React from 'react';
import { IHorizontalMegaMenuProps } from './IHorizontalMegaMenuProps';
import * as $ from 'jquery';
import { menuOptions } from '../AuxiliarFunctions/jsonObjs';
import { SPComponentLoader } from '@microsoft/sp-loader';
require('../css/stylemenu.css');

//const logo: any = require('../assets/car.png');
const showMenuOption = () => {
  menuOptions.forEach(item => {
    if (item.items.length > 0) {
      console.log("Nodo: ", item.title)
      item.items.forEach(item2 => {
        console.log(item2.title)
      })
    }
  })
};
showMenuOption();
export default class HorizontalMegaMenu extends React.Component<IHorizontalMegaMenuProps, {}> {
  public render(): React.ReactElement<IHorizontalMegaMenuProps> {
    return (
      <React.Fragment>
        <div>
          <div className="main-wrapper">
            <nav className="navbar">
              <div className="brand-and-icon">
                <a href="index.html" className="navbar-brand">Intranet</a>
                <button type="button" className="navbar-toggler">
                  <i className="fas fa-bars"></i>
                </button>
              </div>

              <div className="navbar-collapse">
                <ul className="navbar-nav">
                {
                  menuOptions.map(item=>{
                    return(
                      <React.Fragment>
                         <li>
                          <a href={item.href}>{item.title}        
                            <span className = "drop-icon">
                              <i className = "fas fa-chevron-down"></i>
                            </span>
                          </a>
                          <div className = "sub-menu">
                              <div className = "sub-menu-item">
                                <h4>top categories</h4>
                                  <ul>
                                    {
                                      item.items.map(submenu=>{
                                          return(
                                            <>
                                              {submenu.columna==1 ? <li><a href = {submenu.href}>{submenu.title}</a></li> : ''}
                                            </>
                                            );
                                      })
                                    }
                                  </ul>
                              </div>                          
                              <div className = "sub-menu-item">
                                <h4>top categories</h4>
                                  <ul>
                                    {
                                      item.items.map(submenu=>{
                                          return(
                                            <>
                                              {submenu.columna==2 ? <li><a href = {submenu.href}>{submenu.title}</a></li> : ''}
                                            </>
                                            );
                                      })
                                    }
                                  </ul>
                              </div>
                              <div className = "sub-menu-item">
                                <h2>all essential devices and tools for home</h2>
                                <button type = "button" className = "btn">shop here</button>
                              </div>
                              <div className = "sub-menu-item">
                                <img src = {item.Image} alt = "" />
                              </div>
                          </div>
                        </li>
                      </React.Fragment>
                    );
                  })
                }
                </ul>
              </div>
            </nav>
          </div>

        </div>
        <div style={{ height: '300px' }}></div>
      </React.Fragment>
    );
  }
  componentDidMount() {
    SPComponentLoader.loadCss('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.1/css/all.min.css" integrity="sha512-+4zCK9k+qNFUR5X+cKL9EIR+ZOhtIloNl9GIKS57V1MyNsYpYcUrUeQc9vNfzsWfV28IaLL3i96P9sdNyeRssA==');
    this.GetDocumentsLibrary();
  }
  GetDocumentsLibrary = async () => {

  }
}
$(document).ready(function () {
  console.log("DOcument ready");
  $('.navbar-toggler').click(function () {
    $('.navbar-collapse').slideToggle(300);
  });

  smallScreenMenu();
  let temp: any;
  function resizeEnd() {
    smallScreenMenu();
  }

  $(window).resize(function () {
    clearTimeout(temp);
    temp = setTimeout(resizeEnd, 100);
    resetMenu();
  });
});


const subMenus = $('.sub-menu');
const menuLinks = $('.menu-link');

function smallScreenMenu() {
  const widthValue = $(window).innerWidth();
  let width: any | undefined = widthValue ? widthValue : undefined;
  if (width <= 992) {
    menuLinks.each(function (item) {
      $(this).click(function () {
        $(this).next().slideToggle();
      });
    });
  } else {
    menuLinks.each(function (item) {
      $(this).off('click');
    });
  }
}

function resetMenu() {
  const widthValue = $(window).innerWidth();
  let width: any | undefined = widthValue ? widthValue : undefined;
  if (width > 992) {
    subMenus.each(function (item) {
      $(this).css('display', 'none');
    });
  }
}