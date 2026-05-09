import styles from "./styles.module.scss";
import { useEffect, useRef, useState } from "react";
import AzureHomeIcon from "../../assets/AzureHomeIcon";
import { useParams, useHistory } from "react-router-dom";
import Help from "./Help";
import { Popup } from "@progress/kendo-react-popup";
import axios from "axios";
import React from "react";
import Modal from "../Modal";
import { Video } from "../MKPlayer";
import { useDispatch, useSelector } from "react-redux";
import Wizard from "../Wizard";
import { setWizardOpen } from "../../slices";

// Type definitions
interface Level {
  id: string;
  label: string;
  url: string;
  filled_url?: string;
  link_url?: string;
  copy_link_url?: string;
  chapters?: Chapter[];
  custom_high_level_url?: string;

  // for  aks
  aka_architecture_url?: string;
  app_service_architecture_url?: string;
  aro_architecture_url?: string;
  asa_architecture_url?: string;
}

interface Chapter {
  id: string;
  label: string;
  url: string;
  tooltip?: string;
}

interface ActionButton {
  id: string;
  label: string;
  action: () => void;
}

interface Demo {
  id: string;
  label: string;
  subLabel: string;
  positionClass: string;
  topExpanded: string;
  leftExpanded: string;
  top: string;
  left: string;
  bgImages?: string;
  levels: Level[];
}

const { data } = window.config;

const SHORT_URL_MAP: Record<string, string> = {
  mnm: "demo3",
  unify: "demo2",
  aiapps: "demo1",
  caip: "demo4",
  winningarchitectures: "demo2/winning-architecture",
};

export const LandingPage = () => {
  const { isChatOpen, wizardOpen, wizardSelection } = useSelector(
    (state: any) => state?.demo || {},
  );
  const dispatch = useDispatch();
  const { demoId, levelId, actionId, shortId } = useParams();
  const history = useHistory();
  const imgRef = useRef<HTMLImageElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [scaledCoords, setScaledCoords] = useState([]);
  const [expandedDemoIds, setExpandedDemoIds] = useState<string[]>([]);
  const [showPopup, setShowPopup] = useState(false);
  const [showNewPage, setShowNewPage] = useState<string | null>(null);
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const [highlightCard, setHighlightCard] = useState(null);

  // State to track if we should show all levels or just the selected one
  const [showAllLevels, setShowAllLevels] = useState(false);
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);
  // State to handle custom architecture images
  const [customImageUrl, setCustomImageUrl] = useState<string | null>(null);
  // State to track the original selected level from dropdown (to keep it visible)
  const [originalSelectedLevel, setOriginalSelectedLevel] = useState<
    string | null
  >(null);
  // State to track which action button is currently selected
  const [selectedActionButton, setSelectedActionButton] = useState<
    string | null
  >(null);

  // Video modal states
  const trainingVideosRef = useRef(null);
  const [showTrainingVideosDropdown, setShowTrainingVideosDropdown] =
    useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<any>(null);
  const [showTeaserVideoModal, setShowTeaserVideoModal] = useState(false);

  const getDefaultExpandedCategories = () => {
    const defaults: Record<string, boolean> = {};

    // Helper to add default expanded category
    const addDefault = (demoId: string, categoryId: string) => {
      defaults[`${demoId}-${categoryId}`] = true;
    };

    // demo1: Innovate with Azure AI Apps & Agents
    addDefault("demo1", "business-envisioning-whiteboard");
    addDefault("demo1", "tech-envisioning");
    addDefault("demo1", "iq-whiteboards");
    addDefault("demo1", "gsa-whiteboards");
    addDefault("demo1", "apps-ghcp");
    addDefault("demo1", "field-templates");

    // demo2: Unify your Data Platform
    addDefault("demo2", "business-envisioning-whiteboard");
    addDefault("demo2", "tech-envisioning");
    addDefault("demo2", "iq-whiteboards");
    addDefault("demo2", "winning-architecture");
    addDefault("demo2", "fabric-azure-databricks-whiteboards");
    addDefault("demo2", "migration-templates");
    addDefault("demo2", "gsa-whiteboards");
    addDefault("demo2", "field-templates");

    // demo3: Migrate & Modernize your estate
    addDefault("demo3", "business-envisioning-whiteboard");
    addDefault("demo3", "tech-envisioning");
    addDefault("demo3", "gsa-whiteboards");
    addDefault("demo3", "azure-landing-zone");
    addDefault("demo3", "migrate-modernize-usecases");

    return defaults;
  };

  const [expandedCategories, setExpandedCategories] = useState<
    Record<string, boolean>
  >(getDefaultExpandedCategories());

  // Configuration Map for all demos
  const DEMO_CATEGORIES_MAP: Record<string, any[]> = {
    // demo1: Innovate with Azure AI Apps & Agents
    demo1: [
      {
        id: "business-envisioning-whiteboard",
        label: "Business Envisioning Whiteboard",
        levelIds: ["high-level-envisioning-whiteboard"],
      },
      {
        id: "tech-envisioning",
        label: "Tech Envisioning Whiteboards",
        levelIds: [
          "high-level-envisioning-whiteboard-MM",
          "wds-architecture-template",
          "wds-training-template",
        ],
      },
      {
        id: "iq-whiteboards",
        label: "IQ Whiteboards",
        levelIds: [
          "foundry-iq-and-fabric-iq-business-tech-envisioning-whiteboard",
          "foundry-iq-fabric-iq-work-iq-business-tech-envisioning-whiteboard",
          "wds-security-ai-foundry",
        ],
      },
      {
        id: "gsa-whiteboards",
        label: "Gold Standard Accelerator Whiteboards",
        levelIds: [
          "build-faster-solution-accelerators-foundry-iq-fabric-iq",
          "wds-gold-solution-accelerators",
          "modernize-code-solution-accelerator",
          "build-your-own-copilot-solution-accelerator",
          "multi-agent-custom-automation-engine-solution-accelerator",
          "content-processing-solution-accelerator",
          "conversation-knowledge-mining-solution-accelerator",
          "content-generation-solution-accelerator",
          "deploy-ai-application-production",
          "data-agent-governance-security-accelerator",
          "customer-chatbot",
        ],
      },
      {
        id: "apps-ghcp",
        label: "Apps with GHCP",
        levelIds: ["wds-ai-reference-software-development-template"],
      },
      {
        id: "field-templates",
        label: "From Field (GBBs & SEs)",
        levelIds: ["wds-architectures-gbbs-ses"],
      },
    ],
    // demo2: Unify your Data Platform (Existing)
    demo2: [
      {
        id: "business-envisioning-whiteboard",
        label: "Business Envisioning Whiteboard",
        levelIds: ["high-level-envisioning-whiteboard"],
      },
      {
        id: "tech-envisioning",
        label: "Tech Envisioning Whiteboards",
        levelIds: [
          "high-level-envisioning-whiteboard-MM",
          "detailed-technical-envisioning-whiteboard",
          "technical-envisioning-whiteboard-ads-fabric",
          "technical-envisioning-whiteboard-ads-fabric-adb",
          "technical-envisioning-whiteboard-fab-adb-foundry",
        ],
      },
      {
        id: "iq-whiteboards",
        label: "IQ Whiteboards",
        levelIds: [
          "fabric-iq-and-foundry-iq-business-tech-envisioning-whiteboard",
          "fabric-iq-foundry-iq-work-iq-business-tech-envisioning-whiteboard",
          "fabric-and-foundry-iq-trucking-domain-business-tech-envisioning-whiteboard",
        ],
      },
      {
        id: "winning-architecture",
        label: "Winning Architectures inspired by compete wins",
        levelIds: [
          "fabric-real-time-intelligence-global-time-series-operations",
          "fabric-foundry-cloud-optimization",
          "retail-consumer-goods",
          "large-scale-consolidation",
          "one-microsoft",
          "metadata-driven-lakehous",
          "ai-driven",
        ],
      },
      {
        id: "migration-templates",
        label: "Migration Whiteboards",
        levelIds: [
          "synapse-to-fabric-whiteboard-migration-template",
          "wds-fabric-architecture-template",
          "wds-architecture-template",
        ],
      },
      {
        id: "fabric-azure-databricks-whiteboards",
        label: "Azure Databricks Whiteboard",
        levelIds: [
          "azure-databricks-integration-ecosystem",
          "fabric-azure-databricks-whiteboard",
          "technical-envisioning-whiteboard-ads-fabric-adb-azure",
          "technical-envisioning-whiteboard-fab-adb-foundry-azure",
          "one-microsoft-azure",
        ],
      },
      {
        id: "gsa-whiteboards",
        label: "Gold Standard Accelerator Whiteboard",
        levelIds: [
          "Unified-Data-Foundation",
          "build-faster-solution-accelerators-fabric-iq-foundry-iq",
          "unified-data-foundation-fabric",
          "realtime-intelligence-operations",
        ],
      },
      {
        id: "field-templates",
        label: "From Field (GBBs & SEs)",
        levelIds: ["wds-architectures-gbbs-se", "wds-training-template"],
      },
    ],
    // demo3: Migrate & Modernize your estate
    demo3: [
      {
        id: "business-envisioning-whiteboard",
        label: "Business Envisioning Whiteboard",
        levelIds: ["high-level-envisioning-whiteboard"],
      },
      {
        id: "tech-envisioning",
        label: "Tech Envisioning Whiteboards",
        levelIds: [
          "high-level-envisioning-whiteboard-MM",
          "wds-architecture-template",
          "wds-training-template",
        ],
      },
      {
        id: "azure-landing-zone",
        label: "Azure Landing Zone Accelerator Whiteboard Templates",
        levelIds: [
          "accelerators-whiteboarding-template-for-aks",
          "accelerators-whiteboarding-template-for-aka",
          "accelerators-whiteboarding-template-for-app-service",
          "accelerators-whiteboarding-template-for-aro",
          "accelerators-whiteboarding-template-for-asa",
        ],
      },
      {
        id: "migrate-modernize-usecases",
        label: "Migrate and Modernize Use-Cases",
        levelIds: [
          "migrate-modernize-usecases-journey-template",
          "github-copilot-app-modernization-template",
        ],
      },
      {
        id: "gsa-whiteboards",
        label: "Gold Standard Accelerator Whiteboard",
        levelIds: ["Container-Migration"],
      },
      {
        id: "gsa-whiteboards",
        label: "From Field (GBBs & SEs)",
        levelIds: ["stormbreaker-architecture"],
      },
    ],
  };

  // Helper function to check if a category is expanded
  // const isCategoryExpanded = (demoId: string, categoryId: string) => {
  //   return expandedCategories[`${demoId}-${categoryId}`] || false;
  // };

  const isCategoryExpanded = (demoId: string, categoryId: string) => {
    return expandedCategories[`${demoId}-${categoryId}`] || false;
  };

  // Toggle category expansion
  const toggleCategory = (demoId: string, categoryId: string) => {
    const key = `${demoId}-${categoryId}`;
    setExpandedCategories((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  // Training videos data
  const trainingVideos = [
    {
      id: 1,
      name: "Unify Your Data Platform",
      label: "Unify Your Data Platform Whiteboard training video ",
      url: "https://ep-default-mediakind-common-demo.eastus.streaming.mediakind.com/8f780b9f-cde4-40dc-aa1f-a2cd9e936349/Unify your Data Platform Whitebo.ism/manifest(format=m3u8-cmaf)",
    },
    {
      id: 2,
      name: "Migrate & Modernize Your Estate",
      label: "Migrate & Modernize Your Estate Whiteboard training video",
      url: "https://ep-default-mediakind-common-demo.eastus.streaming.mediakind.com/d65a677d-e499-4845-b955-2a86c59df3f2/M & M Whiteboard Architecture de.ism/manifest(format=m3u8-cmaf)",
    },
    {
      id: 3,
      name: "Innovate with Azure AI Apps & Agents",
      label: "Innovate with Azure AI Apps & Agents Whiteboard training video",
      url: "https://ep-default-mediakind-common-demo.eastus.streaming.mediakind.com/55788188-c8cd-4039-bdc6-9c17333c5f6b/AI & Apps Whiteboard Architectur.ism/manifest(format=m3u8-cmaf)",
    },
  ];

  const handleVideoClick = (video: any) => {
    setSelectedVideo(video);
    setShowVideoModal(true);
    setShowTrainingVideosDropdown(false);
  };

  const handleCloseVideoModal = () => {
    setShowVideoModal(false);
    setSelectedVideo(null);
  };

  const handleTeaserVideoClick = () => {
    setShowTeaserVideoModal(true);
  };

  const handleCloseTeaserVideoModal = () => {
    setShowTeaserVideoModal(false);
  };

  // Define selectedDemo after state variables
  const selectedDemo = data.heroDemos.find((demo) => demo.id === showNewPage);

  const handleZoomIn = () => {
    setScale((prev) => Math.min(prev + 0.2, 3)); // max zoom x3
  };

  const handleZoomOut = () => {
    setScale((prev) => Math.max(prev - 0.2, 0.5)); // min zoom 0.5x
  };

  const handleResetZoom = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  // Add mouse wheel zoom functionality
  const handleWheelZoom = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY;
    const zoomIntensity = 0.1;

    setScale((prevScale) => {
      let newScale = prevScale;
      if (delta < 0) {
        // Zoom in
        newScale = Math.min(prevScale + zoomIntensity, 3); // max zoom x3
      } else {
        // Zoom out
        newScale = Math.max(prevScale - zoomIntensity, 0.5); // min zoom 0.5x
      }
      return newScale;
    });
  };

  const toggleExpand = (demoId: string) => {
    setExpandedDemoIds((prev) =>
      prev.includes(demoId)
        ? prev.filter((id) => id !== demoId)
        : [...prev, demoId],
    );
  };
  const handleClick = (level: any) => {
    window.open(level.url, "_blank");
  };
  const isExpanded = (demoId: string) => expandedDemoIds.includes(demoId);

  // Hash to demo ID mapping for URL navigation
  const hashToDemoIdMap: { [key: string]: string } = {
    "innovate-with-ai-apps-agents": "demo1",
    "cloud-ai-platform": "demo4",
    "unify-your-data-platform": "demo2",
    "migrate-modernize-your-data-estate": "demo3",
  };

  data.heroDemos.map((data: any) => {});
  const handleNavigation = (url: string) => {
    if (url.includes("demomap")) {
      window.open(url, "_blank");
    } else window.location.href = url;
  };

  // const userLoggedIn = localStorage.getItem("firstTimeLogin")

  // console.log(userLoggedIn, "aaaaaaa")

  // Function to get display name for buttons (maps GSA templates to "Solution Architecture" only for demo1, demo2, demo3)
  const getButtonDisplayName = (level: Level): string => {
    // Only apply mapping for main demos (demo1, demo2, demo3), not demo4
    if (
      (showNewPage === "demo1" ||
        showNewPage === "demo2" ||
        showNewPage === "demo3") &&
      (level.label === "AI Foundry Multi-agent GSA Whiteboard Template" ||
        level.label === "Unified Data Foundation GSA Whiteboard Template" ||
        level.label === "Container Migration GSA Whiteboard Template")
    ) {
      return "GSA Architecture";
    }
    // Rename Gold Solution Accelerators Whiteboard Architecture button
    if (level.label === "Gold Standard Accelerators Whiteboard Architecture") {
      return "Standard Accelerator Template";
    }
    return level.label;
  };

  // Function to get custom architecture image URLs for each demo
  const getCustomImageUrls = (demoId: string) => {
    switch (demoId) {
      case "demo1": // Innovate with Azure AI Apps & Agents
        return {
          highLevel:
            "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/azure_hero_demo_1A.png",
          detailed: "",
        };
      case "demo2": // Unify your Data Platform
        return {
          highLevel:
            "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/Slide1.jpg",
          detailed:
            "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/Slide2.jpg",
        };
      case "demo3": // Migrate & Modernize Your Estate
        return {
          highLevel:
            "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/architecture.png",
          detailed: "",
        };
      default:
        return {
          highLevel: "",
          detailed: "",
        };
    }
  };

  // Function to get action buttons for each demo
  const getActionButtons = (demoId: string): ActionButton[] => {
    const imageUrls = getCustomImageUrls(demoId);
    const buttons: ActionButton[] = [];

    const Azure_databricks_whiteboard: any = [
      "azure-databricks-integration-ecosystem",
      "fabric-azure-databricks-whiteboard",
      "technical-envisioning-whiteboard-ads-fabric-adb-azure",
      "technical-envisioning-whiteboard-fab-adb-foundry-azure",
      "one-microsoft-azure",
    ];

    const isAzure_databricks_whiteboardSelected =
      Azure_databricks_whiteboard.includes(
        originalSelectedLevel || selectedLevel,
      );

    // Add for winnig
    const Winning_Architecture: any = [
      "fabric-real-time-intelligence-global-time-series-operations",
      "fabric-foundry-cloud-optimization",
      "retail-consumer-goods",
      "large-scale-consolidation",
      "one-microsoft",
      "metadata-driven-lakehous",
      "ai-driven",
    ];

    const isWinning_ArchitectureSelected = Winning_Architecture.includes(
      originalSelectedLevel || selectedLevel,
    );

    // Add this checks Azure Landing Zone Accelerators Whiteboarding Architectures
    const AZURE_LANDING_ZONE_LEVELS: any = [
      "accelerators-whiteboarding-template-for-aks",
      "accelerators-whiteboarding-template-for-aka",
      "accelerators-whiteboarding-template-for-app-service",
      "accelerators-whiteboarding-template-for-aro",
      "accelerators-whiteboarding-template-for-asa",
    ];
    const isSpecificAzureLandingZoneLevelSelected =
      AZURE_LANDING_ZONE_LEVELS.includes(
        originalSelectedLevel || selectedLevel,
      );

    // Check if Foundry IQ level is selected (demo1)
    const isFoundryIQFabricIQSelected =
      (originalSelectedLevel || selectedLevel) ===
      "foundry-iq-and-fabric-iq-business-tech-envisioning-whiteboard";

    // Check if Fabric IQ level is selected (demo2)
    const isFabricIQFoundryIQSelected =
      (originalSelectedLevel || selectedLevel) ===
      "fabric-iq-and-foundry-iq-business-tech-envisioning-whiteboard";

    // global way to hide High Level Architecture + Detailed Architecture
    const GLOBALHIDEARCHPLUSDETAILS: any = [
      "fabric-iq-foundry-iq-work-iq-business-tech-envisioning-whiteboard",
      "foundry-iq-fabric-iq-work-iq-business-tech-envisioning-whiteboard",
      "modernize-code-solution-accelerator",
      "build-your-own-copilot-solution-accelerator",
      "multi-agent-custom-automation-engine-solution-accelerator",
      "content-processing-solution-accelerator",
      "conversation-knowledge-mining-solution-accelerator",
      "content-generation-solution-accelerator",
      "multi-agent-workflow-automation",
      "multi-modal-content-processing",
      "generate-documents-data",
      "improve-client-meetings-with-agents",
      "modernize-code-agents",
      "unlock-insights-conversational-data",
      "deploy-ai-application-production",
      "data-agent-governance-security-accelerator",
      "customer-chatbot",
      "build-faster-solution-accelerators-fabric-iq-foundry-iq",
      "unified-data-foundation-fabric",
      "realtime-intelligence-operations",
    ];
    const isFabricIQFoundryIQWorkIQSelected =
      GLOBALHIDEARCHPLUSDETAILS.includes(
        originalSelectedLevel || selectedLevel,
      );

    // Check if Fabric IQ level is selected (demo2)
    const isTruckingDomainSelected =
      (originalSelectedLevel || selectedLevel) ===
      "fabric-and-foundry-iq-trucking-domain-business-tech-envisioning-whiteboard";

    // Combined check for either Foundry/Fabric IQ level
    const isFoundryOrFabricIQSelected =
      isFoundryIQFabricIQSelected || isFabricIQFoundryIQSelected;

    // Check if WDS Security AI Foundry is selected
    const isSecurityAIFoundrySelected =
      (originalSelectedLevel || selectedLevel) === "wds-security-ai-foundry";

    // Check if AI Reference Software Development Template is selected
    const isAIReferenceSoftwareDevTemplateSelected =
      (originalSelectedLevel || selectedLevel) ===
      "wds-ai-reference-software-development-template";

    // Check if Architecture Design Session Training Template is selected
    const isArchitectureDesignSessionTrainingTemplateSelected =
      (originalSelectedLevel || selectedLevel) === "wds-training-template";

    // Check if Gold Solution Accelerators Whiteboard Architecture in demo1 is selected
    const isGoldSolutionAcceleratorsDemo1 =
      demoId === "demo1" &&
      (originalSelectedLevel || selectedLevel) ===
        "wds-gold-solution-accelerators";

    // Check if Fabric Reference Whiteboard Template is selected
    const isFabricReferenceTemplateSelected =
      (originalSelectedLevel || selectedLevel) ===
      "wds-fabric-architecture-template";

    // Check if Unified Data Foundation GSA Whiteboard Template is selected
    const isUnifiedDataFoundationSelected =
      (originalSelectedLevel || selectedLevel) === "Unified-Data-Foundation";

    // Check if Container Migration GSA Whiteboard Template is selected
    const isContainerMigrationSelected =
      (originalSelectedLevel || selectedLevel) === "Container-Migration";

    // Check if stormbreaker-architecture is selected
    const isStormbreakerArchitectureSelected =
      (originalSelectedLevel || selectedLevel) === "stormbreaker-architecture";

    const isHighLevelEnvisioningWhiteboardMM =
      (originalSelectedLevel || selectedLevel) ===
      "high-level-envisioning-whiteboard-MM";

    // Check if Migrate and Modernize Usecases and journey Template is selected
    const isMigrateModernizeUsecasesJourneyTemplateSelected =
      (originalSelectedLevel || selectedLevel) ===
      "migrate-modernize-usecases-journey-template";

    // Check if GitHub Copilot app modernization Template is selected
    const isGitHubCopilotAppModernizationTemplateSelected =
      (originalSelectedLevel || selectedLevel) ===
      "github-copilot-app-modernization-template";

    // Check if Architectures from the GBBs and SEs template is selected
    const isArchitecturesGBBsSEsSelected =
      (originalSelectedLevel || selectedLevel) ===
        "wds-architectures-gbbs-se" ||
      (originalSelectedLevel || selectedLevel) === "wds-architectures-gbbs-ses";

    // Check if we should hide action buttons for Architectures from the GBBs and SEs in Migrate and Modernize your estate (demo3)
    const isArchitecturesGBBsSEsInDemo3 =
      demoId === "demo3" &&
      ((originalSelectedLevel || selectedLevel) ===
        "wds-architectures-gbbs-se" ||
        (originalSelectedLevel || selectedLevel) ===
          "wds-architectures-gbbs-ses");

    // If Fabric Reference Whiteboard Template is selected, show no additional action buttons
    // but we still want to show the template buttons
    if (isFabricReferenceTemplateSelected) {
      // Return empty array to show no tabs except the main one
      return buttons;
    }

    // If AI Reference Software Development Template or Architecture Design Session Training Template is selected, show no action buttons
    if (
      isAIReferenceSoftwareDevTemplateSelected ||
      isArchitectureDesignSessionTrainingTemplateSelected
    ) {
      // Return empty array to show no tabs except the main one
      return buttons;
    }

    // If Architectures from the GBBs and SEs is selected in Migrate and Modernize your estate (demo3), show no action buttons
    if (isArchitecturesGBBsSEsInDemo3) {
      // Return empty array to show no tabs except the main one
      return buttons;
    }

    // If Architectures from the GBBs and SEs is selected (but not in demo3), show architecture buttons
    if (isArchitecturesGBBsSEsSelected && !isArchitecturesGBBsSEsInDemo3) {
      buttons.push({
        id: "fabric-ai-snowflake-architecture",
        label: "Fabric, AI, and Snowflake Integrated Architecture",
        action: () => {
          setCustomImageUrl(
            "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/Arquitectura-Futura.png",
          );
          setSelectedActionButton("fabric-ai-snowflake-architecture");
          setPosition({ x: 0, y: 0 });
          setScale(1);
          if (showNewPage && (selectedLevel || originalSelectedLevel)) {
            const level = selectedLevel || originalSelectedLevel;
            if (level) {
              history.push(
                `/landing/${showNewPage}/${level}/fabric-ai-snowflake-architecture`,
              );
            }
          }
        },
      });
      buttons.push({
        id: "fabric-ai-snowflake-architecture-spanish",
        label: "Fabric, AI, and Snowflake Integrated Architecture in Spanish",
        action: () => {
          setCustomImageUrl(
            "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/Architecture-in-Spanish.png",
          );
          setSelectedActionButton("fabric-ai-snowflake-architecture-spanish");
          setPosition({ x: 0, y: 0 });
          setScale(1);
          if (showNewPage && (selectedLevel || originalSelectedLevel)) {
            const level = selectedLevel || originalSelectedLevel;
            if (level) {
              history.push(
                `/landing/${showNewPage}/${level}/fabric-ai-snowflake-architecture-spanish`,
              );
            }
          }
        },
      });
      return buttons; // Return only the architecture buttons for this template
    }

    // Always add High Level Arch button (except for GSA Whiteboard Templates, specific templates, Gold Solution Accelerators in demo1, and Architectures from GBBs and SEs)
    if (
      !isSecurityAIFoundrySelected &&
      !isUnifiedDataFoundationSelected &&
      !isContainerMigrationSelected &&
      !isAIReferenceSoftwareDevTemplateSelected &&
      !isArchitectureDesignSessionTrainingTemplateSelected &&
      !isGoldSolutionAcceleratorsDemo1 &&
      !isArchitecturesGBBsSEsSelected &&
      !isHighLevelEnvisioningWhiteboardMM &&
      !isMigrateModernizeUsecasesJourneyTemplateSelected &&
      !isGitHubCopilotAppModernizationTemplateSelected &&
      !isSpecificAzureLandingZoneLevelSelected &&
      !isFoundryOrFabricIQSelected &&
      !isTruckingDomainSelected &&
      !isWinning_ArchitectureSelected &&
      !isFabricIQFoundryIQWorkIQSelected &&
      !isAzure_databricks_whiteboardSelected &&
      !isStormbreakerArchitectureSelected
    ) {
      buttons.push({
        id: "high-level-arch",
        label: "High Level Architecture",
        action: () => {
          // Show high level architecture image in current page
          if (imageUrls.highLevel) {
            setCustomImageUrl(imageUrls.highLevel);
            setSelectedActionButton("high-level-arch");
            // Reset position when changing image
            setPosition({ x: 0, y: 0 });
            setScale(1);
            // Update URL when action changes
            if (showNewPage && (selectedLevel || originalSelectedLevel)) {
              const level = selectedLevel || originalSelectedLevel;
              if (level) {
                history.push(
                  `/landing/${showNewPage}/${level}/high-level-arch`,
                );
              }
            }
          } else {
            alert("High Level Architecture image URL not configured yet");
          }
        },
      });
    }

    // Add custom Foundry/Fabric IQ Architecture button for Foundry/Fabric IQ levels
    if (
      !isSecurityAIFoundrySelected &&
      !isUnifiedDataFoundationSelected &&
      !isContainerMigrationSelected &&
      !isStormbreakerArchitectureSelected &&
      !isAIReferenceSoftwareDevTemplateSelected &&
      !isArchitectureDesignSessionTrainingTemplateSelected &&
      !isGoldSolutionAcceleratorsDemo1 &&
      !isArchitecturesGBBsSEsSelected &&
      !isHighLevelEnvisioningWhiteboardMM &&
      !isMigrateModernizeUsecasesJourneyTemplateSelected &&
      !isGitHubCopilotAppModernizationTemplateSelected &&
      !isSpecificAzureLandingZoneLevelSelected &&
      !isTruckingDomainSelected &&
      !isWinning_ArchitectureSelected &&
      !isFabricIQFoundryIQWorkIQSelected &&
      !isAzure_databricks_whiteboardSelected &&
      isFoundryOrFabricIQSelected
    ) {
      buttons.push({
        id: "foundry-fabric-iq-arch", // Unique id to avoid conflicts
        // Conditional label based on which level is selected
        label: isFoundryIQFabricIQSelected
          ? "Foundry IQ Architecture"
          : "Fabric IQ Architecture",
        action: () => {
          // Use custom_high_level_url from selected level
          const imageUrl = selectedLevelObj?.custom_high_level_url;

          if (imageUrl) {
            setCustomImageUrl(imageUrl);
            setSelectedActionButton("foundry-fabric-iq-arch"); // Match the id
            setPosition({ x: 0, y: 0 });
            setScale(1);
            if (showNewPage && (selectedLevel || originalSelectedLevel)) {
              const level = selectedLevel || originalSelectedLevel;
              if (level) {
                history.push(
                  `/landing/${showNewPage}/${level}/foundry-fabric-iq-arch`, // Match the id
                );
              }
            }
          } else {
            alert("Architecture image URL not configured yet");
          }
        },
      });
    }

    if (
      !isSecurityAIFoundrySelected &&
      !isUnifiedDataFoundationSelected &&
      !isContainerMigrationSelected &&
      !isStormbreakerArchitectureSelected &&
      !isAIReferenceSoftwareDevTemplateSelected &&
      !isArchitectureDesignSessionTrainingTemplateSelected &&
      !isGoldSolutionAcceleratorsDemo1 &&
      !isArchitecturesGBBsSEsSelected &&
      !isHighLevelEnvisioningWhiteboardMM &&
      !isMigrateModernizeUsecasesJourneyTemplateSelected &&
      !isGitHubCopilotAppModernizationTemplateSelected &&
      !isTruckingDomainSelected &&
      !isFoundryOrFabricIQSelected &&
      !isWinning_ArchitectureSelected &&
      !isFabricIQFoundryIQWorkIQSelected &&
      !isAzure_databricks_whiteboardSelected &&
      isSpecificAzureLandingZoneLevelSelected
    ) {
      // Get the selected level object to access custom URLs
      const levelObj = selectedDemo?.levels.find(
        (lvl) => lvl.id === (originalSelectedLevel || selectedLevel),
      ) as Level | undefined;

      // AKA Architecture Button
      if (levelObj?.aka_architecture_url) {
        buttons.push({
          id: "aka-architecture",
          label: "AKA",
          action: () => {
            setCustomImageUrl(levelObj.aka_architecture_url!);
            setSelectedActionButton("aka-architecture");
            setPosition({ x: 0, y: 0 });
            setScale(1);
            if (showNewPage && (selectedLevel || originalSelectedLevel)) {
              const level = selectedLevel || originalSelectedLevel;
              if (level) {
                history.push(
                  `/landing/${showNewPage}/${level}/aka-architecture`,
                );
              }
            }
          },
        });
      }

      // App Service Architecture Button
      if (levelObj?.app_service_architecture_url) {
        buttons.push({
          id: "app-service-architecture",
          label: "App Service",
          action: () => {
            setCustomImageUrl(levelObj.app_service_architecture_url!);
            setSelectedActionButton("app-service-architecture");
            setPosition({ x: 0, y: 0 });
            setScale(1);
            if (showNewPage && (selectedLevel || originalSelectedLevel)) {
              const level = selectedLevel || originalSelectedLevel;
              if (level) {
                history.push(
                  `/landing/${showNewPage}/${level}/app-service-architecture`,
                );
              }
            }
          },
        });
      }

      // ARO Architecture Button
      if (levelObj?.aro_architecture_url) {
        buttons.push({
          id: "aro-architecture",
          label: "ARO",
          action: () => {
            setCustomImageUrl(levelObj.aro_architecture_url!);
            setSelectedActionButton("aro-architecture");
            setPosition({ x: 0, y: 0 });
            setScale(1);
            if (showNewPage && (selectedLevel || originalSelectedLevel)) {
              const level = selectedLevel || originalSelectedLevel;
              if (level) {
                history.push(
                  `/landing/${showNewPage}/${level}/aro-architecture`,
                );
              }
            }
          },
        });
      }

      // ASA Architecture Button
      if (levelObj?.asa_architecture_url) {
        buttons.push({
          id: "asa-architecture",
          label: "ASA",
          action: () => {
            setCustomImageUrl(levelObj.asa_architecture_url!);
            setSelectedActionButton("asa-architecture");
            setPosition({ x: 0, y: 0 });
            setScale(1);
            if (showNewPage && (selectedLevel || originalSelectedLevel)) {
              const level = selectedLevel || originalSelectedLevel;
              if (level) {
                history.push(
                  `/landing/${showNewPage}/${level}/asa-architecture`,
                );
              }
            }
          },
        });
      }
    }

    // Only add Detailed Arch button if detailed image URL exists and not GSA Whiteboard Templates, Gold Solution Accelerators in demo1, or Architectures from GBBs and SEs
    if (
      imageUrls.detailed &&
      !isSecurityAIFoundrySelected &&
      !isUnifiedDataFoundationSelected &&
      !isContainerMigrationSelected &&
      !isStormbreakerArchitectureSelected &&
      !isAIReferenceSoftwareDevTemplateSelected &&
      !isArchitectureDesignSessionTrainingTemplateSelected &&
      !isGoldSolutionAcceleratorsDemo1 &&
      !isArchitecturesGBBsSEsSelected &&
      !isHighLevelEnvisioningWhiteboardMM &&
      !isMigrateModernizeUsecasesJourneyTemplateSelected &&
      !isGitHubCopilotAppModernizationTemplateSelected &&
      !isSpecificAzureLandingZoneLevelSelected &&
      !isTruckingDomainSelected &&
      !isFabricIQFoundryIQWorkIQSelected &&
      !isWinning_ArchitectureSelected &&
      !isAzure_databricks_whiteboardSelected &&
      !isFoundryOrFabricIQSelected
    ) {
      buttons.push({
        id: "detailed-arch",
        label: "Detailed Architecture",
        action: () => {
          // Show detailed architecture image in current page
          setCustomImageUrl(imageUrls.detailed);
          setSelectedActionButton("detailed-arch");
          // Reset position when changing image
          setPosition({ x: 0, y: 0 });
          setScale(1);
          // Update URL when action changes
          if (showNewPage && (selectedLevel || originalSelectedLevel)) {
            const level = selectedLevel || originalSelectedLevel;
            if (level) {
              history.push(`/landing/${showNewPage}/${level}/detailed-arch`);
            }
          }
        },
      });
    }

    // Always add Live WDS Arch button (except for GSA Whiteboard Templates, specific templates, Gold Solution Accelerators in demo1, and Architectures from GBBs and SEs)
    // Also exclude for Unify your Data Platform (demo2)
    if (
      !isSecurityAIFoundrySelected &&
      !isUnifiedDataFoundationSelected &&
      !isContainerMigrationSelected &&
      !isStormbreakerArchitectureSelected &&
      !isAIReferenceSoftwareDevTemplateSelected &&
      !isArchitectureDesignSessionTrainingTemplateSelected &&
      !isGoldSolutionAcceleratorsDemo1 &&
      !isArchitecturesGBBsSEsSelected &&
      !isHighLevelEnvisioningWhiteboardMM &&
      !isMigrateModernizeUsecasesJourneyTemplateSelected &&
      !isGitHubCopilotAppModernizationTemplateSelected &&
      !isFoundryOrFabricIQSelected &&
      !isTruckingDomainSelected &&
      !isFabricIQFoundryIQWorkIQSelected &&
      !isWinning_ArchitectureSelected &&
      !isAzure_databricks_whiteboardSelected &&
      !isSpecificAzureLandingZoneLevelSelected &&
      demoId !== "demo2" // Exclude Live Architecture button for Unify your Data Platform
    ) {
      buttons.push({
        id: "live-wds",
        label: "Live Architecture",
        action: () => {
          // Open live WDS architecture in new page
          const selectedLevelObj = selectedDemo?.levels.find(
            (level) =>
              level.id === originalSelectedLevel || level.id === selectedLevel,
          );
          if (selectedLevelObj?.link_url) {
            window.open(selectedLevelObj.link_url, "_blank");
            setSelectedActionButton("live-wds");
            // Update URL when action changes
            if (showNewPage && (selectedLevel || originalSelectedLevel)) {
              const level = selectedLevel || originalSelectedLevel;
              if (level) {
                history.push(`/landing/${showNewPage}/${level}/live-wds`);
              }
            }
          }
        },
      });
    }

    // Add Accelerator Architecture button when Unified Data Foundation GSA Whiteboard Template is selected
    if (isUnifiedDataFoundationSelected) {
      buttons.push({
        id: "accelerator-architecture",
        label: "Accelerator Architecture Template",
        action: () => {
          // Display the Accelerator Architecture image in current page
          setCustomImageUrl(
            "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/unify_accelorator.png",
          );
          setSelectedActionButton("accelerator-architecture");
          // Reset position when changing image
          setPosition({ x: 0, y: 0 });
          setScale(1);
          // Update URL when action changes
          if (showNewPage && (selectedLevel || originalSelectedLevel)) {
            const level = selectedLevel || originalSelectedLevel;
            if (level) {
              history.push(
                `/landing/${showNewPage}/${level}/accelerator-architecture`,
              );
            }
          }
        },
      });
    }

    return buttons;
  };

  const selectedLevelObj = selectedDemo?.levels.find(
    (level) => level.id === (originalSelectedLevel || selectedLevel),
  ) as Level | undefined;

  // Panning functions with boundary constraints - now works even without zoom
  const handleMouseDown = (e: React.MouseEvent) => {
    // Left click for panning (now works even without zoom)
    if (e.button === 0) {
      setIsDragging(true);
      setDragStart({
        x: e.clientX - position.x,
        y: e.clientY - position.y,
      });
      e.preventDefault(); // Prevent default behavior
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && containerRef.current) {
      const containerRect = containerRef.current.getBoundingClientRect();
      const imgRect = imgRef.current?.getBoundingClientRect();

      if (imgRect) {
        // Calculate the boundaries based on the container and scaled image
        const scaledWidth = imgRect.width * scale;
        const scaledHeight = imgRect.height * scale;

        // Calculate the maximum allowed positions to keep image within container
        const maxX = Math.max(0, (scaledWidth - containerRect.width) / 2);
        const maxY = Math.max(0, (scaledHeight - containerRect.height) / 2);

        // Calculate new position
        let newX = e.clientX - dragStart.x;
        let newY = e.clientY - dragStart.y;

        // Constrain the position within boundaries
        newX = Math.max(-maxX, Math.min(maxX, newX));
        newY = Math.max(-maxY, Math.min(maxY, newY));

        setPosition({
          x: newX,
          y: newY,
        });
      }
    }
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (e.button === 0) {
      // Only for left click
      setIsDragging(false);
    }
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  // Touch events for mobile with boundary constraints
  const handleTouchStart = (e: React.TouchEvent) => {
    // Touch events for mobile
    if (e.touches.length === 1 && containerRef.current) {
      setIsDragging(true);
      setDragStart({
        x: e.touches[0].clientX - position.x,
        y: e.touches[0].clientY - position.y,
      });
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (isDragging && e.touches.length === 1 && containerRef.current) {
      const containerRect = containerRef.current.getBoundingClientRect();
      const imgRect = imgRef.current?.getBoundingClientRect();

      if (imgRect) {
        // Calculate the boundaries based on the container and scaled image
        const scaledWidth = imgRect.width * scale;
        const scaledHeight = imgRect.height * scale;

        // Calculate the maximum allowed positions to keep image within container
        const maxX = Math.max(0, (scaledWidth - containerRect.width) / 2);
        const maxY = Math.max(0, (scaledHeight - containerRect.height) / 2);

        // Calculate new position
        let newX = e.touches[0].clientX - dragStart.x;
        let newY = e.touches[0].clientY - dragStart.y;

        // Constrain the position within boundaries
        newX = Math.max(-maxX, Math.min(maxX, newX));
        newY = Math.max(-maxY, Math.min(maxY, newY));

        setPosition({
          x: newX,
          y: newY,
        });
      }
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  // Inside LandingPage component
  const renderCategoryTree = (demo: any, categories: any[]) => {
    return categories.map((category) => {
      // Filter levels that belong to this category
      const categoryLevels = demo.levels.filter((level: any) =>
        category.levelIds.includes(level.id),
      );

      // Skip category if no levels match
      if (categoryLevels.length === 0) return null;

      const isCategoryOpen = isCategoryExpanded(demo.id, category.id);

      return (
        <div key={category.id} style={{ marginBottom: "8px" }} data-category-id={category.id}>
          {/* Category Header */}
          <p
            className={styles.categoryName}
            onClick={() => toggleCategory(demo.id, category.id)}
            style={{
              marginBottom: "4px",
              display: "flex",
              alignItems: "center",
              paddingBottom: "2px",
              paddingTop: "2px",
              fontWeight: 600,
              color: "#0078d4",
              cursor: "pointer",
              fontSize: "14px",
            }}
          >
            <img
              src={
                isCategoryOpen
                  ? "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/up.png"
                  : "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/down.png"
              }
              alt="Toggle"
              style={{ width: 10, height: 10, marginRight: 6 }}
            />
            <span>{category.label}</span>
          </p>

          {/* Levels */}
          {isCategoryOpen && (
            <div style={{ marginLeft: "22px" }}>
              {categoryLevels.map((level: any) => (
                <div key={level.id}>
                  <p
                    className={styles.labelName}
                    onClick={() => {
                      setSelectedLevel(level.id);
                      setOriginalSelectedLevel(level.id);
                      setShowAllLevels(demo.id === "demo4");
                      setShowNewPage(demo.id);

                      // Special Logic for GBBs/SEs (Preserved from your original code)
                      if (
                        (level.id === "wds-architectures-gbbs-ses" ||
                          level.id === "wds-architectures-gbbs-se") &&
                        demo.id !== "demo3"
                      ) {
                        const firstActionId =
                          "fabric-ai-snowflake-architecture";
                        setTimeout(() => {
                          setSelectedActionButton(firstActionId);
                          setCustomImageUrl(
                            "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/Arquitectura-Futura.png",
                          );
                        }, 0);
                      }
                    }}
                    style={{
                      marginBottom: "4px",
                      display: "flex",
                      alignItems: "center",
                      paddingBottom: "2px",
                      paddingTop: "2px",
                      cursor: "pointer",
                      fontSize: "13px",
                      color: "#333",
                    }}
                  >
                    <img
                      src="https://sttechexperiencesassets.blob.core.windows.net/whiteboard/Next_Button.png"
                      alt="icon"
                      style={{ width: 16, height: 16, marginRight: 8 }}
                    />
                    <span>{level.label}</span>
                  </p>

                  {/* Chapters */}
                  {level.chapters?.map((chapter: any) => (
                    <div
                      key={chapter.id}
                      className={styles.chapterName}
                      onClick={() => handleNavigation(chapter.url)}
                      title={chapter.tooltip}
                    >
                      <img
                        src="https://sttechexperiencesassets.blob.core.windows.net/whiteboard/Next_Button.png"
                        alt="icon"
                        className={styles.chapterIcon}
                      />
                      <p className={styles.chapterText}>
                        <span
                          className={styles.chapterTitle}
                          style={{ borderBottom: "none" }}
                        >
                          {chapter.label}
                        </span>
                      </p>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>
      );
    });
  };

  const renderFlatList = (demo: any) => {
    return demo.levels.map((level: any) => (
      <div key={level.id}>
        <p
          className={`${styles.labelName} ${
            level.id === "level3" ? styles.level3Style : ""
          }`}
          onClick={() => {
            setSelectedLevel(level.id);
            setOriginalSelectedLevel(level.id);
            setShowAllLevels(demo.id === "demo4");
            setShowNewPage(demo.id);
            if (
              (level.id === "wds-architectures-gbbs-ses" ||
                level.id === "wds-architectures-gbbs-se") &&
              demo.id !== "demo3"
            ) {
              const firstActionId = "fabric-ai-snowflake-architecture";
              setTimeout(() => {
                setSelectedActionButton(firstActionId);
                setCustomImageUrl(
                  "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/Arquitectura-Futura.png",
                );
              }, 0);
            }
          }}
          style={{
            marginBottom: "4px",
            display: "flex",
            alignItems: "center",
            paddingBottom: "2px",
            paddingTop: "2px",
          }}
        >
          <img
            src="https://sttechexperiencesassets.blob.core.windows.net/whiteboard/Next_Button.png"
            alt="icon"
            style={{ width: 18, height: 18, marginRight: 8 }}
          />
          <span>{level.label}</span>
        </p>
        {level.chapters?.map((chapter: any) => (
          <div
            key={chapter.id}
            className={styles.chapterName}
            onClick={() => handleNavigation(chapter.url)}
            title={chapter.tooltip}
          >
            <img
              src="https://sttechexperiencesassets.blob.core.windows.net/whiteboard/Next_Button.png"
              alt="icon"
              className={styles.chapterIcon}
            />
            <p className={styles.chapterText}>
              <span
                className={styles.chapterTitle}
                style={{ borderBottom: "none" }}
              >
                {chapter.label}
              </span>
            </p>
          </div>
        ))}
      </div>
    ));
  };

  const handleWizardClick = () => {
    // console.log("wizard clicked");
    dispatch(setWizardOpen(true));
  };

  const scenarioMap: any = {
    "azure-ai-apps": "demo1",
    "cloud-ai-platform": "demo4",
    "data-platform": "demo2",
    "migrate-modernize": "demo3",
  };

  const handleRouteNavigate = () => {
    history.push(
      `/landing/demo2/fabric-iq-and-foundry-iq-business-tech-envisioning-whiteboard`,
    );
  };

  // shouturl logic
  // useEffect(() => {
  //   if (shortId && SHORT_URL_MAP[shortId]) {
  //     const demoId = SHORT_URL_MAP[shortId];
  //     setExpandedDemoIds([demoId]);
  //     // console.log("Auto opened demo:", demoId);
  //   }
  // }, [shortId]);

  // shouturl logic - UPDATED
useEffect(() => {
  if (shortId && SHORT_URL_MAP[shortId]) {
    const path = SHORT_URL_MAP[shortId];
    const [demoId, categoryId] = path.split('/');
    
    setExpandedDemoIds((prev) => {
      if (!prev.includes(demoId)) {
        return [...prev, demoId];
      }
      return prev;
    });
    
    if (categoryId) {
    
      setExpandedCategories((prev) => ({
        ...prev,
        [`${demoId}-${categoryId}`]: true,
      }));
      
      setTimeout(() => {
        const element = document.querySelector(
          `[data-category-id="${categoryId}"]`
        );
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }, 500);
    }
  }
}, [shortId]);

  useEffect(() => {
    if (wizardSelection?.scenario) {
      const demoId = scenarioMap[wizardSelection.scenario];

      if (demoId) {
        setExpandedDemoIds([demoId]); // open the card
        setHighlightCard(demoId); // highlight the card

        // remove highlight after 3 seconds
        setTimeout(() => {
          setHighlightCard(null);
        }, 3000);
      }
    }
  }, [wizardSelection]);

  // Add CSS animation for blinking effect
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      @keyframes blink {
        0%, 50% { opacity: 1; }
        51%, 100% { opacity: 0.3; }
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        trainingVideosRef.current &&
        !(trainingVideosRef.current as HTMLElement).contains(
          event.target as Node,
        ) &&
        showTrainingVideosDropdown
      ) {
        // Check if click is not on the popup content
        const popup = document.querySelector('[data-popup="training-videos"]');
        if (popup && !popup.contains(event.target as Node)) {
          setShowTrainingVideosDropdown(false);
        }
      }
    };

    if (showTrainingVideosDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showTrainingVideosDropdown]);

  // Update selectedLevel when selectedDemo changes
  useEffect(() => {
    if (selectedDemo?.levels?.length && !selectedLevel) {
      setSelectedLevel(selectedDemo.levels[0].id ?? null);
    }
  }, [selectedDemo, selectedLevel]);

  // Add keyboard shortcut for reset zoom (R key)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Check if the pressed key is 'R' or 'r'
      if (e.key === "R" || e.key === "r") {
        // Reset zoom and position
        setScale(1);
        setPosition({ x: 0, y: 0 });
      }
    };

    // Add event listener for keydown
    window.addEventListener("keydown", handleKeyDown);

    // Clean up event listener on component unmount
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    const isFirstTime = localStorage.getItem("firstTimeLogin");

    if (isFirstTime !== "true") {
      setShowPopup(true);
    }
  }, []);

  // Reset position when changing pages/tabs
  useEffect(() => {
    setPosition({ x: 0, y: 0 });
    setScale(1);
  }, [showNewPage]);

  // Effect to handle URL hash and expand corresponding section
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1); // Remove the '#' character
      if (hash && hashToDemoIdMap[hash]) {
        const demoId = hashToDemoIdMap[hash];
        // Expand the section if it's not already expanded
        setExpandedDemoIds((prev) => {
          if (!prev.includes(demoId)) {
            return [...prev, demoId];
          }
          return prev;
        });
        // Scroll to the section after a delay to ensure it's rendered and positioned
        setTimeout(() => {
          const element = document.querySelector(`[data-demo-id="${demoId}"]`);
          if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }, 300);
      }
    };

    // Check hash on mount
    handleHashChange();

    // Listen to hash changes
    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []); // Empty dependency array - only run on mount

  useEffect(() => {
    if (imgRef.current) {
      const imgWidth = imgRef.current.clientWidth;
      const imgHeight = imgRef.current.clientHeight;

      // Define your original coordinates here
      const originalCoords = [
        { name: "Azure Databricks", coords: [1180, 64, 950, 250] },
        {
          name: "Microsoft Purview Data Governance",
          coords: [1200, 64, 1280, 620],
        },
        { name: "Copilot", coords: [180, 70, 920, 180] },
        { name: "Azure AI Studio", coords: [1180, 300, 950, 465] },
        { name: "Azure Cosmos DB", coords: [1180, 510, 950, 610] },
      ];
      // Calculate new coordinates based on the current image size
      const updatedCoords: any = originalCoords.map((area) => {
        const adjustedCoords = area.coords.map((val, index) =>
          index % 2 === 0 ? (val / 1280) * imgWidth : (val / 720) * imgHeight,
        );
        return { ...area, coords: adjustedCoords.join(",") };
      });
      setScaledCoords(updatedCoords);
    }
  }, [imgRef.current?.clientWidth, imgRef.current?.clientHeight]);

  // Reset zoom and position when changing images
  useEffect(() => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  }, [selectedLevel, customImageUrl]);

  // Effect to handle URL parameters and set initial state
  useEffect(() => {
    if (demoId && levelId) {
      // Find the demo and level based on URL parameters
      const demo = data.heroDemos.find((d: any) => d.id === demoId);
      if (demo) {
        const level = demo.levels.find((l: any) => l.id === levelId);
        if (level) {
          // Set the state based on URL parameters
          setShowNewPage(demoId);
          setSelectedLevel(levelId);
          setOriginalSelectedLevel(levelId);
          // For demo4, show all levels
          setShowAllLevels(demo.id === "demo4");
          // Expand the demo card
          if (!isExpanded(demoId)) {
            setExpandedDemoIds((prev) => [...prev, demoId]);
          }

          // Handle action parameter if present
          if (actionId) {
            setSelectedActionButton(actionId);
            // Set custom image URL based on action
            const imageUrls = getCustomImageUrls(demoId);
            if (actionId === "high-level-arch" && imageUrls.highLevel) {
              setCustomImageUrl(imageUrls.highLevel);
            } else if (actionId === "detailed-arch" && imageUrls.detailed) {
              setCustomImageUrl(imageUrls.detailed);
            } else if (actionId === "details") {
              // For details action, show the level's URL as custom image
              if (level.url) {
                setCustomImageUrl(level.url);
              }
            } else if (actionId === "wds-ai-foundry-ref-arch") {
              // For WDS AI Foundry Reference Architecture action
              setCustomImageUrl(
                "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/WDSAIFoundryReferenceArchitecture.png",
              );
            } else if (actionId === "accelerator-architecture") {
              // For Accelerator Architecture action
              setCustomImageUrl(
                "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/unify_accelorator.png",
              );
            } else if (actionId === "fabric-ai-snowflake-architecture") {
              // For Fabric, AI, and Snowflake Integrated Architecture action
              setCustomImageUrl(
                "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/Arquitectura-Futura.png",
              );
            } else if (
              actionId === "fabric-ai-snowflake-architecture-spanish"
            ) {
              // For Fabric, AI, and Snowflake Integrated Architecture in Spanish action
              setCustomImageUrl(
                "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/Architecture-in-Spanish.png",
              );
            }
          } else if (
            (levelId === "wds-architectures-gbbs-ses" ||
              levelId === "wds-architectures-gbbs-se") &&
            demoId !== "demo3" // Exclude demo3 from automatic selection
          ) {
            // If no actionId is specified but we're on the Architectures from GBBs and SEs page,
            // automatically select the first architecture option (except for demo3)
            const firstActionId = "fabric-ai-snowflake-architecture";
            setSelectedActionButton(firstActionId);
            setCustomImageUrl(
              "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/Arquitectura-Futura.png",
            );
            // Update URL to reflect the selected action
            history.replace(`/landing/${demoId}/${levelId}/${firstActionId}`);
          }
        }
      }
    }
  }, [demoId, levelId, actionId]);

  // Effect to update URL when state changes
  useEffect(() => {
    if (showNewPage && (selectedLevel || originalSelectedLevel)) {
      const level = selectedLevel || originalSelectedLevel;
      if (level) {
        // Update the URL to reflect the current demo, level, and action
        const basePath = `/landing/${showNewPage}/${level}`;
        if (selectedActionButton) {
          history.push(`${basePath}/${selectedActionButton}`);
        } else {
          // If we're on the Architectures from GBBs and SEs page and no action is selected,
          // automatically select the first architecture option (except for demo3)
          if (
            (level === "wds-architectures-gbbs-ses" ||
              level === "wds-architectures-gbbs-se") &&
            showNewPage !== "demo3" // Exclude demo3 from automatic selection
          ) {
            const firstActionId = "fabric-ai-snowflake-architecture";
            setSelectedActionButton(firstActionId);
            setCustomImageUrl(
              "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/Arquitectura-Futura.png",
            );
            history.push(`${basePath}/${firstActionId}`);
          } else {
            history.push(basePath);
          }
        }
      }
    }
  }, [
    showNewPage,
    selectedLevel,
    originalSelectedLevel,
    selectedActionButton,
    history,
  ]);

  return (
    <>
      {!showNewPage ? (
        <>
          {/* <div className={`${styles.container} `}> */}

          <div className={styles.positionVideo}>
            <div className={styles.glowButton} onClick={handleRouteNavigate}>
              <p className={styles.glowButtontext}>
                <img
                  src="https://sttechexperiencesassets.blob.core.windows.net/whiteboard/live.png"
                  alt="imageurl"
                  width={40}
                  className={styles.zoominout}
                />
                &nbsp;Fabric IQ and Foundry IQ is live&nbsp;
                <span className={styles.clickButtontext}>here</span>
              </p>
            </div>

            <div
              className={styles.glowButton}
              onClick={() => {
                window.open(
                  "https://aka.ms/TechnicalEnvisioningWhiteboardPractice_UnifyYourDataPlatform",
                  "_blank",
                );
              }}
            >
              <p className={styles.glowButtontext}>
                <img
                  src="https://sttechexperiencesassets.blob.core.windows.net/whiteboard/live.png"
                  alt="imageurl"
                  width={40}
                  className={styles.zoominout}
                />
                &nbsp; Second Nature: Whiteboard Template Practice is now&nbsp;
                <span className={styles.clickButtontext}>here</span>
              </p>
            </div>
          </div>

          <div
            className={
              isChatOpen ? `${styles.containerMini} ` : `${styles.container} `
            }
            style={{
              width: isChatOpen ? "calc(74% - 30px)" : "",
            }}
          >
            {/* Training Videos Dropdown Menu */}
            <Popup
              anchor={trainingVideosRef.current}
              show={showTrainingVideosDropdown}
              popupClass=""
              style={{
                background: "transparent",
                boxShadow: "none",
                border: "none",
                marginTop: "10px",
                zIndex: 1020,
                marginLeft: "0",
              }}
            >
              <div
                data-popup="training-videos"
                style={{
                  background: "#fff",
                  borderRadius: "8px",
                  width: "300px",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                  padding: "4px 0",
                  border: "1px solid #e5e5e5",
                }}
              >
                {trainingVideos.map((video) => (
                  <div
                    key={video.id}
                    onClick={() => handleVideoClick(video)}
                    style={{
                      padding: "8px 12px",
                      cursor: "pointer",
                      color: "#333",
                      fontSize: "14px",
                      transition: "background-color 0.2s",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = "#f0f0f0";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "transparent";
                    }}
                  >
                    {video.name}
                  </div>
                ))}
              </div>
            </Popup>

            {/* <div className={styles.title}>CAIP Whiteboard Experience</div> */}
            <div className={styles.mapWrapper}>
              <img
                src="https://sttechexperiencesassets.blob.core.windows.net/whiteboard/Landing_page_1.png"
                alt="Demo Map"
                className={styles.mapImage}
              />

              {data.heroDemos.map((demo) => (
                <div
                  key={demo.id}
                  data-demo-id={demo.id}
                  // className={`${styles.card}`}
                  className={`${styles.card} ${
                    highlightCard === demo.id ? styles.highlightCard : ""
                  }`}
                  style={{
                    // top: demo.top,
                    top: isExpanded(demo.id) ? demo.topExpanded : demo.top,
                    left: isExpanded(demo.id) ? demo.leftExpanded : demo.left,
                    // left: demo.left,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <div
                    className={styles.cardHeader}
                    onClick={() => toggleExpand(demo.id)}
                    style={{ cursor: "pointer" }}
                  >
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-start",
                      }}
                    >
                      <p
                        className={styles.cardTitle}
                        style={{ cursor: "pointer", marginBottom: "4px" }}
                      >
                        {demo.label}
                      </p>
                      {demo.subLabel && (
                        <p
                          className={styles.subLabel}
                          style={{
                            fontSize: "12px",
                            fontWeight: 400,
                            color: "#1e1e1e",
                            margin: 0,
                            marginLeft: "8px",
                          }}
                        >
                          {demo.subLabel}
                        </p>
                      )}
                    </div>
                    <img
                      src={
                        isExpanded(demo.id)
                          ? "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/up.png" // up arrow
                          : "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/down.png" // down arrow
                      }
                      alt="Toggle"
                      className={styles.toggleIcon}
                      // onClick={() => toggleExpand(demo.id)}
                    />
                  </div>

                  {isExpanded(demo.id) && (
                    <div className={styles.cardContentScroll}>
                      {DEMO_CATEGORIES_MAP[demo.id]
                        ? // If categories exist for this demo, use the Tree Renderer
                          renderCategoryTree(demo, DEMO_CATEGORIES_MAP[demo.id])
                        : // Otherwise, use the Flat List Renderer (for demo4, etc.)
                          renderFlatList(demo)}
                    </div>
                  )}
                </div>
              ))}

              <div className={styles.position}>
                <button
                  className={styles.buttonStyle}
                  onClick={handleWizardClick}
                >
                  <div className={styles.buttondiv}>
                    <span className={styles.buttonimg}>
                      <img
                        src="https://sttechexperiencesassets.blob.core.windows.net/whiteboard/clicktostart.png"
                        alt="start"
                      />
                    </span>
                    <span className={styles.buttonpara}>
                      <span className={styles.buttonclick}>
                        Click here to see the whiteboards that matter to you.
                      </span>
                      {/* <span className={styles.buttonsub}>To see the whiteboards that matter to you</span> */}
                    </span>
                  </div>
                </button>
              </div>

              {/* <div className={styles.positionVideo}>
                <div
                  className={styles.glowButton}
                  onClick={() => {
                    window.open(
                      "https://aka.ms/TechnicalEnvisioningWhiteboardPractice_UnifyYourDataPlatform",
                      "_blank"
                    );
                  }}
                >
                  <p className={styles.glowButtontext}>
                    <img src="https://sttechexperiencesassets.blob.core.windows.net/whiteboard/live.png" alt="imageurl" width={40} />&nbsp;
                    Second Nature: Whiteboard Template Practice is now live.&nbsp;<span className={styles.clickButtontext}>Click here</span>
                  </p>
                </div>
              </div> */}
            </div>
          </div>
        </>
      ) : (
        <>
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                flexWrap: "wrap",
                gap: "10px",
                margin: "15px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "flex-end",
                  gap: "10px",
                  flex: 1,
                }}
              >
                {/* Show only selected level button initially, or all if showAllLevels is true */}
                {/* Hide "Architectures from the GBBs and SEs" button when it's selected - only show the sub-architecture buttons */}

                {selectedDemo?.levels
                  .filter(
                    (level) =>
                      level.id === (originalSelectedLevel || selectedLevel) &&
                      level.id !== "wds-architectures-gbbs-ses" &&
                      level.id !== "wds-architectures-gbbs-se",
                  )
                  .map((level) => (
                    <button
                      key={level.id}
                      onClick={() => {
                        if (selectedLevel !== level.id || !selectedLevel) {
                          setSelectedLevel(level.id);
                        }
                        setOriginalSelectedLevel(level.id);
                        setCustomImageUrl(null);
                        setSelectedActionButton(null);
                        if (showNewPage) {
                          history.push(`/landing/${showNewPage}/${level.id}`);
                        }
                      }}
                      style={{
                        padding: "5px 15px",
                        cursor: "pointer",
                        backgroundColor:
                          (originalSelectedLevel || selectedLevel) ===
                            level.id && !selectedActionButton
                            ? "#0078d4"
                            : "#fff",
                        color:
                          (originalSelectedLevel || selectedLevel) ===
                            level.id && !selectedActionButton
                            ? "white"
                            : "#525252",
                        border:
                          (originalSelectedLevel || selectedLevel) ===
                            level.id && !selectedActionButton
                            ? "1px solid #0078d4"
                            : "1px solid #adadad",
                        borderRadius: "5px",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {getButtonDisplayName(level)}
                    </button>
                  ))}

                {/* Show specific action buttons when showing single level and NOT Cloud & AI Platform demo */}
                {/* Also show action buttons for Architectures from GBBs and SEs */}
                {((!showAllLevels &&
                  showNewPage &&
                  showNewPage !== "demo4" &&
                  getActionButtons(showNewPage).length > 0) ||
                  selectedLevel === "wds-architectures-gbbs-ses" ||
                  selectedLevel === "wds-architectures-gbbs-se") && (
                  <>
                    {getActionButtons(showNewPage).map((actionButton) => {
                      const isSelected =
                        selectedActionButton === actionButton.id;
                      return (
                        <button
                          key={actionButton.id}
                          onClick={actionButton.action}
                          style={{
                            // fontSize: "16px",
                            // height: "30px",
                            transition: "background-color .3s ease",
                            outline: "none",
                            padding: "5px 15px",
                            cursor: "pointer",
                            backgroundColor: isSelected ? "#0078d4" : "#fff",
                            color: isSelected ? "white" : "#525252",
                            border: isSelected
                              ? "2px solid #0078d4"
                              : "1px solid #adadad",
                            borderRadius: "5px",
                          }}
                          title={actionButton.label}
                        >
                          {actionButton.label}
                        </button>
                      );
                    })}
                  </>
                )}
                <div
                  style={{ display: "flex", alignItems: "center", gap: "12px" }}
                >
                  {/* Home icon */}
                  <div style={{ cursor: "pointer" }}>
                    <div
                      onClick={() => {
                        setSelectedLevel(null);
                        setOriginalSelectedLevel(null);
                        setShowAllLevels(false);
                        setCustomImageUrl(null);
                        setSelectedActionButton(null);
                        setShowNewPage(null);
                        // Navigate back to /home
                        history.push("/home");
                      }}
                    >
                      <AzureHomeIcon />
                    </div>
                  </div>

                  {/* Help component */}
                  <Help demoName={selectedDemo?.label || ""} />
                </div>
              </div>
            </div>

            {/* Help component replaces the old help popup */}

            {(selectedLevelObj || customImageUrl) && (
              <>
                {/* <div
                  ref={containerRef}
                  className={styles.mapContainer}
                  style={{
                    backgroundColor: "aliceblue",
                    overflow: "hidden",
                    position: "relative",
                    height: "calc(100vh - 125px)",
                  }}
                  onWheel={handleWheelZoom}
                > */}
                <div
                  ref={containerRef}
                  className={styles.mapContainer}
                  style={{
                    backgroundColor: "aliceblue",
                    overflow: "hidden",
                    position: "relative",
                    height: "calc(100vh - 125px)",
                    width: isChatOpen ? "calc(74% - 30px)" : "100%",
                  }}
                  onWheel={handleWheelZoom}
                >
                  <img
                    ref={imgRef}
                    src={
                      // Only show image if not in demo3 with Architectures from GBBs and SEs
                      !(
                        showNewPage === "demo3" &&
                        (selectedLevel === "wds-architectures-gbbs-se" ||
                          selectedLevel === "wds-architectures-gbbs-ses")
                      )
                        ? customImageUrl || selectedLevelObj?.url || ""
                        : ""
                    }
                    alt={customImageUrl ? "Custom Architecture" : "Demo Map"}
                    className={styles.mapImageDemo}
                    style={{
                      transform: `translate(-50%, -50%) scale(${scale}) translate(${
                        position.x / scale
                      }px, ${position.y / scale}px)`,
                      transition: isDragging ? "none" : "transform 0.2s ease",
                      width: customImageUrl ? "100%" : "auto",
                      height: customImageUrl
                        ? "calc(100vh - 125px)"
                        : "calc(100vh - 125px)",
                      objectFit: customImageUrl ? "contain" : "cover",
                      maxHeight: customImageUrl
                        ? "calc(100vh - 125px)"
                        : "none",
                      cursor: isDragging ? "grabbing" : "grab", // Always show grab cursor now
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      display:
                        // Hide image if in demo3 with Architectures from GBBs and SEs
                        showNewPage === "demo3" &&
                        (selectedLevel === "wds-architectures-gbbs-se" ||
                          selectedLevel === "wds-architectures-gbbs-ses")
                          ? "none"
                          : "block",
                    }}
                    onMouseDown={handleMouseDown}
                    onMouseMove={handleMouseMove}
                    onMouseUp={handleMouseUp}
                    onMouseLeave={handleMouseLeave}
                    onTouchStart={handleTouchStart}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                  />
                  {/* Zoom controls */}
                  <div className={styles.zoomControls}>
                    <button
                      className={styles.zoomButton}
                      onClick={handleZoomIn}
                      aria-label="Zoom in"
                      title="Zoom in"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
                        <path d="M12 10h-2v2H9v-2H7V9h2V7h1v2h2v1z" />
                      </svg>
                    </button>
                    <button
                      className={styles.zoomButton}
                      onClick={handleZoomOut}
                      aria-label="Zoom out"
                      title="Zoom out"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
                        <path d="M7 9h5v1H7z" />
                      </svg>
                    </button>
                    <button
                      className={styles.zoomButton}
                      onClick={handleResetZoom}
                      aria-label="Reset zoom"
                      title="Reset zoom"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M12 6v3l4-4-4-4v3c-4.42 0-8 3.58-8 8 0 1.57.46 3.03 1.24 4.26L6.7 14.8c-.45-.83-.7-1.79-.7-2.8 0-3.31 2.69-6 6-6zm6.76 1.74L17.3 9.2c.44.84.7 1.79.7 2.8 0 3.31-2.69 6-6 6v-3l-4 4 4 4v-3c4.42 0 8-3.58 8-8 0-1.57-.46-3.03-1.24-4.26z" />
                      </svg>
                    </button>
                  </div>
                  {/* Right-click hint for panning */}
                  {scale > 1 && (
                    <div
                      style={{
                        position: "absolute",
                        bottom: "70px",
                        left: "16px",
                        background: "rgba(0, 0, 0, 0.7)",
                        color: "white",
                        padding: "5px 10px",
                        borderRadius: "4px",
                        fontSize: "12px",
                        zIndex: 10,
                      }}
                    >
                      Right-click + Drag to pan
                    </div>
                  )}
                  {/* Link icon overlay - only for regular levels, not custom architecture images */}
                  {!customImageUrl &&
                    selectedLevelObj &&
                    (selectedLevelObj.link_url || selectedLevelObj.url) && (
                      <>
                        {/* Live and Copy Whiteboard template buttons (top-right) */}
                        <div
                          style={{
                            position: "absolute",
                            top: "5px",
                            right: "8px",
                            display: "flex",
                            gap: "10px",
                            zIndex: 1001,
                            flexDirection: "column",
                          }}
                        >
                          <button
                            onClick={() =>
                              selectedLevelObj &&
                              // window.open(
                              //   "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-shkum6_microsoft_com/ESxUOZPJ92lMg-Ki1-GjYMwBoMK_Ar8PhPdpKV2nlFYhbw?e=WZt2hH"
                              // )
                              window.open(
                                selectedLevelObj.link_url ||
                                  selectedLevelObj.url,
                                "_blank",
                              )
                            }
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                selectedLevelObj &&
                                  window.open(
                                    selectedLevelObj.link_url ||
                                      selectedLevelObj.url,
                                    "_blank",
                                  );
                                // window.open(
                                //   "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-shkum6_microsoft_com/ESxUOZPJ92lMg-Ki1-GjYMwBoMK_Ar8PhPdpKV2nlFYhbw?e=WZt2hH"
                                // );
                              }
                            }}
                            className={styles.liveButton}
                            title={
                              selectedLevelObj?.link_url
                                ? "Live whiteboard"
                                : "Open image in new tab"
                            }
                            aria-label={
                              selectedLevelObj?.link_url
                                ? "Live whiteboard"
                                : "Open image in new tab"
                            }
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "8px",
                              padding: "8px 12px",
                              background: "#fff",
                              color: "#0078d4",
                              border: "1px solid #b6d4f6",
                              borderRadius: "8px",
                              cursor: "pointer",
                            }}
                          >
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z"
                                fill="#0078d4"
                              />
                            </svg>
                            <span style={{ fontWeight: 600, fontSize: 14 }}>
                              Live Whiteboard Template
                            </span>
                          </button>
                          {/* Filled Live Whiteboard Template - visible only when filled_url exists */}
                          {selectedLevelObj?.filled_url && (
                            <button
                              onClick={() =>
                                selectedLevelObj &&
                                window.open(
                                  selectedLevelObj.filled_url,
                                  "_blank",
                                )
                              }
                              onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                  e.preventDefault();
                                  selectedLevelObj &&
                                    window.open(
                                      selectedLevelObj.filled_url,
                                      "_blank",
                                    );
                                }
                              }}
                              className={styles.filledLiveButton}
                              title="Filled Live Whiteboard Template"
                              aria-label="Filled Live Whiteboard Template"
                              style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "8px",
                                padding: "8px 12px",
                                background: "#fff",
                                color: "#0078d4",
                                border: "1px solid #b6d4f6",
                                borderRadius: "8px",
                                cursor: "pointer",
                              }}
                            >
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  d="M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z"
                                  fill="#0078d4"
                                />
                              </svg>
                              <span style={{ fontWeight: 600, fontSize: 14 }}>
                                Filled Live Whiteboard Template
                              </span>
                            </button>
                          )}

                          <button
                            onClick={
                              () =>
                                selectedLevelObj &&
                                window.open(
                                  selectedLevelObj.copy_link_url ||
                                    selectedLevelObj.url,
                                  "_blank",
                                )
                              // window.open(
                              //   "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-shkum6_microsoft_com/EZ5dQt9R0jtLmhORZPsoc1YBijwv4a4LjBrxeQP0xWTiSQ?e=YrXb5R"
                              // )
                            }
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                selectedLevelObj &&
                                  window.open(
                                    selectedLevelObj.copy_link_url ||
                                      selectedLevelObj.url,
                                    "_blank",
                                  );
                                // window.open(
                                //   "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-shkum6_microsoft_com/EZ5dQt9R0jtLmhORZPsoc1YBijwv4a4LjBrxeQP0xWTiSQ?e=YrXb5R"
                                // );
                              }
                            }}
                            className={styles.copyButton}
                            title={
                              selectedLevelObj?.copy_link_url
                                ? "Copy whiteboard template"
                                : "Open image in new tab"
                            }
                            aria-label={
                              selectedLevelObj?.copy_link_url
                                ? "Copy whiteboard template"
                                : "Open image in new tab"
                            }
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "8px",
                              padding: "8px 12px",
                              background: "#fff",
                              color: "#0078d4",
                              border: "1px solid #b6d4f6",
                              borderRadius: "8px",
                              cursor: "pointer",
                            }}
                          >
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z"
                                fill="#0078d4"
                              />
                            </svg>
                            <span style={{ fontWeight: 600, fontSize: 14 }}>
                              Copy Whiteboard Template
                            </span>
                          </button>
                        </div>
                      </>
                    )}
                  {/* Link icon overlay for WDS AI Foundry Reference Architecture action */}
                  {customImageUrl &&
                    selectedActionButton === "wds-ai-foundry-ref-arch" && (
                      <>
                        {/* Live Whiteboard text - outside icon container */}
                        <div
                          style={{
                            position: "absolute",
                            top: "43px",
                            right: "-4.9%",
                            transform: "translateX(-50%)",
                            backgroundColor: "rgba(0, 120, 212, 0.9)",
                            color: "white",
                            padding: "4px 8px",
                            borderRadius: "4px",
                            fontSize: "12px",
                            fontWeight: "bold",
                            whiteSpace: "nowrap",
                            animation: "blink 1.5s infinite",
                            zIndex: 1001,
                          }}
                        >
                          Live Whiteboard Template
                        </div>
                        <div
                          className={styles.linkIconOverlay}
                          onClick={() =>
                            window.open(
                              "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3Ytam9zaGlkZV9taWNyb3NvZnRfY29t/b!i1UCjTQPfkulwZoe8Ob227LLo7rQ265Ds3fYl_63w5th-mz39oWAT7B9X1-3nDpH/01ZGUMFKB6RAKWBDR6YRB2GRTHUCKZPUZN?web=1&ring=preview",
                              "_blank",
                            )
                          }
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              window.open(
                                "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3Ytam9zaGlkZV9taWNyb3NvZnRfY29t/b!i1UCjTQPfkulwZoe8Ob227LLo7rQ265Ds3fYl_63w5th-mz39oWAT7B9X1-3nDpH/01ZGUMFKB6RAKWBDR6YRB2GRTHUCKZPUZN?web=1&ring=preview",
                                "_blank",
                              );
                            }
                          }}
                          tabIndex={0}
                          role="button"
                          aria-label="Live whiteboard"
                          title="Live whiteboard"
                        >
                          <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className={styles.linkIcon}
                          >
                            <path d="M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z" />
                          </svg>
                        </div>

                        {/* Copy Whiteboard Template text and icon */}
                        <div
                          style={{
                            position: "absolute",
                            top: "126px",
                            right: "-5%",
                            transform: "translateX(-50%)",
                            backgroundColor: "rgba(0, 120, 212, 0.9)",
                            color: "white",
                            padding: "4px 8px",
                            borderRadius: "4px",
                            fontSize: "12px",
                            fontWeight: "bold",
                            whiteSpace: "nowrap",
                            animation: "blink 1.5s infinite",
                            zIndex: 1001,
                          }}
                        >
                          Copy Whiteboard Template
                        </div>
                        <div
                          className={styles.linkIconOverlay}
                          style={{ top: "153px" }}
                          onClick={() =>
                            window.open(
                              "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/EUwJjmUK6VJOvTzwLjq8p80BlOSalwctvgbb7b_I-KZ6bg?e=TmVDK5",
                              "_blank",
                            )
                          }
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              window.open(
                                "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3Ytc2hrdW02X21pY3Jvc29mdF9jb20%3d/b!x99Pw4taXkSDbuLXPh0HQIJ2_lhADoBAu4Uf9eUFP8BoLCl6hN3ST4ImyQ-AweMM/01UPXVJFIEQOOZPU5NAZE3KRDNIA2LUTLT?fromShare=true&ring=preview",
                                "_blank",
                              );
                            }
                          }}
                          tabIndex={0}
                          role="button"
                          aria-label="Copy whiteboard template"
                          title="Copy whiteboard template"
                        >
                          <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className={styles.linkIcon}
                          >
                            <path d="M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z" />
                          </svg>
                        </div>
                      </>
                    )}
                  {/* Link icon overlay for Accelerator Architecture action */}
                  {customImageUrl &&
                    selectedActionButton === "accelerator-architecture" && (
                      <>
                        <div
                          style={{
                            position: "absolute",
                            top: "5px",
                            right: "8px",
                            display: "flex",
                            gap: "10px",
                            zIndex: 1001,
                            flexDirection: "column",
                          }}
                        >
                          <button
                            onClick={
                              () =>
                                selectedLevelObj &&
                                window.open(
                                  "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3Ytc2hrdW02X21pY3Jvc29mdF9jb20%3d/b!x99Pw4taXkSDbuLXPh0HQIJ2_lhADoBAu4Uf9eUFP8BoLCl6hN3ST4ImyQ-AweMM/01UPXVJFIEQOOZPU5NAZE3KRDNIA2LUTLT?fromShare=true&ring=preview",
                                )
                              // window.open(
                              //   selectedLevelObj.link_url || selectedLevelObj.url,
                              //   "_blank"
                              // )
                            }
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                selectedLevelObj &&
                                  window.open(
                                    selectedLevelObj.link_url ||
                                      selectedLevelObj.url,
                                    "_blank",
                                  );
                                // window.open(
                                //   "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-shkum6_microsoft_com/ESxUOZPJ92lMg-Ki1-GjYMwBoMK_Ar8PhPdpKV2nlFYhbw?e=WZt2hH"
                                // );
                              }
                            }}
                            className={styles.liveButton}
                            title={
                              selectedLevelObj?.link_url
                                ? "Live whiteboard"
                                : "Open image in new tab"
                            }
                            aria-label={
                              selectedLevelObj?.link_url
                                ? "Live whiteboard"
                                : "Open image in new tab"
                            }
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "8px",
                              padding: "8px 12px",
                              background: "#fff",
                              color: "#0078d4",
                              border: "1px solid #b6d4f6",
                              borderRadius: "8px",
                              cursor: "pointer",
                            }}
                          >
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z"
                                fill="#0078d4"
                              />
                            </svg>
                            <span style={{ fontWeight: 600, fontSize: 14 }}>
                              Live Whiteboard Template
                            </span>
                          </button>

                          <button
                            onClick={() =>
                              selectedLevelObj &&
                              window.open(
                                "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3Ytc2hrdW02X21pY3Jvc29mdF9jb20%3d/b!x99Pw4taXkSDbuLXPh0HQIJ2_lhADoBAu4Uf9eUFP8BoLCl6hN3ST4ImyQ-AweMM/01UPXVJFIEQOOZPU5NAZE3KRDNIA2LUTLT?fromShare=true&ring=preview",
                              )
                            }
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                selectedLevelObj &&
                                  // window.open(
                                  //   selectedLevelObj.copy_link_url ||
                                  //     selectedLevelObj.url,
                                  //   "_blank"
                                  // );
                                  window.open(
                                    "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3Ytc2hrdW02X21pY3Jvc29mdF9jb20%3d/b!x99Pw4taXkSDbuLXPh0HQIJ2_lhADoBAu4Uf9eUFP8BoLCl6hN3ST4ImyQ-AweMM/01UPXVJFIEQOOZPU5NAZE3KRDNIA2LUTLT?fromShare=true&ring=preview",
                                  );
                              }
                            }}
                            className={styles.copyButton}
                            title={
                              selectedLevelObj?.copy_link_url
                                ? "Copy whiteboard template"
                                : "Open image in new tab"
                            }
                            aria-label={
                              selectedLevelObj?.copy_link_url
                                ? "Copy whiteboard template"
                                : "Open image in new tab"
                            }
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "8px",
                              padding: "8px 12px",
                              background: "#fff",
                              color: "#0078d4",
                              border: "1px solid #b6d4f6",
                              borderRadius: "8px",
                              cursor: "pointer",
                            }}
                          >
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z"
                                fill="#0078d4"
                              />
                            </svg>
                            <span style={{ fontWeight: 600, fontSize: 14 }}>
                              Copy Whiteboard Template
                            </span>
                          </button>
                        </div>
                      </>
                    )}
                  {/* Link icon overlay for Fabric, AI, and Snowflake Integrated Architecture action */}
                  {customImageUrl &&
                    selectedActionButton ===
                      "fabric-ai-snowflake-architecture" && (
                      <>
                        {/* Live Whiteboard Template button (top-right) */}
                        <div
                          style={{
                            position: "absolute",
                            top: "5px",
                            right: "8px",
                            display: "flex",
                            gap: "10px",
                            zIndex: 1001,
                            flexDirection: "column",
                          }}
                        >
                          <button
                            onClick={() =>
                              window.open(
                                "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3YtbWl0aGl5YWRhdl9taWNyb3NvZnRfY29t/b!ai191mwolUWXa0TVfbMw7nD7AKLHYJ9DqUYu0sewtqe4mu9AcM-JQ7R_2glsvu9G/01Z5EFWT5URJFWB7FDTFBI2APAJYLGS5FT?share=EbSKS2D8o5lCjQHgThZpdLMBH492xbKBd20GT7abizZ6Rg&ring=preview",
                                "_blank",
                              )
                            }
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                window.open(
                                  "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3YtbWl0aGl5YWRhdl9taWNyb3NvZnRfY29t/b!ai191mwolUWXa0TVfbMw7nD7AKLHYJ9DqUYu0sewtqe4mu9AcM-JQ7R_2glsvu9G/01Z5EFWT5URJFWB7FDTFBI2APAJYLGS5FT?share=EbSKS2D8o5lCjQHgThZpdLMBH492xbKBd20GT7abizZ6Rg&ring=preview",
                                  "_blank",
                                );
                              }
                            }}
                            className={styles.liveButton}
                            title="Live whiteboard template"
                            aria-label="Live whiteboard template"
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "8px",
                              padding: "8px 12px",
                              background: "#fff",
                              color: "#0078d4",
                              border: "1px solid #b6d4f6",
                              borderRadius: "8px",
                              cursor: "pointer",
                            }}
                          >
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z"
                                fill="#0078d4"
                              />
                            </svg>
                            <span style={{ fontWeight: 600, fontSize: 14 }}>
                              Live Whiteboard Template
                            </span>
                          </button>
                          <button
                            onClick={() =>
                              selectedLevelObj &&
                              window.open(
                                "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/EZrmW294wB1GvTikiJPLxL0BzeH_sFmBXc6tkoPRXwtPHw?e=3vzpnW",
                              )
                            }
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                selectedLevelObj &&
                                  // window.open(
                                  //   selectedLevelObj.copy_link_url ||
                                  //     selectedLevelObj.url,
                                  //   "_blank"
                                  // );
                                  window.open(
                                    "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/EZrmW294wB1GvTikiJPLxL0BzeH_sFmBXc6tkoPRXwtPHw?e=3vzpnW",
                                  );
                              }
                            }}
                            className={styles.copyButton}
                            title={
                              selectedLevelObj?.copy_link_url
                                ? "Copy whiteboard template"
                                : "Open image in new tab"
                            }
                            aria-label={
                              selectedLevelObj?.copy_link_url
                                ? "Copy whiteboard template"
                                : "Open image in new tab"
                            }
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "8px",
                              padding: "8px 12px",
                              background: "#fff",
                              color: "#0078d4",
                              border: "1px solid #b6d4f6",
                              borderRadius: "8px",
                              cursor: "pointer",
                            }}
                          >
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z"
                                fill="#0078d4"
                              />
                            </svg>
                            <span style={{ fontWeight: 600, fontSize: 14 }}>
                              Copy Whiteboard Template
                            </span>
                          </button>
                        </div>
                      </>
                    )}
                  {/* Link icon overlay for Fabric, AI, and Snowflake Integrated Architecture in Spanish action */}
                  {customImageUrl &&
                    selectedActionButton ===
                      "fabric-ai-snowflake-architecture-spanish" && (
                      <>
                        {/* Live Whiteboard Template button (top-right) */}
                        <div
                          style={{
                            position: "absolute",
                            top: "5px",
                            right: "8px",
                            display: "flex",
                            gap: "10px",
                            zIndex: 1001,
                            flexDirection: "column",
                          }}
                        >
                          <button
                            onClick={() =>
                              window.open(
                                "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3YtbWl0aGl5YWRhdl9taWNyb3NvZnRfY29t/b!ai191mwolUWXa0TVfbMw7nD7AKLHYJ9DqUYu0sewtqe4mu9AcM-JQ7R_2glsvu9G/01Z5EFWT5QEMWTLSPAVRCKM63DGWHIOZVW?ring=preview",
                                "_blank",
                              )
                            }
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                window.open(
                                  "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3YtbWl0aGl5YWRhdl9taWNyb3NvZnRfY29t/b!ai191mwolUWXa0TVfbMw7nD7AKLHYJ9DqUYu0sewtqe4mu9AcM-JQ7R_2glsvu9G/01Z5EFWT5QEMWTLSPAVRCKM63DGWHIOZVW?ring=preview",
                                  "_blank",
                                );
                              }
                            }}
                            className={styles.liveButton}
                            title="Live whiteboard template"
                            aria-label="Live whiteboard template"
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "8px",
                              padding: "8px 12px",
                              background: "#fff",
                              color: "#0078d4",
                              border: "1px solid #b6d4f6",
                              borderRadius: "8px",
                              cursor: "pointer",
                            }}
                          >
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z"
                                fill="#0078d4"
                              />
                            </svg>
                            <span style={{ fontWeight: 600, fontSize: 14 }}>
                              Live Whiteboard Template
                            </span>
                          </button>

                          <button
                            onClick={() =>
                              selectedLevelObj &&
                              window.open(
                                "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/EaNJrUz3QAxKrFH8iQF9OjABYWPCTaq_anhYuXBL6InyTg?e=QkM2un",
                              )
                            }
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                selectedLevelObj &&
                                  // window.open(
                                  //   selectedLevelObj.copy_link_url ||
                                  //     selectedLevelObj.url,
                                  //   "_blank"
                                  // );
                                  window.open(
                                    "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/EaNJrUz3QAxKrFH8iQF9OjABYWPCTaq_anhYuXBL6InyTg?e=QkM2un",
                                  );
                              }
                            }}
                            className={styles.copyButton}
                            title={
                              selectedLevelObj?.copy_link_url
                                ? "Copy whiteboard template"
                                : "Open image in new tab"
                            }
                            aria-label={
                              selectedLevelObj?.copy_link_url
                                ? "Copy whiteboard template"
                                : "Open image in new tab"
                            }
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "8px",
                              padding: "8px 12px",
                              background: "#fff",
                              color: "#0078d4",
                              border: "1px solid #b6d4f6",
                              borderRadius: "8px",
                              cursor: "pointer",
                            }}
                          >
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z"
                                fill="#0078d4"
                              />
                            </svg>
                            <span style={{ fontWeight: 600, fontSize: 14 }}>
                              Copy Whiteboard Template
                            </span>
                          </button>
                        </div>
                      </>
                    )}
                </div>
              </>
            )}
          </div>
        </>
      )}

      {/* Video Modal */}
      {showVideoModal && (
        <Modal
          show={showVideoModal}
          onClose={handleCloseVideoModal}
          styleName={styles.videoModal}
        >
          {selectedVideo && (
            <div style={{ width: "80vw", maxWidth: "1200px", padding: "12px" }}>
              <h2
                style={{
                  marginBottom: "12px",
                  color: "#0078d4",
                  fontSize: "18px",
                  marginTop: "0",
                }}
              >
                {selectedVideo.label || selectedVideo.name}
              </h2>
              <div
                style={{
                  width: "100%",
                  height: "60vh",
                  position: "relative",
                  zIndex: 10003,
                }}
              >
                {selectedVideo.url ? (
                  <Video
                    id={`training-video-${selectedVideo.id}`}
                    src={selectedVideo.url}
                    autoPlay={true}
                    height="100%"
                  />
                ) : (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      height: "100%",
                      backgroundColor: "#f5f5f5",
                      borderRadius: "8px",
                      color: "#666",
                    }}
                  >
                    <p>
                      Video URL not configured. Please add a video URL for{" "}
                      {selectedVideo.name}.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </Modal>
      )}

      {/* Whiteboard Experiences Site Training Video Modal */}
      {showTeaserVideoModal && (
        <Modal
          show={showTeaserVideoModal}
          onClose={handleCloseTeaserVideoModal}
          styleName={styles.videoModal}
        >
          <div style={{ width: "80vw", maxWidth: "1200px", padding: "12px" }}>
            <h2
              style={{
                marginBottom: "12px",
                color: "#0078d4",
                fontSize: "18px",
                marginTop: "0",
              }}
            >
              Whiteboard Experiences Site Training Video
            </h2>
            <div
              style={{
                width: "100%",
                height: "60vh",
                position: "relative",
                zIndex: 10003,
              }}
            >
              <Video
                id="teaser-video"
                // src="https://ep-default-mediakind-common-demo.eastus.streaming.mediakind.com/57a226af-394b-4617-9264-8cb520de8e0a/WhiteboardVideoTeaserV2.ism/manifest(format=m3u8-cmaf)"
                src="https://ep-default-mediakind-common-demo.eastus.streaming.mediakind.com/3bf8ba04-4ab1-4172-b6c0-9f9d71e93224/CAIP SE Whiteboarding and Whiteb.ism/manifest(format=m3u8-cmaf)"
                autoPlay={true}
                height="100%"
              />
            </div>
          </div>
        </Modal>
      )}

      {/* this is wizard  */}
      {wizardOpen && <Wizard />}
    </>
  );
};
