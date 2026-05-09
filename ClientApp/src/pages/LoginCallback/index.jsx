import React from "react";
import { Redirect } from 'react-router-dom';
import { Auth } from '../../auth';

const LoginCallback = () => {

  const renderRedirect = () => {
    if (Auth.loggedInUser()) {
      return <Redirect to='/map' />
    } else {
      return <Redirect to='/' />
    }
  }

  return (
    <div className="login">
      {renderRedirect()}
    </div>
  );
}

export default LoginCallback;
