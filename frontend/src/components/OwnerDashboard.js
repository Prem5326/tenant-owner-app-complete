import React from 'react';

function OwnerDashboard() {
  return (
    <div className="p-10 bg-white min-h-screen">
      <h2 className="text-3xl font-bold mb-6">Owner Dashboard</h2>
      <ul className="list-disc ml-5 space-y-2 text-lg">
        <li>View tenant complaints</li>
        <li>View rent due and payments</li>
        <li>Send email/WhatsApp instructions</li>
        <li>See payment statuses</li>
      </ul>
    </div>
  );
}

export default OwnerDashboard;
