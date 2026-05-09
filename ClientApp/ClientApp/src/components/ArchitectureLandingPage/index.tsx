
import styles from "./styles.module.scss";
import { useEffect, useRef, useState } from "react";
import SVG from "react-inlinesvg";
// import homeIcon from "../../assets/icons/home.svg";
import { useParams, useHistory } from "react-router-dom";
import Help from "./Help";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedMenuItem } from "../../slices";
import AzureHomeIcon from "../../assets/AzureHomeIcon";
import { Popup } from "@progress/kendo-react-popup";
import { TextArea } from "@progress/kendo-react-inputs";
import { Upload } from "@progress/kendo-react-upload";
import { Button } from "@progress/kendo-react-buttons";
import axios from "axios";
import React from "react";

// Type definitions
interface Level {
  id: string;
  label: string;
  url: string;
  filled_url?: string;
  link_url?: string;
  copy_link_url?: string;
  chapters?: Chapter[];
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

const data = {
  id: "cloud",
  label: "Cloud & AI Platforms",
  heroDemos: [
    {
      id: "demo1",
      label: "Innovate with Azure AI Apps & Agents",
      subLabel: "Solution Engineers & GBBs",
      positionClass: "appsAgentsBox",
      topExpanded: "18%",
      leftExpanded: "57%",
      top: "10%",
      left: "57%",
      levels: [
        {
          id: "high-level-envisioning-whiteboard-MM",
          label: "Hero Technical Envisioning Whiteboard",
          url: "https://sttechexperiencesassets.blob.core.windows.net/techexperience/INWAZR_envisioning.png",
          link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-shkum6_microsoft_com/EWmanUYpAG5Nn2Ien6t0IjsB0TqIP341pOGAQ4Y3C-5UVQ?e=TTVzZ2",
          copy_link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-shkum6_microsoft_com/Eeyr_4KwLg9PgBToufh0mYQBQ_DDYxqyMBhZMMZaavzYkA?e=1euczW",
        },
        {
          id: "wds-architecture-template",
          label: "Reference Whiteboard Template",
          url: "https://sttechexperiencesassets.blob.core.windows.net/techexperience/AIApps_HeroWhiteboardTemplate.png",
          link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/ERyt6T3gHk9BjJ3QoQ7b33ABlj1jGBoa-GFCR-lVwekvyg?e=OucI76",
          copy_link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/EVkfHjgF6YpIinFw5qFvqSYB_ZcP7y7TiAvRojftItJlsQ?e=OE6zy7",
          filled_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-shkum6_microsoft_com/Eb8rVsNz-m9Cq1hnWNeDg4YB65ZMxxzEWB0QFvLpg7PY9Q?e=g8mBwb",
        },
        {
          id: "wds-security-ai-foundry",
          label: "AI Foundry Reference Whiteboard Template",
          url: "https://sttechexperiencesassets.blob.core.windows.net/techexperience/WDSAIFoundryReferenceArchitecture.png",
          link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/r/personal/v-mithiyadav_microsoft_com/Documents/Whiteboards/AI%20Foundry%20Reference%20Whiteboard%20Template%20.whiteboard?d=we776993e8118420fa341c401aee8fc80&csf=1&web=1&e=BiGckT",
          copy_link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-shkum6_microsoft_com/EXOIpWb425BFmY5tuhiO05IBIsp2Om_pnjQsqv9GorDMCg?e=Zz1Wlt",
        },
        {
          id: "wds-gold-solution-accelerators",
          label: "Gold Standard Accelerators Whiteboard Architecture",
          url: "https://sttechexperiencesassets.blob.core.windows.net/techexperience/innovativeWithAIApps.png",
          link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/EVUt6jjyx0pFhwYGudfXFl4Bd9DvQWUYFL3FzFFAJIKWFA?e=pLn60J",
          copy_link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/EfJD1G-R6gtOoeewy8G8GaIBI3X60_al4BoXyWqul6CNTQ?e=CBVPMx",
        },
        {
          id: "wds-ai-reference-software-development-template",
          label: "AI Reference Software Development Template",
          url: "https://sttechexperiencesassets.blob.core.windows.net/techexperience/Ai_Reference.png",
          link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/EQZXetSHMYBMkSf0kbSeM7UBofvWjHxEkwJBWvt2ETsdAA?e=VilJ41",
          copy_link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-shkum6_microsoft_com/Ed-tRmhp1JlKt48BMUUdfIoBkL0MixOA4nv0ZfSqqUXIHA?e=rehMuQ",
        },
        {
          id: "wds-training-template",
          label: "Training Template",
          url: "https://sttechexperiencesassets.blob.core.windows.net/techexperience/Scenario1InnovatewithAzureAIAppsAgent.png",
          link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/ER2pQvRbhgxBpdTNP-qr57gBf3HgWvO5LkFBAfwy5PVGgg?e=d2BlDG",
          copy_link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-shkum6_microsoft_com/EdhbtheMk2RPqjFyVs01jbQBzCCw4MEk4V3t3HpTA681oA?e=iJB45H",
        },
        {
          id: "wds-architectures-gbbs-ses",
          label: "Architectures from the GBBs and SEs",
          url: "",
          link_url: "",
          copy_link_url: "",
        },
      ],
    },
    {
      id: "demo1a",
      label: "Cloud & AI Platform",
      subLabel: "Specialists",
      positionClass: "developerJourneyBox",
      topExpanded: "70%",
      leftExpanded: "20%",
      top: "72%",
      left: "20%",
      levels: [
        {
          id: "high-level-envisioning-whiteboard",
          label: "High Level Envisioning Whiteboard",
          url: "https://sttechexperiencesassets.blob.core.windows.net/techexperience/CAIP_envisionings.png",
          link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-shkum6_microsoft_com/EZDBkHeZSgxDrSFhgTRL5okBdhqmZZcYuELqzmkF3RKtQQ?e=pjOBg3",
          copy_link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-shkum6_microsoft_com/EW66lTSshalKlNFZuBjXBDsBYFC1uvtuxNNLuvGA_2Ab1A?e=bf0hy5",
        },
        {
          id: "migrate-and-modernize-your-estate",
          label: "Migrate & Modernize your estate Business Envisioning Whiteboard",
          url: "https://sttechexperiencesassets.blob.core.windows.net/techexperience/CAIP_Migrate.png",
          link_url:
            "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3YtbWl0aGl5YWRhdl9taWNyb3NvZnRfY29t/b!ai191mwolUWXa0TVfbMw7nD7AKLHYJ9DqUYu0sewtqe4mu9AcM-JQ7R_2glsvu9G/01Z5EFWTYXSRGYWPOMZRCI37MPYWHS56TA?isSPOFile=1&ovuser=72f988bf-86f1-41af-91ab-2d7cd011db47%2Crohit_dhande%40salespointinc.com&LOF=1&CID=8ba4baa1-70e3-5000-b536-645eebcf46b1&cidOR=SPO&ring=preview",
          copy_link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/ESnYxxz93-xHvLNPQWmcb7kBmh76CAHf2aq32MnEnT_7cQ?e=PvTf9e",
        },
        {
          id: "unify-your-data-platform",
          label: "Unify your Data Platform",
          url: "https://sttechexperiencesassets.blob.core.windows.net/techexperience/CAIP_unify.png",
          link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/r/personal/v-mithiyadav_microsoft_com/Documents/Whiteboards/CAIP-Unify%20your%20Data%20Platform%20(Analytics).whiteboard?d=w1d1cf41aba9c4cff84c40b419a0089d6&csf=1&web=1&e=ECEi3q",
          copy_link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/EYDMMvHZu6tGs7vOnxlgCg8BICDgEabVOqzaj2wdxf07gA?e=tqhuEm",
        },
        {
          id: "innovate-with-azure-ai-apps-and-agents",
          label: "Innovate with Azure AI Apps & Agents Business Envisioning Whiteboard",
          url: "https://sttechexperiencesassets.blob.core.windows.net/techexperience/CAIP_Innovate.png",
          link_url:
            "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3YtbWl0aGl5YWRhdl9taWNyb3NvZnRfY29t/b!ai191mwolUWXa0TVfbMw7nD7AKLHYJ9DqUYu0sewtqe4mu9AcM-JQ7R_2glsvu9G/01Z5EFWTZFZL23Y5SEJJDJLXIJCT4S4YZT?isSPOFile=1&ovuser=72f988bf-86f1-41af-91ab-2d7cd011db47%2Crohit_dhande%40salespointinc.com&OR=Teams-HL&CT=1754893389019&clickparams=eyJBcHBOYW1lIjoiVGVhbXMtRGVza3RvcCIsIkFwcFZlcnNpb24iOiI0OS8yNTA3MTcxNDgxMiIsIkhhc0ZlZGVyYXRlZFVzZXIiOmZhbHNlfQ%3D%3D&share=ESXK9bx2REpGld0JFPkuYzMBwk6LbWBvM-iybm9aIsl0xw&ct=1754893389019&or=Teams-HL&ring=preview",
          copy_link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/ETsS1XUUtMdFlbnlujJka8IBNINpZFpAPqja9SgUNF105g?e=gsjZoa",
        },
        {
          id: "caip-wds-template",
          label: "CAIP whiteboard template",
          url: "https://sttechexperiencesassets.blob.core.windows.net/techexperience/CAIP_whiteboard.png",
          link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/EZeja2m1m_5Lt0QnDxYROfcBuExc28znaZnU1Y1VhoTEzQ?e=dPYMvs",
          copy_link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/EYXXH99_9tBIp3Z38dUVJisB4YpJpnFzojXil_EKgp4WjQ?e=krnfpv",
        },
      ],
    },
    {
      id: "demo2",
      label: "Unify your Data Platform",
      subLabel: "Solution Engineers & GBBs",
      positionClass: "dataPlatformBox",
      topExpanded: "67%",
      leftExpanded: "85%",
      top: "60%",
      left: "85%",
      bgImages:
        "https://sttechexperiencesassets.blob.core.windows.net/techexperience/UnifiyDataBg.png",

      levels: [
      
        {
          id: "high-level-envisioning-whiteboard-MM",
          label: "Hero Technical Envisioning Whiteboard",
          url: "https://sttechexperiencesassets.blob.core.windows.net/techexperience/UDP_envisioningsz.png",
          link_url:
            "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3Ytc2hrdW02X21pY3Jvc29mdF9jb20%3d/b!x99Pw4taXkSDbuLXPh0HQIJ2_lhADoBAu4Uf9eUFP8BoLCl6hN3ST4ImyQ-AweMM/01UPXVJFOPGW7ZAEGF65BYX4T2AHPQBJDV?fromShare=true&ring=preview",
          copy_link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/EYYXRfiy1O5CtbBqTLqsvKgBK9k1oKbWXmvBnZ9os9lrGA?e=1hdg4B",
        },
        {
          id: "detailed-technical-envisioning-whiteboard",
          label: "Detailed Technical Envisioning Whiteboard",
          url: "https://sttechexperiencesassets.blob.core.windows.net/techexperience/v2-Technical-Envisioning-V1.png",
          link_url:
            "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3Ytc2hrdW02X21pY3Jvc29mdF9jb20%3d/b!x99Pw4taXkSDbuLXPh0HQIJ2_lhADoBAu4Uf9eUFP8BoLCl6hN3ST4ImyQ-AweMM/01UPXVJFJ6VFVNT2FLDNBYR4DBU5TJJW7T?ring=preview",
          copy_link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/IQC8aNNH76b-TIicod2qpS30AUIhtxCHVOcOxhPdowhW-p8?e=YWRITn",
        },
        {
          id: "technical-envisioning-whiteboard-ads-fabric",
          label: "Technical Envisioning Whiteboard (Fabric)",
          url: "https://sttechexperiencesassets.blob.core.windows.net/techexperience/Fabric-Only-Analytics-Architecturewhiteboards.png",
          link_url:
            "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3YtbWl0aGl5YWRhdl9taWNyb3NvZnRfY29t/b!ai191mwolUWXa0TVfbMw7nD7AKLHYJ9DqUYu0sewtqe4mu9AcM-JQ7R_2glsvu9G/01Z5EFWT3KO4AEWOPVQRGLMIK47ILD5MCW?ring=preview",
          copy_link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/ESU2zuSaebpBqUXPxsHakRUBTY9jBzhEQagsUDNBJpPNDg?e=xfmHCk",
        },
        {
          id: "technical-envisioning-whiteboard-ads-fabric-adb",
          label: "Technical Envisioning Whiteboard (Fabric + ADB)",
          url: "https://sttechexperiencesassets.blob.core.windows.net/techexperience/DatabricksandFabric(NoUnityCatalog)whiteboards.png",
          link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/r/personal/v-mithiyadav_microsoft_com/Documents/Whiteboards/Databricks%20and%20Fabric%20(No%20Unity%20Catalog).whiteboard?d=w692fd731cf954c8bb4bdd235096f58cf&csf=1&web=1&e=DOcwHZ&xsdata=MDV8MDJ8fDM0NTdhZWVjM2JhODQ4N2QyMDRiMDhkZTIzNzNlMTU4fDcyZjk4OGJmODZmMTQxYWY5MWFiMmQ3Y2QwMTFkYjQ3fDB8MHw2Mzg5ODcxNzc3NDIwNDkzNTV8VW5rbm93bnxWR1ZoYlhOVFpXTjFjbWwwZVZObGNuWnBZMlY4ZXlKRFFTSTZJbFJsWVcxelgwRlVVRk5sY25acFkyVmZVMUJQVEU5R0lpd2lWaUk2SWpBdU1DNHdNREF3SWl3aVVDSTZJbGRwYmpNeUlpd2lRVTRpT2lKUGRHaGxjaUlzSWxkVUlqb3hNWDA9fDF8TDJOb1lYUnpMekU1T20xbFpYUnBibWRmVGtSVmVsbDZZelJPUkVGMFRWUm5kMDFwTURCWlYxVjNURmRLYTAxNlRYUk5WMXByV2tSa2EwMUVSbXRhVjFWNlFIUm9jbVZoWkM1Mk1pOXRaWE56WVdkbGN5OHhOell6TVRJd09UY3pPREkzfDAxMTY0MWQ1MGFjYzRjMmRhMmJlMDhkZTIzNzNlMTU3fGM2ODI0ZDYyZDI1NDQ0MDQ5ODI0YTYwYjY5YjVjYjFj&sdata=MGRHazZTU0dVZEpzOGkyZEhyK3p1VnBhemV2SUZDcjZkcVFoWUJqQkhqUT0%3D&ovuser=72f988bf-86f1-41af-91ab-2d7cd011db47%2Cv-mithiyadav%40microsoft.com",
          copy_link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/EdNe0nuUdmdDl375pav5Dd8BqfRoqS_7K6zsnpRpVDzYqA?e=53gCuX",
        },
        {
          id: "technical-envisioning-whiteboard-fabric-foundry-iq",
          // label: "Technical Envisioning Whiteboard (Fabric IQ & Foundry IQ)",
          label: "Technical Envisioning Whiteboard (Fabric IQ)",
          url: "https://sttechexperiencesassets.blob.core.windows.net/techexperience/main.png",
          link_url: "https://microsoftapc-my.sharepoint.com/:wb:/r/personal/v-shkum6_microsoft_com/Documents/Whiteboards/IQ%202.whiteboard?d=w1c5cf1645bbf4f5f82b28ef51a9f1718&csf=1&web=1&e=KAhkLY",
          copy_link_url: "https://microsoftapc-my.sharepoint.com/:wb:/r/personal/v-shkum6_microsoft_com/Documents/Whiteboards/IQ%202.whiteboard?d=w1c5cf1645bbf4f5f82b28ef51a9f1718&csf=1&web=1&e=KAhkLY",
        },

        {
          
          id: "wds-architecture-template",
          label: "Reference Whiteboard Template",
          url: "https://sttechexperiencesassets.blob.core.windows.net/techexperience/Unify-Your-Data-Platform-Hero-Demo-Architecture.png",
          link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/EQkGKjZtLvNLoffpxQOCgrgBM3lesWv5d2H-dZejy19m7w?e=gBrgPV",
          copy_link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/ETxsvHRfPMNBrUA_cVpb_m8Bhgn7ZJf3e0qG0Clo7-kGKg?e=tkF2hd",
          filled_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-shkum6_microsoft_com/ERjZnytSXgZBkZGJ4mVbLtgBAu8LderTWjwo98C_tRoAxg?e=8NhTyb",
        },
        {
          id: "synapse-to-fabric-whiteboard-migration-template",
          label: "Synapse to Fabric Whiteboard Migration template",
          url: "https://sttechexperiencesassets.blob.core.windows.net/techexperience/Synapse-to-Fabrics.png",
          link_url:
            "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3Ytc2hrdW02X21pY3Jvc29mdF9jb20%3d/b!x99Pw4taXkSDbuLXPh0HQIJ2_lhADoBAu4Uf9eUFP8BoLCl6hN3ST4ImyQ-AweMM/01UPXVJFOLCFI6NGGSD5D2PWCTX4CITNY7?fromShare=true&ring=preview",
          copy_link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-shkum6_microsoft_com/IQDEn28UFqViSJ-P1vKVXiZ2ARqyujn79VvoZsoB8H83_aw?e=CuaLi5",
        },
        {
          id: "wds-fabric-architecture-template",
          label: "Fabric Reference Whiteboard Template",
          url: "https://sttechexperiencesassets.blob.core.windows.net/techexperience/Fabric_Reference.png",
          link_url:
            "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3Ytc2hrdW02X21pY3Jvc29mdF9jb20%3d/b!x99Pw4taXkSDbuLXPh0HQIJ2_lhADoBAu4Uf9eUFP8BoLCl6hN3ST4ImyQ-AweMM/01UPXVJFKMQPWJIODLEZFKTAR6VL7AMRVA?fromShare=true&ring=preview",
          copy_link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/Ee599XjTwCJFs31XMntoPjwBPt2glhJ8TBDRJKoflL4NXA?e=v2hpHf",
        },
        {
          id: "Unified-Data-Foundation",
          label: "Gold Standard Accelerators Whiteboard Architecture",
          url: "https://sttechexperiencesassets.blob.core.windows.net/techexperience/unify_solution_arch.png",
          link_url:
            "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3Ytc2hrdW02X21pY3Jvc29mdF9jb20%3d/b!x99Pw4taXkSDbuLXPh0HQIJ2_lhADoBAu4Uf9eUFP8BoLCl6hN3ST4ImyQ-AweMM/01UPXVJFK5I2Z23A2CDBHJUJ65YUSVKPMB?fromShare=true&ring=preview",
          // "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3YtbWl0aGl5YWRhdl9taWNyb3NvZnRfY29t/b!ai191mwolUWXa0TVfbMw7nD7AKLHYJ9DqUYu0sewtqe4mu9AcM-JQ7R_2glsvu9G/01Z5EFWT2VFXVDR4WHJJCYOBQGXHL5OFS6",
          copy_link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-shkum6_microsoft_com/EbwDzwc52hlIg-3LjSiplHsBPUs6wqvU2mfOd-kXpNdWqQ?e=u2A80X",
        },

        {
          id: "wds-training-template",
          label: "Training Template",
          url: "https://sttechexperiencesassets.blob.core.windows.net/techexperience/Scenario2UnifyyourDataPlatforms.png",
          link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/EdBs1xNuOUREupEAaQ7hUogBzDNSX5Jwwwm4iNMYfqTwmg?e=NVNMP8",
          copy_link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/EX5Iy2YXAtdIuOiWR3dhiyIBzeyWYqsRhptvRdTriu_P1Q?e=uRQfW5",
        },
        {
          id: "wds-architectures-gbbs-se",
          label: "Architectures from the GBBs and SEs",
          url: "",
          link_url: "",
          copy_link_url: "",
        },
      ],
    },
    {
      id: "demo3",
      label: "Migrate & Modernize your estate",
      subLabel: "Solution Engineers & GBBs",
      positionClass: "dataEstateBox",
      topExpanded: "28%",
      leftExpanded: "15%",
      top: "32%",
      left: "15%",
      bgImages:
        "https://sttechexperiencesassets.blob.core.windows.net/techexperience/UnifiyDataBg.png",

      levels: [
        {
          id: "high-level-envisioning-whiteboard-MM",
          label: "Hero Technical Envisioning Whiteboard",
          url: "https://sttechexperiencesassets.blob.core.windows.net/techexperience/MM_envisionings.png",
          link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-shkum6_microsoft_com/EWtdx7ouYzBJs0d8zDhDEycBChbQvbfIzhAXMrFsCqajXA?e=qfyBBW",
          copy_link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-shkum6_microsoft_com/EepoNOIBHVtKmKNSallHr4kBX3A68p3IhTWy0o7d1HtYrw?e=fXiTzj",
          // "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-shkum6_microsoft_com/EQ01BFszY_JKiGGX0kqANs8BVjdVc0xEdmbwSSsHQxP70Q?e=xNEUfd",
        },
        {
          id: "wds-architecture-template",
          label: "Reference Whiteboard Template",
          url: "https://sttechexperiencesassets.blob.core.windows.net/techexperience/migrate_Hero.png",
          link_url:
            "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3YtbWl0aGl5YWRhdl9taWNyb3NvZnRfY29t/b!ai191mwolUWXa0TVfbMw7nD7AKLHYJ9DqUYu0sewtqe4mu9AcM-JQ7R_2glsvu9G/01Z5EFWT56MVCVWEXHXNEJ7QBM3KYLRK55?web=1&ring=preview",
          copy_link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/EVnHJNkGcqlIu9GNlubncCIBPMs1IakEIeAhPEKBQhIQXQ?e=k8Pac4",
        },
        {
          id: "migrate-modernize-usecases-journey-template",
          label: "Migrate and Modernize Use-cases and Journey Template",
          url: "https://sttechexperiencesassets.blob.core.windows.net/techexperience/migrate-and-modernizausecasesand-journey.png",
          link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/r/personal/v-shkum6_microsoft_com/Documents/Whiteboards/Migrate%20and%20Modernize%20Use-cases%20and%20journey%20New.whiteboard?d=w201ea820bdd34e9bbd14d6b47227bf57&csf=1&web=1&e=LvGb5N",
          copy_link_url:
            "https://microsoft-my.sharepoint.com/:wb:/r/personal/v-pillaivi_microsoft_com/Documents/Whiteboards/My%20Templates/Migrate%20and%20Modernize%20Use-cases%20and%20journey%20Template.wbtx?e=4%3afb81008fe2984f0db737e54a875b332a&web=1&sharingv2=true&fromShare=true&at=9",
        },
        {
          id: "github-copilot-app-modernization-template",
          label: "GitHub Copilot App Modernization Template",
          url: "https://sttechexperiencesassets.blob.core.windows.net/techexperience/githubcopilotappmodernization.png",
          link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/r/personal/v-shkum6_microsoft_com/Documents/Whiteboards/Migrate%20and%20Modernize%20Use-cases%20and%20journey.whiteboard?d=w802277c24b9641419b6443c08ac71326&csf=1&web=1&e=hGpyVg",
          copy_link_url:
            "https://microsoft-my.sharepoint.com/:wb:/r/personal/v-pillaivi_microsoft_com/Documents/Whiteboards/My%20Templates/GitHub%20Copilot%20App%20Modernization%20Template.wbtx?e=4%3a9b7de7000a6d45fdba9d3e5b856d72fc&web=1&sharingv2=true&fromShare=true&at=9",
        },
        {
          id: "Container-Migration",
          label: "Gold Standard Accelerators Whiteboard Architecture",
          url: "https://sttechexperiencesassets.blob.core.windows.net/techexperience/migrate_solution_arch.png",
          link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-shkum6_microsoft_com/ESxUOZPJ92lMg-Ki1-GjYMwBoMK_Ar8PhPdpKV2nlFYhbw?e=R5Ugdu",
          copy_link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-shkum6_microsoft_com/EZ5dQt9R0jtLmhORZPsoc1YBijwv4a4LjBrxeQP0xWTiSQ?e=j3HahT",
        },
        {
          id: "wds-training-template",
          label: "Training Template",
          url: "https://sttechexperiencesassets.blob.core.windows.net/techexperience/migrate_tranings.png",
          link_url:
            "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3YtbWl0aGl5YWRhdl9taWNyb3NvZnRfY29t/b!ai191mwolUWXa0TVfbMw7nD7AKLHYJ9DqUYu0sewtqe4mu9AcM-JQ7R_2glsvu9G/01Z5EFWT2HKSVBXD722VE2IZ4NA6YOYTWF?isSPOFile=1&ovuser=72f988bf-86f1-41af-91ab-2d7cd011db47%2Crohit_dhande%40salespointinc.com&LOF=1&CID=8ba4baa1-70e3-5000-b536-645eebcf46b1&cidOR=SPO&ring=preview",
          copy_link_url:
            "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/EbA7NEfK_E1GhALoy4IFZB4BYFPgpZCDcjsttD4SEOUIbQ?e=p8CxWE",
        },
      ],
    },
  ],
};

export const LandingPage = () => {
  const { demoId, levelId, actionId } = useParams<{
    demoId: string;
    levelId: string;
    actionId?: string;
  }>();
  const { isChatOpen } = useSelector((state:any) => state?.demo || {});
  const dispatch = useDispatch();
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
  // Define selectedDemo after state variables
  const selectedDemo = data.heroDemos.find((demo) => demo.id === showNewPage);

  // Update selectedLevel when selectedDemo changes
  useEffect(() => {
    if (selectedDemo?.levels?.length && !selectedLevel) {
      setSelectedLevel(selectedDemo.levels[0].id ?? null);
    }
  }, [selectedDemo, selectedLevel]);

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

  // useEffect(() => {
  //   const handleHashChange = () => {
  //     const hash = window.location.hash; // "#/snackable-selection?demo=1A"
  //     const queryString = hash.split("?")[1];
  //     if (!queryString) return;

  //     const params = new URLSearchParams(queryString);
  //     const demoKey = params.get("demo");
  //     if (demoKey) {
  //       const matchedDemoId = snackableToDemoMap[demoKey];
  //       if (matchedDemoId) {
  //         setExpandedDemoIds([matchedDemoId]);
  //       }
  //     }
  //   };

  //   // Run on first mount
  //   handleHashChange();

  //   // Listen to hash changes (when user changes URL manually)
  //   window.addEventListener("hashchange", handleHashChange);

  //   return () => {
  //     window.removeEventListener("hashchange", handleHashChange);
  //   };
  // }, []);

  const handleLevelRedirect = (demoId: string) => {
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

  const toggleExpand = (demoId: string) => {
    setExpandedDemoIds((prev) =>
      prev.includes(demoId)
        ? prev.filter((id) => id !== demoId)
        : [...prev, demoId]
    );
  };
  const handleClick = (level: any) => {
    window.open(level.url, "_blank");
  };
  const isExpanded = (demoId: string) => expandedDemoIds.includes(demoId);

  // Hash to demo ID mapping for URL navigation
  const hashToDemoIdMap: { [key: string]: string } = {
    "innovate-with-ai-apps-agents": "demo1",
    "cloud-ai-platform": "demo1a",
    "unify-your-data-platform": "demo2",
    "migrate-modernize-your-data-estate": "demo3",
  };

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
          index % 2 === 0 ? (val / 1280) * imgWidth : (val / 720) * imgHeight
        );
        return { ...area, coords: adjustedCoords.join(",") };
      });
      setScaledCoords(updatedCoords);
    }
  }, [imgRef.current?.clientWidth, imgRef.current?.clientHeight]);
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
    // Only apply mapping for main demos (demo1, demo2, demo3), not demo1a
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
  const getCustomImageUrls = (demoId: string, levelId?: string) => {
    // Check for level-specific image URLs first
    if (demoId === "demo2" && levelId === "technical-envisioning-whiteboard-fabric-foundry-iq") {
      return {
        highLevel:
          "https://sttechexperiencesassets.blob.core.windows.net/techexperience/high-level.png",
        detailed:
          "https://sttechexperiencesassets.blob.core.windows.net/techexperience/details.png",
      };
    }

    switch (demoId) {
      case "demo1": // Innovate with Azure AI Apps & Agents
        return {
          highLevel:
            "https://sttechexperiencesassets.blob.core.windows.net/techexperience/azure_hero_demo_1A.png",
          detailed: "",
        };
      case "demo2": // Unify your Data Platform
        return {
          highLevel:
            "https://sttechexperiencesassets.blob.core.windows.net/techexperience/Slide1.jpg",
          detailed:
            "https://sttechexperiencesassets.blob.core.windows.net/techexperience/Slide2.jpg",
        };
      case "demo3": // Migrate & Modernize Your Estate
        return {
          highLevel:
            "https://sttechexperiencesassets.blob.core.windows.net/techexperience/architecture.png",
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
    const currentLevelId = selectedLevel || originalSelectedLevel || undefined;
    const imageUrls = getCustomImageUrls(demoId, currentLevelId);
    const buttons: ActionButton[] = [];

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
            "https://sttechexperiencesassets.blob.core.windows.net/techexperience/Arquitectura-Futura.png"
          );
          setSelectedActionButton("fabric-ai-snowflake-architecture");
          setPosition({ x: 0, y: 0 });
          setScale(1);
          if (showNewPage && (selectedLevel || originalSelectedLevel)) {
            const level = selectedLevel || originalSelectedLevel;
            if (level) {
              history.push(
                `/landing/${showNewPage}/${level}/fabric-ai-snowflake-architecture`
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
            "https://sttechexperiencesassets.blob.core.windows.net/techexperience/Architecture-in-Spanish.png"
          );
          setSelectedActionButton("fabric-ai-snowflake-architecture-spanish");
          setPosition({ x: 0, y: 0 });
          setScale(1);
          if (showNewPage && (selectedLevel || originalSelectedLevel)) {
            const level = selectedLevel || originalSelectedLevel;
            if (level) {
              history.push(
                `/landing/${showNewPage}/${level}/fabric-ai-snowflake-architecture-spanish`
              );
            }
          }
        },
      });
      return buttons; // Return only the architecture buttons for this template
    }

    // If any of the GSA Whiteboard Templates are selected, show Details button instead of action buttons
    // if (isSecurityAIFoundrySelected || isAIFoundryRefArchSelected || isUnifiedDataFoundationSelected || isContainerMigrationSelected) {
    //   // For these specific templates, show Details button that displays the image
    //   buttons.push({
    //     id: "details",
    //     label: "Details",
    //     action: () => {
    //       // Get the URL from the selected level object and display it in current page
    //       const selectedLevelObj = selectedDemo?.levels.find(
    //         (level) =>
    //           level.id === originalSelectedLevel || level.id === selectedLevel
    //       );
    //       if (selectedLevelObj?.url) {
    //         setCustomImageUrl(selectedLevelObj.url);
    //         setSelectedActionButton("details");
    //         // Reset position when changing image
    //         setPosition({ x: 0, y: 0 });
    //         setScale(1);
    //         // Update URL when action changes
    //         if (showNewPage && (selectedLevel || originalSelectedLevel)) {
    //           const level = selectedLevel || originalSelectedLevel;
    //           if (level) {
    //             history.push(`/landing/${showNewPage}/${level}/details`);
    //           }
    //         }
    //       }
    //     },
    //   });
    //   return buttons; // Return only the Details button
    // }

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
      !isGitHubCopilotAppModernizationTemplateSelected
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
                  `/landing/${showNewPage}/${level}/high-level-arch`
                );
              }
            }
          } else {
            alert("High Level Architecture image URL not configured yet");
          }
        },
      });
    }

    // Only add Detailed Arch button if detailed image URL exists and not GSA Whiteboard Templates, Gold Solution Accelerators in demo1, or Architectures from GBBs and SEs
    if (
      imageUrls.detailed &&
      !isSecurityAIFoundrySelected &&
      !isUnifiedDataFoundationSelected &&
      !isContainerMigrationSelected &&
      !isAIReferenceSoftwareDevTemplateSelected &&
      !isArchitectureDesignSessionTrainingTemplateSelected &&
      !isGoldSolutionAcceleratorsDemo1 &&
      !isArchitecturesGBBsSEsSelected &&
      !isHighLevelEnvisioningWhiteboardMM &&
      !isMigrateModernizeUsecasesJourneyTemplateSelected &&
      !isGitHubCopilotAppModernizationTemplateSelected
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
      !isAIReferenceSoftwareDevTemplateSelected &&
      !isArchitectureDesignSessionTrainingTemplateSelected &&
      !isGoldSolutionAcceleratorsDemo1 &&
      !isArchitecturesGBBsSEsSelected &&
      !isHighLevelEnvisioningWhiteboardMM &&
      !isMigrateModernizeUsecasesJourneyTemplateSelected &&
      !isGitHubCopilotAppModernizationTemplateSelected &&
      demoId !== "demo2" // Exclude Live Architecture button for Unify your Data Platform
    ) {
      buttons.push({
        id: "live-wds",
        label: "Live Architecture",
        action: () => {
          // Open live WDS architecture in new page
          const selectedLevelObj = selectedDemo?.levels.find(
            (level) =>
              level.id === originalSelectedLevel || level.id === selectedLevel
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
            "https://sttechexperiencesassets.blob.core.windows.net/techexperience/unify_accelorator.png"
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
                `/landing/${showNewPage}/${level}/accelerator-architecture`
              );
            }
          }
        },
      });
    }

    // Add WDS Template for Fabric Demo Platform button for Unify your Data Platform (demo2) - except when GSA Whiteboard Template is selected
    // if (demoId === "demo2" && !isUnifiedDataFoundationSelected) {
    //   buttons.push({
    //     id: "fabric-demo-template",
    //     label: "Fabric Demo Platform Whiteboard Template",
    //     action: () => {
    //       // Open the Fabric Demo Platform template in a new tab
    //       window.open(
    //         "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3Ytc2hrdW02X21pY3Jvc29mdF9jb20%3d/b!x99Pw4taXkSDbuLXPh0HQIJ2_lhADoBAu4Uf9eUFP8BoLCl6hN3ST4ImyQ-AweMM/01UPXVJFKMQPWJIODLEZFKTAR6VL7AMRVA?fromShare=true&ring=preview",
    //         "_blank"
    //       );
    //       setSelectedActionButton("fabric-demo-template");
    //       // Update URL when action changes
    //       if (showNewPage && (selectedLevel || originalSelectedLevel)) {
    //         const level = selectedLevel || originalSelectedLevel;
    //         if (level) {
    //           history.push(
    //             `/landing/${showNewPage}/${level}/fabric-demo-template`
    //           );
    //         }
    //       }
    //     },
    //   });
    // }

    return buttons;
  };

  // Reset zoom and position when changing images
  useEffect(() => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  }, [selectedLevel, customImageUrl]);

  const selectedLevelObj = selectedDemo?.levels.find(
    (level) => level.id === (originalSelectedLevel || selectedLevel)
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

  // Effect to handle URL parameters and set initial state
  // Reset state when component unmounts or route changes away from architecture page
  useEffect(() => {
    return () => {
      // Reset all state when component unmounts
      setShowNewPage(null);
      setSelectedLevel(null);
      setOriginalSelectedLevel(null);
      setCustomImageUrl(null);
      setSelectedActionButton(null);
      setExpandedDemoIds([]);
      setScale(1);
      setPosition({ x: 0, y: 0 });
      setShowAllLevels(false);
      setScaledCoords([]);
    };
  }, []);

  // Reset state when route parameters change (navigating away)
  useEffect(() => {
    // If demoId or levelId becomes null/undefined, reset state
    if (!demoId || !levelId) {
      setShowNewPage(null);
      setSelectedLevel(null);
      setOriginalSelectedLevel(null);
      setCustomImageUrl(null);
      setSelectedActionButton(null);
      setScale(1);
      setPosition({ x: 0, y: 0 });
      setShowAllLevels(false);
      setScaledCoords([]);
    }
  }, [demoId, levelId]);

  useEffect(() => {
    if (demoId && levelId) {
      // Find the demo and level based on URL parameters
      const demo = data.heroDemos.find((d) => d.id === demoId);
      if (demo) {
        const level = demo.levels.find((l) => l.id === levelId);
        if (level) {
          // Set the state based on URL parameters
          setShowNewPage(demoId);
          setSelectedLevel(levelId);
          setOriginalSelectedLevel(levelId);
          // For demo1a, show all levels
          setShowAllLevels(demo.id === "demo1a");
          // Expand the demo card
          if (!isExpanded(demoId)) {
            setExpandedDemoIds((prev) => [...prev, demoId]);
          }

          // Handle action parameter if present
          if (actionId) {
            setSelectedActionButton(actionId);
            // Set custom image URL based on action
            const imageUrls = getCustomImageUrls(demoId, levelId);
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
                "https://sttechexperiencesassets.blob.core.windows.net/techexperience/WDSAIFoundryReferenceArchitecture.png"
              );
            } else if (actionId === "accelerator-architecture") {
              // For Accelerator Architecture action
              setCustomImageUrl(
                "https://sttechexperiencesassets.blob.core.windows.net/techexperience/unify_accelorator.png"
              );
            } else if (actionId === "fabric-ai-snowflake-architecture") {
              // For Fabric, AI, and Snowflake Integrated Architecture action
              setCustomImageUrl(
                "https://sttechexperiencesassets.blob.core.windows.net/techexperience/Arquitectura-Futura.png"
              );
            } else if (
              actionId === "fabric-ai-snowflake-architecture-spanish"
            ) {
              // For Fabric, AI, and Snowflake Integrated Architecture in Spanish action
              setCustomImageUrl(
                "https://sttechexperiencesassets.blob.core.windows.net/techexperience/Architecture-in-Spanish.png"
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
              "https://sttechexperiencesassets.blob.core.windows.net/techexperience/Arquitectura-Futura.png"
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
              "https://sttechexperiencesassets.blob.core.windows.net/techexperience/Arquitectura-Futura.png"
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
          <div className={isChatOpen ? `${styles.containerMini} ` : `${styles.container} `}
           style={{
              width: isChatOpen? "calc(74% - 30px)" : "",
            }}
          >
            {/* <div className={styles.title}>CAIP Whiteboard Experience</div> */}
            <div className={styles.mapWrapper}>
              <img
                // src="./image-landing.png"
                // src="https://sttechexperiencesassets.blob.core.windows.net/techexperience/BG_image_Whiteboard.png"
                // src="https://sttechexperiencesassets.blob.core.windows.net/techexperience/whiteboard_landingpage.png"
                // src="https://sttechexperiencesassets.blob.core.windows.net/techexperience/landingImage_v2.png"
                src="https://sttechexperiencesassets.blob.core.windows.net/techexperience/Landing_page_1.png"
                alt="Demo Map"
                className={styles.mapImage}
                // style={{ height: `calc(100vh - 106px)` }}
              />

              {data.heroDemos.map((demo) => (
                <div
                  key={demo.id}
                  data-demo-id={demo.id}
                  className={`${styles.card}`}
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
                          ? "https://sttechexperiencesassets.blob.core.windows.net/techexperience/up.png" // up arrow
                          : "https://sttechexperiencesassets.blob.core.windows.net/techexperience/down.png" // down arrow
                      }
                      alt="Toggle"
                      className={styles.toggleIcon}
                      // onClick={() => toggleExpand(demo.id)}
                    />
                  </div>

                  {isExpanded(demo.id) && (
                    <div className={styles.cardContentScroll}>
                      {demo.levels.map((level: any) => (
                        <div key={level.id}>
                          <p
                            className={`${styles.labelName} ${
                              level.id === "level3" ? styles.level3Style : ""
                            }`}
                            onClick={() => {
                              // For all levels, navigate directly to the demo page
                              setSelectedLevel(level.id);
                              setOriginalSelectedLevel(level.id);
                              setShowAllLevels(demo.id === "demo1a");
                              setShowNewPage(demo.id);

                              // If this is the Architectures from GBBs and SEs level,
                              // automatically select the first architecture option (except for demo3)
                              if (
                                (level.id === "wds-architectures-gbbs-ses" ||
                                  level.id === "wds-architectures-gbbs-se") &&
                                demo.id !== "demo3" // Exclude demo3 from automatic selection
                              ) {
                                // The useEffect will handle selecting the first action
                                // We just need to make sure we navigate to the page first
                                const firstActionId =
                                  "fabric-ai-snowflake-architecture";
                                setTimeout(() => {
                                  setSelectedActionButton(firstActionId);
                                  setCustomImageUrl(
                                    "https://sttechexperiencesassets.blob.core.windows.net/techexperience/Arquitectura-Futura.png"
                                  );
                                }, 0);
                              }
                            }}
                            style={{
                              marginBottom: "4px",
                              display: "flex",
                              alignItems: "center",
                              //gap: 8,
                              paddingBottom: "2px",
                              paddingTop: "2px",
                            }}
                          >
                            <img
                              src="https://sttechexperiencesassets.blob.core.windows.net/techexperience/Next_Button.png"
                              alt="icon"
                              style={{
                                width: 18,
                                height: 18,
                                marginRight: 8,
                              }}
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
                          {/* Dropdown functionality removed as per requirements - clicking title now directly navigates to page */}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        <>
          {/* Navbar: full width so buttons stay on the right */}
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
              <div>
                {/* <button
                  onClick={() => {
                    setSelectedLevel(null);
                    setShowNewPage(null);
                  }}
                  style={{
                    padding: "0px 10px",
                    cursor: "pointer",
                    background: "#0078d4",
                    color: "white",
                    border: "none",
                    borderRadius: "6px",
                    whiteSpace: "nowrap",
                  }}
                >
                  ⬅
                </button> */}
                {/* <div style={{ cursor: "pointer" }}>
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
                    <SVG src={homeIcon} style={{ width: '24px', height: '24px' }} />
                  </div>
                </div> */}
              </div>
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
                {(showAllLevels
                  ? selectedDemo?.levels
                  : selectedDemo?.levels.filter(
                      (level) =>
                        level.id === (originalSelectedLevel || selectedLevel) &&
                        level.id !== "wds-architectures-gbbs-ses" &&
                        level.id !== "wds-architectures-gbbs-se" // Don't show this button when selected
                    )
                )?.map((level) => (
                  <button
                    key={level.id}
                    onClick={() => {
                      // Don't toggle - just ensure the correct level is selected
                      if (selectedLevel !== level.id || !selectedLevel) {
                        setSelectedLevel(level.id);
                      }
                      setOriginalSelectedLevel(level.id); // Update original selection
                      setCustomImageUrl(null); // Clear custom image when switching to regular level
                      setSelectedActionButton(null); // Clear selected action button
                      // Update URL when level changes
                      if (showNewPage) {
                        history.push(`/landing/${showNewPage}/${level.id}`);
                      }
                    }}
                    style={{
                      // fontSize: "16px",
                      //   height: "30px",
                      //   transition: "background-color .3s ease",
                      //   outline: "none",
                      padding: "5px 15px",
                      cursor: "pointer",
                      backgroundColor:
                        (originalSelectedLevel || selectedLevel) === level.id &&
                        !selectedActionButton
                          ? "#0078d4"
                          : "#fff",
                      color:
                        (originalSelectedLevel || selectedLevel) === level.id &&
                        !selectedActionButton
                          ? "white"
                          : "#525252",
                      border:
                        (originalSelectedLevel || selectedLevel) === level.id &&
                        !selectedActionButton
                          ? "1px solid #0078d4"
                          : "1px solid #adadad",
                      borderRadius: "5px",
                      whiteSpace: "nowrap",
                      // fontWeight: (originalSelectedLevel || selectedLevel) === level.id && !selectedActionButton ? "600" : "400",
                    }}
                  >
                    {getButtonDisplayName(level)}
                  </button>
                ))}
                {/* Show specific action buttons when showing single level and NOT Cloud & AI Platform demo */}
                {/* Also show action buttons for Architectures from GBBs and SEs */}
                {((!showAllLevels &&
                  showNewPage &&
                  showNewPage !== "demo1a" &&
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
                        dispatch(setSelectedMenuItem(null));
                        // Navigate back to /home
                        history.push("/home");
                      }}
                    >
                      <AzureHomeIcon />
                    </div>
                  </div>

                  {/* Help component - hidden for now */}
                  {/* <Help demoName={selectedDemo?.label || ""} /> */}
                </div>
              </div>
          </div>

          {/* Image/content section: constrained width when chatbot is open */}
          <div
            style={{
              maxWidth: isChatOpen ? "calc(100% - 428px)" : "100%",
              width: isChatOpen ? "calc(100% - 428px)" : "100%",
              boxSizing: "border-box",
            }}
          >
            {(selectedLevelObj || customImageUrl) && (
              <>
                <div
                  ref={containerRef}
                  className={styles.mapContainer}
                  style={{
                    width: "100%",
                    backgroundColor: "aliceblue",
                    overflow: "hidden",
                    position: "relative",
                    height: "calc(100vh - 125px)",
                  }}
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
                          {/* <button
                            onClick={() =>
                              selectedLevelObj &&
                              // window.open(
                              //   "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-shkum6_microsoft_com/ESxUOZPJ92lMg-Ki1-GjYMwBoMK_Ar8PhPdpKV2nlFYhbw?e=WZt2hH"
                              // )
                              window.open(
                                selectedLevelObj.link_url ||
                                  selectedLevelObj.url,
                                "_blank"
                              )
                            }
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                selectedLevelObj &&
                                  window.open(
                                    selectedLevelObj.link_url ||
                                      selectedLevelObj.url,
                                    "_blank"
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
                          {selectedLevelObj?.filled_url && (
                            <button
                              onClick={() =>
                                selectedLevelObj &&
                                window.open(
                                  selectedLevelObj.filled_url,
                                  "_blank"
                                )
                              }
                              onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                  e.preventDefault();
                                  selectedLevelObj &&
                                    window.open(
                                      selectedLevelObj.filled_url,
                                      "_blank"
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
                          )} */}

                          <button
                            onClick={
                              () =>
                                selectedLevelObj &&
                                window.open(
                                  selectedLevelObj.copy_link_url ||
                                    selectedLevelObj.url,
                                  "_blank"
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
                                    "_blank"
                                  );
                                // window.open(
                                //   "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-shkum6_microsoft_com/EZ5dQt9R0jtLmhORZPsoc1YBijwv4a4LjBrxeQP0xWTiSQ?e=YrXb5R"
                                // );
                              }
                            }}
                            className={styles.copyButton}
                            title={
                              selectedLevelObj?.copy_link_url
                                ? "Live whiteboard template"
                                : "Open image in new tab"
                            }
                            aria-label={
                              selectedLevelObj?.copy_link_url
                                ? "Live whiteboard template"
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
                        </div>
                      </>
                    )}
                  {/* Link icon overlay for WDS AI Foundry Reference Architecture action */}
                  {customImageUrl &&
                    selectedActionButton === "wds-ai-foundry-ref-arch" && (
                      <>
                        {/* Live Whiteboard text - outside icon container */}
                        {/* <div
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
                              "_blank"
                            )
                          }
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              window.open(
                                "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3Ytam9zaGlkZV9taWNyb3NvZnRfY29t/b!i1UCjTQPfkulwZoe8Ob227LLo7rQ265Ds3fYl_63w5th-mz39oWAT7B9X1-3nDpH/01ZGUMFKB6RAKWBDR6YRB2GRTHUCKZPUZN?web=1&ring=preview",
                                "_blank"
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
                        </div> */}

                        {/* Live Whiteboard Template text and icon */}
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
                          Live Whiteboard Template
                        </div>
                        <div
                          className={styles.linkIconOverlay}
                          style={{ top: "153px" }}
                          onClick={() =>
                            window.open(
                              "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/EUwJjmUK6VJOvTzwLjq8p80BlOSalwctvgbb7b_I-KZ6bg?e=TmVDK5",
                              "_blank"
                            )
                          }
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              window.open(
                                "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3Ytc2hrdW02X21pY3Jvc29mdF9jb20%3d/b!x99Pw4taXkSDbuLXPh0HQIJ2_lhADoBAu4Uf9eUFP8BoLCl6hN3ST4ImyQ-AweMM/01UPXVJFIEQOOZPU5NAZE3KRDNIA2LUTLT?fromShare=true&ring=preview",
                                "_blank"
                              );
                            }
                          }}
                          tabIndex={0}
                          role="button"
                          aria-label="Live whiteboard template"
                          title="Live whiteboard template"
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
                        {/* Live Whiteboard text - outside icon container */}
                        {/* <div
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
                              "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3Ytc2hrdW02X21pY3Jvc29mdF9jb20%3d/b!x99Pw4taXkSDbuLXPh0HQIJ2_lhADoBAu4Uf9eUFP8BoLCl6hN3ST4ImyQ-AweMM/01UPXVJFIEQOOZPU5NAZE3KRDNIA2LUTLT?fromShare=true&ring=preview",
                              "_blank"
                            )
                          }
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              window.open(
                                "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3Ytc2hrdW02X21pY3Jvc29mdF9jb20%3d/b!x99Pw4taXkSDbuLXPh0HQIJ2_lhADoBAu4Uf9eUFP8BoLCl6hN3ST4ImyQ-AweMM/01UPXVJFIEQOOZPU5NAZE3KRDNIA2LUTLT?fromShare=true&ring=preview",
                                "_blank"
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
                        </div> */}
                        {/* Live Whiteboard Template text and icon */}
                        {/* <div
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
                          Live Whiteboard Template
                        </div>
                        <div
                          className={styles.linkIconOverlay}
                          style={{ top: "153px" }}
                          onClick={() =>
                            window.open(
                              "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-shkum6_microsoft_com/Ec7enfY0beBNo_Er0lzMGOABmeGPGGv1UnRgZe8K3N1qkQ?e=px7W8o",
                              // "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3Ytc2hrdW02X21pY3Jvc29mdF9jb20%3d/b!x99Pw4taXkSDbuLXPh0HQIJ2_lhADoBAu4Uf9eUFP8BoLCl6hN3ST4ImyQ-AweMM/01UPXVJFIEQOOZPU5NAZE3KRDNIA2LUTLT?fromShare=true&ring=preview",
                              "_blank"
                            )
                          }
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              window.open(
                                "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3Ytc2hrdW02X21pY3Jvc29mdF9jb20%3d/b!x99Pw4taXkSDbuLXPh0HQIJ2_lhADoBAu4Uf9eUFP8BoLCl6hN3ST4ImyQ-AweMM/01UPXVJFIEQOOZPU5NAZE3KRDNIA2LUTLT?fromShare=true&ring=preview",
                                "_blank"
                              );
                            }
                          }}
                          tabIndex={0}
                          role="button"
                          aria-label="Live whiteboard template"
                          title="Live whiteboard template"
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
                        </div> */}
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
                          {/* <button
                            onClick={
                              () =>
                                selectedLevelObj &&
                                window.open(
                                  "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3Ytc2hrdW02X21pY3Jvc29mdF9jb20%3d/b!x99Pw4taXkSDbuLXPh0HQIJ2_lhADoBAu4Uf9eUFP8BoLCl6hN3ST4ImyQ-AweMM/01UPXVJFIEQOOZPU5NAZE3KRDNIA2LUTLT?fromShare=true&ring=preview"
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
                                    "_blank"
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
                          </button> */}

                          <button
                            onClick={() =>
                              selectedLevelObj &&
                              window.open(
                                "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3Ytc2hrdW02X21pY3Jvc29mdF9jb20%3d/b!x99Pw4taXkSDbuLXPh0HQIJ2_lhADoBAu4Uf9eUFP8BoLCl6hN3ST4ImyQ-AweMM/01UPXVJFIEQOOZPU5NAZE3KRDNIA2LUTLT?fromShare=true&ring=preview"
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
                                    "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3Ytc2hrdW02X21pY3Jvc29mdF9jb20%3d/b!x99Pw4taXkSDbuLXPh0HQIJ2_lhADoBAu4Uf9eUFP8BoLCl6hN3ST4ImyQ-AweMM/01UPXVJFIEQOOZPU5NAZE3KRDNIA2LUTLT?fromShare=true&ring=preview"
                                  );
                              }
                            }}
                            className={styles.copyButton}
                            title={
                              selectedLevelObj?.copy_link_url
                                ? "Live whiteboard template"
                                : "Open image in new tab"
                            }
                            aria-label={
                              selectedLevelObj?.copy_link_url
                                ? "Live whiteboard template"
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
                          {/* <button
                            onClick={() =>
                              window.open(
                                "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3YtbWl0aGl5YWRhdl9taWNyb3NvZnRfY29t/b!ai191mwolUWXa0TVfbMw7nD7AKLHYJ9DqUYu0sewtqe4mu9AcM-JQ7R_2glsvu9G/01Z5EFWT5URJFWB7FDTFBI2APAJYLGS5FT?share=EbSKS2D8o5lCjQHgThZpdLMBH492xbKBd20GT7abizZ6Rg&ring=preview",
                                "_blank"
                              )
                            }
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                window.open(
                                  "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3YtbWl0aGl5YWRhdl9taWNyb3NvZnRfY29t/b!ai191mwolUWXa0TVfbMw7nD7AKLHYJ9DqUYu0sewtqe4mu9AcM-JQ7R_2glsvu9G/01Z5EFWT5URJFWB7FDTFBI2APAJYLGS5FT?share=EbSKS2D8o5lCjQHgThZpdLMBH492xbKBd20GT7abizZ6Rg&ring=preview",
                                  "_blank"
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
                          </button> */}
                          <button
                            onClick={() =>
                              selectedLevelObj &&
                              window.open(
                                "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/EZrmW294wB1GvTikiJPLxL0BzeH_sFmBXc6tkoPRXwtPHw?e=3vzpnW"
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
                                    "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/EZrmW294wB1GvTikiJPLxL0BzeH_sFmBXc6tkoPRXwtPHw?e=3vzpnW"
                                  );
                              }
                            }}
                            className={styles.copyButton}
                            title={
                              selectedLevelObj?.copy_link_url
                                ? "Live whiteboard template"
                                : "Open image in new tab"
                            }
                            aria-label={
                              selectedLevelObj?.copy_link_url
                                ? "Live whiteboard template"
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
                          {/* <button
                            onClick={() =>
                              window.open(
                                "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3YtbWl0aGl5YWRhdl9taWNyb3NvZnRfY29t/b!ai191mwolUWXa0TVfbMw7nD7AKLHYJ9DqUYu0sewtqe4mu9AcM-JQ7R_2glsvu9G/01Z5EFWT5QEMWTLSPAVRCKM63DGWHIOZVW?ring=preview",
                                "_blank"
                              )
                            }
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                window.open(
                                  "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3YtbWl0aGl5YWRhdl9taWNyb3NvZnRfY29t/b!ai191mwolUWXa0TVfbMw7nD7AKLHYJ9DqUYu0sewtqe4mu9AcM-JQ7R_2glsvu9G/01Z5EFWT5QEMWTLSPAVRCKM63DGWHIOZVW?ring=preview",
                                  "_blank"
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
                          </button> */}

                          <button
                            onClick={() =>
                              selectedLevelObj &&
                              window.open(
                                "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/EaNJrUz3QAxKrFH8iQF9OjABYWPCTaq_anhYuXBL6InyTg?e=QkM2un"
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
                                    "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/EaNJrUz3QAxKrFH8iQF9OjABYWPCTaq_anhYuXBL6InyTg?e=QkM2un"
                                  );
                              }
                            }}
                            className={styles.copyButton}
                            title={
                              selectedLevelObj?.copy_link_url
                                ? "Live whiteboard template"
                                : "Open image in new tab"
                            }
                            aria-label={
                              selectedLevelObj?.copy_link_url
                                ? "Live whiteboard template"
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
                        </div>
                      </>
                    )}
                </div>
              </>
            )}
          </div>
        </>
      )}
    </>
  );
};
