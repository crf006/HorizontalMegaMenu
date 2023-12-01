import * as React from 'react';
import { useState,useEffect,useRef } from 'react';

import { getFieldsDataList } from '../AuxiliarFunctions/GeneralFunctions';

import * as $ from 'jquery';

require('../css/stylemenu.css');
interface Dependencies{        
    Title: string,
    Url: string,
    Column: number,    
}
interface MenuItems{
    Id: number,
    Title: string,
    Url: string,
    Image: string,
    Order: number
    Dependencies:Dependencies[]
}
function Menu(): JSX.Element {
    const ref = useRef(null);
    /* eslint-disable  @typescript-eslint/no-explicit-any */
    const [dependencies, setDependencies]= useState<MenuItems[]>([]);     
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
                    console.log( $(this));
                    $(this).off('click');
                });
            }
        }
    };
    const getMenuItem = async():Promise<any> => {
        try{
            const _fields='Id,Title,Url,Imagen,Orden';            
            const _query='';    
           
            const arrayResponse:any[]=[];
            const response:any = await getFieldsDataList(_fields,'MenuSubdirecciones',_query);
            if (response.success) {                                
              if(response.data.length>0)
              {  
                for(let i=0;i<=response.data.length-1;i++)           
                {  
                    const objResponse:MenuItems={
                        Id: 0,
                        Title: '',
                        Url: '',
                        Image: '',
                        Order: 0,
                        Dependencies:[{
                            Title: '',
                            Url: '',
                            Column: 0                    
                        }]
        
                    };                
                    objResponse.Id=response.data[i].Id;
                    objResponse.Title=response.data[i].Title;
                    objResponse.Url=response.data[i].Url;
                    objResponse.Image=response.data[i].Imagen;
                    objResponse.Order=response.data[i].Orden;
                    const _query=`SubDireccion/Id eq ${response.data[i].Id}`;
                    const _dependencies=await getFieldsDataList('Title,Url,Columna','MenuDependencias',_query);
                    if(_dependencies.success)
                    {
                        _dependencies.data.forEach((item:any)=> {
                            objResponse.Dependencies.push({
                                Title: item.Title,
                                Url: item.Url,
                                Column: item.Columna                                
                            })
                        });

                    }                                       
                    arrayResponse.push(objResponse);        
                }    
                console.log("arrayResponse: ",arrayResponse);
                setDependencies(arrayResponse);
                loadMenu();
              }
            }
        }catch(err){
            console.log("Error processing data - ",err);
        }
    };
   
    const loadStartupComponents = async():Promise<void> => {        
        await getMenuItem();        
            
    };
    useEffect(() => {       
        loadStartupComponents();  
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
                                                                    item.Dependencies.map((submenu:any) => { /* eslint-disable  @typescript-eslint/no-explicit-any */
                                                                        return (
                                                                            <>
                                                                                {submenu.Column === 1 ? <li><a href={submenu.Url}>{submenu.Title}</a></li> : ''}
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
                                                                    item.Dependencies.map((submenu:any) => { /* eslint-disable  @typescript-eslint/no-explicit-any */
                                                                        return (
                                                                            <>
                                                                                {submenu.Column === 2 ? <li><a href={submenu.Url}>{submenu.Title}</a></li> : ''}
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