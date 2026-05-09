import { useState, useEffect } from "react";
import { useHistory } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedMenuItem } from "../../slices";
import AzureHomeIcon from "../../assets/AzureHomeIcon";
import styles from "./styles.module.scss";
import Expanded from "./Expanded";

const LandingPageMap = () => {
  const [expandedDemoIds, setExpandedDemoIds] = useState([]);
  const history = useHistory();
  const dispatch = useDispatch();
  const { isChatOpen } = useSelector((state) => state.demo || {});

  const snackableItems = [
    {
      id: "item1",
      title: "Azure Hero Demos\nand DREAM Demos",
      description: "Demos to showcase the art of the possible",
      additionalText: [
        "This experience includes L200 and L300 live hosted and click-by-click BDM & TDM demos for Solution Engineers (SEs), Specialists and GBBs.",
        "Access interactive demos for practical, real-world solutions and proven best practices."
      ],
      links: [
        { url: "https://aka.ms/azureherodemos", label: "aka.ms/azureherodemos" },
        { url: "https://aka.ms/dreamdemos", label: "aka.ms/dreamdemos" },
        { url: "https://microsoft.sharepoint.com/:v:/r/teams/CloudAIPlatformReadiness/Event%20Recordings/Hero%20Demo%20-%20Unify%20your%20Data%20Platform%20-%20Sanjay%20Soni.mp4?csf=1&web=1&e=8DMRjD&nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJTdHJlYW1XZWJBcHAiLCJyZWZlcnJhbFZpZXciOiJTaGFyZURpYWxvZy1MaW5rIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXcifX0%3D", label: "Teaser video" }
      ],
      number: "1",
      position: { top: "55%", left: "55%" },
      classname: "card1",
      smallPosition: { top: "35%", left: "49%" }
    },
    {
      id: "item2", 
      title: "CAIP DREAM Whiteboards",
      description: "Whiteboards for technical and business envisioning",
      additionalText: [
        "This is a central repository of Microsoft Whiteboard architecture templates for CAIP. These reference architectures are for SEs, GBBs and Specialists, grouped by solution plays sourced from Engineering, GBBs, Solution Engineers (SEs) and Specialists.",
        "Use the Copilot to turn whiteboard architecture sketches into deployable Bicep templates and close the deal faster than ever before."
      ],
      links: [
        { url: "https://dreamarchitectures.azurewebsites.net/map", label: "aka.ms/dreamwhiteboards​" },
        { url: "https://microsoft-my.sharepoint.com/:v:/p/ssoni/IQBpFRGz-DS0SKk1WF8wqh4lAZVaGyeC8H_ZaOIH9iiLMos?nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJPbmVEcml2ZUZvckJ1c2luZXNzIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXciLCJyZWZlcnJhbFZpZXciOiJNeUZpbGVzTGlua0NvcHkifX0&e=CJsJNG", label: "Teaser video" }
      ],
      number: "2",
      position: { top: "68%", left: "35%" },
      classname: "card2",
      smallPosition: { top: "45%", left: "28%" }
    },
    {
      id: "item3",
      title: "Gold Standard Accelerators",
      description: "Solution accelerators for faster deployments",
      additionalText: [
        "Explore a spectrum of Pre-built Gold Standard and DREAM PoC Accelerators.",
        "This experience aims to help you rapidly deploy Proof-of-Concept (PoC) Accelerators and Gold Standard  Accelerators to expedite deal closure."
      ],
      links: [
        { url: "https://mcaps.accelerators.ms/", label: "https://mcaps.accelerators.ms/​" },
        { url: "https://github.com/microsoft/Azure-Analytics-and-AI-Engagement/blob/main/README.md", label: "aka.ms/dpoc​" }
      ],
      number: "3",
      position: { top: "48%", left: "16%" },
      classname: "card3",
      smallPosition: { top: "20%", left: "13%" },
    },
    {
      id: "item4",
      title: "CAIP HOLs",
      description: "Hands-on Labs for  L300 immersive learning",
      additionalText: [
        "Explore practical, guided hands-on labs designed for experiential learning in a controlled environment.",
        "Sellers get L300 hands-on, guided experience of CAIP solutions."
      ],
      links: [
        { url: "https://microsoft.sharepoint.com/teams/MCAPSAcademy/SitePages/Technical-Workshops.aspx?xsdata=MDV8MDJ8fDMwYjVkNjg0Yzg3MTQxYTQzZWU4MDhkZGQ1MTc5YWZifDcyZjk4OGJmODZmMTQxYWY5MWFiMmQ3Y2QwMTFkYjQ3fDB8MHw2Mzg5MDEwMTk1MTc1OTk0NjR8VW5rbm93bnxWR1ZoYlhOVFpXTjFjbWwwZVZObGNuWnBZMlY4ZXlKRFFTSTZJbFJsWVcxelgwRlVVRk5sY25acFkyVmZVMUJQVEU5R0lpd2lWaUk2SWpBdU1DNHdNREF3SWl3aVVDSTZJbGRwYmpNeUlpd2lRVTRpT2lKUGRHaGxjaUlzSWxkVUlqb3hNWDA9fDF8TDJOb1lYUnpMekU1T2pZME1HRXhZVEprT1RreE9UUTVaV0k0TlROaE5qazFZalUzTURnek5qWTJRSFJvY21WaFpDNTJNaTl0WlhOellXZGxjeTh4TnpVME5UQTFNVFV3T1RBeHxmN2YyNzVmNDExYjc0YzJmZDg4NTA4ZGRkNTE3OWFmYXw4ZDJhZWExNGM0YWE0ZDFjOWRjMTY2OWRkMzNiYWE2Mw%3D%3D&sdata=UDFWM25OWnVPS2Y5UEZvQzY0TmlqeUdEYlVVV1ZGYkxvVlBKbkV4cmkxND0%3D&ovuser=72f988bf-86f1-41af-91ab-2d7cd011db47%2Chopero%40microsoft.com&OR=Teams-HL&CT=1754506328208&clickparams=eyJBcHBOYW1lIjoiVGVhbXMtRGVza3RvcCIsIkFwcFZlcnNpb24iOiI0OS8yNTA3MTcxNDgxMSIsIkhhc0ZlZGVyYXRlZFVzZXIiOmZhbHNlfQ%3D%3D", label: "aka.ms/DREAMLabs​" },
        { url: "https://aka.ms/techlabs", label: "aka.ms/techlabs​" }
        
      ],
      number: "4",
      position: { top: "10%", left: "40%" },
      classname: "card4",
      smallPosition: { top: "5%", left: "43%" }
    },
    {
      id: "item5",
      title: "Tech Workshops",
      description: "An all-inclusive experience",
      additionalText: [
        "Created in collaboration with WWL, this experience contains hero assets such as demos, whiteboards, accelerators and HoLs to create Tech Workshops.",
        "These facilitated workshops offer structured, hands-on learning experiences tailored to specific technical and business needs."
      ],
      links: [
        { url: "https://microsoft.sharepoint.com/teams/MCAPSAcademy/SitePages/Technical-Workshops.aspx?xsdata=MDV8MDJ8fDMwYjVkNjg0Yzg3MTQxYTQzZWU4MDhkZGQ1MTc5YWZifDcyZjk4OGJmODZmMTQxYWY5MWFiMmQ3Y2QwMTFkYjQ3fDB8MHw2Mzg5MDEwMTk1MTc1OTk0NjR8VW5rbm93bnxWR1ZoYlhOVFpXTjFjbWwwZVZObGNuWnBZMlY4ZXlKRFFTSTZJbFJsWVcxelgwRlVVRk5sY25acFkyVmZVMUJQVEU5R0lpd2lWaUk2SWpBdU1DNHdNREF3SWl3aVVDSTZJbGRwYmpNeUlpd2lRVTRpT2lKUGRHaGxjaUlzSWxkVUlqb3hNWDA9fDF8TDJOb1lYUnpMekU1T2pZME1HRXhZVEprT1RreE9UUTVaV0k0TlROaE5qazFZalUzTURnek5qWTJRSFJvY21WaFpDNTJNaTl0WlhOellXZGxjeTh4TnpVME5UQTFNVFV3T1RBeHxmN2YyNzVmNDExYjc0YzJmZDg4NTA4ZGRkNTE3OWFmYXw4ZDJhZWExNGM0YWE0ZDFjOWRjMTY2OWRkMzNiYWE2Mw%3D%3D&sdata=UDFWM25OWnVPS2Y5UEZvQzY0TmlqeUdEYlVVV1ZGYkxvVlBKbkV4cmkxND0%3D&ovuser=72f988bf-86f1-41af-91ab-2d7cd011db47%2Chopero%40microsoft.com&OR=Teams-HL&CT=1754506328208&clickparams=eyJBcHBOYW1lIjoiVGVhbXMtRGVza3RvcCIsIkFwcFZlcnNpb24iOiI0OS8yNTA3MTcxNDgxMSIsIkhhc0ZlZGVyYXRlZFVzZXIiOmZhbHNlfQ%3D%3D", label: "aka.ms/techworkshop​" },
      ],
      number: "5",
      position: { top: "12%", left: "59%" },
      classname: "card5",
      smallPosition: { top: "3%", left: "65%" }
    },
    {
      id: "item6",
      title: "Enablement events and CAIP TV",
      description: "Captivating in-person/virtual events and On-Demand CAIP TV Channel",
      additionalText: [
        "Enablement events and CAIP TV:",
        "1) Virtual or in-person enablement events",
        "2) On Demand - CAIP TV: Access micro learning videos and seller-led showcases",
        "3) OLTs and On Demand-Second Nature AI"
      ],
      links: [
        { url: "https://microsoft.sharepoint.com/teams/CloudAIPlatformReadiness/SitePages/FY26%20H1%20Cloud%20&%20AI%20Platforms%20Tech%20Summit.aspx", label: "aka.ms/CAIPtechsummit​" },
        { url: "https://app-data-and-ai-resource-hub-prod.azurewebsites.net/", label: "aka.ms/CAIPresources​" }
      ],
      number: "6",
      position: { top: "38%", left: "81%" },
      classname: "card6",
      smallPosition: { top: "26%", left: "70%" }
    }
  ];

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      const queryString = hash.split("?")[1];
      if (!queryString) return;

      const params = new URLSearchParams(queryString);
      const demoKey = params.get("demo");
      if (demoKey) {
        const matchedDemoId = `item${demoKey}`;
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

  return (
    <>
      {/* Navbar matching SharePointEmbed style */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          flexWrap: "wrap",
          gap: "10px",
          margin: "15px 21px 0px 11px",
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
          <button
            style={{
              padding: "5px 15px",
              cursor: "pointer",
              backgroundColor: "#0078d4",
              color: "white",
              border: "1px solid #0078d4",
              borderRadius: "5px",
              whiteSpace: "nowrap",
            }}
          >
            Home
          </button>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {/* Home icon */}
          <div style={{ cursor: "pointer" }}>
            <div
              onClick={() => {
                dispatch(setSelectedMenuItem(null));
                history.push("/map");
              }}
            >
              <AzureHomeIcon />
            </div>
          </div>
        </div>
      </div>
      
      {/* Content container with matching margins */}
      <div 
        className={styles.contentContainer}
        style={{ 
          margin: "10px 20px 0px 20px",
          width: "calc(100% - 40px)",
          borderRadius: "0.5rem",
          boxSizing: "border-box",
          height: "calc(100vh - 130px)",
          position: "relative"
        }}
      >
        <div className={isChatOpen ? styles.chatClosedSnackableMapWrapper : styles.snackableMapWrapper}
                style={{
              width: isChatOpen? "calc(74% - 30px)" : "",
            }}
        >
          <img
            src="https://sttechexperiencesassets.blob.core.windows.net/techexperience/dream-experenxe-new.png"
            alt="Landing Page Map"
            className={styles.mapImage}
          />
          
          {snackableItems.map((item) => (
            <Expanded
              key={item.id}
              title={item.title}
              description={item.description}
              additionalText={item.additionalText}
              links={item.links}
              number={item.number}
              position={isChatOpen ? item.smallPosition??item.position : item.position}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default LandingPageMap;

