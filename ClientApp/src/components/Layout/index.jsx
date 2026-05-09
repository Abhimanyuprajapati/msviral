import React, { useContext, useState } from 'react';
import styles from './styles.module.scss';
import Loading from '../Loading';
import Header from './components/Header';
import { SideBar } from './components/SiderBar';
import { useSelector } from 'react-redux';
import { Button } from "@progress/kendo-react-buttons";

const Layout = ({ children }) => {
  const { loadingData, reloadSideBar } = useSelector(
    (state) => state.demo || {}
  );
  const [collapsed, setCollapsed] = useState(true);
  const { selectedMenuItem } = useSelector((state) => state.nav);

    const handleToggleSidebar = () => {
    setCollapsed((prev) => !prev);
  };

  return (
    <>
      <Header />
      <div className={styles.toolbar}>
        <Button
          fillMode="flat"
          style={{ padding: "8px 14px" }}
          onClick={handleToggleSidebar}   // ✅ Toggle sidebar on click
          className={styles.toggleBtn}
        >
          <img
            src="https://sttechexperiencesassets.blob.core.windows.net/whiteboard/aoai_2_hamburger.png"
            alt="hamburger"
          />
        </Button>
      </div>
      <div 
      // className={styles.sidebarContainer}
      className={`${styles.sidebarContainer} ${collapsed ? styles.collapsed : ''}`}
      >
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
            // marginLeft: 250,
            // width: 'calc(100vw - 250px)',
            
            // transition: 'width 0.3s cubic-bezier(0.2, 0, 0, 1) 0s',
                      marginLeft: collapsed ? 50 : 250, // ✅ Adjust margin dynamically
          width: collapsed ? 'calc(100vw - 50px)' : 'calc(100vw - 250px)', // ✅ Adjust width dynamically
          transition: 'all 0.3s ease', // ✅ Smooth animation
          }),
        }}
      >
        {children}
      </div>
    </>
  );
};

export default Layout;
