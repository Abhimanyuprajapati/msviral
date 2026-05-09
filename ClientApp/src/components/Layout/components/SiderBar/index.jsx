import { useContext, useEffect, useState, useMemo } from "react";
import styles from "./styles.module.scss";
import solutionplay from "../../../../assets/icons/solutionplay_notSelected.svg";
import solutionPlayIconActive from "../../../../assets/icons/SolutionActive.svg";
import industryIconActive from "../../../../assets/icons/industryActive.svg";
import industryIcon from "../../../../assets/icons/industry_notselected.svg";
import homeIconActive from "../../../../assets/icons/HomeActive.svg";
import homeIconInactive from "../../../../assets/icons/HomeInactive.svg";
import SVG from "react-inlinesvg";
import { setSelectedMenuItem } from "../../../../slices";
import { Menu } from "antd";
import { HistoryContext } from "../../../../context/historyContext";
import { useHistory } from "react-router-dom";
import { AuthContext } from "../../../../context/authContext";
import { useSelector, useDispatch } from "react-redux";
import whiteboardLabIcon from "../../../../assets/icons/whiteboard-lab-new.svg";
import whiteboardLabIconActive from "../../../../assets/icons/whiteboard-lab-new-active.svg";
import WhiteboardResourcesFilledOne from "../../../../assets/icons/WhiteboardResourcesFilledOne.svg";
import WhiteboardResourcesByDefault from "../../../../assets/icons/WhiteboardResourcesByDefault.svg";

// Helper function to create URL-friendly slugs
const createUrlSlug = (text) => {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
};

function getItem(label, key, icon, children, type) {
  return {
    key,
    icon,
    children,
    label,
    type,
  };
}

// This is to convert names while logging
const NAV_ITEMS = {
  home: "Home",
  "hero-demos": "Home",
  "whiteboard-resources": "Whiteboard Resources", // Added new nav item
  "solution-play": "Solution Play",
  "whiteboard-lab": "Whiteboard Lab", // Added new nav item
  "techexcel-ai-apps": "TechExcel AI Apps and Agent", // Added new sub-menu item
  "azure-demos": "Azure OpenAI DREAM Demos",
  "mf-demos": "Microsoft Fabric DREAM Demos",
  "mf-demos2": "Microsoft Fabric DREAM Demos",
  "cosmos-demos": "Apps+Cosmos DB+OpenAI",
  // 'liked-demos': 'My Favorite Demos',
  industry: "Industry",
  pocs: "DREAM PoC Accelerators",
  product: "Product Demos",
  email: "Launch Emails",
  shorts: "DREAM Demo Shorts",
  "seller-shorts": "Demo Shorts from Sellers",
  "short-n-sweet": "Short 'n' Sweet DREAM Demos",
  "contact-us": "Contact Us",
  "partner-portal": "Partner Portal",
};

export const SideBar = ({ collapsed }) => {
  const { trackNavigation } = useContext(AuthContext);
  const { loadingData, industries, productDemosByTechnology } = useSelector(
    (state) => state.demo || {}
  );
  // const { showFilters } = useSelector((state) => state.filter);
  const dispatch = useDispatch();
  const { state, setState } = useContext(HistoryContext);
  const history = useHistory();
  const { selectedMenuItem } = useSelector((state) => state.nav);

  const handleHomeRoute =() => {
    history.replace('/home');
    dispatch(setSelectedMenuItem({
      key: "map",
      keyPath: ["map", "dream-demos"],
    }));
  }

  // This is to convert names while logging
  useEffect(() => {
    if (selectedMenuItem?.keyPath?.length > 0) {
      // eslint-disable-next-line no-unsafe-optional-chaining
      const keys = [...selectedMenuItem?.keyPath];
      const updatedKeys = keys?.reverse()?.map((k) => NAV_ITEMS[k] ?? k);
      trackNavigation(updatedKeys?.join(" -> "));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedMenuItem]);

  const items = useMemo(() => {
    // console.log("loadingData:", loadingData, "industries:", industries);

    // Always show basic menu items, with industries when available
    const industrySubMenu =
      industries?.length > 0
        ? industries.map((ind) => ({
            selected: false,
            label: ind.name,
            parentId: "industry",
            id: "industry" + ind.id,
            visible: false,
          }))
        : [];

    return [
      getItem(
        "Home",
        "hero-demos",
        // <SVG src={homeIcon} />
        <SVG
          src={
            selectedMenuItem?.key === "hero-demos"
              ? homeIconActive
              : homeIconInactive
          }
          onClick={(e) => {
          e.stopPropagation();
          handleHomeRoute();
          }}
        />
      ),
      // Added new Whiteboard Resources navigation item
      getItem(
        "Whiteboard Resources",
        "whiteboard-resources",
        // <SVG src={resourcesIcon} width={20} height={20} />,
        <SVG
          src={
            selectedMenuItem?.key === "value-chain-diagram" || selectedMenuItem?.key === "benefits-dependency-network" || selectedMenuItem?.key === "horizon-strategy"
              ? WhiteboardResourcesFilledOne
              : WhiteboardResourcesByDefault
          }
          width={20} height={20}
        />,
        [
          getItem("Value Chain Diagram", "value-chain-diagram"),
          getItem("Benefits Dependency Network", "benefits-dependency-network"),
          getItem("3 Horizon Strategy", "horizon-strategy"),
        ]
      ),
      getItem(
        "Whiteboard Lab",
        "whiteboard-lab",
        <SVG
          src={
            selectedMenuItem?.keyPath &&
            selectedMenuItem?.keyPath.includes("whiteboard-lab")
              ? whiteboardLabIconActive
              : whiteboardLabIcon
          }
        />,
        [getItem("TechExcel AI Apps and Agent", "techexcel-ai-apps")]
      ),

      // getItem('DREAM Demos', 'dream-demos', <SVG src={pocIcon} />, [
      // getItem('Industry', 'industry', <SVG src={pocIcon} />,
      getItem(
        "Industry",
        "industry",
        <SVG
          src={
            // selectedMenuItem?.keyPath &&
            selectedMenuItem?.key === "retail" || selectedMenuItem?.key === "financial-services" || selectedMenuItem?.key === "healthcare" || selectedMenuItem?.key === "telecom"  &&
            selectedMenuItem?.keyPath.includes("industry")
              ? industryIconActive
              : industryIcon
          }
        />,
        // industrySubMenu?.map((industry) =>
        //   getItem(industry.label, industry.label)
        // )
         [
          getItem("Retail", "retail"),
          getItem("Financial Services", "financial-services"),
          getItem("Healthcare", "healthcare"),
          getItem("Telecom", "telecom"),
        ]
      ),
    ];
  }, [
    loadingData,
    industries,
    productDemosByTechnology,
    selectedMenuItem?.key,
    selectedMenuItem?.keyPath,
  ]);

  const rootSubmenuKeys = [
    "home",
    "hero-demos",
    "solution-play",
    "whiteboard-lab", // Added new nav item
    "whiteboard-resources", // Added new nav item
    "azure-demos",
    "mf-demos",
    "mf-demos2",
    "cosmos-demos",
    "industry",
    "product",
    "pocs",
    "email",
    "shorts",
    "seller-shorts",
    "liked-demos",
    "short-n-sweet",
    "demoLabs",
    "system",
    "dream-demos",
    "dream-demo-videos",
    "eventsKit",
  ];

  const [openKeys, setOpenKeys] = useState([]);

  const [selectedKeys, setSelectedKeys] = useState(["hero-demos"]);

  useEffect(() => {
    if (state?.openwhich && state?.open) {
      setOpenKeys([state?.openwhich]);
      setSelectedKeys([state?.open]);
    }
    if (state?.menuId && state?.productTitle) {
      setSelectedKeys([state?.productTitle]);
      setOpenKeys([state?.menuId?.trim(), state?.subMenuId?.trim()]);
    }
    if (state?.menuId && !state?.productTitle) {
      setSelectedKeys([state?.menuId]);
      setOpenKeys([state?.menuId]);
      dispatch(
        setSelectedMenuItem({
          key: state?.menuId,
          keyPath: [state?.menuId],
        })
      );
    }
    if (state?.menu) {
      setSelectedKeys([state?.menu]);
      setOpenKeys([state?.menu]);
    }
  }, [state, dispatch]);

  const onOpenChange = (keys) => {
    const latestOpenKey = keys.find((key) => openKeys.indexOf(key) === -1);
    if (latestOpenKey && rootSubmenuKeys.indexOf(latestOpenKey) === -1) {
      setOpenKeys(keys);
    } else {
      if (
        latestOpenKey === "industry" ||
        latestOpenKey === "product" ||
        latestOpenKey === "solution-play"
      )
        setOpenKeys(keys);
      else setOpenKeys(latestOpenKey ? [latestOpenKey] : []);
    }
  };
  useEffect(() => {
    if (!selectedMenuItem?.key) {
      setOpenKeys([]);
      setSelectedKeys(["hero-demos"]);
    }
  }, [selectedMenuItem]);

  // Handle URL-based navigation and sync sidebar
  useEffect(() => {
    const currentPath = history.location.pathname;

    // Map URLs to menu keys and handle sidebar state
    if (currentPath === "/home") {
      if (selectedMenuItem?.key !== "hero-demos") {
        dispatch(
          setSelectedMenuItem({ key: "hero-demos", keyPath: ["hero-demos"] })
        );
      }
      setOpenKeys([]);
    } else if (currentPath === "/solution-play") {
      if (selectedMenuItem?.key !== "solution-play") {
        dispatch(
          setSelectedMenuItem({
            key: "solution-play",
            keyPath: ["solution-play"],
          })
        );
      }
      setOpenKeys(["solution-play"]);
    } else if (currentPath.startsWith("/solution-play/")) {
      const subPath = currentPath.replace("/solution-play/", "");
      let menuKey = "solution-play";
      if (subPath === "innovate-with-ai-apps-agents") menuKey = "1A";
      else if (subPath === "unify-your-data-platform") menuKey = "2A";
      else if (subPath === "migrate-modernize-your-data-estate") menuKey = "3A";

      if (selectedMenuItem?.key !== menuKey) {
        dispatch(
          setSelectedMenuItem({
            key: menuKey,
            keyPath: [menuKey, "solution-play"],
          })
        );
      }
      setOpenKeys(["solution-play"]);
    } else if (currentPath === "/whiteboard-lab") {
      if (selectedMenuItem?.key !== "whiteboard-lab") {
        dispatch(
          setSelectedMenuItem({
            key: "whiteboard-lab",
            keyPath: ["whiteboard-lab"],
          })
        );
      }
      setOpenKeys(["whiteboard-lab"]);
    } else if (currentPath === "/whiteboard-lab/techexcel-ai-apps") {
      if (selectedMenuItem?.key !== "techexcel-ai-apps") {
        dispatch(
          setSelectedMenuItem({
            key: "techexcel-ai-apps",
            keyPath: ["techexcel-ai-apps", "whiteboard-lab"],
          })
        );
      }
      setOpenKeys(["whiteboard-lab"]);
    } else if (currentPath === "/whiteboard-resources") {
      if (selectedMenuItem?.key !== "whiteboard-resources") {
        dispatch(
          setSelectedMenuItem({
            key: "whiteboard-resources",
            keyPath: ["whiteboard-resources"],
          })
        );
      }
      setOpenKeys(["whiteboard-resources"]);
    } else if (currentPath === "/whiteboard-resources/value-chain-diagram") {
      if (selectedMenuItem?.key !== "value-chain-diagram") {
        dispatch(
          setSelectedMenuItem({
            key: "value-chain-diagram",
            keyPath: ["value-chain-diagram", "whiteboard-resources"],
          })
        );
      }
      setOpenKeys(["whiteboard-resources"]);
    } else if (currentPath === "/whiteboard-resources/benefits-dependency-network") {
      if (selectedMenuItem?.key !== "benefits-dependency-network") {
        dispatch(
          setSelectedMenuItem({
            key: "benefits-dependency-network",
            keyPath: ["benefits-dependency-network", "whiteboard-resources"],
          })
        );
      }
      setOpenKeys(["whiteboard-resources"]);
    } else if (currentPath === "/whiteboard-resources/horizon-strategy") {
      if (selectedMenuItem?.key !== "horizon-strategy") {
        dispatch(
          setSelectedMenuItem({
            key: "horizon-strategy",
            keyPath: ["horizon-strategy", "whiteboard-resources"],
          })
        );
      }
      setOpenKeys(["whiteboard-resources"]);
    } else if (currentPath === "/industry") {
      if (selectedMenuItem?.key !== "industry") {
        dispatch(
          setSelectedMenuItem({ key: "industry", keyPath: ["industry"] })
        );
      }
      setOpenKeys(["industry"]);
    } else if (currentPath.startsWith("/industry/")) {
      const industrySlug = currentPath.replace("/industry/", "");
      // Find the industry name from the slug
      const industry = industries?.find(
        (ind) => createUrlSlug(ind.name) === industrySlug
      );
      if (industry && selectedMenuItem?.key !== industry.name) {
        dispatch(
          setSelectedMenuItem({
            key: industry.name,
            keyPath: [industry.name, "industry"],
          })
        );
        setOpenKeys(["industry"]);
      }
    } else if (currentPath === "/microsoft-fabric-demos") {
      if (selectedMenuItem?.key !== "mf-demos") {
        dispatch(
          setSelectedMenuItem({ key: "mf-demos", keyPath: ["mf-demos"] })
        );
      }
    }
  }, [history.location.pathname, industries, selectedMenuItem?.key, dispatch]);

  // console.log("filteredDemos", openKeys, selectedKeys);
  return (
    <>
      {!state ? (
        <Menu
          className={`${styles.drawer} ${collapsed && styles.expandedDrawer}`}
          mode="inline"
          selectedKeys={[selectedMenuItem?.key ?? "hero-demos"]}
          openKeys={openKeys ? openKeys : "hero-demos"}
          onOpenChange={onOpenChange}
          style={{
            width: !collapsed ? 250 : 50,
            position: "absolute",
          }}
          inlineCollapsed={collapsed}
          items={items}
          triggerSubMenuAction="click"
          onClick={(i) => {
            // Handle special cases that open external links
            if (i.key === "partner-portal") {
              window.open("https://aka.ms/dreams", "_blank");
              return;
            } else if (i.key === "dai-resources") {
              window.open("https://aka.ms/dairesources", "_blank");
              return;
            } else if (i.key === "github") {
              window.open(
                "https://github.com/microsoft/Azure-Analytics-and-AI-Engagement",
                "_blank"
              );
              return;
            }

            // Handle internal navigation with proper URLs
            let targetUrl = "/map"; // default fallback

            if (i.key === "hero-demos") {
              targetUrl = "/home";
              setOpenKeys([]);
            } else if (i.key === "solution-play") {
              targetUrl = "/solution-play";
              setOpenKeys(["solution-play"]);
            } else if (i.key === "whiteboard-lab") {
              targetUrl = "/whiteboard-lab";
              setOpenKeys(["whiteboard-lab"]);
            } else if (i.key === "whiteboard-resources") {
              targetUrl = "/whiteboard-resources";
              setOpenKeys(["whiteboard-resources"]);
            } else if (i.key === "value-chain-diagram") {
              targetUrl = "/whiteboard-resources/value-chain-diagram";
              setOpenKeys(["whiteboard-resources"]);
            } else if (i.key === "benefits-dependency-network") {
              targetUrl = "/whiteboard-resources/benefits-dependency-network";
              setOpenKeys(["whiteboard-resources"]);
            } else if (i.key === "horizon-strategy") {
              targetUrl = "/whiteboard-resources/horizon-strategy";
              setOpenKeys(["whiteboard-resources"]);
            } else if (i.key === "techexcel-ai-apps") {
              targetUrl = "/whiteboard-lab/techexcel-ai-apps";
              setOpenKeys(["whiteboard-lab"]);
            } else if (i.key === "1A") {
              targetUrl = "/solution-play/innovate-with-ai-apps-agents";
              setOpenKeys(["solution-play"]);
            } else if (i.key === "2A") {
              targetUrl = "/solution-play/unify-your-data-platform";
              setOpenKeys(["solution-play"]);
            } else if (i.key === "3A") {
              targetUrl = "/solution-play/migrate-modernize-your-data-estate";
              setOpenKeys(["solution-play"]);
            } else if (i.key === "industry") {
              targetUrl = "/industry";
            } else if (i.keyPath && i.keyPath.includes("industry")) {
              // Handle industry submenu items
              const industryName = createUrlSlug(i.key);
              targetUrl = `/industry/${industryName}`;
            } else {
              // For other menu items, create URL based on key or label
              const urlSlug =
                i.key === "mf-demos"
                  ? "microsoft-fabric-demos"
                  : createUrlSlug(i.key);
              targetUrl = `/${urlSlug}`;
            }

            dispatch(setSelectedMenuItem(i));
            history.push(targetUrl);
            setState(null);
          }}
        />
      ) : (
        <Menu
          className={`${styles.drawer} ${collapsed && styles.expandedDrawer}`}
          mode="inline"
          defaultOpenKeys={[]}
          defaultSelectedKeys={["hero-demos"]}
          selectedKeys={selectedKeys}
          openKeys={openKeys}
          onOpenChange={onOpenChange}
          style={{
            width: !collapsed ? 250 : 50,
            position: "absolute",
          }}
          inlineCollapsed={collapsed}
          items={items}
          triggerSubMenuAction="click"
          onClick={(i) => {
            // Handle internal navigation with proper URLs
            let targetUrl = "/map"; // default fallback

            if (i.key === "hero-demos") {
              targetUrl = "/home";
              setOpenKeys([]);
            } else if (i.key === "solution-play") {
              targetUrl = "/solution-play";
              setOpenKeys(["solution-play"]);
            } else if (i.key === "whiteboard-lab") {
              targetUrl = "/whiteboard-lab";
              setOpenKeys(["whiteboard-lab"]);
            } else if (i.key === "whiteboard-resources") {
              targetUrl = "/whiteboard-resources";
              setOpenKeys(["whiteboard-resources"]);
            } else if (i.key === "value-chain-diagram") {
              targetUrl = "/whiteboard-resources/value-chain-diagram";
              setOpenKeys(["whiteboard-resources"]);
            } else if (i.key === "benefits-dependency-network") {
              targetUrl = "/whiteboard-resources/benefits-dependency-network";
              setOpenKeys(["whiteboard-resources"]);
            } else if (i.key === "horizon-strategy") {
              targetUrl = "/whiteboard-resources/horizon-strategy";
              setOpenKeys(["whiteboard-resources"]);
            } else if (i.key === "techexcel-ai-apps") {
              targetUrl = "/whiteboard-lab/techexcel-ai-apps";
              setOpenKeys(["whiteboard-lab"]);
            } else if (i.key === "1A") {
              targetUrl = "/solution-play/innovate-with-ai-apps-agents";
              setOpenKeys(["solution-play"]);
            } else if (i.key === "2A") {
              targetUrl = "/solution-play/unify-your-data-platform";
              setOpenKeys(["solution-play"]);
            } else if (i.key === "3A") {
              targetUrl = "/solution-play/migrate-modernize-your-data-estate";
              setOpenKeys(["solution-play"]);
            } else if (i.key === "industry") {
              targetUrl = "/industry";
            } else if (i.keyPath && i.keyPath.includes("industry")) {
              // Handle industry submenu items
              const industryName = createUrlSlug(i.key);
              targetUrl = `/industry/${industryName}`;
            } else {
              // For other menu items, create URL based on key or label
              const urlSlug =
                i.key === "mf-demos"
                  ? "microsoft-fabric-demos"
                  : createUrlSlug(i.key);
              targetUrl = `/${urlSlug}`;
            }

            dispatch(setSelectedMenuItem(i));
            history.push(targetUrl);
            setState(null);
          }}
        />
      )}
    </>
  );
};
