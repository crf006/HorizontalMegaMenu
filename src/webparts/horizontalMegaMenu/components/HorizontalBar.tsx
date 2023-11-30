import * as React from 'react';
import 'bootstrap/dist/css/bootstrap.css';

const logoAMVA=require('../assets/logo-area.png');

function HorizontalBar(): JSX.Element {
    return (
        <>
            <div className="row" style={{backgroundColor:'#0a719a',padding:15}}>
                <div className="col-md-2 logoHeader">
                    <a href="#">
                        <img className="img-fluid" width={50} height={50}  src={logoAMVA} />
                    </a>
                </div>               
            </div>
        </>
    );
}

export default HorizontalBar;