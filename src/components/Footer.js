
import React from "react";

import "../styles/style.css";


export default function Footer(){

    const currentYear = new Date().getFullYear();
    

return(
    
        <footer className="footer">
        <p className="footer-text">
        ©{currentYear} Hepsiba Sona Jo. All rights Reserved. 
        </p>

        </footer>
    
)

}
