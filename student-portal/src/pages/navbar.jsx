import React from "react";
import {Link} from "react-router-dom";
function Navbarr(){
    return(
        <>
            <nav>
                <div className="logo">
                    Student Portal
                </div>
                <ul>
                    <li>
                        <Link to='/'>home</Link>
                    </li>

                    <li>
                        <Link to='/profile'>profile</Link>
                    </li>

                    <li>
                        <Link to='/courses'>courses</Link>
                    </li>

                    

                    <li>
                        <Link to='/contact'>contact</Link>
                    </li>
                </ul>
            </nav>
        </>
    )
}
export default Navbarr