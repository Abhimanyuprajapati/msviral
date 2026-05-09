import { createContext } from 'react';
import axios from 'axios';
import { useMsal } from '@azure/msal-react';

const { LOG_API } = window.config;

const AuthContextProvider = ({ children }) => {
  const { accounts } = useMsal();

  const logActivity = (actionType = 'Navigation', details = null) => {
    !window.location.href.includes('localhost') &&
      axios
        .get('https://api.ipify.org/?format=json')
        .then((res) => {
          axios.post(LOG_API + 'Create', {
            email: accounts?.[0]?.username,
            ipAddress: res?.data?.ip,
            url: window.location.href,
            details,
            actionType,
          });
        })
        .catch((err) => console.error({ err }));
  };

  const trackMegamapLoad = () => {
    logActivity('Authentication', 'Megamap');
  };

  const trackNavigation = (navItem) => {
    logActivity('Navigation', `Megamap -> ${navItem}`);
  };

  const trackDemo = (demo) => {
    // const demoNameId = demo.label.split(' ').join('');
    const toTrack = demo + '-DEMO-VIEW';
    logActivity('Click', `Megamap -> ${toTrack}`);
  };

  const trackDemoDW = (demo) => {
    // const demoNameId = demo.label.split(' ').join('');
    const toTrack = demo + '-DEMO-DOWNLOAD';
    logActivity('Click', `Megamap -> ${toTrack}`);
  };

  const trackPOC = (demo) => {
    const demoNameId = demo.split(' ').join('');

    const toTrack = demoNameId + '-POC-ACC-DOWNLOAD';
    logActivity('Click', `Megamap -> ${toTrack}`);
  };

  const trackPOCVW = (demo) => {
    const demoNameId = demo.split(' ').join('');
    const toTrack = demoNameId + '-POC-ACC-VIEW';
    logActivity('Click', `Megamap -> ${toTrack}`);
  };

  // useEffect(() => {
  //   if (Auth.loggedInUser()) {
  //     setUser(Auth.userInfo());
  //   }
  // }, [setUser]);

  return (
    <AuthContext.Provider
      value={{
        trackMegamapLoad,
        trackNavigation,
        trackDemo,
        trackDemoDW,
        trackPOC,
        trackPOCVW,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const AuthContext = createContext('');
export default AuthContextProvider;
