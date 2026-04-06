import { FiArrowUpRight } from "react-icons/fi";
import { FaUserCheck, FaUniversity, FaBuilding, FaWallet, FaUserTie, FaHeadset } from "react-icons/fa";
import "../styles/Features.css";

const features = [
  {
    icon: <FaUserCheck />,
    title: "NIN Verification",
    desc: "Verify your National Identification Number (NIN) instantly and securely."
  },
  {
    icon: <FaUniversity />,
    title: "BVN Verification",
    desc: "Quickly verify your Bank Verification Number (BVN) with our secure platform."
  },
  {
    icon: <FaBuilding />,
    title: "CAC Verification",
    desc: "Verify your Corporate Affairs Commission (CAC) registration details in seconds."
  },
  {
    icon: <FaWallet />,
    title: "Digital Wallet",
    desc: "Use our secure digital wallet for fast and convenient transactions."
  },
  {
    icon: <FaUserTie />,
    title: "Agent Program",
    desc: "Earn money by helping others verify their identities. Flexible working hours and great earnings."
  },
  {
    icon: <FaHeadset />,
    title: "24/7 Support",
    desc: "Our customer support team is available 24/7 to assist you in your local language."
  }
];

const Features = () => {
  return (
    <div className="features">
      {features.map((item, index) => (
        <div className="card" key={index}>
          
          <div className="icon-box">
            {item.icon}
          </div>

          <h3>{item.title}</h3>
          <p>{item.desc}</p>

          <div className="read-more">
            <span className="arrow">
              <FiArrowUpRight />
            </span>
            <span>Read more</span>
          </div>

        </div>
      ))}
    </div>
  );
};

export default Features;