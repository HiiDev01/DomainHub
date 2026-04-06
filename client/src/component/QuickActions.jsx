// components/QuickActions.js
import React from "react";

const QuickActions = () => {
  return (
    <div className="card">
      <h4>Quick Actions</h4>

      <div className="flex">
        <button>Fund Wallet</button>
        <button>Order NIN Card</button>
        <button>Upgrade NIN</button>
      </div>
    </div>
  );
};

export default QuickActions;