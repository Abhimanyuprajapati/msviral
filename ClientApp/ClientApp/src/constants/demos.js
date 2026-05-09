export const getDemoLinks = (pocOrDemo, demo) => {
  if (pocOrDemo === 1) {
    switch (demo.id) {
      case 11:
        return {
          walkthroughVideoUrl: {
            name: 'Demo 2.0 Teaser Video',
            value: demo?.popover?.walkthroughVideoUrl,
          },
          demoSiteUrl: {
            name: 'Demo Trailer Video',
            value: demo?.popover?.demoSiteUrl,
          },
          solutionAccVideo: {
            name: 'Demo Preview Walkthrough Video',
            value: demo?.solutionAcceleratorVideoUrl,
          },
          solutionAcc: {
            name: 'DPoC Download',
            value: demo?.solutionAcceleratorUrl,
          },
        };

      default:
        return {
          walkthroughVideoUrl: {
            name: 'Demo 2.0 Teaser Video',
            value: demo?.popover?.walkthroughVideoUrl,
          },
          demoSiteUrl: {
            name: 'Demo Trailer Video',
            value: demo?.popover?.demoSiteUrl,
          },
          solutionAccVideo: {
            name: 'Demo Walkthrough Video',
            value: demo?.solutionAcceleratorVideoUrl,
          },
          solutionAcc: {
            name: 'DPoC Download',
            value: demo?.solutionAcceleratorUrl,
          },
        };
    }
  }
  switch (demo.id) {
    //retail 2.0
    case 24:
      return {
        demoSiteUrl: {
          name: 'Demo Site',
          value: demo?.popover?.demoSiteUrl,
        },
        customerStoryUrl: {
          name: 'Short Demo Video',
          value: demo?.popover?.customerStoryUrl,
        },
        demoMateUrl: {
          name: "10 minutes 'Click-by-Click' Retail Demo",
          value: demo?.demoMateUrl,
        },

        liveHostedDemoLink: {
          name: 'Live hosted DREAM Demo',
          value: demo?.popover?.liveHostedDemoLink,
        },
        demoKeyUrl: {
          name: 'Demo Download',
          value: demo?.popover?.demoKeyUrl,
        },
        demoScriptUrl: {
          name: 'Demo Script',
          value: demo?.popover?.demoScriptUrl,
        },
        walkthroughVideoUrl: {
          name: 'Demo Preview Walkthrough Video',
          value: demo?.popover?.walkthroughVideoUrl,
        },
        solutionAccVideo: {
          name: 'Demo Walkthrough Video',
          value: demo?.popover?.solutionAcceleratorVideoUrl,
        },
        solutionAcc: {
          name: 'Demo Download',
          value: demo?.solutionAcceleratorUrl,
        },
        demoOfflineUrl: {
          name: "DemoMate 'Click-by-Click Offline' Demo",
          value: demo?.demoOfflineUrl,
        },
        dDiBLink: {
          name: 'DPoC Download',
          value: demo?.popover?.dDiBLink,
        },
      };
    case 111:
      return {
        demoSiteUrl: {
          name: 'Demo Site',
          value: demo?.popover?.demoSiteUrl,
        },
        customerStoryUrl: {
          name: 'Short Demo Video',
          value: demo?.popover?.customerStoryUrl,
        },
        liveHostedDemoLink: {
          name: 'Live hosted DREAM Demo',
          value: demo?.popover?.liveHostedDemoLink,
        },
        demoMateUrl: {
          name: 'Demo Video',
          value: demo?.demoMateUrl,
        },
        demoScriptUrl: {
          name: 'Demo Script',
          value: demo?.popover?.demoScriptUrl,
        },
        walkthroughVideoUrl: {
          name: 'Demo Download',
          value: demo?.popover?.walkthroughVideoUrl,
        },
        solutionAccVideo: {
          name: 'Demo Walkthrough Video',
          value: demo?.popover?.solutionAcceleratorVideoUrl,
        },
        solutionAcc: {
          name: 'Demo Download',
          value: demo?.solutionAcceleratorUrl,
        },
        demoOfflineUrl: {
          name: "DemoMate 'Click-by-Click Offline' Demo",
          value: demo?.demoOfflineUrl,
        },
        dDiBLink: {
          name: 'DPoC Download',
          value: demo?.popover?.dDiBLink,
        },
      };
    case 112:
      return {
        demoSiteUrl: {
          name: 'Demo Site',
          value: demo?.popover?.demoSiteUrl,
        },
        customerStoryUrl: {
          name: 'Short Demo Video',
          value: demo?.popover?.customerStoryUrl,
        },
        liveHostedDemoLink: {
          name: 'Live hosted DREAM Demo',
          value: demo?.popover?.liveHostedDemoLink,
        },
        demoMateUrl: {
          name: 'Demo Video',
          value: demo?.demoMateUrl,
        },
        demoKeyUrl: {
          name: 'Demo Download',
          value: demo?.popover?.demoKeyUrl,
        },
        demoScriptUrl: {
          name: 'Demo Script',
          value: demo?.popover?.demoScriptUrl,
        },
        walkthroughVideoUrl: {
          name: 'Demo Preview Walkthrough Video',
          value: demo?.popover?.walkthroughVideoUrl,
        },
        solutionAccVideo: {
          name: 'Demo Walkthrough Video',
          value: demo?.popover?.solutionAcceleratorVideoUrl,
        },
        solutionAcc: {
          name: 'Demo Download',
          value: demo?.solutionAcceleratorUrl,
        },
        demoOfflineUrl: {
          name: "DemoMate 'Click-by-Click Offline' Demo",
          value: demo?.demoOfflineUrl,
        },
        dDiBLink: {
          name: 'DPoC Download',
          value: demo?.popover?.dDiBLink,
        },
      };
    case 125:
      return {
        demoSiteUrl: {
          name: 'Demo Site',
          value: demo?.popover?.demoSiteUrl,
        },
        customerStoryUrl: {
          name: 'Demo Video',
          value: demo?.popover?.customerStoryUrl,
        },
        demoKeyUrl: {
          name: 'Demo Download',
          value: demo?.popover?.demoKeyUrl,
        },
       
      };
    case 126:
      return {

        customerStoryUrl: {
          name: 'Demo Video',
          value: demo?.popover?.customerStoryUrl,
        },
        demoKeyUrl: {
          name: 'Demo Download',
          value: demo?.popover?.demoKeyUrl,
        },
      };
    
    case 114:
      return {
        demoSiteUrl: {
          name: 'Demo Site',
          value: demo?.popover?.demoSiteUrl,
        },
        customerStoryUrl: {
          name: 'Short Demo Video',
          value: demo?.popover?.customerStoryUrl,
        },
        demoScriptUrl: {
          name: 'Click-by-Click Demo',
          value: demo?.popover?.demoScriptUrl,
        },
        liveHostedDemoLink: {
          name: 'Live hosted DREAM Demo',
          value: demo?.popover?.liveHostedDemoLink,
        },
        demoMateUrl: {
          name: 'Demo Video',
          value: demo?.demoMateUrl,
        },
        demoKeyUrl: {
          name: 'Demo Download',
          value: demo?.popover?.demoKeyUrl,
        },

        walkthroughVideoUrl: {
          name: 'Short Demo Video',
          value: demo?.popover?.walkthroughVideoUrl,
        },
        solutionAccVideo: {
          name: 'Demo Walkthrough Video',
          value: demo?.popover?.solutionAcceleratorVideoUrl,
        },
        solutionAcc: {
          name: 'Demo Download',
          value: demo?.solutionAcceleratorUrl,
        },
        demoOfflineUrl: {
          name: "DemoMate 'Click-by-Click Offline' Demo",
          value: demo?.demoOfflineUrl,
        },
        dDiBLink: {
          name: 'DPoC Download',
          value: demo?.popover?.dDiBLink,
        },
      };
    //health care v2
    case 42:
      return {
        demoSiteUrl: {
          name: 'Demo Site',
          value: demo?.popover?.demoSiteUrl,
        },
        customerStoryUrl: {
          name: 'Demo 2.0 Teaser Video',
          value: demo?.popover?.customerStoryUrl,
        },
        liveHostedDemoLink: {
          name: 'Live hosted DREAM Demo',
          value: demo?.popover?.liveHostedDemoLink,
        },
        walkthroughVideoUrl: {
          name: 'Demo Preview Walkthrough Video',
          value: demo?.popover?.walkthroughVideoUrl,
        },
        demoKeyUrl: {
          name: 'Demo Download',
          value: demo?.popover?.demoKeyUrl,
        },
        demoScriptUrl: {
          name: 'Demo Script',
          value: demo?.popover?.demoScriptUrl,
        },

        solutionAccVideo: {
          name: 'Demo Walkthrough Video',
          value: demo?.popover?.solutionAcceleratorVideoUrl,
        },
        solutionAcc: {
          name: 'Demo Download',
          value: demo?.solutionAcceleratorUrl,
        },
        demoMateUrl: {
          name: 'BDM Click-by-Click Demo',
          value: demo?.demoMateUrl,
        },
        demoOfflineUrl: {
          name: 'TDM Click-by-Click Demo',
          value: demo?.demoOfflineUrl,
        },
        dDiBLink: {
          name: 'DPoC Download',
          value: demo?.popover?.dDiBLink,
        },
      };
    case 118:
      return {
        customerStoryUrl: {
          name: 'START HERE',
          value: demo?.popover?.customerStoryUrl,
        },
        demoSiteUrl: {
          name: 'Demo Site',
          value: demo?.popover?.demoSiteUrl,
        },
        walkthroughVideoUrl: {
          name: 'Live Hosted DREAM Demo',
          value: demo?.popover?.walkthroughVideoUrl,
        },
        demoKeyUrl: {
          name: 'Demo Walkthrough Video',
          value: demo?.popover?.demoKeyUrl,
        },
        demoScriptUrl: {
          name: 'Demo Download',
          value: demo?.popover?.demoScriptUrl,
        },

        solutionAccVideo: {
          name: 'Demo Walkthrough Video',
          value: demo?.popover?.solutionAcceleratorVideoUrl,
        },
        solutionAcc: {
          name: 'Demo Download',
          value: demo?.solutionAcceleratorUrl,
        },
        demoMateUrl: {
          name: 'BDM Click-by-Click Demo',
          value: demo?.demoMateUrl,
        },
        demoOfflineUrl: {
          name: 'TDM Click-by-Click Demo',
          value: demo?.demoOfflineUrl,
        },
        dDiBLink: {
          name: 'DPoC Download',
          value: demo?.popover?.dDiBLink,
        },
      };
    case 121:
      return {
        customerStoryUrl: {
          name: 'START HERE',
          value: demo?.popover?.customerStoryUrl,
        },
        demoSiteUrl: {
          name: 'Demo Site',
          value: demo?.popover?.demoSiteUrl,
        },
        walkthroughVideoUrl: {
          name: 'Demo Walkthrough Video',
          value: demo?.popover?.walkthroughVideoUrl,
        },
        demoKeyUrl: {
          name: 'Demo Walkthrough Video',
          value: demo?.popover?.demoKeyUrl,
        },
        demoScriptUrl: {
          name: 'Demo Download',
          value: demo?.popover?.demoScriptUrl,
        },

        solutionAccVideo: {
          name: 'Demo Walkthrough Video',
          value: demo?.popover?.solutionAcceleratorVideoUrl,
        },
        solutionAcc: {
          name: 'Demo Download',
          value: demo?.solutionAcceleratorUrl,
        },
        demoMateUrl: {
          name: 'BDM Click-by-Click Demo',
          value: demo?.demoMateUrl,
        },
        demoOfflineUrl: {
          name: 'TDM Click-by-Click Demo',
          value: demo?.demoOfflineUrl,
        },
        dDiBLink: {
          name: 'DPoC Download',
          value: demo?.popover?.dDiBLink,
        },
      };
    case 119:
      return {
        demoSiteUrl: {
          name: 'Demo Site',
          value: demo?.popover?.demoSiteUrl,
        },
        demoScriptUrl: {
          name: 'Demo Download',
          value: demo?.popover?.demoScriptUrl,
        },
        customerStoryUrl: {
          name: 'Demo Teaser Video',
          value: demo?.popover?.customerStoryUrl,
        },

        walkthroughVideoUrl: {
          name: 'Demo Teaser Video',
          value: demo?.popover?.walkthroughVideoUrl,
        },
        demoKeyUrl: {
          name: 'End-to-End Click-by-Click Demo',
          value: demo?.popover?.demoKeyUrl,
        },

        solutionAccVideo: {
          name: 'Demo Walkthrough Video',
          value: demo?.popover?.solutionAcceleratorVideoUrl,
        },
        solutionAcc: {
          name: 'Demo Download',
          value: demo?.solutionAcceleratorUrl,
        },
        demoMateUrl: {
          name: 'DPoC Download',
          value: demo?.demoMateUrl,
        },
        demoOfflineUrl: {
          name: 'TDM Click-by-Click Demo',
          value: demo?.demoOfflineUrl,
        },
        dDiBLink: {
          name: 'DPoC Download',
          value: demo?.popover?.dDiBLink,
        },
      };
    //fabric demo
    case 46:
      return {
        demoSiteUrl: {
          name: 'Demo Site',
          value: demo?.popover?.demoSiteUrl,
        },
        walkthroughVideoUrl: {
          name: 'Demo Teaser Video',
          value: demo?.popover?.walkthroughVideoUrl,
        },
        demoMateUrl: {
          name: 'Demo Video (4 minutes)',
          value: demo?.demoMateUrl,
        },
        customerStoryUrl: {
          name: "Short 'n' Sweet Click-by-Click Demo",
          value: demo?.popover?.customerStoryUrl,
        },

        liveHostedDemoLink: {
          name: 'Live hosted DREAM Demo',
          value: demo?.popover?.liveHostedDemoLink,
        },
        demoScriptUrl: {
          name: 'Demo Video (18 minutes)',
          value: demo?.popover?.demoScriptUrl,
        },
        demoOfflineUrl: {
          name: 'BDM Click-by-Click Demo',
          value: demo?.demoOfflineUrl,
        },
        solutionAccVideo: {
          name: 'Demo Walkthrough Video',
          value: demo?.popover?.solutionAcceleratorVideoUrl,
        },
        demoKeyUrl: {
          name: 'Demo Download',
          value: demo?.popover?.demoKeyUrl,
        },

        solutionAcc: {
          name: 'Demo Download',
          value: demo?.solutionAcceleratorUrl,
        },
        dDiBLink: {
          name: 'DPoC Download',
          value: demo?.popover?.dDiBLink,
        },
      };
    //fabric with databricks demo
    case 47:
      return {
        demoSiteUrl: {
          name: 'Demo Site',
          value: demo?.popover?.demoSiteUrl,
        },
        walkthroughVideoUrl: {
          name: 'Demo Trailer',
          value: demo?.popover?.walkthroughVideoUrl,
        },
        demoMateUrl: {
          name: 'Demo Video (5 minutes)',
          value: demo?.demoMateUrl,
        },
        customerStoryUrl: {
          name: "Short 'n' Sweet Click-by-Click Demo",
          value: demo?.popover?.customerStoryUrl,
        },
        liveHostedDemoLink: {
          name: 'Live hosted DREAM Demo',
          value: demo?.popover?.liveHostedDemoLink,
        },
        demoScriptUrl: {
          name: 'Demo Video (14 minutes)',
          value: demo?.popover?.demoScriptUrl,
        },
        demoOfflineUrl: {
          name: 'BDM Click-by-Click Demo',
          value: demo?.demoOfflineUrl,
        },
        solutionAccVideo: {
          name: 'Demo Walkthrough Video',
          value: demo?.popover?.solutionAcceleratorVideoUrl,
        },

        demoKeyUrl: {
          name: 'Demo Download',
          value: demo?.popover?.demoKeyUrl,
        },

        solutionAcc: {
          name: 'Demo Download',
          value: demo?.solutionAcceleratorUrl,
        },
        dDiBLink: {
          name: 'DPoC Download',
          value: demo?.popover?.dDiBLink,
        },
      };
    //Modern Analytics with Azure Databricks and Power BI DREAM Demo
    case 49:
      return {
        demoSiteUrl: {
          name: 'Demo Site',
          value: demo?.popover?.demoSiteUrl,
        },
        walkthroughVideoUrl: {
          name: 'Demo Trailer',
          value: demo?.popover?.walkthroughVideoUrl,
        },
        demoMateUrl: {
          name: 'Demo Video (5 minutes)',
          value: demo?.demoMateUrl,
        },
        customerStoryUrl: {
          name: "Short 'n' Sweet Click-by-Click Demo",
          value: demo?.popover?.customerStoryUrl,
        },
        liveHostedDemoLink: {
          name: 'Live hosted DREAM Demo',
          value: demo?.popover?.liveHostedDemoLink,
        },
        demoScriptUrl: {
          name: 'Demo Video (8 minutes)',
          value: demo?.popover?.demoScriptUrl,
        },
        demoOfflineUrl: {
          name: 'BDM Click-by-Click Demo',
          value: demo?.demoOfflineUrl,
        },
        solutionAccVideo: {
          name: 'Demo Walkthrough Video',
          value: demo?.popover?.solutionAcceleratorVideoUrl,
        },

        demoKeyUrl: {
          name: 'Demo Download',
          value: demo?.popover?.demoKeyUrl,
        },

        solutionAcc: {
          name: 'Demo Download',
          value: demo?.solutionAcceleratorUrl,
        },
        dDiBLink: {
          name: 'DPoC Download',
          value: demo?.popover?.dDiBLink,
        },
      };

    //openai consumer goods
    case 45:
      return {
        walkthroughVideoUrl: {
          name: 'Demo Trailer',
          value: demo?.popover?.walkthroughVideoUrl,
        },
        demoSiteUrl: {
          name: "Short 'n' Sweet Click-by-Click Demo",
          value: demo?.popover?.demoSiteUrl,
        },
        demoScriptUrl: {
          name: 'Demo Video',
          value: demo?.popover?.demoScriptUrl,
        },
        demoOfflineUrl: {
          name: 'BDM Click-by-Click Demo',
          value: demo?.demoOfflineUrl,
        },
        solutionAccVideo: {
          name: 'Demo Walkthrough Video',
          value: demo?.popover?.solutionAcceleratorVideoUrl,
        },
        customerStoryUrl: {
          name: "Short 'n' Sweet Click-by-Click Demo",
          value: demo?.popover?.customerStoryUrl,
        },
        demoMateUrl: {
          name: 'BDM + TDM Click-by-Click Demo',
          value: demo?.demoMateUrl,
        },
        liveHostedDemoLink: {
          name: 'Live hosted DREAM Demo',
          value: demo?.popover?.liveHostedDemoLink,
        },
        demoKeyUrl: {
          name: 'Demo Download',
          value: demo?.popover?.demoKeyUrl,
        },
        solutionAcc: {
          name: 'Demo Download',
          value: demo?.solutionAcceleratorUrl,
        },
        dDiBLink: {
          name: 'DPoC Download',
          value: demo?.popover?.dDiBLink,
        },
      };
    // For FSI, Retail, Healthcare, Manufacturing and their snackables we need Short Demo Video link
    case 3:
    case 4:
    case 8:
    case 9:
    case 14:
    case 15:
    case 25:
      return {
        demoSiteUrl: {
          name: 'Demo Site',
          value: demo?.popover?.demoSiteUrl,
        },
        customerStoryUrl: {
          name: 'Short Demo Video',
          value: demo?.popover?.customerStoryUrl,
        },
        demoMateUrl: {
          name: "DemoMate 'Click-by-Click' Demo",
          value: demo?.demoMateUrl,
        },
        demoOfflineUrl: {
          name: "DemoMate 'Click-by-Click Offline' Demo",
          value: demo?.demoOfflineUrl,
        },
        liveHostedDemoLink: {
          name: 'Live hosted DREAM Demo',
          value: demo?.popover?.liveHostedDemoLink,
        },
        demoKeyUrl: {
          name: 'Demo Download',
          value: demo?.popover?.demoKeyUrl,
        },
        demoScriptUrl: {
          name: 'Demo Script',
          value: demo?.popover?.demoScriptUrl,
        },
        walkthroughVideoUrl: {
          name: 'Demo Preview Walkthrough Video',
          value: demo?.popover?.walkthroughVideoUrl,
        },
        solutionAccVideo: {
          name: 'Demo Walkthrough Video',
          value: demo?.popover?.solutionAcceleratorVideoUrl,
        },
        solutionAcc: {
          name: 'Demo Download',
          value: demo?.solutionAcceleratorUrl,
        },
        dDiBLink: {
          name: 'DPoC Download',
          value: demo?.popover?.dDiBLink,
        },
      };
    //midp demo
    case 31:
      return {
        demoSiteUrl: {
          name: 'Demo Site',
          value: demo?.popover?.demoSiteUrl,
        },
        walkthroughVideoUrl: {
          name: 'DREAM Demo Teaser Video',
          value: demo?.popover?.walkthroughVideoUrl,
        },
        demoScriptUrl: {
          name: 'BDM Demo Video',
          value: demo?.popover?.demoScriptUrl,
        },
        demoOfflineUrl: {
          name: 'BDM Click-by-Click Demo',
          value: demo?.demoOfflineUrl,
        },
        solutionAccVideo: {
          name: 'Demo Walkthrough Video',
          value: demo?.popover?.solutionAcceleratorVideoUrl,
        },
        customerStoryUrl: {
          name: 'BDM + TDM Demo Video',
          value: demo?.popover?.customerStoryUrl,
        },
        demoMateUrl: {
          name: 'BDM + TDM Click-by-Click Demo',
          value: demo?.demoMateUrl,
        },
        liveHostedDemoLink: {
          name: 'Live hosted DREAM Demo',
          value: demo?.popover?.liveHostedDemoLink,
        },
        demoKeyUrl: {
          name: 'Demo Download',
          value: demo?.popover?.demoKeyUrl,
        },
        solutionAcc: {
          name: 'Demo Download',
          value: demo?.solutionAcceleratorUrl,
        },
        dDiBLink: {
          name: 'DPoC Download',
          value: demo?.popover?.dDiBLink,
        },
      };
    //sql migration demo
    case 33:
      return {
        demoSiteUrl: {
          name: 'Demo Site',
          value: demo?.popover?.demoSiteUrl,
        },
        demoScriptUrl: {
          name: 'DREAM Demo Teaser Video',
          value: demo?.popover?.demoScriptUrl,
        },
        demoOfflineUrl: {
          name: "'Click-by-Click' Demo",
          value: demo?.demoOfflineUrl,
        },
        liveHostedDemoLink: {
          name: 'Live hosted DREAM Demo',
          value: demo?.popover?.liveHostedDemoLink,
        },
        demoKeyUrl: {
          name: 'Demo Download',
          value: demo?.popover?.demoKeyUrl,
        },
        solutionAccVideo: {
          name: 'Demo Walkthrough Video',
          value: demo?.popover?.solutionAcceleratorVideoUrl,
        },
        customerStoryUrl: {
          name: "'Click-by-Click' Lab With Story",
          value: demo?.popover?.customerStoryUrl,
        },
        demoMateUrl: {
          name: "'Click-by-Click' Lab Without Story",
          value: demo?.demoMateUrl,
        },
        walkthroughVideoUrl: {
          name: 'Demo Walkthrough Video',
          value: demo?.popover?.walkthroughVideoUrl,
        },
        solutionAcc: {
          name: 'Demo Download',
          value: demo?.solutionAcceleratorUrl,
        },

        dDiBLink: {
          name: 'DPoC Download',
          value: demo?.popover?.dDiBLink,
        },
      };
    // For MGDC - 40, Power BI - 41
    case 40:
    case 41:
      return {
        demoSiteUrl: {
          name: 'Demo Site',
          value: demo?.popover?.demoSiteUrl,
        },
        demoScriptUrl: {
          name: 'DREAM Demo Teaser Video',
          value: demo?.popover?.demoScriptUrl,
        },
        liveHostedDemoLink: {
          name: 'Live hosted DREAM Demo',
          value: demo?.popover?.liveHostedDemoLink,
        },
        demoOfflineUrl: {
          name: "'Click-by-Click' Demo",
          value: demo?.demoOfflineUrl,
        },
        solutionAccVideo: {
          name: 'Demo Walkthrough Video',
          value: demo?.popover?.solutionAcceleratorVideoUrl,
        },
        customerStoryUrl: {
          name: "'Click-by-Click' Lab With Story",
          value: demo?.popover?.customerStoryUrl,
        },
        demoMateUrl: {
          name: "'Click-by-Click' Lab Without Story",
          value: demo?.demoMateUrl,
        },
        walkthroughVideoUrl: {
          name: 'Demo Walkthrough Video',
          value: demo?.popover?.walkthroughVideoUrl,
        },
        demoKeyUrl: {
          name: 'Demo Download',
          value: demo?.popover?.demoKeyUrl,
        },
        solutionAcc: {
          name: 'Demo Download',
          value: demo?.solutionAcceleratorUrl,
        },
        dDiBLink: {
          name: 'DPoC Download',
          value: demo?.popover?.dDiBLink,
        },
      };
    // For MIDP Lab
    case 32:
      return {
        demoSiteUrl: {
          name: 'Demo Site',
          value: demo?.popover?.demoSiteUrl,
        },
        liveHostedDemoLink: {
          name: 'Live hosted DREAM Demo',
          value: demo?.popover?.liveHostedDemoLink,
        },
        demoKeyUrl: {
          name: 'Demo Download',
          value: demo?.popover?.demoKeyUrl,
        },
        solutionAccVideo: {
          name: 'Demo Walkthrough Video',
          value: demo?.popover?.solutionAcceleratorVideoUrl,
        },
        walkthroughVideoUrl: {
          name: 'DREAM Lab Teaser Video',
          value: demo?.popover?.walkthroughVideoUrl,
        },
        customerStoryUrl: {
          name: "'Click-by-Click' Lab With Story",
          value: demo?.popover?.customerStoryUrl,
        },
        demoMateUrl: {
          name: "'Click-by-Click' Lab Without Story",
          value: demo?.demoMateUrl,
        },
        demoScriptUrl: {
          name: 'Analytics in MIDP DREAM Demo',
          value: demo?.popover?.demoScriptUrl,
        },
        solutionAcc: {
          name: 'Demo Download',
          value: demo?.solutionAcceleratorUrl,
        },
        demoOfflineUrl: {
          name: "DemoMate 'Click-by-Click Offline' Demo",
          value: demo?.demoOfflineUrl,
        },
        dDiBLink: {
          name: 'DPoC Download',
          value: demo?.popover?.dDiBLink,
        },
      };
    // For DDiB in Industry Demos
    case 28:
    case 34:
    case 35:
    case 36:
    case 37:
    case 38:
    case 39:
      return {
        demoSiteUrl: {
          name: 'Demo Site',
          value: demo?.popover?.demoSiteUrl,
        },
        liveHostedDemoLink: {
          name: 'Live hosted DREAM Demo',
          value: demo?.popover?.liveHostedDemoLink,
        },
        customerStoryUrl: {
          name: 'Customer Story',
          value: demo?.popover?.customerStoryUrl,
        },
        demoKeyUrl: {
          name: 'Demo Download',
          value: demo?.popover?.demoKeyUrl,
        },
        demoScriptUrl: {
          name: 'Demo Script',
          value: demo?.popover?.demoScriptUrl,
        },
        walkthroughVideoUrl: {
          name: 'Demo Preview Walkthrough Video',
          value: demo?.popover?.walkthroughVideoUrl,
        },
        solutionAccVideo: {
          name: 'Demo Walkthrough Video',
          value: demo?.popover?.solutionAcceleratorVideoUrl,
        },
        solutionAcc: {
          name: 'Demo Download',
          value: demo?.solutionAcceleratorUrl,
        },
        demoMateUrl: {
          name: "DemoMate 'Click-by-Click' Demo",
          value: demo?.demoMateUrl,
        },
        demoOfflineUrl: {
          name: "DemoMate 'Click-by-Click Offline' Demo",
          value: demo?.demoOfflineUrl,
        },
        dDiBLink: {
          name: 'DPoC Download',
          value: demo?.popover?.dDiBLink,
        },
      };
    //OpenAI for FSI
    case 48:
      return {
        demoMateUrl: {
          name: "DemoMate 'Click-by-Click' Demo",
          value: demo?.demoMateUrl,
        },
        demoSiteUrl: {
          name: 'Demo Site Preview',
          value: demo?.popover?.demoSiteUrl,
        },
        liveHostedDemoLink: {
          name: 'Live hosted DREAM Demo',
          value: demo?.popover?.liveHostedDemoLink,
        },
        customerStoryUrl: {
          name: 'Customer Story',
          value: demo?.popover?.customerStoryUrl,
        },
        demoKeyUrl: {
          name: 'Demo Download',
          value: demo?.popover?.demoKeyUrl,
        },
        demoScriptUrl: {
          name: 'Demo Script',
          value: demo?.popover?.demoScriptUrl,
        },
        walkthroughVideoUrl: {
          name: 'Demo Preview Walkthrough Video',
          value: demo?.popover?.walkthroughVideoUrl,
        },
        solutionAccVideo: {
          name: 'Demo Walkthrough Video',
          value: demo?.popover?.solutionAcceleratorVideoUrl,
        },
        solutionAcc: {
          name: 'Demo Download',
          value: demo?.solutionAcceleratorUrl,
        },
        demoOfflineUrl: {
          name: "DemoMate 'Click-by-Click Offline' Demo",
          value: demo?.demoOfflineUrl,
        },
        dDiBLink: {
          name: 'DPoC Download',
          value: demo?.popover?.dDiBLink,
        },
      };
    //Education
    case 50:
      return {
        demoSiteUrl: {
          name: 'Demo Site',
          value: demo?.popover?.demoSiteUrl,
        },
        demoKeyUrl: {
          name: 'Demo Download',
          value: demo?.popover?.demoKeyUrl,
        },
        customerStoryUrl: {
          name: 'Demo Teaser Video',
          value: demo?.popover?.customerStoryUrl,
        },
        demoScriptUrl: {
          name: 'Click-by-Click Demo',
          value: demo?.popover?.demoScriptUrl,
        },
        walkthroughVideoUrl: {
          name: 'Demo Video (27 minutes)',
          value: demo?.popover?.walkthroughVideoUrl,
        },
      };
    case 110:
      return {
        demoSiteUrl: {
          name: 'Demo Site',
          value: demo?.popover?.demoSiteUrl,
        },
        demoKeyUrl: {
          name: 'Demo Download',
          value: demo?.popover?.demoKeyUrl,
        },
        customerStoryUrl: {
          name: 'Demo Teaser Video',
          value: demo?.popover?.customerStoryUrl,
        },
        demoScriptUrl: {
          name: 'Click-by-Click Demo',
          value: demo?.popover?.demoScriptUrl,
        },
        walkthroughVideoUrl: {
          name: 'Demo Video',
          value: demo?.popover?.walkthroughVideoUrl,
        },
      };
    //Smart City
    case 52:
      return {
        demoSiteUrl: {
          name: 'Demo Site',
          value: demo?.popover?.demoSiteUrl,
        },
        customerStoryUrl: {
          name: 'Demo Teaser Video',
          value: demo?.popover?.customerStoryUrl,
        },
        demoKeyUrl: {
          name: 'Demo Download',
          value: demo?.popover?.demoKeyUrl,
        },
        demoScriptUrl: {
          name: 'Demo Script',
          value: demo?.popover?.demoScriptUrl,
        },
        walkthroughVideoUrl: {
          name: 'Demo Preview Walkthrough Video',
          value: demo?.popover?.walkthroughVideoUrl,
        },
        solutionAccVideo: {
          name: 'Demo Walkthrough Video',
          value: demo?.popover?.solutionAcceleratorVideoUrl,
        },
        solutionAcc: {
          name: 'Demo Download',
          value: demo?.solutionAcceleratorUrl,
        },
        demoOfflineUrl: {
          name: "DemoMate 'Click-by-Click Offline' Demo",
          value: demo?.demoOfflineUrl,
        },
        dDiBLink: {
          name: 'DPoC Download',
          value: demo?.popover?.dDiBLink,
        },
      };
    //Azure OpenAI Service Demo
    //Azure OpenAI Service Demo - for manufacturing
    case 43:
    case 44:
      return {
        demoSiteUrl: {
          name: 'Demo Site',
          value: demo?.popover?.demoSiteUrl,
        },
        demoMateUrl: {
          name: "DemoMate 'Click-by-Click' Demo",
          value: demo?.demoMateUrl,
        },
        liveHostedDemoLink: {
          name: 'Live hosted DREAM Demo',
          value: demo?.popover?.liveHostedDemoLink,
        },
        demoKeyUrl: {
          name: 'Demo Download',
          value: demo?.popover?.demoKeyUrl,
        },
        walkthroughVideoUrl: {
          name: 'Demo Video',
          value: demo?.popover?.walkthroughVideoUrl,
        },
        demoScriptUrl: {
          name: 'Demo Teaser Video',
          value: demo?.popover?.demoScriptUrl,
        },
        customerStoryUrl: {
          name: "Short 'n' Sweet Click-by-Click Demo",
          value: demo?.popover?.customerStoryUrl,
        },
        solutionAccVideo: {
          name: 'Demo Walkthrough Video',
          value: demo?.popover?.solutionAcceleratorVideoUrl,
        },
        solutionAcc: {
          name: 'Demo Download',
          value: demo?.solutionAcceleratorUrl,
        },
        demoOfflineUrl: {
          name: "DemoMate 'Click-by-Click Offline' Demo",
          value: demo?.demoOfflineUrl,
        },
        dDiBLink: {
          name: 'DPoC Download',
          value: demo?.popover?.dDiBLink,
        },
      };
    case 65:
      return {
        demoSiteUrl: {
          name: 'Demo Site',
          value: demo?.popover?.demoSiteUrl,
        },
        walkthroughVideoUrl: {
          name: 'Demo Teaser Video',
          value: demo?.popover?.walkthroughVideoUrl,
        },
        demoMateUrl: {
          name: "'Click-by-Click' Demo",
          value: demo?.demoMateUrl,
        },
        liveHostedDemoLink: {
          name: 'Live hosted DREAM Demo',
          value: demo?.popover?.liveHostedDemoLink,
        },
        customerStoryUrl: {
          name: 'Customer Story',
          value: demo?.popover?.customerStoryUrl,
        },
        demoKeyUrl: {
          name: 'Demo Download',
          value: demo?.popover?.demoKeyUrl,
        },

        solutionAccVideo: {
          name: 'Demo Walkthrough Video',
          value: demo?.popover?.solutionAcceleratorVideoUrl,
        },
        solutionAcc: {
          name: 'Demo Download',
          value: demo?.solutionAcceleratorUrl,
        },
        demoOfflineUrl: {
          name: "DemoMate 'Click-by-Click Offline' Demo",
          value: demo?.demoOfflineUrl,
        },
        dDiBLink: {
          name: 'DPoC Download',
          value: demo?.popover?.dDiBLink,
        },
        demoScriptUrl: {
          name: 'Demo Video (18 minutes)',
          value: demo?.popover?.demoScriptUrl,
        },
      };
    case 76:
      return {
        customerStoryUrl: {
          name: 'Demo Site',
          value: demo?.popover?.customerStoryUrl,
        },
        walkthroughVideoUrl: {
          name: 'Demo Teaser Video',
          value: demo?.popover?.walkthroughVideoUrl,
        },
        demoMateUrl: {
          name: "Short 'n' Sweet Click-by-Click Demo",
          value: demo?.demoMateUrl,
        },

        liveHostedDemoLink: {
          name: 'Live hosted DREAM Demo',
          value: demo?.popover?.liveHostedDemoLink,
        },
        demoKeyUrl: {
          name: 'Demo Video (10 minutes)',
          value: demo?.popover?.demoKeyUrl,
        },

        demoSiteUrl: {
          name: 'End-to-End Click-by-Click Demo',
          value: demo?.popover?.demoSiteUrl,
        },
        demoScriptUrl: {
          name: 'Demo Download',
          value: demo?.popover?.demoScriptUrl,
        },
        demoOfflineUrl: {
          name: 'Demo Video (20 minutes) ',
          value: demo?.demoOfflineUrl,
        },
        dDiBLink: {
          name: 'DPoC Download',
          value: demo?.popover?.dDiBLink,
        },
      };
    case 73:
      return {
        demoSiteUrl: {
          name: 'Demo Site',
          value: demo?.popover?.demoSiteUrl,
        },
        customerStoryUrl: {
          name: 'Short Demo Video',
          value: demo?.popover?.customerStoryUrl,
        },
        demoMateUrl: {
          name: 'Demo Video',
          value: demo?.demoMateUrl,
        },
        demoKeyUrl: {
          name: 'Click-by-Click Demo',
          value: demo?.popover?.demoKeyUrl,
        },
        liveHostedDemoLink: {
          name: 'Live hosted DREAM Demo',
          value: demo?.popover?.liveHostedDemoLink,
        },
        demoScriptUrl: {
          name: 'Demo Download',
          value: demo?.popover?.demoScriptUrl,
        },
        walkthroughVideoUrl: {
          name: 'Demo Preview Walkthrough Video',
          value: demo?.popover?.walkthroughVideoUrl,
        },
        solutionAccVideo: {
          name: 'Demo Walkthrough Video',
          value: demo?.popover?.solutionAcceleratorVideoUrl,
        },
        solutionAcc: {
          name: 'Demo Download',
          value: demo?.solutionAcceleratorUrl,
        },
        demoOfflineUrl: {
          name: "DemoMate 'Click-by-Click Offline' Demo",
          value: demo?.demoOfflineUrl,
        },
        dDiBLink: {
          name: 'DPoC Download',
          value: demo?.popover?.dDiBLink,
        },
      };
    case 78:
      return {
        demoSiteUrl: {
          name: 'Demo Site',
          value: demo?.popover?.demoSiteUrl,
        },
        customerStoryUrl: {
          name: 'Demo Teaser Video',
          value: demo?.popover?.customerStoryUrl,
        },
        demoMateUrl: {
          name: 'Demo Video',
          value: demo?.demoMateUrl,
        },
        demoKeyUrl: {
          name: 'Click-by-Click Demo',
          value: demo?.popover?.demoKeyUrl,
        },
        liveHostedDemoLink: {
          name: 'Live hosted DREAM Demo',
          value: demo?.popover?.liveHostedDemoLink,
        },
        demoScriptUrl: {
          name: 'Demo Download',
          value: demo?.popover?.demoScriptUrl,
        },
        walkthroughVideoUrl: {
          name: 'Demo Preview Walkthrough Video',
          value: demo?.popover?.walkthroughVideoUrl,
        },
        solutionAccVideo: {
          name: 'Demo Walkthrough Video',
          value: demo?.popover?.solutionAcceleratorVideoUrl,
        },
        solutionAcc: {
          name: 'Demo Download',
          value: demo?.solutionAcceleratorUrl,
        },
        demoOfflineUrl: {
          name: "DemoMate 'Click-by-Click Offline' Demo",
          value: demo?.demoOfflineUrl,
        },
        dDiBLink: {
          name: 'DPoC Download',
          value: demo?.popover?.dDiBLink,
        },
      };
    case 120:
      return {
        demoSiteUrl: {
          name: 'Demo Site',
          value: demo?.popover?.demoSiteUrl,
        },
        customerStoryUrl: {
          name: 'Demo Teaser Video',
          value: demo?.popover?.customerStoryUrl,
        },
        demoMateUrl: {
          name: 'Demo Video',
          value: demo?.demoMateUrl,
        },
        demoKeyUrl: {
          name: 'Demo Download',
          value: demo?.popover?.demoKeyUrl,
        },
        liveHostedDemoLink: {
          name: 'Live hosted DREAM Demo',
          value: demo?.popover?.liveHostedDemoLink,
        },
        demoScriptUrl: {
          name: 'Live hosted DREAM Demo',
          value: demo?.popover?.demoScriptUrl,
        },
        walkthroughVideoUrl: {
          name: 'Demo Preview Walkthrough Video',
          value: demo?.popover?.walkthroughVideoUrl,
        },
        solutionAccVideo: {
          name: 'Demo Walkthrough Video',
          value: demo?.popover?.solutionAcceleratorVideoUrl,
        },
        solutionAcc: {
          name: 'Demo Download',
          value: demo?.solutionAcceleratorUrl,
        },
        demoOfflineUrl: {
          name: "DemoMate 'Click-by-Click Offline' Demo",
          value: demo?.demoOfflineUrl,
        },
        dDiBLink: {
          name: 'DPoC Download',
          value: demo?.popover?.dDiBLink,
        },
      };
    //mfg copilot pbi
    case 69: //(for prod)
    case 66: //(for uat)
      return {
        demoSiteUrl: {
          name: 'Demo Site',
          value: demo?.popover?.demoSiteUrl,
        },
        customerStoryUrl: {
          name: 'Short Demo Video (without presenter)',
          value: demo?.popover?.customerStoryUrl,
        },
        demoMateUrl: {
          name: 'Short Demo Video (with presenter)',
          value: demo?.demoMateUrl,
        },
        demoKeyUrl: {
          name: 'Click-by-Click Demo',
          value: demo?.popover?.demoKeyUrl,
        },
        liveHostedDemoLink: {
          name: 'Live hosted DREAM Demo',
          value: demo?.popover?.liveHostedDemoLink,
        },
        demoScriptUrl: {
          name: 'Demo Download',
          value: demo?.popover?.demoScriptUrl,
        },
        walkthroughVideoUrl: {
          name: 'Demo Preview Walkthrough Video',
          value: demo?.popover?.walkthroughVideoUrl,
        },
        solutionAccVideo: {
          name: 'Demo Walkthrough Video',
          value: demo?.popover?.solutionAcceleratorVideoUrl,
        },
        solutionAcc: {
          name: 'Demo Download',
          value: demo?.solutionAcceleratorUrl,
        },
        demoOfflineUrl: {
          name: "DemoMate 'Click-by-Click Offline' Demo",
          value: demo?.demoOfflineUrl,
        },
        dDiBLink: {
          name: 'DPoC Download',
          value: demo?.popover?.dDiBLink,
        },
      };

    // Microsoft Fabric + Azure Databricks DREAM Demo 2.0 with Unity Catalog
    case 82:
      return {
        demoSiteUrl: {
          name: 'Demo Site',
          value: demo?.popover?.demoSiteUrl,
        },
        customerStoryUrl: {
          name: 'Short Demo Video',
          value: demo?.popover?.customerStoryUrl,
        },
        demoMateUrl: {
          name: 'Demo Video',
          value: demo?.demoMateUrl,
        },
        demoKeyUrl: {
          name: 'End-to-End Click-by-Click Demo',
          value: demo?.popover?.demoKeyUrl,
        },
        liveHostedDemoLink: {
          name: 'Live hosted DREAM Demo',
          value: demo?.popover?.liveHostedDemoLink,
        },
        demoScriptUrl: {
          name: 'Demo Download',
          value: demo?.popover?.demoScriptUrl,
        },
        walkthroughVideoUrl: {
          name: 'Demo Preview Walkthrough Video',
          value: demo?.popover?.walkthroughVideoUrl,
        },
        solutionAccVideo: {
          name: 'Demo Walkthrough Video',
          value: demo?.popover?.solutionAcceleratorVideoUrl,
        },
        solutionAcc: {
          name: 'Demo Download',
          value: demo?.solutionAcceleratorUrl,
        },
        demoOfflineUrl: {
          name: "DemoMate 'Click-by-Click Offline' Demo",
          value: demo?.demoOfflineUrl,
        },
        dDiBLink: {
          name: 'DPoC Download',
          value: demo?.popover?.dDiBLink,
        },
      };
    case 85:
      return {
        demoSiteUrl: {
          name: 'Demo Site',
          value: demo?.popover?.demoSiteUrl,
        },
        demoMateUrl: {
          name: "DemoMate 'Click-by-Click' Demo",
          value: demo?.demoMateUrl,
        },
        liveHostedDemoLink: {
          name: 'Live hosted DREAM Demo',
          value: demo?.popover?.liveHostedDemoLink,
        },
        customerStoryUrl: {
          name: 'Demo Video',
          value: demo?.popover?.customerStoryUrl,
        },
        demoKeyUrl: {
          name: 'Demo Download',
          value: demo?.popover?.demoKeyUrl,
        },
        demoScriptUrl: {
          name: 'Demo Script',
          value: demo?.popover?.demoScriptUrl,
        },
        walkthroughVideoUrl: {
          name: 'Demo Preview Walkthrough Video',
          value: demo?.popover?.walkthroughVideoUrl,
        },
        solutionAccVideo: {
          name: 'Demo Walkthrough Video',
          value: demo?.popover?.solutionAcceleratorVideoUrl,
        },
        solutionAcc: {
          name: 'Demo Download',
          value: demo?.solutionAcceleratorUrl,
        },
        demoOfflineUrl: {
          name: "DemoMate 'Click-by-Click Offline' Demo",
          value: demo?.demoOfflineUrl,
        },
        dDiBLink: {
          name: 'DPoC Download',
          value: demo?.popover?.dDiBLink,
        },
      };
    default:
      return {
        demoSiteUrl: {
          name: 'Demo Site',
          value: demo?.popover?.demoSiteUrl,
        },
        demoMateUrl: {
          name: "DemoMate 'Click-by-Click' Demo",
          value: demo?.demoMateUrl,
        },
        liveHostedDemoLink: {
          name: 'Live hosted DREAM Demo',
          value: demo?.popover?.liveHostedDemoLink,
        },
        customerStoryUrl: {
          name: 'Customer Story',
          value: demo?.popover?.customerStoryUrl,
        },
        demoKeyUrl: {
          name: 'Demo Download',
          value: demo?.popover?.demoKeyUrl,
        },
        demoScriptUrl: {
          name: 'Demo Script',
          value: demo?.popover?.demoScriptUrl,
        },
        walkthroughVideoUrl: {
          name: 'Demo Preview Walkthrough Video',
          value: demo?.popover?.walkthroughVideoUrl,
        },
        solutionAccVideo: {
          name: 'Demo Walkthrough Video',
          value: demo?.popover?.solutionAcceleratorVideoUrl,
        },
        solutionAcc: {
          name: 'Demo Download',
          value: demo?.solutionAcceleratorUrl,
        },
        demoOfflineUrl: {
          name: "DemoMate 'Click-by-Click Offline' Demo",
          value: demo?.demoOfflineUrl,
        },
        dDiBLink: {
          name: 'DPoC Download',
          value: demo?.popover?.dDiBLink,
        },
      };
  }
};
