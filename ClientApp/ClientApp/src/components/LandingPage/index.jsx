import { useState, useEffect, useRef } from "react";
import styles from "./styles.module.scss";
import Expanded from "./Expanded";

const data = {
  id: "cloud",
  label: "Cloud & AI Platforms",
  heroDemos: [
    {
      id: "demo1",
      label: "Innovate with Azure AI Apps & Agents",
      subLabel: "The Customer's Journey",
      positionClass: "appsAgentsBox",
      topExpanded: "27%",
      leftExpanded: "14%",
      top: "19%",
      left: "14%",
      levels: [
        {
          id: "s1alevel1",
          label: "Level 1: End-to-End Demo (7 mins)",
        },
        {
          id: "level2",
          label: "Level 2: Technical Demos",
          chapters: [
            {
              id: "chapter-l2-1",
              label: "Multimodal AI Shopping Assistant with GPT-4o",
              url: "#/elevated-customer-experience",
              tooltip: "Helps customers shop using voice, vision, and chat.",
            },
            {
              id: "chapter-l2-4",
              label: "Seamless Agent Orchestration Across Channels",
              url: "#/seamless-agent-orchestration-across-channels",
            },
            {
              id: "chapter-l2-5",
              label: "Responsible AI and Enterprise-Grade Security",
              url: "#/responsible-AI-enterprise-grade-security",
            },
          ],
        },
      ],
    },
    {
      id: "demo1a",
      label: "Innovate with Azure AI Apps & Agents",
      subLabel: "The Developer's Journey",
      positionClass: "developerJourneyBox",
      topExpanded: "18%",
      leftExpanded: "77%",
      top: "7%",
      left: "75%",
      levels: [
        {
          id: "s1blevel1",
          label: "Level 1: End-to-End Demo (7 mins)",
          chapters: [],
        },
        {
          id: "level2",
          label: "Level 2: Technical Demos",
          chapters: [
            {
              id: "chapter-d1a-l2-2",
              label: "Working with Legacy Code Using GitHub Copilot",
              url: "#/working-with-legacy",
            },
            {
              id: "chapter4",
              label: "Responsible AI Integration with AI Foundry",
              url: "#/ai-integration-with-foundry",
            },
            {
              id: "chapter-d1a-l2-1",
              label: "Environment Provisioning",
              url: "#/environment-provisioning",
            },
            {
              id: "chapter6",
              label: "From Dev to Prod in One Click",
              url: "#/from-dev-to-prod-in-one-click",
            },
          ],
        },
      ],
    },
    {
      id: "demo2",
      label: "Unify your Data Platform ",
      positionClass: "dataPlatformBox",
      topExpanded: "71%",
      leftExpanded: "86%",
      top: "54.5%",
      left: "86%",
      bgImages:
        "https://sttechexperiencesassets.blob.core.windows.net/techexperience/UnifiyDataBg.png",
      levels: [
        {
          id: "e2eL2",
          label: "Level 1: End-to-End Demo (7 mins)",
        },
        {
          id: "level2",
          label: "Level 2: Technical Demos",
          chapters: [
            {
              id: "chapter-d2-l2-1",
              label: "Unified Data Foundation with OneLake",
              url: "#/data-engineering",
            },
            {
              id: "chapter-d2-l2-3",
              label: "Real-Time Insights with Fabric Real-Time Intelligence",
              url: "#/real-time-Insights",
            },
            {
              id: "chapter-d2-l2-4",
              label: "Fabric IQ (Ontology)",
              url: "#/fabric-iq-ontology",
            },
            {
              id: "chapter-d2-l2-5",
              label: "Operations Agent",
              url: "#/operations-agent",
            },
            {
              id: "chapter-d2-l2-8",
              label: "Unify and Govern your Data with Azure Databricks",
              url: "#/unify-and-govern-your-data-with-azure-databricks",
            },
            {
              id: "chapter-d2-l2-4",
              label: "AI Agents for Smarter Operations",
              url: "#/ai-agents",
            },
            {
              id: "chapter-d2-l2-5",
              label: "Business Analysis with Power BI + Copilot",
              url: "#/copilot-for-power-bi-in-fabric",
            },
            {
              id: "chapter-d2-l2-6",
              label: "Data Science + AI Workflows",
              url: "#/copilot-for-data-science-in-fabric",
            },
            {
              id: "chapter-d2-l2-7",
              label: "Security, Governance & Compliance",
              url: "#/security-governance-and-scaling",
            },
            {
              id: "chapter-l2-2",
              label: "Smart Recovery with Inventory Lookup and Price Matching",
              url: "#/smart-recovery-inventory-lookup",
            },
            {
              id: "chapter-d2-l2-9",
              label: "360° Customer Insights",
              url: "#/customer-insights",
            },
            {
              id: "chapter-d2-l2-11",
              label: "Power BI Agent for M365 Copilot",
              url: "#/power-bi-agent-m365-copilot",
            },
            {
              id: "chapter-d2-l2-12",
              label: "Outbound Access & Customer Managed Keys",
              url: "#/outbound-access-protection",
            },
            {
              id: "chapter8",
              label: "Synapse to Fabric using Migration Assistant",
              url: "#/synapse-to-fabric-using-migration-assistant",
            },
          ],
        },
      ],
    },
    {
      id: "demo3",
      label: "Migrate & Modernize Your Estate",
      positionClass: "dataEstateBox",
      topExpanded: "69%",
      leftExpanded: "24%",
      top: "63%",
      left: "24%",
      bgImages:
        "https://sttechexperiencesassets.blob.core.windows.net/techexperience/UnifiyDataBg.png",
      levels: [
        {
          id: "s3level1",
          label: "Level 1: End-to-End Demo (7 mins)",
        },
        {
          id: "level2",
          label: "Level 2: Technical Demos",
          chapters: [
            {
              id: "chapter-de-l2-1",
              label: "On-Premises Monolithic Application Assessment",
              url: "#/on-premises-application-assessment",
            },
            {
              id: "chapter2",
              label: "Migration to Azure",
              url: "#/migration-to-azure",
            },
            {
              id: "chapter4",
              label: "Code Modernization Planning with GitHub",
              url: "#/code-modernization",
            },
            {
              id: "chapter5",
              label: "Legacy Code Modernization: (Java and .NET)",
              url: "#/legacy-code",
            },
            {
              id: "chapter6",
              label: "Deploying to Azure Kubernetes Service (AKS)",
              url: "#/deploying-to-azure",
            },
            {
              id: "chapter7",
              label: "Security, Monitoring and Cost Optimization",
              url: "#/security-monitoring",
            },
          ],
        },
      ],
    },
  ],
};

export const LandingPage = () => {
  const [expandedDemoIds, setExpandedDemoIds] = useState([]);
  const [showPopup, setShowPopup] = useState(false);

  const snackableToDemoMap = {
    "1A": "demo1",
    "1B": "demo1a",
    "2": "demo2",
    "3": "demo3",
  };

  const handleAgree = () => {
    localStorage.setItem("firstTimeLogin", "true");
    setShowPopup(false);
  };

  useEffect(() => {
    const isFirstTime = localStorage.getItem("firstTimeLogin");
    if (isFirstTime !== "true") {
      setShowPopup(true);
    }
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      const queryString = hash.split("?")[1];
      if (!queryString) return;

      const params = new URLSearchParams(queryString);
      const demoKey = params.get("demo");
      if (demoKey) {
        const matchedDemoId = snackableToDemoMap[demoKey];
        if (matchedDemoId) {
          setExpandedDemoIds([matchedDemoId]);
        }
      }
    };

    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  const handleLevelRedirect = (demoId) => {
    switch (demoId) {
      case "demo1":
        window.location.href = "#/world-map";
        break;
      case "demo1a":
        window.location.href = "#/developer-journey-overview";
        break;
      case "demo2":
        window.location.href = "#/data-platform-overview";
        break;
      case "demo3":
        window.location.href = "#/world-map";
        break;
      default:
        window.location.href = "#/wip";
        break;
    }
  };

  const toggleExpand = (demoId) => {
    setExpandedDemoIds((prev) =>
      prev.includes(demoId)
        ? prev.filter((id) => id !== demoId)
        : [...prev, demoId]
    );
  };

  const isExpanded = (demoId) => expandedDemoIds.includes(demoId);

  const handleNavigation = (url) => {
    if (url.includes("demomap")) {
      window.open(url, "_blank");
    } else {
      window.location.href = url;
    }
  };

  // New data for snackable selection items using the Expanded component format
  const snackableItems = [
    {
      id: "item1",
      title: "Demos to showcase art of the possible",
      description: "Azure Hero Demos\nand DREAM Demos",
      additionalText: [
        "L200 and L300 live hosted and click-by-click demos for Specialists, SEs and GBBs for BDMs & TDMs.",
        "Interactive demos for practical, real-world solutions and proven best practices."
      ],
      number: "1",
      position: { top: "50%", left: "44%" }
    },
    {
      id: "item2", 
      title: "Whiteboards to do technical envisioning and ADSs",
      description: "CAIP DREAM Whiteboards",
      additionalText: [
        "A central repository of MS Whiteboard templates of CAIP reference architectures for SEs, GBBs and Specialists, by solution plays from Engg. and GBBs.",
        "Created a copilot that turns whiteboard architecture sketches into deployable Bicep templates, enabling faster deal closure."
      ],
      number: "2",
      position: { top: "58%", left: "24%" }
    },
    {
      id: "item3",
      title: "Solution accelerators for faster deployments",
      description: "Gold Standard Accelerators, DREAM PoC Accelerators",
      additionalText: [
        "Based on Hero Demos content and story among other artifacts, we have a spectrum of Pre-built Gold Standard and DREAM PoC Accelerators.",
        "Rapid deployment of Proof-of-Concept (PoC) Accelerators and Solution Accelerators."
      ],
      number: "3",
      position: { top: "40%", left: "10%" }
    },
    {
      id: "item4",
      title: "Hands-on Labs for Level 300 immersive experience",
      description: "DREAM HOLs and WWL HOLs",
      additionalText: [
        "Practical, guided hands-on labs designed for experiential learning in a controlled environment.",
        "Sellers get L300 level hands-on guided experience of CAIP solutions."
      ],
      number: "4",
      position: { top: "15%", left: "25%" }
    },
    {
      id: "item5",
      title: "Workshops for all inclusive experience for sellers, partners and customers",
      description: "Tech Workshops & DREAM Workshops",
      additionalText: [
        "Worked with WWL to reuse hero assets such as demos, whiteboards, Accelerators and HOLs for them to create Tech workshops.",
        "Facilitated workshops offer structured, hands-on learning experiences tailored to specific technical and business needs."
      ],
      number: "5",
      position: { top: "23%", left: "45%" }
    },
    {
      id: "item6",
      title: "Events with captivating in-person, virtual and/or On-Demand experiences",
      description: "Skilling events & CAIP TV",
      additionalText: [
        "Interactive Tech Summits / Live shows",
        "On Demand - CAIP TV: Access micro-learning videos and seller-led showcases",
        "OLTs and On Demand - Second Nature AI"
      ],
      number: "6",
      position: { top: "30%", left: "63%" }
    }
  ];

  return (
    <div className={styles.container}>
      {/* Render the snackable selection items when on snackable-selection page */}
      {window.location.hash === "#/snackable-selection" ? (
        <div className={styles.snackableMapWrapper}>
          <img
            src="https://sttechexperiencesassets.blob.core.windows.net/techexperience/landing-page.png"
            alt="Snackable Selection Map"
            className={styles.mapImage}
          />
          
          {snackableItems.map((item) => (
            <Expanded
              key={item.id}
              title={item.title}
              description={item.description}
              additionalText={item.additionalText}
              number={item.number}
              position={item.position}
            />
          ))}
        </div>
      ) : (
        // Original demo map for other pages
        <div className={styles.mapWrapper}>
          <img
            src="https://sttechexperiencesassets.blob.core.windows.net/techexperience/landing-page.png"
            alt="Demo Map"
            className={styles.mapImage}
          />

          {data.heroDemos.map((demo) => (
            <div
              key={demo.id}
              className={styles.card}
              style={{
                top: isExpanded(demo.id) ? demo.topExpanded : demo.top,
                left: isExpanded(demo.id) ? demo.leftExpanded : demo.left,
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
                      ? "https://sttechexperiencesassets.blob.core.windows.net/techexperience/up.png"
                      : "https://sttechexperiencesassets.blob.core.windows.net/techexperience/down.png"
                  }
                  alt="Toggle"
                  className={styles.toggleIcon}
                />
              </div>

              {isExpanded(demo.id) && (
                <div className={styles.cardContentScroll}>
                  {demo.levels.map((level) => (
                    <div key={level.id}>
                      <p
                        className={`${styles.labelName} ${
                          level.id === "level3" ? styles.level3Style : ""
                        }`}
                        onClick={() => {
                          if (level.id === "level1") {
                            handleLevelRedirect(demo.id);
                          } else if (level.id === "level3") {
                            window.open(
                              "https://azure-data-ai-demomap-uat.azurewebsites.net/herodemos",
                              "_blank"
                            );
                          } else if (level.id === "s3level1") {
                            window.location.href = "#/scenario3";
                          } else if (level.id === "s1blevel1") {
                            window.location.href = "#/scenario1B";
                          } else if (level.id === "s1alevel1") {
                            window.location.href = "#/scenario1A";
                          } else if (level.id === "e2eL2") {
                            window.location.href = "#/scenario2";
                          }
                        }}
                        style={{ marginBottom: "4px" }}
                      >
                        {level.label}
                      </p>
                      {level.chapters?.map((chapter) => (
                        <div
                          key={chapter.id}
                          className={styles.chapterName}
                          onClick={() => handleNavigation(chapter.url)}
                          title={chapter.tooltip}
                        >
                          <img
                            src="https://sttechexperiencesassets.blob.core.windows.net/techexperience/Next_Button.png"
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
          ))}
        </div>
      )}
    </div>
  );
};

