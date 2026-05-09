import React, { useContext, useState } from 'react';
import styles from './styles.module.scss';
import Loading from '../Loading';
import Header from './components/Header';
import { SideBar } from './components/SiderBar';
import { useSelector } from 'react-redux';

const Layout = ({ children }) => {
  const { loadingData, reloadSideBar } = useSelector(
    (state) => state.demo || {}
  );
  const [collapsed, setCollapsed] = useState(true);
  const { selectedMenuItem } = useSelector((state) => state.nav);

  return (
    <>
      <Header />
      <div className={styles.sidebarContainer}>
        <SideBar
          key={reloadSideBar}
          collapsed={collapsed}
          setCollapsed={setCollapsed}
        />
      </div>
      {loadingData && <Loading />}
      <div
        className={styles.container}
        style={{
          ...(['industry', 'pocs'].includes(
            selectedMenuItem?.keyPath?.slice(-1)?.[0]
          ) && {
            backgroundColor: 'unset',
          }),
          ...(!collapsed && {
            marginLeft: 250,
            width: 'calc(100vw - 250px)',
            // transition: 'width 0.3s cubic-bezier(0.2, 0, 0, 1) 0s',
          }),
        }}
      >
        {children}
      </div>
    </>
  );
};

export default Layout;
