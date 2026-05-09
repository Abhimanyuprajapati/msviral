import React, { createContext, useState } from 'react';
import {
    setSelectedMenuItem,
    setDisplaySubmenu,
    setDefaultActive,
    
  } from '../slices';
  import { useDispatch, useSelector } from 'react-redux';


    const NavContextProvider = ({ children }) => {
      const {
        selectedMenuItem,
        displaySubmenu,
        defaultActive,
      } = useSelector((state) => state.demo||{});
  return (
    <NavContext.Provider>
      {children}
    </NavContext.Provider>
  );
};

export default NavContextProvider;
export const NavContext = createContext();
