import * as React from 'react';
import { IHorizontalMegaMenuProps } from './IHorizontalMegaMenuProps';
import * as $ from 'jquery';
import { menuOptions } from '../AuxiliarFunctions/jsonObjs';
import { SPComponentLoader } from '@microsoft/sp-loader';
require('../css/stylemenu.css');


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
                  <i className="fas fa-bars"/>
                </button>
              </div>

              <div className="navbar-collapse">
                <ul className="navbar-nav">
                {
                  menuOptions.map(item=>{
                    return(
                      <>
                         <li>
                          <a href={item.href}>{item.title}        
                            <span className = "drop-icon">
                              <i className = "fas fa-chevron-down"/>
                            </span>
                          </a>
                          <div className = "sub-menu">
                              <div className = "sub-menu-item">
                                <h4>Dependencias</h4>
                                  <ul>
                                    {
                                      item.items.map(submenu=>{
                                          return(
                                            <>
                                              {submenu.columna===1 ? <li><a href = {submenu.href}>{submenu.title}</a></li> : ''}
                                            </>
                                            );
                                      })
                                    }
                                  </ul>
                              </div>                          
                              <div className = "sub-menu-item">
                                <h4>Dependencias</h4>
                                  <ul>
                                    {
                                      item.items.map(submenu=>{
                                          return(
                                            <>
                                              {submenu.columna===2 ? <li><a href = {submenu.href}>{submenu.title}</a></li> : ''}
                                            </>
                                            );
                                      })
                                    }
                                  </ul>
                              </div>
                              <div className = "sub-menu-item">
                                <h2>Más Información</h2>
                                <button type = "button" className = "btn">Ingresar</button>
                              </div>
                              <div className = "sub-menu-item">
                                <img src = {item.Image} alt = "" />
                              </div>
                          </div>
                        </li>
                      </>
                    );
                  })
                }
                </ul>
              </div>
            </nav>
          </div>

        </div>
       
      </React.Fragment>
    );
  }
  componentDidMount():void {
    SPComponentLoader.loadCss('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.1/css/all.min.css');
    
  }  
}
$(document).ready(function () {
  console.log("DOcument ready");
  $('.navbar-toggler').click(function () {
    $('.navbar-collapse').slideToggle(300);
  });

  smallScreenMenu();
  let temp: any; // eslint-disable-line @typescript-eslint/no-explicit-any
  function resizeEnd():void {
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

function smallScreenMenu():void {
  const widthValue = $(window).innerWidth();
  const width: any | undefined = widthValue ? widthValue : undefined; // eslint-disable-line @typescript-eslint/no-explicit-any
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

function resetMenu():void {
  const widthValue = $(window).innerWidth();
  const width: any | undefined = widthValue ? widthValue : undefined; // eslint-disable-line @typescript-eslint/no-explicit-any
  if (width > 992) {
    subMenus.each(function (item) {
      $(this).css('display', 'none');
    });
  }
}