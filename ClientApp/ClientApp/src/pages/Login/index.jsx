import React, { useEffect } from 'react';

// local imports
import LoginDetail from './LoginDetail';
import './Login.scss';

const Login = () => {
  return (
    <div className="login">
      {/* <MapBackground /> */}
      <LoginDetail />
    </div>
  );
};

export default Login;
