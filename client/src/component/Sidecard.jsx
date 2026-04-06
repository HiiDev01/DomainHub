import React from 'react'
import "../styles/Sidecard.css"



const Sidecard = () => {
  return (
    <aside  className="sidebar">
        <div className="profile">
          <div>
            <h2>Ghost</h2>
          </div>
          
          <div className="btn_group">
            <p>United States</p>
            <div className='dashBtnCon'>
              <button className='dashBtnUpdate'>Update</button>
              <button className='dashBtnLogout'>Logout</button>
            </div>

          </div>
        </div>

        <div className="section">
          <h4>Contacts</h4>
          <p>No Contacts Found</p>
          <button className="full">+ New Contact</button>
        </div>

        <div className="section">
          <h4>Shortcuts</h4>
          <a href="#" className=''>Order New Services</a>
          <button className='sidelogout'>Logout</button>
        </div>

    </aside>
  )
}

export default Sidecard
