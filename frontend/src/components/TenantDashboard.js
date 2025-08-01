import React from 'react';

function TenantDashboard() {
  return (
    <div className="p-10 bg-white min-h-screen">
      <h2 className="text-3xl font-bold mb-6">Tenant Dashboard</h2>
      <ul className="list-disc ml-5 space-y-2 text-lg">
        <li>Make rent payments</li>
        <li>Check rent status (Paid / Unpaid)</li>
        <li>Raise a complaint to the owner</li>
        <li>See owner's notifications</li>
      </ul>
    </div>
  );
}

export default TenantDashboard;
