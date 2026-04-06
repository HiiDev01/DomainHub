// pages/Dashboard.js
import React, { useState } from "react";
import "../styles/Dashboard.css";
import Sidebar from "../component/Sidebar"
import DashNav from "../component/DashNav";
import Sidecard from "../component/Sidecard";


const dashCards = [
  { number: 0, text: "services", icon: ""},
    { number: 0, text: "signups", icon: ""},
      { number: 0, text: "invoice", icon: ""},
        { number: 0, text: "tickets", icon: ""}
]
const Dashboard = () => {
    const [dashOpen, setDashOpen] = useState(false);
    const dashHamburgerClick = ()=>{
        setDashOpen(prev => !prev)
    }
  return (
    <div className="dashboard">

        <DashNav dashhamburgerclick={dashHamburgerClick} dashopen={dashOpen} setdashopen={setDashOpen}/>
        <div className="sidebarwrap">
          <Sidebar  dashOpen={dashOpen}/>
        </div>
        <div className="dashMain">
          <div className="dashheading">
            <h1>My Dashboard </h1>
            <p>Cheap, reliable & fast domains, rdp + VPS servers Client Area </p>
          </div>

          <div className="dashMainWrap">
            <Sidecard/>
            <div className="DashboardCardWrap">
              <div className="DashboardCardCon">

                {dashCards.map((cards, i) => (
                  <div className="DashboardCard" key={i}>
                    <div>
                      <h1>{cards.number}</h1>
                      <p>{cards.text}</p>
                    </div>
                  </div>
                ))}

              </div>

              <div className="dashhistory">
                <h4> <span>Your Active Products/Services </span><span><button>add domain</button></span></h4>
                <div className="historyCon">

                </div>
              </div>

              <div className="dashSubCon">

                <div className="dashSupport">
                    <h4>Your Active Products/Services </h4>
                    <div className="supportCon"></div>
                </div>
                <div className="dashAffiliate">
                    <h4>Your Active Products/Services </h4>
                    <div className="affiliateCon"></div>
                </div>


              </div>

            </div>
          </div>
        </div>
      


    </div>
  );
};

export default Dashboard;