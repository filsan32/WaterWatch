// import React from 'react'
// import { Routes, Route, Navigate } from 'react-router-dom'
// import AdminLayout from './components/AdminLayout'
// import Login from './pages/Login'
// import Dashboard from './pages/Dashboard'
// import Issues from './pages/Issues'
// import Payments from './pages/Payments'
// import Users from './pages/Users'
// import WaterStations from './pages/WaterStations'
// import Leadership from './pages/Leadership'
// import Notifications from './pages/Notifications'

// function App() {
//   return (
//     <Routes>
//       <Route path="/" element={<Navigate to="/admin" replace />} />
//       <Route path="/login" element={<Login />} />
//       <Route path="/admin/*" element={<AdminLayout />}>
//         <Route index element={<Dashboard />} />
//         <Route path="issues" element={<Issues />} />
//         <Route path="payments" element={<Payments />} />
//         <Route path="users" element={<Users />} />
//         <Route path="water-stations" element={<WaterStations />} />
//         <Route path="leadership" element={<Leadership />} />
//         <Route path="notifications" element={<Notifications />} />
//       </Route>
//       <Route path="*" element={<Navigate to="/admin" replace />} />
//     </Routes>
//   )
// }

// export default App



import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import './i18n';
import AdminDashboard from './pages/AdminDashboard';
import Login from './pages/Login';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="App">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/admin/*" element={<AdminDashboard />} />
          <Route path="/" element={<Navigate to="/admin" replace />} />
        </Routes>
      </div>
    </QueryClientProvider>
  );
}

export default App;
