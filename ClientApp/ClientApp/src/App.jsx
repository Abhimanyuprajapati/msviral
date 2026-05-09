import {
  BrowserRouter as Router,
  Route,
  Switch,
  Redirect,
} from 'react-router-dom';
import './App.scss';

import Layout from './components/Layout';
import Megamap from './pages/Megamap';
import Login from './pages/Login';
import VideoPlayer from './pages/VideoPlayer';
import FileManager from './pages/FileManager';
import { useDispatch, useSelector } from 'react-redux';
import { useContext, useEffect, useState, useMemo } from 'react';
import { useIsAuthenticated, useMsal } from '@azure/msal-react';
import { msalConfig } from './msalConfig';
import { setAccessToken, setUserDetails } from './slices';
import services from './services';
import { DemosContext } from './context/demosContext';
import Loading from './components/Loading';

const App = () => {
  const { accounts, instance, inProgress } = useMsal();
  const isAuthenticated = useIsAuthenticated();
  const { loadData } = useContext(DemosContext);
  const {
    loadedData,
    industries,
    formattedDemos,
    formattedPocs,
    formattedProductDemos,
    formattedShorts,
    demoLabs,
  } = useSelector((state) => state.demo);
  const dispatch = useDispatch();

  useEffect(() => {
    const authenticateUser = async () => {
      if (isAuthenticated) {
        const isMS =
          accounts[0].username.includes('@microsoft.com') ||
          accounts[0].username.includes('@techlicious.in') ||
          accounts[0].username.includes('surywanshi_u@xoriant.com')||
          accounts[0].username.includes('prince.d@waferwire.com') ||
          accounts[0].username.includes('priyanka.b@waferwire.com') ||
          accounts[0].username.includes('saikrishna.m@waferwire.com') ||
          accounts[0].username.includes('vigrat.p@waferwire.com') ||
          accounts[0].username.includes('sunil.kakkar@capgemini.com') || 
          accounts[0].username.includes('tejas.lade@salespointinc.com') ||
          accounts[0].username.includes('Tejas.lade@CloudLabsAIoutlook.onmicrosoft.com') ||
          accounts[0].username.includes('aman.karan@celebaltech.com') ||
          accounts[0].username.includes('tarun@thirdeyedata.ai') ||
          accounts[0].username.includes('deepak.barai@salespointinc.com') ||
          accounts[0].username.includes('rajib@thirdeyedata.ai') ||
          accounts[0].username.includes('venessa@thirdeyedata.ai') ||
          accounts[0].username.includes('sneha@thirdeyedata.ai') || 
          accounts[0].username.includes('bhaskar.kumar@salespointinc.com');
        if (isMS) {
          try {
            await instance.initialize();
            const response = await instance.acquireTokenSilent({
              scopes: msalConfig.scopes,
              account: accounts[0],
            });
            if (response) {
              dispatch(setAccessToken(response.accessToken));
              const res = await services.registerUser({
                name: accounts[0].name,
                email: accounts[0].username,
              });
              dispatch(setUserDetails({ ...accounts[0], id: res?.id }));
              !loadedData && loadData(accounts[0].username);
            }
          } catch (error) {
            console.error(error);
            localStorage.clear();
            sessionStorage.clear();
            instance.logoutRedirect();
          }
        } else {
          alert("You don't have access to this");
          instance.logout();
        }
      } else if (!accounts.length && inProgress === 'none') {
        instance.loginRedirect();
      }
    };

    authenticateUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accounts, inProgress, isAuthenticated, loadedData]);

  const [loadedCounts, setLoadedCounts] = useState({
    ind: false,
    poc: false,
    pd: false,
    short: false,
  });

  const updateLoadedCounts = (key) => {
    setLoadedCounts((prev) => ({ ...prev, [key]: true }));
  };

  const processDemos = (demos, key, callback) => {
    const processedDemos = demos
      ?.map(callback)
      ?.filter((demo) => demo.shortLink);

    updateLoadedCounts(key);
    return processedDemos;
  };

  const indDemos = useMemo(
    () =>
      loadedData &&
      processDemos(formattedDemos, 'ind', (fd) => {
        const indId = +fd?.industryId?.substr(-1);
        let name = industries?.find((i) => i?.id == indId)?.name;
        if (fd?.id?.toString() === '119' || fd?.id?.toString() === '118') {
          name = 'Telecom';
        }
        return {
          ...fd,
          openwhich: 'industry',
          openId: fd?.id?.toString(),
          open: name,
        };
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [formattedDemos, industries, loadedData]
  );

  const pocDemos = useMemo(
    () =>
      loadedData &&
      processDemos(formattedPocs, 'poc', (fd) => {
        const indId = +fd?.industryId?.substr(-1);
        const name = industries?.find((i) => i?.id == indId)?.name;
        return {
          ...fd,
          openwhich: 'pocs',
          openId: fd?.id?.toString(),
          open: name,
        };
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [formattedPocs, industries, loadedData]
  );

  const pdDemos = useMemo(
    () =>
      loadedData &&
      processDemos(formattedProductDemos, 'pd', (fp) => ({
        ...fp,
        menuId: 'product',
        subMenuId: fp?.technology,
        productTitle: fp?.product,
        demoIds: [fp?.id],
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [formattedProductDemos, loadedData]
  );

  const shortDemos = useMemo(
    () =>
      loadedData &&
      processDemos(formattedShorts, 'short', (fs) => ({
        ...fs,
        menu: 'shorts',
        shortIds: [fs?.id],
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [formattedShorts, loadedData]
  );
  const demoLabss = useMemo(
    () =>
      loadedData &&
      processDemos(demoLabs, 'labs', (fs) => ({
        ...fs,
        menu: 'demoLabs',
        id: [fs?.id],
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [formattedShorts, loadedData]
  );

  const generateRoutes = (demos, callback) => {
    return demos?.map((demo) => (
      <Route
        key={demo?.id}
        path={demo?.shortLink}
        exact
        render={() => <Megamap state={callback(demo)} />}
      />
    ));
  };

  if (!loadedData) {
    return <Loading />;
  }

  return (
    loadedCounts.ind &&
    loadedCounts.pd &&
    loadedCounts.poc &&
    loadedCounts.short && (
      <div className="data_ai_megamap">
        <Router>
          <Layout>
            <Switch>
              {/* NOTE: Keep the static routes in the bottom only to avoid overwriting them by dynamic routes */}
              {/* Dynamic Routes */}
              {generateRoutes(pocDemos, (pcd) => ({
                open: pcd?.open,
                openwhich: pcd?.openwhich,
                openId: pcd?.openId,
              }))}
              {generateRoutes(indDemos, (ind) => ({
                open: ind?.open,
                openwhich: ind?.openwhich,
                openId: ind?.openId,
              }))}
              {generateRoutes(pdDemos, (pd) => ({
                menuId: pd?.menuId,
                subMenuId: pd?.subMenuId,
                productTitle: pd?.productTitle,
                demoIds: pd?.demoIds,
              }))}
              {generateRoutes(shortDemos, (sd) => ({
                menu: sd?.menu,
                shortIds: sd?.shortIds,
              }))}
              {generateRoutes(shortDemos, (sd) => ({
                menu: sd?.menu,
                shortIds: sd?.shortIds,
              }))}
              {generateRoutes(demoLabss, (sd) => ({
                menu: sd?.menu,
                id: sd?.id,
              }))}
              {/* NOTE: Keep the static routes in the bottom only to avoid overwriting them by dynamic routes */}
              {/* Static Routes */}
              <Route path="/" exact render={() => <Login />} />
              <Route
                path="/map"
                exact
                render={(props) => <Megamap {...props} />}
              />
              {/* Landing Page Route with URL parameters */}
              <Route
                path="/landing/:demoId/:levelId"
                exact
                render={(props) => <Megamap {...props} />}
              />
              <Route
                path="/landing/:demoId/:levelId/:actionId"
                exact
                render={(props) => <Megamap {...props} />}
              />
              {/* Main Menu Routes */}
              <Route
                path="/landing-page"
                exact
                render={(props) => <Megamap {...props} />}
              />
              <Route
                path="/architecture-landing-page"
                exact
                render={(props) => <Megamap {...props} />}
              />
              <Route
                path="/whiteboard-agent"
                exact
                render={(props) => <Megamap {...props} />}
              />
              <Route
                path="/virtual-proctor-agent"
                exact
                render={(props) => <Megamap {...props} />}
              />
              <Route
                path="/caip-tv-agent"
                exact
                render={(props) => <Megamap {...props} />}
              />
              <Route
                path="/poc-agent"
                exact
                render={(props) => <Megamap {...props} />}
              />
              <Route
                path="/file-manager"
                exact
                render={(props) => <FileManager {...props} />}
              />
              <Route
                path="/home"
                exact
                render={(props) => <Megamap {...props} />}
              />
              <Route
                path="/solution-play"
                exact
                render={(props) => <Megamap {...props} />}
              />
              <Route
                path="/solution-play/innovate-with-ai-apps-agents"
                exact
                render={(props) => <Megamap {...props} />}
              />
              <Route
                path="/solution-play/unify-your-data-platform"
                exact
                render={(props) => <Megamap {...props} />}
              />
              <Route
                path="/solution-play/migrate-modernize-your-data-estate"
                exact
                render={(props) => <Megamap {...props} />}
              />
              <Route
                path="/whiteboard-lab"
                exact
                render={(props) => <Megamap {...props} />}
              />
              <Route
                path="/whiteboard-lab/techexcel-ai-apps"
                exact
                render={(props) => <Megamap {...props} />}
              />
              <Route
                path="/whiteboard-resources"
                exact
                render={(props) => <Megamap {...props} />}
              />
              <Route
                path="/whiteboard-resources/value-chain-diagram"
                exact
                render={(props) => <Megamap {...props} />}
              />
              <Route
                path="/whiteboard-resources/benefits-dependency-network"
                exact
                render={(props) => <Megamap {...props} />}
              />
              <Route
                path="/whiteboard-resources/horizon-strategy"
                exact
                render={(props) => <Megamap {...props} />}
              />
              <Route
                path="/video-player"
                exact
                render={(props) => <Megamap {...props} />}
              />
              <Route
                path="/events/:id"
                exact
                render={(props) => <Megamap {...props} />}
              />
              <Route
                path="/industry"
                exact
                render={() => (
                  <Megamap
                    state={{
                      openwhich: "industry",
                    }}
                  />
                )}
              />
              {/* Industry routes with dynamic submenus */}
              <Route
                path="/industry/:industryName"
                exact
                render={(props) => {
                  // We'll handle the industry mapping in the Megamap component
                  return <Megamap {...props} />;
                }}
              />
              <Route
                path="/retail"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Retail',
                      openwhich: 'industry',
                      openId: '1',
                    }}
                  />
                )}
              />
              <Route
                path="/retail2.0"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Retail',
                      openwhich: 'industry',
                      openId: '24',
                    }}
                  />
                )}
              />
              <Route
                path="/manufacturing"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Manufacturing',
                      openwhich: 'industry',
                      openId: '3',
                    }}
                  />
                )}
              />
              <Route
                path="/manufacturing-with-fabric"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Manufacturing',
                      openwhich: 'industry',
                      openId: '78',
                    }}
                  />
                )}
              />{' '}
              <Route
                path="/manufacturing-with-fabric-copilot"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Manufacturing',
                      openwhich: 'industry',
                      openId: '69',
                    }}
                  />
                )}
              />{' '}
              <Route
                path="/manufacturing-with-fabric-snackable"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Manufacturing',
                      openwhich: 'industry',
                      openId: '73',
                    }}
                  />
                )}
              />
              <Route
                path="/better-together-fabric-with-ai-studio"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Analytics',
                      productTitle: 'Microsoft Fabric',
                      demoIds: [114],
                    }}
                  />
                )}
              />{' '}
              <Route
                path="/configurable-copilot-in-microsoft-fabric-dream-demo"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Analytics',
                      productTitle: 'Microsoft Fabric',
                      demoIds: [121],
                    }}
                  />
                )}
              />{' '}
              <Route
                path="/microsoft-purview"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Analytics',
                      productTitle: 'Microsoft Purview',
                      demoIds: [119],
                    }}
                  />
                )}
              />
              <Route
                path="/healthcare"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Healthcare',
                      openwhich: 'industry',
                      openId: '8',
                    }}
                  />
                )}
              />
              <Route
                path="/apppluscosmos"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Data',
                      productTitle: 'Azure Cosmos DB',
                      demoIds: [108],
                    }}
                  />
                )}
              />
              <Route
                path="/copilot"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Analytics',
                      productTitle: 'Microsoft Fabric',
                      demoIds: [107],
                    }}
                  />
                )}
              />
              <Route
                path="/copilot-for-power-bi-in-fabric"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Analytics',
                      productTitle: 'Microsoft Fabric',
                      demoIds: [111],
                    }}
                  />
                )}
              />
              <Route
                path="/configurable-fabric-demo"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Analytics',
                      productTitle: 'Microsoft Fabric',
                      demoIds: [110],
                    }}
                  />
                )}
              />
              <Route
                path="/microsoft-fabric-databricks-unity-catalog-dream-demo-2"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Analytics',
                      productTitle: 'Microsoft Fabric',
                      demoIds: [116],
                    }}
                  />
                )}
              />
              <Route
                path="/media"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Media',
                      openId: '16',
                      openwhich: 'industry',
                    }}
                  />
                )}
              />
              <Route
                path="/fsi"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Financial Services',
                      openwhich: 'industry',
                      openId: '14',
                    }}
                  />
                )}
              />
              <Route
                path="/database-templates"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Retail',
                      openwhich: 'industry',
                      openId: '22',
                    }}
                  />
                )}
              />
              <Route
                path="/manufacturing-snackables"
                exact
                render={() => (
                  <Megamap state={{ open: 'Manufacturing', openId: '4' }} />
                )}
              />
              <Route
                path="/retail-snackables"
                exact
                render={() => (
                  <Megamap state={{ open: 'Retail', openId: '2' }} />
                )}
              />
              <Route
                path="/retail2-snackables"
                exact
                render={() => (
                  <Megamap state={{ open: 'Retail', openId: '25' }} />
                )}
              />
              <Route
                path="/fsi-snackables"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Financial Services',
                      openId: '15',
                    }}
                  />
                )}
              />
              <Route
                path="/healthcare-snackables"
                exact
                render={() => (
                  <Megamap state={{ open: 'Healthcare', openId: '9' }} />
                )}
              />
              <Route
                path="/sql"
                exact
                render={() => <Megamap state={{ defaultActiveMenu: 'SQL' }} />}
              />
              <Route
                path="/postgresql"
                exact
                render={() => (
                  <Megamap state={{ defaultActiveMenu: 'PostgreSQL' }} />
                )}
              />{' '}
              <Route
                path="/shorts-from-sellers"
                exact
                render={() => <Megamap state={{ menu: 'seller-shorts' }} />}
              />
              <Route
                path="/retail-poc"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Retail',
                      openwhich: 'pocs',
                      openId: '1',
                    }}
                  />
                )}
              />
              <Route
                path="/manufacturing-poc"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Manufacturing',
                      openwhich: 'pocs',
                      openId: '3',
                    }}
                  />
                )}
              />
              <Route
                path="/dream-demo-shorts"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menu: 'shorts',
                    }}
                  />
                )}
              />
              <Route
                path="/provision-live-hosted-demo"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menu: 'shorts',
                      shortIds: [51],
                    }}
                  />
                )}
              />
              <Route
                path="/short-n-sweet-dream-demos"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menu: 'short-n-sweet',
                    }}
                  />
                )}
              />
              <Route
                path="/healthcare-poc"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Healthcare',
                      openwhich: 'pocs',
                      openId: '4',
                    }}
                  />
                )}
              />
              <Route
                path="/media-poc"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Media',
                      openwhich: 'pocs',
                      openId: '5',
                    }}
                  />
                )}
              />
              <Route
                path="/fsi-poc"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Financial Services',
                      openwhich: 'pocs',
                      openId: '6',
                    }}
                  />
                )}
              />
              <Route
                path="/fsi-ddib"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Financial Services',
                      openwhich: 'pocs',
                      openId: '6',
                    }}
                  />
                )}
              />
              <Route
                path="/retail-ddib"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Retail',
                      openwhich: 'pocs',
                      openId: '1',
                    }}
                  />
                )}
              />
              <Route
                path="/manufacturing-ddib"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Manufacturing',
                      openwhich: 'pocs',
                      openId: '3',
                    }}
                  />
                )}
              />
              <Route
                path="/healthcare-ddib"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Healthcare',
                      openwhich: 'pocs',
                      openId: '4',
                    }}
                  />
                )}
              />
              <Route
                path="/healthcare2-ddib"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Healthcare',
                      openwhich: 'pocs',
                      openId: '11',
                    }}
                  />
                )}
              />
              <Route
                path="/media-ddib"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Media',
                      openwhich: 'pocs',
                      openId: '5',
                    }}
                  />
                )}
              />
              <Route
                path="/publicfinance-ddib"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Public Sector',
                      openwhich: 'pocs',
                      openId: '10',
                    }}
                  />
                )}
              />
              <Route
                path="/retaildemos"
                exact
                render={() => (
                  <Megamap state={{ open: 'Retail', openwhich: 'industry' }} />
                )}
              />
              <Route
                path="/mfgdemos"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Manufacturing',
                      openwhich: 'industry',
                    }}
                  />
                )}
              />
              <Route
                path="/sustainabilitydemos"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Sustainability',
                      openwhich: 'industry',
                    }}
                  />
                )}
              />
              <Route
                path="/educationdemos"
                exact
                render={() => (
                  <Megamap
                    state={{ open: 'Education', openwhich: 'industry' }}
                  />
                )}
              />
              <Route
                path="/healthcaredemos"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Healthcare',
                      openwhich: 'industry',
                    }}
                  />
                )}
              />
              <Route
                path="/mediademos"
                exact
                render={() => (
                  <Megamap state={{ open: 'Media', openwhich: 'industry' }} />
                )}
              />
              <Route
                path="/fsidemos"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Financial Services',
                      openwhich: 'industry',
                    }}
                  />
                )}
              />
              <Route
                path="/publicdemos"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Public Sector',
                      openwhich: 'industry',
                    }}
                  />
                )}
              />
              <Route
                path="/energydemos"
                exact
                render={() => (
                  <Megamap state={{ open: 'Energy', openwhich: 'industry' }} />
                )}
              />
              <Route
                path="/datamesh"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Retail',
                      openwhich: 'industry',
                      openId: '27',
                    }}
                  />
                )}
              />
              <Route
                path="/sustainability"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Sustainability',
                      openwhich: 'industry',
                      openId: '29',
                    }}
                  />
                )}
              />
              <Route
                path="/sustainability-2"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Sustainability',
                      openwhich: 'industry',
                      openId: '65',
                    }}
                  />
                )}
              />
              <Route
                path="/sustainability-snackable"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Sustainability',
                      openwhich: 'industry',
                      openId: '30',
                    }}
                  />
                )}
              />
              {/* This is configured for product menu only */}
              <Route
                path="/aidemos"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Azure AI Services',
                      productTitle: 'AI DREAM Demo Mega Map',
                    }}
                  />
                )}
              />
              <Route
                path="/fabric-demo"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Analytics',
                      productTitle: 'Microsoft Fabric',
                      demoIds: [98],
                    }}
                  />
                )}
              />
              <Route
                path="/fabric-with-databricks-dpoc"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Retail',
                      openwhich: 'pocs',
                      openId: '14',
                    }}
                  />
                )}
              />
              <Route
                path="/fabric-azure-databricks-demo"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Analytics',
                      productTitle: 'Microsoft Fabric',
                      demoIds: [99],
                    }}
                  />
                )}
              />
              <Route
                path="/modern-analytics-with-azure-databricks-and-power-bi"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Analytics',
                      productTitle: 'Microsoft Fabric',
                      demoIds: [105],
                    }}
                  />
                )}
              />
               <Route
                path="/herodemos"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'hero-demos',
                      productTitle: 'Hero Demos',
                      demoIds:[143,144,145,146]
                    }}
                  />
                )}
              />
              <Route
                path="/l-300-innovate-with-ai-apps-agents"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'lA300',
                      productTitle: 'Microsoft Fabric',
                      demoIds: [115, 114, 134, 113],
                    }}
                  />
                )}
              />
              <Route
                path="/l-300-unify-your-data-platform"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'lB300',
                      productTitle: 'Microsoft Fabric',
                      demoIds: [129, 132, 116, 120],
                    }}
                  />
                )}
              />
              <Route
                path="/openai-consumer-goods"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Azure AI Services',
                      productTitle: 'Azure OpenAI Service',
                      demoIds: [100],
                    }}
                  />
                )}
              />
              <Route
                path="/azure-openai-fsi-demo"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Azure AI Services',
                      productTitle: 'Azure OpenAI Service',
                      demoIds: [104],
                    }}
                  />
                )}
              />
              <Route
                path="/configurable-demo"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Azure AI Services',
                      productTitle: 'Azure OpenAI Service',
                      demoIds: [97],
                    }}
                  />
                )}
              />
              <Route
                path="/midplab"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Analytics',
                      productTitle: 'Synapse Analytics / Analytics in MIDP',
                      demoIds: [49],
                    }}
                  />
                )}
              />
              <Route
                path="/sqlmigration"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Data',
                      productTitle: 'Azure SQL',
                      demoIds: [51],
                    }}
                  />
                )}
              />
              <Route
                path="/healthcare2"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Healthcare',
                      openwhich: 'industry',
                      openId: '42',
                    }}
                  />
                )}
              />
              <Route
                path="/mfg-sqlmigration"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Data',
                      productTitle: 'Azure SQL',
                      demoIds: [51],
                    }}
                  />
                )}
              />
              <Route
                path="/sustainability-ddib"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Public Sector',
                      openwhich: 'pocs',
                      openId: '8',
                    }}
                  />
                )}
              />
              <Route
                path="/fabric-dpoc"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Retail',
                      openwhich: 'pocs',
                      openId: '12',
                    }}
                  />
                )}
              />
              <Route
                path="/openai-dpoc"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Retail',
                      openwhich: 'pocs',
                      openId: '13',
                    }}
                  />
                )}
              />
              <Route
                path="/fabric-with-aml"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Analytics',
                      productTitle: 'Microsoft Fabric',
                      demoIds: [106],
                    }}
                  />
                )}
              />
              <Route
                path="/sustainability-smart-city"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Sustainability',
                      openwhich: 'industry',
                      openId: '52',
                    }}
                  />
                )}
              />
              <Route
                path="/education"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Education',
                      openId: '50',
                      openwhich: 'industry',
                    }}
                  />
                )}
              />
              <Route
                path="/midp-ddib"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Analytics',
                      productTitle: 'Synapse Analytics / Analytics in MIDP',
                      demoIds: [52],
                    }}
                  />
                )}
              />
              <Route
                path="/powerbi-differentiator"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Analytics',
                      productTitle: 'Synapse Analytics / Analytics in MIDP',
                      demoIds: [54],
                    }}
                  />
                )}
              />
              <Route
                path="/midp"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Analytics',
                      productTitle: 'Synapse Analytics / Analytics in MIDP',
                      demoIds: [48, 49, 52],
                    }}
                  />
                )}
              />
              <Route
                path="/azure-openai-service"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Azure AI Services',
                      productTitle: 'Azure OpenAI Service',
                    }}
                  />
                )}
              />
              <Route
                path="/azure-openai-demo"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Azure AI Services',
                      productTitle: 'Azure OpenAI Service',
                      demoIds: [96],
                    }}
                  />
                )}
              />
              <Route
                path="/azure-openai-retail"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Retail',
                      openwhich: 'industry',
                      openId: '43',
                    }}
                  />
                )}
              />
              <Route
                path="/azure-openai-manufacturing"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Manufacturing',
                      openwhich: 'industry',
                      openId: '44',
                    }}
                  />
                )}
              />
              <Route
                path="/manufacturing-copilot-for-power-bi"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Manufacturing',
                      openwhich: 'industry',
                      openId: '69',
                    }}
                  />
                )}
              />
              <Route
                path="/microsoft-cloud-retail"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Retail',
                      openwhich: 'industry',
                      openId: '77',
                    }}
                  />
                )}
              />
              <Route
                path="/azure-machine-learning"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Azure Machine Learning Platform',
                      productTitle: 'Azure Machine Learning',
                    }}
                  />
                )}
              />
              <Route
                path="/cognitive-search"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Azure AI Services',
                      productTitle: 'Cognitive Search',
                    }}
                  />
                )}
              />
              <Route
                path="/azure-ai-service"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Azure AI Services',
                      productTitle: 'Azure AI Services',
                    }}
                  />
                )}
              />
              <Route
                path="/bot-service"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Azure AI Services',
                      productTitle: 'Bot Service',
                    }}
                  />
                )}
              />
              <Route
                path="/document-intelligence"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Azure AI Services',
                      productTitle: 'Document Intelligence',
                    }}
                  />
                )}
              />
              <Route
                path="/ai-design-wins-dream-demo"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Data',
                      productTitle: 'Azure OpenAI Service',
                      demoIds: [115],
                    }}
                  />
                )}
              />
              <Route
                path="/AnalyticsMIDP"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Analytics',
                      productTitle: 'Synapse Analytics / Analytics in MIDP',
                      demoIds: [49],
                    }}
                  />
                )}
              />
              {/* Create short links for menu */}
              <Route
                path="/ai-design-wins"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'ai-design-wins',
                    }}
                  />
                )}
              />
              <Route
                path="/microsoft-fabric-demos"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'mf-demos',
                    }}
                  />
                )}
              />
              <Route
                path="/language"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Azure AI Services',
                      productTitle: 'Language',
                    }}
                  />
                )}
              />
              <Route
                path="/speech"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Azure AI Services',
                      productTitle: 'Speech',
                    }}
                  />
                )}
              />
              <Route
                path="/vision"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Azure AI Services',
                      productTitle: 'Vision',
                    }}
                  />
                )}
              />
              <Route
                path="/azure-openai-demos"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Azure AI Services',
                      productTitle: 'Azure OpenAI Service',
                      demoIds: [102],
                    }}
                  />
                )}
              />
              <Route
                path="/ai-design-wins-intelligent-apps-azure-cosmos-db-and-azure-openai-dream-demo"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Retail',
                      openwhich: 'industry',
                      openId: '80',
                    }}
                  />
                )}
              />
              <Route
                path="/azure-openai-dream-demo-2"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Retail',
                      openwhich: 'industry',
                      openId: '81',
                    }}
                  />
                )}
              />
              <Route
                path="/better-together-microsoft-fabric-with-azure-ai-studio-dream-demo"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Analytics',
                      productTitle: 'Microsoft Fabric',
                      demoIds: [114],
                    }}
                  />
                )}
              />
              <Route
                path="/snowflake-with-microsoft-intelligent-data-platform-dream-demo"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Analytics',
                      productTitle: 'Microsoft Fabric',
                      demoIds: [118],
                    }}
                  />
                )}
              />
              <Route
                path="/real-time-intelligence-microsoft-fabric-snackable-dream-demo"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Analytics',
                      productTitle: 'Microsoft Fabric',
                      demoIds: [120],
                    }}
                  />
                )}
              />
              <Route
                path="/microsoft-fabric-retail-industry-scenario-2"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Retail',
                      openwhich: 'industry',
                      openId: '76',
                    }}
                  />
                )}
              />
              <Route
                path="/microsoft-cloud-retail"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Retail',
                      openwhich: 'industry',
                      openId: '77',
                    }}
                  />
                )}
              />
              <Route
                path="/data-&-ai-retail2"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Retail',
                      openwhich: 'industry',
                      openId: '24',
                    }}
                  />
                )}
              />
              <Route
                path="/aoai-l100-bdm-pitch-deck-video"
                exact
                render={() => (
                  <Megamap
                    state={{
                      menuId: 'product',
                      subMenuId: 'Azure AI Services',
                      productTitle: 'Azure OpenAI Service',
                      demoIds: [55],
                    }}
                  />
                )}
              />
              <Route
                path="/microsoft-fabric-retail-industry-scenario"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Retail',
                      openwhich: 'industry',
                      openId: '46',
                    }}
                  />
                )}
              />
              <Route
                path="/fsi-scenario-dream-demo-business-analyst-snackable"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Financial Services',
                      openwhich: 'industry',
                      openId: '59',
                    }}
                  />
                )}
              />
              <Route
                path="/fsi-scenario-dream-demo-chief-customer-officer-(CCO)-snackable"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Financial Services',
                      openwhich: 'industry',
                      openId: '60',
                    }}
                  />
                )}
              />
              <Route
                path="/fsi-scenario-dream-demo-chief-financial-officer-snackable"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Financial Services',
                      openwhich: 'industry',
                      openId: '61',
                    }}
                  />
                )}
              />
              <Route
                path="/fsi-scenario-dream-demo-chief-sustainability-officer-snackable"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Financial Services',
                      openwhich: 'industry',
                      openId: '62',
                    }}
                  />
                )}
              />
              <Route
                path="/fsi-scenario-dream-demo-group-chief-risk-officer-snackable"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Financial Services',
                      openwhich: 'industry',
                      openId: '63',
                    }}
                  />
                )}
              />
              <Route
                path="/fsi-scenario-dream-demo-head-of-financial-intelligence-snackable"
                exact
                render={() => (
                  <Megamap
                    state={{
                      open: 'Financial Services',
                      openwhich: 'industry',
                      openId: '64',
                    }}
                  />
                )}
              />

              <Route
                path="/chat-view"
                exact
                render={(props) => <Megamap {...props} />}
              />

              <Route
                path="/bicep-view"
                exact
                render={(props) => <Megamap {...props} />}
              />

              
              <Route render={() => <Redirect to="/" />} />
            </Switch>
          </Layout>
        </Router>
      </div>
    )
  );
};

export default App;
