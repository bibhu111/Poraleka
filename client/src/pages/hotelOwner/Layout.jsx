import React from 'react';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div>
      {/* Optional: Add sidebar/header here */}
      <Outlet />
    </div>
  );
};

export default Layout;