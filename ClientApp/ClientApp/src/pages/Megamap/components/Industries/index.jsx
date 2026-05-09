import React, { useState, useEffect } from 'react';

// local imports
import './Industries.scss';
import { pins } from './data/pins';
import Pins from './components/Pins';
import Filter from '../../../../assets/images/Map-Filter.png';
import Map from '../../../../assets/images/DAIM-Map.jpg';
import { useSelector } from 'react-redux';

const Industries = ({ selectedMenuItem, open, openwhich, openId }) => {
  const { industries } = useSelector((state) => state.demo);
  const [selectedIndustry, setSelectedIndustry] = useState(null);
  const [demos, setDemos] = useState(null);
  const [pocDemos, setPocDemos] = useState(null);
  let pocOrDemos = null;
  let pocOrDemoBool = 0;

  const handleOnMouseEnter = (industryId) => {
    const demos =
      industries && industries.find(({ name }) => name === industryId).demos;
    setDemos(demos);
    setSelectedIndustry(industryId);
    if (openwhich) {
      const demos =
        industries && industries.find(({ name }) => name === industryId).pocs;
      setPocDemos(demos);
      setSelectedIndustry(industryId);
    }
  };

  const handleOnMouseLeave = () => {
    if (
      !selectedMenuItem ||
      selectedMenuItem.keyPath.slice(-1)[0] === 'system'
    ) {
      setDemos(null);
      setSelectedIndustry(null);
      setPocDemos(null);
    }
  };

  useEffect(() => {
    if (
      selectedMenuItem &&
      selectedMenuItem.keyPath.slice(-1)[0] === 'industry'
    ) {
      setDemos(
        industries?.filter(
          (i) => i.name.toLowerCase() === selectedMenuItem.key.toLowerCase()
        )?.[0]?.demos
      );
      setSelectedIndustry(selectedMenuItem?.key);
    } else if (
      selectedMenuItem &&
      selectedMenuItem.keyPath.slice(-1)[0] === 'pocs'
    ) {
      setPocDemos(
        industries?.filter(
          (i) => i.name.toLowerCase() === selectedMenuItem.key.toLowerCase()
        )?.[0]?.pocs
      );
      setSelectedIndustry(selectedMenuItem?.key);
    }
  }, [selectedMenuItem, industries]);

  if (
    selectedMenuItem &&
    selectedMenuItem.keyPath.slice(-1)[0] === 'industry'
  ) {
    pocOrDemos = demos;
    pocOrDemoBool = 0;
  } else if (
    selectedMenuItem &&
    selectedMenuItem.keyPath.slice(-1)[0] === 'pocs'
  ) {
    pocOrDemos = pocDemos;
    pocOrDemoBool = 1;
  } else {
    if (openwhich) {
      if (openwhich === 'pocs') {
        pocOrDemoBool = 1;
        pocOrDemos = pocDemos;
      } else if (openwhich === 'demos') {
        pocOrDemos = demos;
        pocOrDemoBool = 0;
      }
    } else {
      pocOrDemos = demos;
    }
  }

  return (
    <div className="industries-wrapper">
      <div className="map-wrapper">
        <img src={Map} alt="map" />
      </div>
      <div className="industries">
        <div className="industries-bottom-bg" />
        {selectedIndustry && (
          <div
            className="map-wrapper map-wrapper-inside"
            style={{ top: 0, zIndex: 1 }}
          >
            <img
              src={pins.find((p) => p.id === selectedIndustry).mapOverlay}
              alt="demo"
            />
          </div>
        )}
        <div className="industries-container">
          <img
            className="filter-overlay"
            style={{ opacity: selectedIndustry ? 1 : 0 }}
            src={Filter}
            alt="filter"
            onClick={handleOnMouseLeave}
          />

          {(selectedMenuItem || open) && (
            <Pins
              pocOrDemo={pocOrDemoBool}
              open={open}
              openId={openId}
              pins={pins}
              demos={pocOrDemos}
              handleOnMouseEnter={handleOnMouseEnter}
              handleOnMouseLeave={handleOnMouseLeave}
              selectedPin={selectedIndustry}
              showOnlySelected={!!selectedMenuItem && !!selectedIndustry}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Industries;
