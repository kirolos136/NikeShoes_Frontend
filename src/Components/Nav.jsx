import { useEffect, useState } from "react";

const Nav = () =>{
    //track menu in mobile
    const [isMenuOpen,setIsMenuOpen] = useState(false);
    //track active component
    const [activeLink,setActiveLink] = useState('home');

    const toggleMenu = () =>{
        setIsMenuOpen(!isMenuOpen);
    }

    const handleLinkClick = () =>{
        setIsMenuOpen(false);
    }

    useEffect(()=>{
        const sections = document.querySelectorAll('section[id]');
        const observer = new IntersectionObserver((entries)=>{
            entries.forEach(entry=>{
                if(entry.isIntersecting){
                    setActiveLink(entry.target.id);
                }
            });
        },{
            threshold:0.5
        })

        sections.forEach(section => observer.observe(section));

        return ()=>{
            sections.forEach(section => observer.unobserve(section));
        }
    },[]);


    // SVG icon for the hamburger menu button
    const HamburgerIcon = () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
    );

    // SVG icon for the close (X) button
    const CloseIcon = () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
    );

    return(
        <>
            <style>
                {`
                  .navbar{
                    background-color: #ffffff;
                    padding: 16px 32px;
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
                    border-bottom: 1px solid #e5e7eb;
                    position: sticky;
                    top: 0;
                    left: 0;
                    width: 100%;
                    z-index: 1000;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                  }
                    
                  .navbar-logo{
                    font-size: 1.75rem;
                    font-weight: 700;
                    color: #1f2937;
                    text-decoration: none;
                  }
                
                  .navbar-logo span {
                        color: #fb8e21ff; /* Accent color */
                    }
                    
                    /* --- Navigation Links (Desktop) --- */
                    .nav-links {
                        display: flex;
                        align-items: center;
                        gap: 24px;
                        list-style: none;
                        margin: 0;
                        padding: 0;
                    }
                    
                    .nav-links li a {
                        font-size: 1rem; /* 16px */
                        font-weight: 600;
                        color: #4b5563;
                        text-decoration: none;
                        padding: 8px 4px;
                        position: relative;
                        transition: color 0.3s ease;
                    }

                    .nav-links li a::after {
                        content: '';
                        position: absolute;
                        width: 0;
                        height: 2px;
                        bottom: 0;
                        left: 0;
                        background-color: #fb8e21ff;
                        transition: width 0.3s ease;
                    }
                    
                    .nav-links li a:hover::after,
                    .nav-links li a.active::after {
                        width: 100%;
                    }
                    
                    .nav-links li a:hover,
                    .nav-links li a.active {
                        color: #1f2937;
                    }

                    /*--- Mobile styling ---*/
                    .menu-toggle {
                        display: none; /* Hidden on desktop */
                        background: none;
                        border: none;
                        cursor: pointer;
                        color: #1f2937;
                    }

                    /* --- Responsive Design --- */
                    @media (max-width: 768px) {
                        .nav-links {
                            display: none; /* Hide desktop links */
                            position: absolute;
                            top: 100%; /* Position below the navbar */
                            left: 0;
                            width: 100%;
                            background-color: #ffffff;
                            box-shadow: 0 8px 16px rgba(0,0,0,0.1);
                            flex-direction: column;
                            gap: 0;
                            padding: 16px 0;
                            border-top: 1px solid #e5e7eb;
                        }

                        .nav-links.open {
                            display: flex; /* Show when menu is open */
                        }

                        .nav-links li {
                            width: 100%;
                            text-align: center;
                        }

                        .nav-links li a {
                            display: block;
                            padding: 16px 0;
                        }
                        
                        .nav-links li a::after {
                           display: none; /* Disable underline effect on mobile */
                        }

                        .nav-links li a.active {
                            background-color: #f3f4f6;
                            color:#fb8e21ff;
                        }

                        .menu-toggle {
                            display: block; /* Show hamburger icon */
                        }
                    }
                `}
            </style>
            <nav className="navbar">
                <a className="navbar-logo" href="#home" onClick={handleLinkClick}>Nike<span>.</span></a>
                <ul className={`nav-links ${isMenuOpen?'open':''}`}>
                    <li><a href="#home" className={activeLink === 'home' ? 'active':''} onClick={handleLinkClick}>Home</a></li>
                    <li><a href="#aboutUs" className={activeLink === 'aboutUs'?'active':''} onClick={handleLinkClick}>About Us</a></li>
                    <li><a href="#products" className={activeLink === 'products'?'active':''} onClick={handleLinkClick}>Products</a></li>
                    <li><a href="#contactUs" className={activeLink === 'contactUs'?'active':''} onClick={handleLinkClick}>Contact Us</a></li>
                </ul>

                {/*MOBILE MENU*/}
                <button className="menu-toggle" onClick={toggleMenu}>
                    {isMenuOpen ? <CloseIcon/>:<HamburgerIcon/>}
                </button>
            </nav>
        </>
    )
}

export default Nav;