import React from 'react'
import "../styles/Sidebar.css"
import { House,Database,ReceiptText,PhoneCall,LayersPlus,ChartNoAxesCombined ,Stone} from 'lucide-react';
import { Link } from 'react-router-dom';




const Sidebar = ({dashOpen}) => {

  const menuItems = [
    { name: "Dashboard", link: "/dashboard", icon:  <House size={30}/> },
    { name: "Service", link: "/service" , icon: <LayersPlus size={30}/>},
    {
      name: "Billing",
      link: "/invoices",
      icon: <ReceiptText size={30}/>,
      dropdown: [
        { name: "Invoices", link: "#" },
        { name: "Payment Methods", link: "#" },
        { name: "Transactions", link: "#" },
        { name: "Subscriptions", link: "#" },
      ],
    },
    {
      name: "Support",
      link: "#",
      icon: <PhoneCall size={30}/>,
      dropdown: [
        { name: "Help Center", link: "#" },
        { name: "Contact Us", link: "#" },
        { name: "Tickets", link: "#" },
        { name: "Live Chat", link: "#" },
      ],
    },
    { name: "Affiliates", link: "#", icon: <ChartNoAxesCombined size={30}/> },
  ];
  

  return (
    <nav className={`sideNav  ${dashOpen ? "" : "active"}`}>
      <ul className="sidemenu">

        <div>
          {menuItems.map((item, index) => (
            <li key={index} className={item.dropdown ? "dropdown" : ""}>
              <a href={item.link}>
                <span className='iconSpan'>{item.icon}</span>
                {item.name}
              </a>
  
              {item.dropdown && (
                <ul className="dropdown-menu">
                  {item.dropdown.map((subItem, i) => (
                    <li key={i}>
                      <a href={subItem.link}>{subItem.name}</a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </div>

        <Link to="/shop" className='storeLink'>
            <span className='iconSpan'><Stone size={40}/></span>
             store
        </Link>

      </ul>
    </nav>
  );
};

export default Sidebar;