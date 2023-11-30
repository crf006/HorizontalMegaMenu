import * as React from 'react';
import { useState,useEffect,useRef } from 'react';

import { getDataExpandList } from '../AuxiliarFunctions/GeneralFunctions';

require('../css/stylemenu.css');

//import * as $ from 'jquery';
interface SubDirection{    
    Id: number,
    Title: string,
    Url: string,
    Imagen: string,
    Orden: number
};
interface MenuItems{
    Title: string,
    Url: string,
    Columna: number,
    SubDireccion:SubDirection[]
};
function Menu(): JSX.Element {
    const ref = useRef(null);
    /* eslint-disable  @typescript-eslint/no-explicit-any */
    const [dependencies, setDependencies]= useState<MenuItems[]>([]);     
    
    const getMenuItem = async() => {
        try{
            let _select='Title,Url,Columna,SubDireccion/Id,SubDireccion/Title,SubDireccion/Url,SubDireccion/Imagen,SubDireccion/Orden';
            let _expand='SubDireccion';
            let _filter='';    
            let objResponse:MenuItems={
                Title: '',
                Url: '',
                Columna:0,   
                SubDireccion:[{
                    Id: 0,
                    Title: '',
                    Url: '',
                    Imagen: '',
                    Orden: 0
                }]

            };   
            let arrayResponse:MenuItems[]=[];
            const response = await getDataExpandList('MenuDependencias',_select,_expand,_filter,'');

            if (response.success) {
                
                console.log("response.data: ", response.data);
              if(response.data.length>0){             
                
                /*response.data.forEach((item:any)=> {
                    objResponse.Title=item.Title;
                    objResponse.Url=item.Url;
                    objResponse.Columna=item.Columna;
                    objResponse.SubDireccion.Imagen=item.SubDireccion.Imagen                    
                    arrayResponse.push(objResponse);

                });*/
                setDependencies(arrayResponse);
              }
            }
        }catch(err){

        }
    };
    const loadMenu = ():void => {
        const menuLinks = document.querySelectorAll('.menu-link');        
        $('.navbarM-toggler').click(function () {
            $('.navbarM-collapse').slideToggle(300);
        });
        smallScreenMenu();

        function smallScreenMenu(): void {
            const widthValue = $(window).innerWidth();
            const width: any | undefined = widthValue ? widthValue : undefined; // eslint-disable-line @typescript-eslint/no-explicit-any
            if (width <= 1700) {
                menuLinks.forEach(function (item) {                                       
                        item.addEventListener('click',function(){  
                            console.log("Event menu next slidetoggle");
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
    };
    const loadStartupComponents = async() => {        
        getMenuItem();
        loadMenu();
            
    };
    useEffect(() => {
        
        /*setDependencies(menuOptions);          
        const element2 = ref.current;
        if(element2)
            ;*/
        
        loadStartupComponents().catch(console.error);    
    }, []);
    
    return (
        <>
            <div>
                <div className="main-wrapper">
                    <nav className="navbarM">
                        <div className="brand-and-icon">
                            <a href="index.html" className="navbarM-brand" />
                            <button type="button" className="navbarM-toggler">
                                <i className="fas fa-bars" />
                            </button>
                        </div>
                        <div className="navbarM-collapse">
                            <ul className="navbarM-nav">
                                {                                    
                                    dependencies.map(item => {
                                        return (
                                            <>
                                                <li>
                                                    <a href={item.Url} className = "menu-link">{item.Title}
                                                        <span className="drop-icon">
                                                            <i className="fas fa-chevron-down" />
                                                        </span>
                                                    </a>
                                                    <div ref={ref} className="sub-menu">
                                                        <div className="sub-menu-item">
                                                            <h4>Dependencias</h4>
                                                            <ul>
                                                                {
                                                                    item.SubDireccion.map((submenu:any) => { /* eslint-disable  @typescript-eslint/no-explicit-any */
                                                                        return (
                                                                            <>
                                                                                {submenu.columna === 1 ? <li><a href={submenu.Url}>{submenu.Title}</a></li> : ''}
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
                                                                    item.SubDireccion.map((submenu:any) => { /* eslint-disable  @typescript-eslint/no-explicit-any */
                                                                        return (
                                                                            <>
                                                                                {submenu.columna === 2 ? <li><a href={submenu.Url}>{submenu.Title}</a></li> : ''}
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
                                                            {/*<img src={item.SubDireccion.Imagen} alt="" />*/}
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