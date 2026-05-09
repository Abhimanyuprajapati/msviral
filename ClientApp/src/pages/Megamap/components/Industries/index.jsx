import { useState, useEffect } from 'react';

// local imports
import './Industries.scss';
import { pins } from './data/pins';
import Pins from './components/Pins';
import Filter from '../../../../assets/images/Map-Filter.png';
import Map from '../../../../assets/images/DAIM-Map.jpg';
import { useSelector } from 'react-redux';

// Import industry demo IDs from config
const {
  RETAIL_DEMO_ID,
  FINANCIAL_DEMO_ID,
  HEALTHCARE_DEMO_ID,
  TELECOM_DEMO_ID,
  SUSTAINABILITY_DEMO_ID,
  MANUFACTURING_DEMO_ID,
  PUBLIC_SECTOR_DEMO_ID,
  EDUCATION_INDUSTRY_DEMO_ID,
  MEDIA_DEMO_ID,
} = window.config;

const Industries = ({ selectedMenuItem, open, openwhich, openId }) => {
  const { industries } = useSelector((state) => state.demo);
  const [selectedIndustry, setSelectedIndustry] = useState(null);
  const [demos, setDemos] = useState(null);
  const [pocDemos, setPocDemos] = useState(null);
  let pocOrDemos = null;
  let pocOrDemoBool = 0;

  // Helper function to get filtered demos for an industry
  const getFilteredDemosForIndustry = (industryName, allDemos) => {
    const industryNameLower = industryName.toLowerCase();
    let demoIds = [];
    
    switch (industryNameLower) {
      case 'retail':
        demoIds = RETAIL_DEMO_ID;
        break;
      case 'financial services':
        demoIds = FINANCIAL_DEMO_ID;
        break;
      case 'healthcare':
        demoIds = HEALTHCARE_DEMO_ID;
        break;
      case 'telecom':
        demoIds = TELECOM_DEMO_ID;
        break;
      case 'sustainability':
        demoIds = SUSTAINABILITY_DEMO_ID;
        break;
      case 'manufacturing':
        demoIds = MANUFACTURING_DEMO_ID;
        break;
      case 'public sector':
        demoIds = PUBLIC_SECTOR_DEMO_ID;
        break;
      case 'education':
        demoIds = EDUCATION_INDUSTRY_DEMO_ID;
        break;
      case 'media':
        demoIds = MEDIA_DEMO_ID;
        break;
      default:
        // Return all demos if industry not found
        return allDemos;
    }
    
    // Filter demos to only include those with matching IDs
    const filteredDemos = allDemos.filter(demo => demoIds.includes(demo.id));
    
    // Debug logging
    // console.log(`Industry: ${industryName}, Demo IDs: ${demoIds}, Total demos: ${allDemos?.length}, Filtered demos: ${filteredDemos?.length}`);
    
    return filteredDemos;
  };

  const handleOnMouseEnter = (industryId) => {
    const industry = industries && industries.find(({ name }) => name === industryId);
    if (industry) {
      // Filter demos to only include those specified in config
      const filteredDemos = getFilteredDemosForIndustry(industryId, industry.demos);
      setDemos(filteredDemos);
      setSelectedIndustry(industryId);
      
      if (openwhich) {
        // Filter POC demos to only include those specified in config
        const filteredPocDemos = getFilteredDemosForIndustry(industryId, industry.pocs);
        setPocDemos(filteredPocDemos);
        setSelectedIndustry(industryId);
      }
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
      const industry = industries?.filter(
        (i) => i.name.toLowerCase() === selectedMenuItem.key.toLowerCase()
      )?.[0];
      
      if (industry) {
        // Filter demos to only include those specified in config
        const filteredDemos = getFilteredDemosForIndustry(selectedMenuItem.key, industry.demos);
        setDemos(filteredDemos);
        setSelectedIndustry(selectedMenuItem?.key);
      }
    } else if (
      selectedMenuItem &&
      selectedMenuItem.keyPath.slice(-1)[0] === 'pocs'
    ) {
      const industry = industries?.filter(
        (i) => i.name.toLowerCase() === selectedMenuItem.key.toLowerCase()
      )?.[0];
      
      if (industry) {
        // Filter POC demos to only include those specified in config
        const filteredPocDemos = getFilteredDemosForIndustry(selectedMenuItem.key, industry.pocs);
        setPocDemos(filteredPocDemos);
        setSelectedIndustry(selectedMenuItem?.key);
      }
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
