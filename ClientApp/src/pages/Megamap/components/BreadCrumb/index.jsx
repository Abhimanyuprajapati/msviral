import styles from './styles.module.scss';
import React, { useState, useEffect } from 'react';
import SVG from 'react-inlinesvg';
import BackIcon from '../../../../assets/icons/back-icon.svg';
import { useDispatch, useSelector } from 'react-redux';
import {
  setSelectedShortsDemo,
  setFilteredDemos,
  setFilteredShorts,
  setReloadSideBar,
  setSearchTerm,
  setSelectedTags,
  setSelectedMenuItem,
  setTechnologies,
  setDemoType,
  setIndustries,
  setShowFilters,
  setSelectedIndustries,
} from '../../../../slices';

export const BreadCrumb = () => {
  const { selectedMenuItem } = useSelector((state) => state.nav || {});
  const { showFilters, selectedIndustries, demoType, technologies } =
    useSelector((state) => state.filter);
  const { selectedShortsDemo, filteredDemos, filteredShorts, searchTerm } =
    useSelector((state) => state.demo || {});
  const dispatch = useDispatch();

  return (
    <>
      {selectedMenuItem?.keyPath?.slice(-1)?.[0] === 'shorts' && (
        <div className={styles['bread-crumb']}>
          <div
            onClick={() => {
              if (filteredShorts) {
                dispatch(setFilteredShorts(null));
                dispatch(setSearchTerm(''));
              } else if (selectedShortsDemo) {
                dispatch(setSelectedShortsDemo(null));
              } else {
                dispatch(setSelectedMenuItem(null));
                dispatch(setReloadSideBar((old) => old + 1));
              }
            }}
            className={styles.homeIcon}
          >
            <SVG src={BackIcon} />
          </div>
          <div>
            <span
              className={selectedMenuItem && styles['active-bread-crumb']}
              onClick={() => {
                dispatch(setSelectedMenuItem(null));
                dispatch(setReloadSideBar((old) => old + 1));
              }}
            >
              {'Home'}
            </span>
            {' / '}
            <span
              className={selectedShortsDemo && styles['active-bread-crumb']}
              onClick={() => dispatch(setSelectedShortsDemo(null))}
              style={{ fontWeight: !selectedShortsDemo && 'bold' }}
            >
              {'DREAM Demo Shorts'}
            </span>
            {selectedShortsDemo !== null && (
              <>
                {' / '}
                <strong>
                  {selectedShortsDemo?.demo} - {selectedShortsDemo?.name}
                </strong>
              </>
            )}
          </div>
        </div>
      )}

      {selectedMenuItem?.keyPath?.[0] === 'industry' && (
        <div className={styles['bread-crumb']}>
          <div
            onClick={() => dispatch(setSelectedMenuItem(null))}
            className={styles.homeIcon}
          >
            <SVG src={BackIcon} />
          </div>
          <div>
            <span
              className={selectedMenuItem && styles['active-bread-crumb']}
              onClick={() => dispatch(setSelectedMenuItem(null))}
            >
              {'Home'}
            </span>
            {' / '}
            <span>Industry</span>
            <span>
              {' / '}
              <strong>{selectedMenuItem?.keyPath?.[0]}</strong>
            </span>
          </div>
        </div>
      )}

      {selectedMenuItem?.keyPath?.slice(-1)?.[0] === 'pocs' && (
        <div className={styles['bread-crumb']}>
          <div
            onClick={() => dispatch(setSelectedMenuItem(null))}
            className={styles.homeIcon}
          >
            <SVG src={BackIcon} />
          </div>
          <div>
            <span
              className={selectedMenuItem && styles['active-bread-crumb']}
              onClick={() => dispatch(setSelectedMenuItem(null))}
            >
              {'Home'}
            </span>
            {' / '}
            <span>DREAM POC Accelerators</span>
            <span>
              {' / '}
              <strong>{selectedMenuItem?.keyPath?.[0]}</strong>
            </span>
          </div>
        </div>
      )}

      {selectedMenuItem?.keyPath?.[0] === 'product' && (
        <div className={styles['bread-crumb']}>
          <div
            onClick={() => {
              dispatch(setSelectedMenuItem(null));
              dispatch(setReloadSideBar((old) => old + 1));
            }}
            className={styles.homeIcon}
          >
            <SVG src={BackIcon} />
          </div>
          <div>
            <span
              className={selectedMenuItem && styles['active-bread-crumb']}
              onClick={() => {
                dispatch(setSelectedMenuItem(null));
                dispatch(setReloadSideBar((old) => old + 1));
              }}
            >
              {'Home'}
            </span>
            {' / '}
            Product Demos
            {' / ' + selectedMenuItem?.keyPath?.[1]}
            <span>
              {' / '}
              <strong>{selectedMenuItem?.keyPath?.[0]}</strong>
            </span>
          </div>
        </div>
      )}

      {!selectedMenuItem && (
        <div className={styles['bread-crumb']}>
          {(searchTerm || filteredDemos?.length > 0) && (
            <div
              onClick={() => {
                dispatch(setSelectedMenuItem(null));
                dispatch(setShowFilters(false));
                dispatch(setSelectedTags([]));
                dispatch(setFilteredDemos(null));
                searchTerm && dispatch(setSearchTerm(''));
                dispatch(setTechnologies([]));
                dispatch(setDemoType([]));
                dispatch(setIndustries([]));
                dispatch(setSelectedIndustries([]));
              }}
              className={styles.homeIcon}
            >
              <SVG src={BackIcon} />
            </div>
          )}

          <strong>Home</strong>

          {!showFilters && selectedIndustries?.length > 0 && (
            <>
              <div>/</div>
              <strong className={styles.breadCrumbFilter}>
                {selectedIndustries?.map((s) => s.label).join(', ')}
              </strong>
            </>
          )}
          {showFilters &&
            (selectedIndustries?.length > 0 ||
              demoType?.length > 0 ||
              technologies?.length > 0) && (
              <>
                <div>/</div>
                <strong className={styles.breadCrumbFilter}>
                  {[
                    ...(selectedIndustries.map((s) => s.label) ?? []),
                    ...(demoType ?? []),
                    ...(technologies ?? []),
                  ]?.join(', ')}
                </strong>
              </>
            )}
        </div>
      )}

      {selectedMenuItem?.keyPath?.[0] === 'email' && (
        <div className={styles['bread-crumb']}>
          <div
            onClick={() => {
              dispatch(setSelectedMenuItem(null));
              dispatch(setReloadSideBar((old) => old + 1));
            }}
            className={styles.homeIcon}
          >
            <SVG src={BackIcon} />
          </div>
          <div>
            <span
              className={selectedMenuItem && styles['active-bread-crumb']}
              onClick={() => {
                dispatch(setSelectedMenuItem(null));
                dispatch(setReloadSideBar((old) => old + 1));
              }}
            >
              {'Home'}
            </span>
            {' / '}
            <strong>Launch Emails</strong>
          </div>
        </div>
      )}
      {selectedMenuItem?.keyPath?.[0] === 'azure-demos' && (
        <div className={styles['bread-crumb']}>
          <div
            onClick={() => {
              dispatch(setSelectedMenuItem(null));
              dispatch(setReloadSideBar((old) => old + 1));
            }}
            className={styles.homeIcon}
          >
            <SVG src={BackIcon} />
          </div>
          <div>
            <span
              className={selectedMenuItem && styles['active-bread-crumb']}
              onClick={() => {
                dispatch(setSelectedMenuItem(null));
                dispatch(setReloadSideBar((old) => old + 1));
              }}
            >
              {'Home'}
            </span>
            {' / '}
            <strong>Azure OpenAI DREAM Demos</strong>
          </div>
        </div>
      )}
      {selectedMenuItem?.keyPath?.[0] === 'ai-design-wins' && (
        <div className={styles['bread-crumb']}>
          <div
            onClick={() => {
              dispatch(setSelectedMenuItem(null));
              dispatch(setReloadSideBar((old) => old + 1));
            }}
            className={styles.homeIcon}
          >
            <SVG src={BackIcon} />
          </div>
          <div>
            <span
              className={selectedMenuItem && styles['active-bread-crumb']}
              onClick={() => {
                dispatch(setSelectedMenuItem(null));
                dispatch(setReloadSideBar((old) => old + 1));
              }}
            >
              {'Home'}
            </span>
            {' / '}
            <strong>AI Design Wins</strong>
          </div>
        </div>
      )}
      {selectedMenuItem?.keyPath?.[0] === 'cosmos-demos' && (
        <div className={styles['bread-crumb']}>
          <div
            onClick={() => {
              dispatch(setSelectedMenuItem(null));
              dispatch(setReloadSideBar((old) => old + 1));
            }}
            className={styles.homeIcon}
          >
            <SVG src={BackIcon} />
          </div>
          <div>
            <span
              className={selectedMenuItem && styles['active-bread-crumb']}
              onClick={() => {
                dispatch(setSelectedMenuItem(null));
                dispatch(setReloadSideBar((old) => old + 1));
              }}
            >
              {'Home'}
            </span>
            {' / '}
            <strong>Apps Cosmos DB OpenAI</strong>
          </div>
        </div>
      )}
      {selectedMenuItem?.keyPath?.[0] === 'mf-demos' && (
        <div className={styles['bread-crumb']}>
          <div
            onClick={() => {
              dispatch(setSelectedMenuItem(null));
              dispatch(setReloadSideBar((old) => old + 1));
            }}
            className={styles.homeIcon}
          >
            <SVG src={BackIcon} />
          </div>
          <div>
            <span
              className={selectedMenuItem && styles['active-bread-crumb']}
              onClick={() => {
                dispatch(setSelectedMenuItem(null));
                dispatch(setReloadSideBar((old) => old + 1));
              }}
            >
              {'Home'}
            </span>
            {' / '}
            <strong>Microsoft Fabric DREAM Demos</strong>
          </div>
        </div>
      )}
      {selectedMenuItem?.keyPath?.[0] === 'seller-shorts' && (
        <div className={styles['bread-crumb']}>
          <div
            onClick={() => {
              dispatch(setSelectedMenuItem(null));
              dispatch(setReloadSideBar((old) => old + 1));
            }}
            className={styles.homeIcon}
          >
            <SVG src={BackIcon} />
          </div>
          <div>
            <span
              className={selectedMenuItem && styles['active-bread-crumb']}
              onClick={() => {
                dispatch(setSelectedMenuItem(null));
                dispatch(setReloadSideBar((old) => old + 1));
              }}
            >
              {'Home'}
            </span>
            {' / '}
            <strong>Demos Shorts from Seller</strong>
          </div>
        </div>
      )}
      {selectedMenuItem?.keyPath?.[0] === 'contact-us' && (
        <div className={styles['bread-crumb']}>
          <div
            onClick={() => {
              dispatch(setSelectedMenuItem(null));
              dispatch(setReloadSideBar((old) => old + 1));
            }}
            className={styles.homeIcon}
          >
            <SVG src={BackIcon} />
          </div>
          <div>
            <span
              className={selectedMenuItem && styles['active-bread-crumb']}
              onClick={() => {
                dispatch(setSelectedMenuItem(null));
                dispatch(setReloadSideBar((old) => old + 1));
              }}
            >
              {'Home'}
            </span>
            {' / '}
            <strong>Contact Us</strong>
          </div>
        </div>
      )}

      {selectedMenuItem?.keyPath?.[0] === 'training' && (
        <div className={styles['bread-crumb']}>
          <div
            onClick={() => {
              dispatch(setSelectedMenuItem(null));
              dispatch(setReloadSideBar((old) => old + 1));
            }}
            className={styles.homeIcon}
          >
            <SVG src={BackIcon} />
          </div>
          <div>
            <span
              className={selectedMenuItem && styles['active-bread-crumb']}
              onClick={() => {
                dispatch(setSelectedMenuItem(null));
                dispatch(setReloadSideBar((old) => old + 1));
              }}
            >
              {'Home'}
            </span>
            {' / '}
            <strong>DREAM Demos Training</strong>
          </div>
        </div>
      )}

      {selectedMenuItem?.keyPath?.[0] === 'short-n-sweet' && (
        <div className={styles['bread-crumb']}>
          <div
            onClick={() => {
              dispatch(setSelectedMenuItem(null));
              dispatch(setReloadSideBar((old) => old + 1));
            }}
            className={styles.homeIcon}
          >
            <SVG src={BackIcon} />
          </div>
          <div>
            <span
              className={selectedMenuItem && styles['active-bread-crumb']}
              onClick={() => {
                dispatch(setSelectedMenuItem(null));
                dispatch(setReloadSideBar((old) => old + 1));
              }}
            >
              {'Home'}
            </span>
            {' / '}
            <strong>Click-by-Click DREAM Demos</strong>
          </div>
        </div>
      )}

      {selectedMenuItem?.keyPath?.[0] === 'demoLabs' && (
        <div className={styles['bread-crumb']}>
          <div
            onClick={() => {
              dispatch(setSelectedMenuItem(null));
              dispatch(setReloadSideBar((old) => old + 1));
            }}
            className={styles.homeIcon}
          >
            <SVG src={BackIcon} />
          </div>
          <div>
            <span
              className={selectedMenuItem && styles['active-bread-crumb']}
              onClick={() => {
                dispatch(setSelectedMenuItem(null));
                dispatch(setReloadSideBar((old) => old + 1));
              }}
            >
              {'Home'}
            </span>
            {' / '}
            <strong>DREAM Lab</strong>
          </div>
        </div>
      )}
      {/* Added new breadcrumb for Whiteboard Lab */}
      {selectedMenuItem?.keyPath?.[0] === 'whiteboard-lab' && (
        <div className={styles['bread-crumb']}>
          <div
            onClick={() => {
              dispatch(setSelectedMenuItem(null));
              dispatch(setReloadSideBar((old) => old + 1));
            }}
            className={styles.homeIcon}
          >
            <SVG src={BackIcon} />
          </div>
          <div>
            <span
              className={selectedMenuItem && styles['active-bread-crumb']}
              onClick={() => {
                dispatch(setSelectedMenuItem(null));
                dispatch(setReloadSideBar((old) => old + 1));
              }}
            >
              {'Home'}
            </span>
            {' / '}
            <strong>Whiteboard Lab</strong>
          </div>
        </div>
      )}
      {/* Added new breadcrumb for TechExcel AI Apps and Agent */}
      {selectedMenuItem?.keyPath?.[0] === 'techexcel-ai-apps' && (
        <div className={styles['bread-crumb']}>
          <div
            onClick={() => {
              dispatch(setSelectedMenuItem(null));
              dispatch(setReloadSideBar((old) => old + 1));
            }}
            className={styles.homeIcon}
          >
            <SVG src={BackIcon} />
          </div>
          <div>
            <span
              className={selectedMenuItem && styles['active-bread-crumb']}
              onClick={() => {
                dispatch(setSelectedMenuItem(null));
                dispatch(setReloadSideBar((old) => old + 1));
              }}
            >
              {'Home'}
            </span>
            {' / '}
            <span>Whiteboard Lab</span>
            {' / '}
            <strong>TechExcel AI Apps and Agent</strong>
          </div>
        </div>
      )}
    </>
  );
};
