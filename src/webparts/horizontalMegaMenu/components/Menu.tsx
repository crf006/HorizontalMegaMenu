import * as React from 'react';
import { useState,useEffect,useRef } from 'react';

import { menuOptions } from '../AuxiliarFunctions/jsonObjs';
require('../css/stylemenu.css');

//import * as $ from 'jquery';

function Menu(): JSX.Element {
    const ref = useRef(null);
    /* eslint-disable  @typescript-eslint/no-explicit-any */
    const [dependencies, setDependencies]= useState<any[]>([]); 
    //const sunMenu = useRef(null);
    const loadStartupComponents = ():void => {
        const subMenus = document.querySelectorAll('.sub-menu');
        const menuLinks = document.querySelectorAll('.menu-link');        
        $('.navbar-toggler').click(function () {
            $('.navbar-collapse').slideToggle(300);
        });
        smallScreenMenu();
        let temp: any; // eslint-disable-line @typescript-eslint/no-explicit-any
        function resizeEnd(): void {
            smallScreenMenu();
        }

        $(window).resize(function () {
            clearTimeout(temp);
            temp = setTimeout(resizeEnd, 100);
            resetMenu();
        });
        

        function smallScreenMenu(): void {
            const widthValue = $(window).innerWidth();
            const width: any | undefined = widthValue ? widthValue : undefined; // eslint-disable-line @typescript-eslint/no-explicit-any
            if (width <= 992) {
                menuLinks.forEach(function (item) {                                       
                        item.addEventListener('click',function(){                            
                            $(this).next().slideToggle();
                        })                                           
                });
            } else {
                menuLinks.forEach(function (item) {
                    console.log(this);
                    $(this).off('click');
                });
            }
        }
        function resetMenu(): void {
            const widthValue = $(window).innerWidth();
            const width: any | undefined = widthValue ? widthValue : undefined; // eslint-disable-line @typescript-eslint/no-explicit-any
            if (width > 992) {
                subMenus.forEach(function (item) {
                    $(this).css('display', 'none');
                });
            }
        }        
    };
    useEffect(() => {
        setDependencies(menuOptions);          
        const element2 = ref.current;
        if(element2)
            loadStartupComponents();
        
    }, [dependencies]);
    
    return (
        <>
            <div>
                <div className="main-wrapper">
                    <nav className="navbar">
                        <div className="brand-and-icon">
                            <a href="index.html" className="navbar-brand" />
                            <button type="button" className="navbar-toggler">
                                <i className="fas fa-bars" />
                            </button>
                        </div>
                        <div className="navbar-collapse">
                            <ul className="navbar-nav">
                                {                                    
                                    dependencies.map(item => {
                                        return (
                                            <>
                                                <li>
                                                    <a href={item.href} className = "menu-link">{item.title}
                                                        <span className="drop-icon">
                                                            <i className="fas fa-chevron-down" />
                                                        </span>
                                                    </a>
                                                    <div ref={ref} className="sub-menu">
                                                        <div className="sub-menu-item">
                                                            <h4>Dependencias</h4>
                                                            <ul>
                                                                {
                                                                    item.items.map((submenu:any) => { /* eslint-disable  @typescript-eslint/no-explicit-any */
                                                                        return (
                                                                            <>
                                                                                {submenu.columna === 1 ? <li><a href={submenu.href}>{submenu.title}</a></li> : ''}
                                                                            </>
                                                                        );
                                                                    })
                                                                }
                                                            </ul>
                                                        </div>
                                                        <div className="sub-menu-item">
                                                            <h4>Dependencias</h4>
                                                            <ul>
                                                                {
                                                                    item.items.map((submenu:any) => { /* eslint-disable  @typescript-eslint/no-explicit-any */
                                                                        return (
                                                                            <>
                                                                                {submenu.columna === 2 ? <li><a href={submenu.href}>{submenu.title}</a></li> : ''}
                                                                            </>
                                                                        );
                                                                    })
                                                                }
                                                            </ul>
                                                        </div>
                                                        <div className="sub-menu-item">
                                                            <h2>Más Información</h2>
                                                            <button type="button" className="btn">Ingresar</button>
                                                        </div>
                                                        <div className="sub-menu-item">
                                                            <img src={item.Image} alt="" />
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
        </>
    );
}

export default Menu;