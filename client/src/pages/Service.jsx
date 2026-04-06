import React, { useState } from "react";
import '../styles/Service.css'
import Sidebar from "../component/Sidebar";
import DashNav from "../component/DashNav";


const domainData = [
  {
    name: "example.com",
    type: "Premium Domain",
    price: "$12.99",
    billing: "Yearly",
    expiry: "April 2, 2026",
    status: "Active",
  },
  {
    name: "mybrand.net",
    type: "Standard Domain",
    price: "$9.99",
    billing: "Yearly",
    expiry: "March 18, 2026",
    status: "Expired",
  },
];
const Service = () => {
    const [dashOpen, setDashOpen] = useState(false);
    const dashHamburgerClick = ()=>{
        setDashOpen(prev => !prev)
    }

  return (
    <div className="ServiceWrap">
        <DashNav dashhamburgerclick={dashHamburgerClick} dashopen={dashOpen} setdashopen={setDashOpen}/>
        <div className="sidebarwrap">
          <Sidebar  dashOpen={dashOpen}/>
        </div>

        <div className="container">
          <div className="header">
            <div>
              <h1>My Domains</h1>
              <p className="breadcrumb">
                Buy & manage premium domains / Client Area / My Domains
              </p>
            </div>
    
            <div className="actions">
              <input type="text" placeholder="Search domain..." />
              <button className="add-btn">+ Register Domain</button>
            </div>
          </div>
    
          <div className="service-card">
            <div className="table-top">
              <div>
                View
                <select>
                  <option>All Domains</option>
                </select>
              </div>
            </div>
    
            {/* TABLE */}
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Domain Name</th>
                    <th>Price</th>
                    <th>Expiry Date</th>
                    <th>Status</th>
                    <th>info</th>
                  </tr>
                </thead>
    
                <tbody>
                  {domainData.map((domain, index) => (
                    <tr key={index}>
                      <td>
                        <strong>{domain.name}</strong>
                        <p className="sub">{domain.type}</p>
                      </td>
                
                      <td>
                        {domain.price}
                        <p className="sub">{domain.billing}</p>
                      </td>
                
                      <td>{domain.expiry}</td>
                
                      <td
                        className={`status ${
                          domain.status === "Active" ? "active" : "expired"
                        }`}
                      >
                        ● {domain.status}
                      </td>
                
                      <td>
                        <button>&bull; &bull; &bull;</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
    
            {/* FOOTER */}
            <div className="footer">
              <div>
                Show
                <select>
                  <option>10</option>
                </select>
                entries
              </div>
    
              <div className="pagination">
                <button disabled>Previous</button>
                <button className="active">1</button>
                <button>Next</button>
              </div>
            </div>
          </div>
        </div>
    </div>
  );
};

export default Service;