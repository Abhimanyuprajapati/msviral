import { useEffect } from 'react';

// local imports
import Button from '../../../components/Button';
import logocircleFactory from '../../../assets/images/megamap_login_circle.png';
import './LoginDetail.scss';
import { useIsAuthenticated, useMsal } from '@azure/msal-react';
import { useHistory } from 'react-router-dom';

const LoginDetail = () => {
  const { instance } = useMsal();
  const isAuthenticated = useIsAuthenticated();
  const history = useHistory();

  useEffect(() => {
    if (isAuthenticated) {
      history.replace('/map');
    }
  }, [isAuthenticated]);

  return (
    <div className="login_detail">
      <header className="header">
        <img src={logocircleFactory} className="login_detail-logo" alt="logo" />
        {/* <SVG src={logo} className="login_detail-logo" /> */}
      </header>
      <div className="info">
        <h5>Welcome to the Data & AI Dream Demo Hub!</h5>
        <p>
          This demo hub is a centralized and easily accessible repository of
          industry demos, product demos, and solution accelerators for Data & AI
          Specialists.
        </p>
        <p>
          We wish to create the best experience possible to enable and provide
          resources for you to demonstrate and communicate the value of Data &
          AI solutions to our customers. Please reach out to{' '}
          <a href="mailto:daidemos@microsoft.com">daidemos@microsoft.com</a> to
          provide feedback or to get new demos and resources added to the map.
        </p>
      </div>
      <div className="sign-in">
        <Button
          label="Sign In"
          styleName={'sign-in-button'}
          clickHandler={() => instance.loginRedirect()}
          // clickHandler={Auth.login}
        />
      </div>
    </div>
  );
};

export default LoginDetail;
