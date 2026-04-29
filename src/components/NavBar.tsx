import '../App.css'
import { NavLink } from 'react-router-dom';
import { FiHome } from "react-icons/fi";
import { GiFlame } from "react-icons/gi";
import { LuMonitorPlay } from "react-icons/lu";
import { LuClapperboard } from "react-icons/lu";


export default function NavBar(){
    return(
        <nav className='Nav-Bar'>
            <div className='Logo'>
                <img src="src/assets/Netflix-Icon-App.png" alt="logo here" />
            </div>

            <ul>
                <li>
                    <NavLink 
                    to='/'
                    className={({isActive}) => (isActive? 'active-link': '')}>
                        <FiHome />
                    </NavLink>
                </li>

                <li>
                    <NavLink
                    to='/movies'
                    className={({isActive}) => (isActive? 'active-link': '')}>
                        <LuMonitorPlay />
                    </NavLink>
                </li>
                <li>
                    <NavLink
                    to='/tvshows'
                    className={({isActive}) => (isActive? 'active-link': '')}>
                        <LuClapperboard />
                    </NavLink>
                </li>
                <li>
                    <NavLink to='/latest'
                    className={({isActive}) => (isActive? 'active-link': '')}>
                        <GiFlame />
                    </NavLink>
                </li>
            </ul>
        </nav>
    )
}