import React from 'react';
import SVG from 'react-inlinesvg';

// local imports
import imageMap from '../../assets/images/DAIM-Map.jpg';
// import tvBg from '../../assets/images/megamap_tv_bg.png';
import msLogo from '../../assets/Microsoft-Logo.svg';
import './MapBackground.scss';

const MapBackground = ({ selectedMenuItem }) => {
  return (
    <div
      className="map"
      style={{
        backgroundColor:
          selectedMenuItem === 'email'
            ? '#f6f6f6'
            : !['pocs', 'industry'].includes(selectedMenuItem)
            ? '#DFECF5'
            : 'unset',
      }}
    >
      <div
        className="map-bottom-bg"
        style={{
          backgroundColor:
            selectedMenuItem === 'email'
              ? '#f6f6f6'
              : !['pocs', 'industry'].includes(selectedMenuItem)
              ? '#DFECF5'
              : 'unset',
        }}
      ></div>
      <div className="map-container">
        {['industry', 'pocs'].includes(selectedMenuItem) && (
          <img
            src={imageMap}
            alt="IoT demos map"
            style={{
              height: selectedMenuItem === 'tv' ? '100%' : 'unset',
              // padding: 12,
            }}
          />
        )}
      </div>
      <SVG src={msLogo} className="ms-logo" />
    </div>
  );
};

export default MapBackground;
