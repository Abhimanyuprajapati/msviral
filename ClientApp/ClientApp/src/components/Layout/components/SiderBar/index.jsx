import { useContext, useEffect, useState, useMemo } from 'react';
import styles from './styles.module.scss';
import industryIcon from '../../../../assets/icons/industry.svg';
import pocIcon from '../../../../assets/icons/poc.svg';
import opneAIIcon from '../../../../assets/icons/azure-openai-icon.svg';
import fabricIcon from '../../../../assets/icons/fabric-icon.svg';
import shortNSweetIcon from '../../../../assets/icons/short-n-sweet.svg';
import productDemoIcon from '../../../../assets/icons/product_demos.svg';
import shortsIcon from '../../../../assets/icons/shorts.svg';
import emailIcon from '../../../../assets/icons/emails.svg';
import cosmosIcon from '../../../../assets/icons/cosmos-icon.svg';
import homeIcon from '../../../../assets/icons/home.svg';
import ContactUsIcon from '../../../../assets/icons/contact-us.svg';
import EventKit from '../../../../assets/icons/event-kit.svg';
import tvIcon from '../../../../assets/icons/tv.svg';
import supportIcon from '../../../../assets/icons/support-icon.svg';
import SVG from 'react-inlinesvg';
import {
  parseIndustries,
  parsePoc,
  parseProductDemos,
} from '../../../../util/menu';
import { setSelectedMenuItem, setShowFilters } from '../../../../slices';
import { Menu, Tooltip } from 'antd';
import { HistoryContext } from '../../../../context/historyContext';
import { useHistory, useLocation } from 'react-router-dom';
import { AuthContext } from '../../../../context/authContext';
import { useSelector, useDispatch } from 'react-redux';
import { FilterIcon } from '../../../../assets/icons/FilterIcon';
import { DoubleRightIcon } from '../../../../assets/icons/DoubleRightIcon';
import { Button } from '@progress/kendo-react-buttons';
import { Filters } from '../../../Filters';
import { FilterByIndustry } from '../../../Filters/components/FilterByIndustry';
import AIDesignIcon from '../../../../assets/icons/ai_design_icon.svg';
// Import resources icon
import resourcesIcon from '../../../../assets/icons/resources-icon.svg';
import chevronLeftIcon from '../../../../assets/icons/chevron_left.svg';
import chevronRightIcon from '../../../../assets/icons/chevron_right.svg';
import menuIcon from '../../../../assets/icons/menu.svg';

// Use existing icons as fallbacks for active/inactive states
const homeIconActive = homeIcon;
const homeIconInactive = homeIcon;
const solutionPlayIconActive = pocIcon;
const solutionplay = pocIcon;
const industryIconActive = industryIcon;
// For whiteboard resources, use resources icon
const WhiteboardResourcesFilledOne = resourcesIcon;
const WhiteboardResourcesByDefault = resourcesIcon;

// Icons for agent pages
const whiteboardAgentIcon = resourcesIcon; // Resources icon for whiteboard/architecture
const virtualProctorIcon = supportIcon; // Support icon for virtual proctor
const caipTvIcon = tvIcon; // TV icon for CAIP TV
const pocAgentIcon = pocIcon; // POC icon for POC agent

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
  "landing-page": "Landing Page",
  "hero-demos": "All Demos",
  "architecture-landing-page": "Architecture Landing Page",
  "azure-hero-demos": "Azure Hero Demos and DREAM Demos",
  "technical-whiteboards": "Technical Whiteboards",
  "dream-poc-accelerators": "PoC Accelerators and Gold Standard Accelerators",
  "dream-hands-on-labs": "Hands-on Labs and Workshops",
  "technical-events": "Technical Events",
  "caip-tv": "Caip TV",
  "whiteboard-agent": "Whiteboard Agent",
  "virtual-proctor-agent": "Virtual Proctor Agent",
  "caip-tv-agent": "CAIP TV Agent",
  "poc-agent": "POC Agent",
  "whiteboard-resources": "Whiteboard Resources", // Added new nav item
  "solution-play": "Solution Play",
  "file-manager-test": "File Manager Test", // Test menu for File Manager
  // "whiteboard-lab": "Whiteboard Lab", // Added new nav item
  "techexcel-ai-apps": "TechExcel AI Apps and Agent", // Added new sub-menu item
  "azure-demos": "Azure OpenAI DREAM Demos",
  "mf-demos": "Microsoft Fabric DREAM Demos",
  "mf-demos2": "Microsoft Fabric DREAM Demos",
  "cosmos-demos": "Apps+Cosmos DB+OpenAI",
  // 'liked-demos': 'My Favorite Demos',
  industry: 'Industry',
  pocs: 'PoC Accelerators and Gold Standard Accelerators',
  product: 'Product Demos',
  email: 'Launch Emails',
  shorts: 'DREAM Demo Shorts',
  'seller-shorts': 'Demo Shorts from Sellers',
  'short-n-sweet': "Short 'n' Sweet DREAM Demos",
  'contact-us': 'Contact Us',
  'partner-portal': 'Partner Portal',
  'demoLabs': 'Hands-on Labs and Workshops',
  'eventsKit': 'Technical Events',
};

export const SideBar = ({ collapsed, setCollapsed }) => {
  const { trackNavigation } = useContext(AuthContext);
  const { loadingData, industries, productDemosByTechnology } = useSelector(
    (state) => state.demo || {}
  );
  const { showFilters } = useSelector((state) => state.filter);
  const dispatch = useDispatch();
  const { state, setState } = useContext(HistoryContext);
  const history = useHistory();
  const location = useLocation();
  const { selectedMenuItem } = useSelector((state) => state.nav);

  // This is to convert names while logging
  useEffect(() => {
    if (selectedMenuItem?.keyPath?.length > 0) {
      // eslint-disable-next-line no-unsafe-optional-chaining
      const keys = [...selectedMenuItem?.keyPath];
      const updatedKeys = keys?.reverse()?.map((k) => NAV_ITEMS[k] ?? k);
      trackNavigation(updatedKeys?.join(' -> '));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedMenuItem]);

  const items = useMemo(() => {
    if (
      !loadingData &&
      industries?.length > 0 &&
      productDemosByTechnology?.length > 0
    ) {
      const industrySubMenu = industries && parseIndustries(industries);
      const pocSubMenu = industries && parsePoc(industries);
      const productSubMenu =
        productDemosByTechnology && parseProductDemos(productDemosByTechnology);

      //Note: Change the order manually as we don't have any way to do it from db
      const productDemosOrder = [
        'analytics',
        'azure ai platform',
        'build and modernize ai apps',
        'migrate sql server',
      ];

      const orderedProductSubMenu = productSubMenu.sort((a, b) => {
        return (
          productDemosOrder.indexOf(a.label.toLowerCase()) -
          productDemosOrder.indexOf(b.label.toLowerCase())
        );
      });

    return [
      // Landing Page menu item hidden
      // getItem(
      //   "Landing Page",
      //   "landing-page",
      //   <SVG
      //     src={
      //       selectedMenuItem?.key === "landing-page"
      //         ? homeIconActive
      //         : homeIconInactive
      //     }
      //   />
      // ),
      getItem(
        "Home",
        "hero-demos",
        <SVG
          src={
            selectedMenuItem?.key === "hero-demos"
              ? homeIconActive
              : homeIconInactive
          }
        />
      ),
      getItem(
        <Tooltip title="Azure Hero Demos and DREAM Demos" placement="right">
          <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', display: 'block' }}>
            Azure Hero Demos and DREAM Demos
          </span>
        </Tooltip>,
        "azure-hero-demos",
        <SVG
          src={
            selectedMenuItem?.key === "caip-tv"
              ? tvIcon
              : tvIcon
          }
        />
      ),
      getItem(
        "Whiteboards",
        "technical-whiteboards",
        <SVG
          src={
            selectedMenuItem?.key === "technical-whiteboards"
              ? resourcesIcon
              : resourcesIcon
          }
        />
      ),
      getItem(
        <Tooltip title="Gold Standard Accelerators" placement="right">
          <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', display: 'block' }}>
            Gold Standard Accelerators
          </span>
        </Tooltip>,
        "dream-poc-accelerators",
        <SVG
          src={
            selectedMenuItem?.key === "dream-poc-accelerators"
              ? pocIcon
              : pocIcon
          }
        />
      ),
      getItem(
       
        <Tooltip title="Hands-on Labs and Workshops" placement="right">
          <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', display: 'block' }}>
            Hands-on Labs and Workshops
          </span>
        </Tooltip>,
        "dream-hands-on-labs",
        <SVG
          src={
            selectedMenuItem?.key === "dream-hands-on-labs"
              ? pocIcon
              : pocIcon
          }
        />
      ),
      getItem(
        "CAIP TV Resources",
        "technical-events",
        <SVG
          src={
            selectedMenuItem?.key === "technical-events"
              ? EventKit
              : EventKit
          }
        />
      ),
      // getItem(
      //   "File Manager Test",
      //   "file-manager-test",
      //   <SVG
      //     src={
      //       selectedMenuItem?.key === "file-manager-test"
      //         ? resourcesIcon
      //         : resourcesIcon
      //     }
      //   />
      // ),
      // getItem(
      //   "Caip TV",
      //   "caip-tv",
      //   <SVG
      //     src={
      //       selectedMenuItem?.key === "caip-tv"
      //         ? tvIcon
      //         : tvIcon
      //     }
      //   />
      // ),
      // Added new Whiteboard Resources navigation item
      // getItem(
      //   "Whiteboard Resources",
      //   "whiteboard-resources",
      //   <SVG
      //     src={resourcesIcon}
      //     width={20} height={20}
      //   />,
      //   [
      //     getItem("Value Chain Diagram", "value-chain-diagram"),
      //     getItem("Benefits Dependency Network", "benefits-dependency-network"),
      //     getItem("3 Horizon Strategy", "horizon-strategy"),
      //   ]
      // ),
      // getItem('Solution Play', 'hero-demos', <SVG src={pocIcon} />),
      // getItem(
      //   "Solution Play",
      //   "solution-play",
      //   // <SVG src={solutionplay} />
      //   <SVG
      //     src={
      //       selectedMenuItem?.keyPath &&
      //       selectedMenuItem?.keyPath.includes("solution-play")
      //         ? solutionPlayIconActive
      //         : solutionplay
      //     }
      //   />,
      //   [
      //     // getItem('Solution Play', 'solution-play', <SVG src="https://sttechexperiencesassets.blob.core.windows.net/techexperience/solutionplay.svg" />, [
      //     getItem("Migrate & Modernize Your Data Estate", "3A"),
      //     getItem("Unify your Data Platform", "2A"),
      //     getItem("Innovate with AI Apps & Agents", "1A"),
      //   ]
      // ),
      // Added new Whiteboard Lab navigation item
      // getItem(
      //   "Whiteboard Lab",
      //   "whiteboard-lab",
      //   <SVG
      //     src={
      //       selectedMenuItem?.keyPath &&
      //       selectedMenuItem?.keyPath.includes("whiteboard-lab")
      //         ? whiteboardLabIconActive
      //         : whiteboardLabIcon
      //     }
      //   />,
      //   [getItem("TechExcel AI Apps and Agent", "techexcel-ai-apps")]
      // ),

      // getItem('DREAM Demos', 'dream-demos', <SVG src={pocIcon} />, [
      // getItem('Industry', 'industry', <SVG src={pocIcon} />,
      // getItem(
      //   "Industry",
      //   "industry",
      //   // <SVG src="https://sttechexperiencesassets.blob.core.windows.net/techexperience/industry.svg" />,
      //   <SVG
      //     src={
      //       selectedMenuItem?.keyPath &&
      //       selectedMenuItem?.keyPath.includes("industry")
      //         ? industryIconActive
      //         : industryIcon
      //     }
      //   />,
      //   industrySubMenu?.map((industry) =>
      //     getItem(industry.label, industry.label)
      //   )
      // ),
      // getItem('Demo Training Videos', 'dream-demo-videos', <SVG src={shortsIcon} />, [
      //     getItem('DREAM Demos Training', 'training'),
      //     getItem('DREAM Demo Shorts', 'shorts'),
      //     getItem('Demo Shorts from Sellers', 'seller-shorts'),
      //   ]
      // ),
      // getItem('PoC Accelerators and Gold Standard Accelerators', 'pocs', <SVG src={pocIcon} />, [
      //   getItem('Microsoft Fabric', 'Microsoft Fabric Dream Demos'), // Prepend this item
      //   ...pocSubMenu?.map((industry) =>
      //     getItem(industry.label, industry.label)
      //   ),
      //   getItem('Github', 'github'), // Spread the rest of the sub-menu items
      // ]),

        // getItem('DREAM Labs', 'demoLabs', <SVG src={pocIcon} />),
        // getItem('DREAM Demos Events Kit', 'eventsKit', <img src={"https://sttechexperiencesassets.blob.core.windows.net/techexperience/events_kit.png"} alt="POC Icon" />),
        // getItem('DREAM Demos Events Kit', 'eventsKit', <SVG src={EventKit} />),
        // getItem('Launch Emails', 'email', <SVG src={emailIcon} />),
        // getItem('Partner Portal', 'partner-portal', <SVG src={pocIcon} />),
        // getItem('DAI Resources', 'dai-resources', <SVG src={shortsIcon} />),
        // getItem('Contact Us', 'contact-us', <SVG src={ContactUsIcon} />),
        // getItem('DREAM Demo Shorts', 'shorts', <SVG src={shortsIcon} />),
        // getItem('Demo Shorts from Sellers', 'seller-shorts', <SVG src={shortsIcon} />),

        // getItem('Home', 'home', <SVG src={homeIcon} />),
        // getItem('AI Design Wins', 'ai-design-wins', <SVG src={AIDesignIcon} />),
        // getItem(
        //   'Azure OpenAI DREAM Demos',
        //   'azure-demos',
        //   <SVG src={opneAIIcon} />
        // ),
        // getItem(
        //   'Microsoft Fabric DREAM Demos',
        //   'mf-demos',
        //   <SVG src={fabricIcon} />
        // ),
        // getItem(
        //   'Apps Cosmos DB OpenAI',
        //   'cosmos-demos',
        //   <SVG src={cosmosIcon} />
        // ),
        // getItem(
        //   'Click-by-Click DREAM Demos',
        //   'short-n-sweet',
        //   <SVG src={shortNSweetIcon} />
        // ),
        // getItem(
        //   'DREAM Demos Training',
        //   'training',
        //   <SVG src={shortNSweetIcon} />
        // ),
        // getItem('DREAM Labs', 'demoLabs', <SVG src={pocIcon} />),
        // // getItem('My Favorite Demos', 'liked-demos', <SVG src={fabricIcon} />),
        // getItem(
        //   'Industry DREAM Demos',
        //   'industry',
        //   <SVG src={industryIcon} />,
        //   industrySubMenu?.map((industry) =>
        //     getItem(industry.label, industry.label)
        //   )
        // ),
        // getItem(
        //   'PoC Accelerators and Gold Standard Accelerators',
        //   'pocs',
        //   <SVG src={pocIcon} />,
        //   pocSubMenu?.map((industry) => getItem(industry.label, industry.label))
        // ),
        // getItem(
        //   'Product Demos',
        //   'product',
        //   <SVG src={productDemoIcon} />,
        //   orderedProductSubMenu?.map((product) =>
        //     getItem(
        //       product.label,
        //       product.label,
        //       <></>,
        //       product.children?.map((p) => getItem(p.label, p.label))
        //     )
        //   )
        // ),
        // getItem('Launch Emails', 'email', <SVG src={emailIcon} />),
        // getItem('DREAM Demo Shorts', 'shorts', <SVG src={shortsIcon} />),
        // getItem(
        //   'Demo Shorts from Sellers',
        //   'seller-shorts',
        //   <SVG src={shortsIcon} />
        // ),

        // getItem('Contact Us', 'contact-us', <SVG src={ContactUsIcon} />),
      ];
    }
    // Return a default value if loadingData is true (or other logic as needed)
    return [];
  }, [loadingData, industries, productDemosByTechnology]);

  const rootSubmenuKeys = [
    "home",
    "landing-page",
    "hero-demos",
    "azure-hero-demos",
    "technical-whiteboards",
    "dream-poc-accelerators",
    "dream-hands-on-labs",
    "technical-events",
    "caip-tv",
    "solution-play",
    // "whiteboard-lab", // Added new nav item
    "whiteboard-resources", // Added new nav item
    "file-manager-test", // File Manager test menu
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

  const [openKeys, setOpenKeys] = useState(['dream-demos']);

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
  }, [state]);

  const onOpenChange = (keys) => {
    const latestOpenKey = keys.find((key) => openKeys.indexOf(key) === -1);
    if (latestOpenKey && rootSubmenuKeys.indexOf(latestOpenKey) === -1) {
      setOpenKeys(keys);
    } else {
      if (latestOpenKey === 'industry' || latestOpenKey === 'product')
        setOpenKeys(keys);
      else setOpenKeys(latestOpenKey ? [latestOpenKey] : []);
    }
  };
  useEffect(() => {
    if (!selectedMenuItem?.key) {
      setOpenKeys([]);
      setSelectedKeys(["hero-demos"]);
    } else {
      // Sync sidebar selectedKeys when selectedMenuItem changes (e.g., from card clicks)
      // This ensures the sidebar reflects the correct selection even when navigation happens via cards
      const newSelectedKey = selectedMenuItem.key;
      setSelectedKeys([newSelectedKey]);
      
      // If there's a keyPath, we might need to open parent menus
      if (selectedMenuItem?.keyPath && selectedMenuItem.keyPath.length > 1) {
        // Extract parent menu keys from keyPath (check against known root submenu keys)
        const knownRootKeys = [
          "home", "landing-page", "hero-demos", "azure-hero-demos",
          "technical-whiteboards", "dream-poc-accelerators", "dream-hands-on-labs",
          "technical-events", "caip-tv", "solution-play", "whiteboard-resources",
          "azure-demos", "mf-demos", "mf-demos2", "cosmos-demos", "industry",
          "product", "pocs", "email", "shorts", "seller-shorts", "liked-demos",
          "short-n-sweet", "demoLabs", "system", "dream-demos", "dream-demo-videos",
          "eventsKit", "whiteboard-lab"
        ];
        const parentKeys = selectedMenuItem.keyPath.filter(
          (key) => knownRootKeys.includes(key)
        );
        if (parentKeys.length > 0) {
          setOpenKeys(parentKeys);
        } else {
          // If no parent keys found, close all open keys for top-level items
          if (!knownRootKeys.includes(newSelectedKey)) {
            setOpenKeys([]);
          }
        }
      } else {
        // For top-level menu items, close any open submenus
        setOpenKeys([]);
      }
    }
  }, [selectedMenuItem]);

  // Handle URL-based navigation and sync sidebar
  useEffect(() => {
    const currentPath = history.location.pathname;
    const searchParams = new URLSearchParams(history.location.search);
    const menuParam = searchParams.get('menu');

    // Map URLs to menu keys and handle sidebar state
    if (menuParam === "azure-hero-demos") {
      if (selectedMenuItem?.key !== "azure-hero-demos") {
        dispatch(
          setSelectedMenuItem({ key: "azure-hero-demos", keyPath: ["azure-hero-demos"] })
        );
      }
      setSelectedKeys(["azure-hero-demos"]);
      setOpenKeys([]);
    } else if (menuParam === "technical-whiteboards") {
      if (selectedMenuItem?.key !== "technical-whiteboards") {
        dispatch(
          setSelectedMenuItem({ key: "technical-whiteboards", keyPath: ["technical-whiteboards"] })
        );
      }
      setSelectedKeys(["technical-whiteboards"]);
      setOpenKeys([]);
    } else if (menuParam === "dream-poc-accelerators") {
      if (selectedMenuItem?.key !== "dream-poc-accelerators") {
        dispatch(
          setSelectedMenuItem({ key: "dream-poc-accelerators", keyPath: ["dream-poc-accelerators"] })
        );
      }
      setSelectedKeys(["dream-poc-accelerators"]);
      setOpenKeys([]);
    } else if (menuParam === "dream-hands-on-labs") {
      if (selectedMenuItem?.key !== "dream-hands-on-labs") {
        dispatch(
          setSelectedMenuItem({ key: "dream-hands-on-labs", keyPath: ["dream-hands-on-labs"] })
        );
      }
      setSelectedKeys(["dream-hands-on-labs"]);
      setOpenKeys([]);
    } else if (menuParam === "technical-events") {
      if (selectedMenuItem?.key !== "technical-events") {
        dispatch(
          setSelectedMenuItem({ key: "technical-events", keyPath: ["technical-events"] })
        );
      }
      setSelectedKeys(["technical-events"]);
      setOpenKeys([]);
    } else if (menuParam === "caip-tv") {
      if (selectedMenuItem?.key !== "caip-tv") {
        dispatch(
          setSelectedMenuItem({ key: "caip-tv", keyPath: ["caip-tv"] })
        );
      }
      setSelectedKeys(["caip-tv"]);
      setOpenKeys([]);
    } else if (currentPath === "/landing-page" || currentPath === "/") {
      // Default to "All Demos" instead of "landing-page"
      if (selectedMenuItem?.key !== "hero-demos") {
        dispatch(
          setSelectedMenuItem({ key: "hero-demos", keyPath: ["hero-demos"] })
        );
      }
      setSelectedKeys(["hero-demos"]);
      setOpenKeys([]);
    } else if (currentPath === "/home") {
      if (selectedMenuItem?.key !== "hero-demos") {
        dispatch(
          setSelectedMenuItem({ key: "hero-demos", keyPath: ["hero-demos"] })
        );
      }
      setSelectedKeys(["hero-demos"]);
      setOpenKeys([]);
    } else if (currentPath === "/architecture-landing-page") {
      if (selectedMenuItem?.key !== "architecture-landing-page") {
        dispatch(
          setSelectedMenuItem({ 
            key: "architecture-landing-page", 
            keyPath: ["architecture-landing-page"] 
          })
        );
      }
      setOpenKeys([]);
    } else if (currentPath === "/whiteboard-agent") {
      if (selectedMenuItem?.key !== "whiteboard-agent") {
        dispatch(
          setSelectedMenuItem({ 
            key: "whiteboard-agent", 
            keyPath: ["whiteboard-agent"] 
          })
        );
      }
      setOpenKeys([]);
    } else if (currentPath === "/virtual-proctor-agent") {
      if (selectedMenuItem?.key !== "virtual-proctor-agent") {
        dispatch(
          setSelectedMenuItem({ 
            key: "virtual-proctor-agent", 
            keyPath: ["virtual-proctor-agent"] 
          })
        );
      }
      setOpenKeys([]);
    } else if (currentPath === "/caip-tv-agent") {
      if (selectedMenuItem?.key !== "caip-tv-agent") {
        dispatch(
          setSelectedMenuItem({ 
            key: "caip-tv-agent", 
            keyPath: ["caip-tv-agent"] 
          })
        );
      }
      setOpenKeys([]);
    } else if (currentPath === "/poc-agent") {
      if (selectedMenuItem?.key !== "poc-agent") {
        dispatch(
          setSelectedMenuItem({ 
            key: "poc-agent", 
            keyPath: ["poc-agent"] 
          })
        );
      }
      setOpenKeys([]);
    } else if (currentPath === "/azure-hero-demos" || currentPath.includes("azure-hero-demos")) {
      if (selectedMenuItem?.key !== "azure-hero-demos") {
        dispatch(
          setSelectedMenuItem({ key: "azure-hero-demos", keyPath: ["azure-hero-demos"] })
        );
      }
      setSelectedKeys(["azure-hero-demos"]);
      setOpenKeys([]);
    } else if (currentPath === "/technical-whiteboards" || currentPath.includes("technical-whiteboards")) {
      if (selectedMenuItem?.key !== "technical-whiteboards") {
        dispatch(
          setSelectedMenuItem({ key: "technical-whiteboards", keyPath: ["technical-whiteboards"] })
        );
      }
      setSelectedKeys(["technical-whiteboards"]);
      setOpenKeys([]);
    } else if (currentPath === "/dream-poc-accelerators" || currentPath.includes("dream-poc-accelerators")) {
      if (selectedMenuItem?.key !== "dream-poc-accelerators") {
        dispatch(
          setSelectedMenuItem({ key: "dream-poc-accelerators", keyPath: ["dream-poc-accelerators"] })
        );
      }
      setSelectedKeys(["dream-poc-accelerators"]);
      setOpenKeys([]);
    } else if (currentPath === "/dream-hands-on-labs" || currentPath.includes("dream-hands-on-labs")) {
      if (selectedMenuItem?.key !== "dream-hands-on-labs") {
        dispatch(
          setSelectedMenuItem({ key: "dream-hands-on-labs", keyPath: ["dream-hands-on-labs"] })
        );
      }
      setSelectedKeys(["dream-hands-on-labs"]);
      setOpenKeys([]);
    } else if (currentPath === "/technical-events" || currentPath.includes("technical-events")) {
      if (selectedMenuItem?.key !== "technical-events") {
        dispatch(
          setSelectedMenuItem({ key: "technical-events", keyPath: ["technical-events"] })
        );
      }
      setSelectedKeys(["technical-events"]);
      setOpenKeys([]);
    } else if (currentPath === "/file-manager") {
      if (selectedMenuItem?.key !== "file-manager-test") {
        dispatch(
          setSelectedMenuItem({ key: "file-manager-test", keyPath: ["file-manager-test"] })
        );
      }
      setSelectedKeys(["file-manager-test"]);
      setOpenKeys([]);
    } else if (currentPath === "/microsoft-fabric-demos") {
      if (selectedMenuItem?.key !== "mf-demos") {
        dispatch(
          setSelectedMenuItem({ key: "mf-demos", keyPath: ["mf-demos"] })
        );
      }
    } else if (currentPath === "/pocs") {
      if (selectedMenuItem?.key !== "dream-poc-accelerators") {
        dispatch(
          setSelectedMenuItem({ key: "dream-poc-accelerators", keyPath: ["dream-poc-accelerators"] })
        );
      }
    } else if (currentPath === "/product-demos") {
      if (selectedMenuItem?.key !== "product") {
        dispatch(
          setSelectedMenuItem({ key: "product", keyPath: ["product"] })
        );
      }
    } else if (currentPath === "/shorts") {
      if (selectedMenuItem?.key !== "shorts") {
        dispatch(
          setSelectedMenuItem({ key: "shorts", keyPath: ["shorts"] })
        );
      }
    } else if (currentPath === "/emails") {
      if (selectedMenuItem?.key !== "email") {
        dispatch(
          setSelectedMenuItem({ key: "email", keyPath: ["email"] })
        );
      }
    } else if (currentPath === "/contact-us") {
      if (selectedMenuItem?.key !== "contact-us") {
        dispatch(
          setSelectedMenuItem({ key: "contact-us", keyPath: ["contact-us"] })
        );
      }
    } else if (currentPath === "/demo-labs") {
      if (selectedMenuItem?.key !== "dream-hands-on-labs") {
        dispatch(
          setSelectedMenuItem({ key: "dream-hands-on-labs", keyPath: ["dream-hands-on-labs"] })
        );
      }
    } else if (currentPath === "/events-kit") {
      if (selectedMenuItem?.key !== "technical-events") {
        dispatch(
          setSelectedMenuItem({ key: "technical-events", keyPath: ["technical-events"] })
        );
      }
    } else if (currentPath === "/ai-design-wins") {
      if (selectedMenuItem?.key !== "ai-design-wins") {
        dispatch(
          setSelectedMenuItem({ key: "ai-design-wins", keyPath: ["ai-design-wins"] })
        );
      }
    } else if (currentPath === "/azure-demos") {
      if (selectedMenuItem?.key !== "azure-demos") {
        dispatch(
          setSelectedMenuItem({ key: "azure-demos", keyPath: ["azure-demos"] })
        );
      }
    } else if (currentPath === "/cosmos-demos") {
      if (selectedMenuItem?.key !== "cosmos-demos") {
        dispatch(
          setSelectedMenuItem({ key: "cosmos-demos", keyPath: ["cosmos-demos"] })
        );
      }
    } else if (currentPath === "/short-n-sweet") {
      if (selectedMenuItem?.key !== "short-n-sweet") {
        dispatch(
          setSelectedMenuItem({ key: "short-n-sweet", keyPath: ["short-n-sweet"] })
        );
      }
    } else if (currentPath === "/seller-shorts") {
      if (selectedMenuItem?.key !== "seller-shorts") {
        dispatch(
          setSelectedMenuItem({ key: "seller-shorts", keyPath: ["seller-shorts"] })
        );
      }
    } else if (currentPath === "/training") {
      if (selectedMenuItem?.key !== "training") {
        dispatch(
          setSelectedMenuItem({ key: "training", keyPath: ["training"] })
        );
      }
    } else if (currentPath === "/liked-demos") {
      if (selectedMenuItem?.key !== "liked-demos") {
        dispatch(
          setSelectedMenuItem({ key: "liked-demos", keyPath: ["liked-demos"] })
        );
      }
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
      const createSlug = (name) => name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
      const industry = industries?.find(
        (ind) => createSlug(ind.name) === industrySlug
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
    }
  }, [history.location.pathname, history.location.search, industries, selectedMenuItem?.key, dispatch]);

  // console.log("filteredDemos", openKeys, selectedKeys);
  return (
    <>
      {/* Hamburger menu button at the top */}
      <div 
        onClick={() => setCollapsed && setCollapsed(!collapsed)} 
        className={`${styles.hamburgerToggle} ${!collapsed ? styles.hamburgerExpanded : ''}`}
        title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        <SVG src={menuIcon} />
      </div>
      
      {/* Filter component hidden - always show menu, never show filters */}
      {!state ? (
        <Menu
          className={`${styles.drawer} ${collapsed && styles.expandedDrawer}`}
          mode="inline"
          selectedKeys={[selectedMenuItem?.key ?? "hero-demos"]}
          openKeys={openKeys ? openKeys : "hero-demos"}
          onOpenChange={onOpenChange}
          style={{
            width: !collapsed ? 250 : 50,
            transition: 'width 0.3s cubic-bezier(0.2, 0, 0, 1) 0s',
          }}
          inlineCollapsed={collapsed}
          items={items}
          triggerSubMenuAction="click"
          onClick={(i) => {
            // Define routes for each menu item
            let targetUrl = null;
            
            if (i.key === "hero-demos") {
              targetUrl = "/home";
            } else if (i.key === "azure-hero-demos") {
              targetUrl = "/map?menu=azure-hero-demos";
            } else if (i.key === "technical-whiteboards") {
              targetUrl = "/map?menu=technical-whiteboards";
            } else if (i.key === "dream-poc-accelerators") {
              targetUrl = "/map?menu=dream-poc-accelerators";
            } else if (i.key === "dream-hands-on-labs") {
              targetUrl = "/map?menu=dream-hands-on-labs";
            } else if (i.key === "technical-events") {
              targetUrl = "/map?menu=technical-events";
            } else if (i.key === "file-manager-test") {
              targetUrl = "/file-manager";
            } else if (i.key === "caip-tv") {
              targetUrl = "/map?menu=caip-tv";
            } else if (i.key === "architecture-landing-page") {
              targetUrl = "/architecture-landing-page";
            } else if (i.key === "whiteboard-agent") {
              targetUrl = "/whiteboard-agent";
            } else if (i.key === "virtual-proctor-agent") {
              targetUrl = "/virtual-proctor-agent";
            } else if (i.key === "caip-tv-agent") {
              targetUrl = "/caip-tv-agent";
            } else if (i.key === "poc-agent") {
              targetUrl = "/poc-agent";
            } else if (i.key === 'mf-demos') {
              targetUrl = "/microsoft-fabric-demos";
            } else if (i.key === 'partner-portal') {
              window.open('https://aka.ms/dreams', '_blank');
              return;
            } else if (i.key === 'home') {
              targetUrl = "/home";
              setOpenKeys(['home']);
            } else if (i.key === 'dai-resources') {
              window.open('https://aka.ms/dairesources', '_blank');
              return;
            } else if (i.key === 'github') {
              window.open(
                'https://github.com/microsoft/Azure-Analytics-and-AI-Engagement',
                '_blank'
              );
              return;
            } else {
              // Default route for other items
              targetUrl = `/map?menu=${i.key}`;
            }
            
            // Navigate to the target URL if set
            if (targetUrl) {
              history.push(targetUrl);
              dispatch(setSelectedMenuItem(i));
            } else {
              dispatch(setSelectedMenuItem(i));
            }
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
            transition: 'width 0.3s cubic-bezier(0.2, 0, 0, 1) 0s',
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
            } else if (i.key === "azure-hero-demos") {
              targetUrl = "/map?menu=azure-hero-demos";
              setOpenKeys([]);
            } else if (i.key === "technical-whiteboards") {
              targetUrl = "/map?menu=technical-whiteboards";
              setOpenKeys([]);
            } else if (i.key === "dream-poc-accelerators") {
              targetUrl = "/map?menu=dream-poc-accelerators";
              setOpenKeys([]);
            } else if (i.key === "dream-hands-on-labs") {
              targetUrl = "/map?menu=dream-hands-on-labs";
              setOpenKeys([]);
            } else if (i.key === "technical-events") {
              targetUrl = "/map?menu=technical-events";
              setOpenKeys([]);
            } else if (i.key === "file-manager-test") {
              targetUrl = "/file-manager";
              setOpenKeys([]);
            } else if (i.key === "caip-tv") {
              targetUrl = "/map?menu=caip-tv";
              setOpenKeys([]);
            } else if (i.key === "architecture-landing-page") {
              targetUrl = "/architecture-landing-page";
              setOpenKeys([]);
              dispatch(setSelectedMenuItem(i));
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
              const industryName = i.key.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
              targetUrl = `/industry/${industryName}`;
            } else {
              dispatch(setSelectedMenuItem(i));
            }
            
            // Navigate to the target URL if it's set, otherwise navigate to /map
            if (targetUrl && targetUrl !== "/map") {
              history.push(targetUrl);
            } else if (location?.pathname !== '/map') {
              history.push('/map');
            } else {
              dispatch(setSelectedMenuItem(i));
            }
            setState(null);
          }}
        />
      )}
      {/* Filter button hidden */}
      {/* {!collapsed && !showFilters && (
        <div className={styles.filterContainer}>
          <Button
            className={styles.filterBtn}
            onClick={() => {
              dispatch(setShowFilters((old) => !old));
            }}
          >
            <div>
              <FilterIcon />
              Filters
            </div>
            <DoubleRightIcon />
          </Button>
        </div>
      )} */}
    </>
  );
};
