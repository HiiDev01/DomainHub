import React, { useState } from "react";
import "../styles/Invoices.css";
import Sidebar from "../component/Sidebar";
import DashNav from "../component/DashNav";


const invoiceData = [
  {
    id: 21498,
    invoiceDate: "Thursday, March 19th, 2026",
    dueDate: "Thursday, April 2nd, 2026",
    total: "€16,65 EUR",
    status: "Unpaid",
  },
  {
    id: 20515,
    invoiceDate: "Monday, March 2nd, 2026",
    dueDate: "Monday, March 2nd, 2026",
    total: "€16,65 EUR",
    status: "Paid",
  },
];

const Invoices = () => {
    const [dashOpen, setDashOpen] = useState(false);
    const dashHamburgerClick = ()=>{
        setDashOpen(prev => !prev)
    }
    
  return (
    <div className="invoicewrapper">
        <DashNav dashhamburgerclick={dashHamburgerClick} dashopen={dashOpen} setdashopen={setDashOpen}/>
        <div className="sidebarwrap">
          <Sidebar  dashOpen={dashOpen}/>
        </div>

        <div className="invoice-page">
          {/* HEADER */}
          <div className="top-bar">
            <div>
              <h1>My Invoices</h1>
              <p className="breadcrumb">
                Cheap, reliable & fast RDP + VPS servers / Client Area / My Invoices
              </p>
            </div>
    
            <input
              type="text"
              placeholder="Enter search term..."
              className="search"
            />
          </div>
    
          <div className="content">
            {/* LEFT CARD */}
            <div className="summary-card">
              <p>You have 1 invoice(s) currently unpaid with a total balance of</p>
              <h2>€16,65 EUR</h2>
              <button className="pay-btn">➜ Pay Now</button>
            </div>
    
            {/* TABLE SECTION */}
            <div className="table-section">
              <div className="table-header">
                View
                <select>
                  <option>All Entries</option>
                </select>
              </div>
    
              <table>
                <thead>
                  <tr>
                    <th>Invoice #</th>
                    <th>Invoice Date</th>
                    <th>Due Date</th>
                    <th>Total</th>
                    <th>Status</th>
                  </tr>
                </thead>
    
                <tbody>
                  {invoiceData.map((item) => (
                    <tr key={item.id}>
                      <td>{item.id}</td>
                      <td>{item.invoiceDate}</td>
                      <td>{item.dueDate}</td>
                      <td>{item.total}</td>
                      <td
                        className={
                          item.status === "Paid" ? "status paid" : "status unpaid"
                        }
                      >
                        ● {item.status}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
    
              {/* FOOTER */}
              <div className="table-footer">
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
    </div>
  );
};

export default Invoices;