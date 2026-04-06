// components/RecentActivity.js
import React from "react";

const RecentActivity = () => {
  return (
    <div className="card">
      <h4>Recent Activity</h4>

      <table width="100%">
        <thead>
          <tr>
            <th>Service</th>
            <th>Date</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>NIN Card Order</td>
            <td>25 Apr</td>
            <td>₦20,000</td>
            <td>Completed</td>
          </tr>
          <tr>
            <td>Wallet Funding</td>
            <td>24 Apr</td>
            <td>₦20,000</td>
            <td>Pending</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default RecentActivity;