import ReactDOM from 'react-dom/client';
import '@progress/kendo-theme-default/dist/all.css';
import './styles/react-data-grid.scss';
import './styles/normalize.css';
import './styles/fonts.scss';
import './styles/global.scss';
import App from './App.jsx';
import { MsalProvider } from '@azure/msal-react';
import { msalConfig } from './msalConfig';
import { PublicClientApplication } from '@azure/msal-browser';
import { store } from './store';
import { Provider } from 'react-redux';
import DemosContextProvider from './context/demosContext.jsx';
import AuthContextProvider from './context/authContext.jsx';
import HistoryContextProvider from './context/historyContext.jsx';

const pca = new PublicClientApplication(msalConfig);

ReactDOM.createRoot(document.getElementById('root')).render(
  // <React.StrictMode>
  <MsalProvider instance={pca}>
    <Provider store={store}>
      <DemosContextProvider>
        <AuthContextProvider>
          <HistoryContextProvider>
            <App />
          </HistoryContextProvider>
        </AuthContextProvider>
      </DemosContextProvider>
    </Provider>
  </MsalProvider>
  // </React.StrictMode>
);
