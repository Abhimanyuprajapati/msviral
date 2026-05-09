import React, { useState, useContext, useEffect, useRef } from "react";
import { DemosContext } from "../../../../context/demosContext";
import Logo from "../../../../assets/images/favicon.ico";
import SVG from "react-inlinesvg";
import SearchIcon from "../../../../assets/search-icon.svg";
import ClearIcon from "../../../../assets/clear-icon.svg";
import {
  AppBar,
  AppBarSection,
  AppBarSpacer,
} from "@progress/kendo-react-layout";
import styles from "./styles.module.scss";
import { useDebounce } from "../../../../hooks/useDebounce";
import { Checkbox, Input } from "@progress/kendo-react-inputs";
import { Button } from "@progress/kendo-react-buttons";
import { Popover } from "@progress/kendo-react-tooltip";
import { useDispatch, useSelector } from "react-redux";
import {
  setFilteredDemos,
  setFilteredShorts,
  setSearchTerm,
  setSelectedTags,
  setSelectedMenuItem,
  setDisplaySubmenu,
  setDefaultActive,
} from "../../../../slices";
import { HistoryContext } from "../../../../context/historyContext";

const Header = () => {
  const { searchShorts, searchDemos, getFavoriteDemos, getTaggedDemos } =
    useContext(DemosContext);
  const dispatch = useDispatch();
  const { loadingData, searchTerm, tags, selectedTags } = useSelector(
    (state) => state.demo || {}
  );
  const { setState } = useContext(HistoryContext);
  const [isPopupVisible, setPopupVisible] = useState(false);
  const { selectedMenuItem } = useSelector((state) => state.nav);

  const [text, setText] = useState("");
  const [popupSearchText, setPopupSearchText] = useState("");
  let debouncedValue = useDebounce(text, 500);
  const anchor = useRef();

  const togglePopup = () => {
    setPopupVisible(!isPopupVisible);
  };

  const filterPopupTags = (tag) => {
    return tag.title.toLowerCase().includes(popupSearchText.toLowerCase());
  };

  // useEffect(() => {
  //   if (!loadingData) getFavoriteDemos();
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [loadingData]);

  useEffect(() => {
    if (!debouncedValue) {
      dispatch(setSearchTerm(""));
      dispatch(setFilteredDemos(null));
      dispatch(setFilteredShorts(null));
    } else {
      if (selectedMenuItem?.keyPath?.slice(-1)?.[0] === "shorts") {
        dispatch(setSearchTerm(text.trim()));
        searchShorts(debouncedValue.trim().toLowerCase());
      } else {
        dispatch(setSearchTerm(text.trim()));
        searchDemos(debouncedValue.trim().toLowerCase());
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedValue]);

  useEffect(() => {
    if (!searchTerm) {
      setText("");
    }
  }, [searchTerm]);

  // useEffect(() => {
  //   if (selectedTags?.length) dispatch(setFilteredDemos(getTaggedDemos()));
  //   else dispatch(setFilteredDemos(null));
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [selectedTags]);

  useEffect(() => {
    dispatch(setSearchTerm(""));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedMenuItem]);

  const helpButtonClick = () => {
    setState({ open: "contact-us", openwhich: "contact-us" });
    dispatch(
      setSelectedMenuItem({ key: "contact-us", keyPath: ["contact-us"] })
    );
  };

  return (
    <>
      <AppBar className={styles.appBar}>
        <AppBarSection>
          <div className={styles.logo}>
        
            <img
              style={{
                height: "32px",
                marginTop: "4px",
                marginLeft: "8px",
                width: "auto",
              }}
              src="https://sttechexperiencesassets.blob.core.windows.net/techexperience/dream-exp-logo.png"
              alt="Company logo"
            />
          </div>
        </AppBarSection>

        <AppBarSpacer />
        {/* <Button
          ref={anchor}
          className={styles.multiSelectButton}
          onClick={togglePopup}
        >
          Filter by Technology
        </Button> */}
        {/* <Popover
          show={isPopupVisible}
          anchor={anchor.current && anchor.current.element}
          position={'bottom'}
          title="Select Technologies"
        >
          <div className={styles.popupContainer}>
            <div className={styles.popupHeader}>
              <div>
                <Input
                  type="text"
                  className={styles.popupSearch}
                  placeholder="Search tags..."
                  value={popupSearchText}
                  onChange={(e) => setPopupSearchText(e.target.value)}
                />
                {popupSearchText && (
                  <div
                    className={styles.clearIcon}
                    onClick={() => setPopupSearchText('')}
                  >
                    <span className="k-icon k-font-icon k-i-close" />
                  </div>
                )}
              </div>
              <Button
                className={styles.applyFilterButton}
                onClick={() => dispatch(setSelectedTags([]))}
              >
                Clear Filters
              </Button>
            </div>
            <div className={styles.tagButtonsContainer}>
              {tags?.filter(filterPopupTags).map((tag) => (
                <React.Fragment key={tag.id}>
                  <Checkbox
                    checked={selectedTags.includes(tag)}
                    label={tag.title}
                    onClick={() => {
                      const isSelected = selectedTags.includes(tag);
                      if (isSelected) {
                        dispatch(
                          setSelectedTags(
                            selectedTags?.filter((t) => t !== tag)
                          )
                        );
                      } else {
                        dispatch(setSelectedTags([...selectedTags, tag]));
                      }
                    }}
                  />
                </React.Fragment>
              ))}
            </div>
          </div>
        </Popover> */}
        {/* <div className={styles.help} onClick={helpButtonClick}>
          <img
            src="https://samegamapassets.blob.core.windows.net/megamap/help_icon.png"
            alt="help"
          ></img>
          <p className={styles.helpText}>Help</p>
        </div> */}
        {/* <div className={styles.searchContainerTop}>
          <div className={styles.searchIconContainer}>
            <input
              className={styles.search}
              type="text"
              placeholder="Search demo..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            {!searchTerm ? (
              <div className={styles.searchIcon}>
                <SVG src={SearchIcon} className={styles.svgSearchIcon} />
              </div>
            ) : (
              <div
                onClick={() => {
                  if (searchTerm) {
                    dispatch(setSearchTerm(""));
                    dispatch(setFilteredDemos(null));
                    dispatch(setFilteredShorts(null));
                  }
                }}
                className={styles.searchIcon}
              >
                <SVG
                  src={ClearIcon}
                  style={{
                    width: 18,
                    height: 18,
                  }}
                />
              </div>
            )}
          </div>
        </div> */}
      </AppBar>
    </>
  );
};

export default Header;
