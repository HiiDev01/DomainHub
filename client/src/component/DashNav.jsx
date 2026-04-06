import React, { useEffect, useRef, useState } from 'react'
import { Menu, X, Bell,UserRound,ShoppingCart   } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../styles/DashNav.css'

const DashNav = ({dashhamburgerclick, dashopen, setdashopen}) => {
    const [notify, setNotify] = useState(false);
    const [profile, setProfile] = useState(false);
    const notifyRef = useRef(null);
    const profileRef = useRef(null);
    const menuRef = useRef(null)



    useEffect(()=>{
        const handleMenuClick = (e)=>{
           if(menuRef.current && !menuRef.current.contains(e.target)){
             setdashopen(false)
           } 
        }
        document.addEventListener("click", handleMenuClick)
        return ()=>{
         document.removeEventListener('click', handleMenuClick)
        }
      
    },[]);


    const notifyclick = ()=>{
       setNotify(prev => !prev) 
    }
    const profileClick = ()=>{
        setProfile(prev => !prev)
    }

    useEffect(()=>{
        const handleClickOutside = (e)=>{
           if(notifyRef.current && !notifyRef.current.contains(e.target)){
             setNotify(false)
           } 
        }
        document.addEventListener("click", handleClickOutside)
        return ()=>{
         document.removeEventListener('click', handleClickOutside)
        }
      
    },[]);

    useEffect(()=>{
        const handleClickProfile = (e)=>{
           if(profileRef.current && !profileRef.current.contains(e.target)){
             setProfile(false)
           } 
        }
        document.addEventListener("click", handleClickProfile)
        return ()=>{
         document.removeEventListener('click', handleClickProfile)
        }
      
    },[]);

  return (
    <>
      <div className='dashNavbar'>
            <div className="dashlogo" ref={menuRef}>
              <button className="dashhamburger" onClick={(e)=> {e.stopPropagation(); dashhamburgerclick();}}>
                 {dashopen ? <X size={30}/> : <Menu size={30}/>}
              </button>
              <h1>DomainHub</h1>
            </div>
            <div className="dash_listcontainer">
              <ul className='dash_listcontainer_ul'>
                  <li className='dash_listcontainer_li'>
                      <Link to="/">
                            <span><ShoppingCart size={30}/></span>
                            <span className='tobehide'>veiw cart</span>  
                      </Link>
                        <div ref={notifyRef}>
                             <button onClick={notifyclick} ref={notifyRef} className='dashBtn'>
                                    <span><Bell size={30}/></span>
                                    <span className='tobehide'>notification</span>
                              </button>
                             {notify && (
                                 <div className='notifyCon'>
                                     <p>notification</p>
                                 </div>
                             )}
                        </div>

                        <div ref={profileRef}>
                            <button onClick={profileClick} className='dashBtn regBtn'>
                                <span><UserRound size={30}/></span>
                                <span className='tobehide'>username</span>
                            </button>
                            {profile && (
                                <div className='profileContainer'>
                                    <h4>username</h4>
                                    <ul>
                                        <li>account deatils</li>
                                        <li>user management</li>
                                        <li>contact</li>
                                        <li>email history</li>
                                    </ul>
                                    <ul>
                                        <li>your profile</li>
                                        <li>switch account</li>
                                        <li>chnage password</li>
                                        <li>security settings</li>
                                    </ul>
                                    <button className='logoutBtn'>logout</button>
                                </div>
                            )}
                        </div>
                  </li>
              </ul>
            </div>
        </div>

    </>
  )
}

export default DashNav


