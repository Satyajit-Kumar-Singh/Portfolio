import React, { useRef, useState } from 'react'
import './Navbar.css'
import underline from '../../assets/blue.png'
import AnchorLink from 'react-anchor-link-smooth-scroll'
import open_Menu from '../../assets/open_Menu.svg'
import close_Menu from '../../assets/close_Menu.png'




const Navbar = () => {
const [menu,setMenu] = useState("home");
const menuRef = useRef();

const openMenu = () =>{
  menuRef.current.style.right = "0";
}

const closeMenu = () =>{
  menuRef.current.style.right = "-350px";
}

  return (


    <div className='navbar'>
      <h1>Satyajit</h1>
      <img src={open_Menu}  onClick={openMenu} className='nav-mob-open'/>

      <ul ref={menuRef} className='nav-menu'>
        <img src={close_Menu} onClick={closeMenu} alt="" className='nav-mob-close'/>
        <li><AnchorLink className='anchor-link' href='#home'> <p onClick={()=>setMenu("home")}>Home</p></AnchorLink>{menu ==="home"?<img src={underline} alt=''/>:<></>}</li>
        <li><AnchorLink className='anchor-link' offset={50} href='#about'><p onClick={()=>setMenu("about")}>About</p></AnchorLink>{menu ==="about"?<img src={underline} alt=''/>:<></>}</li>
        <li><AnchorLink className='anchor-link' offset={50} href='#projects'><p onClick={()=>setMenu("Projects")}>Projects</p></AnchorLink>{menu ==="Projects"?<img src={underline} alt=''/>:<></>}</li>
        <li><AnchorLink className='anchor-link' offset={50} href='#contact'><p onClick={()=>setMenu("contact")}>Contact</p></AnchorLink>{menu ==="contact"?<img src={underline} alt=''/>:<></>}</li>
      </ul>
      <div className="nav-connect"><AnchorLink className='anchor-link' offset={50} href='#contact'>Connect With Me</AnchorLink></div>

   </div>
  )
}

export default Navbar;
