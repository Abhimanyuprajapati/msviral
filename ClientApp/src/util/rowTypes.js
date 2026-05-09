import { getGridData } from './griddata';

export const industriesList = [
  {
    id: 1,
    name: 'Manufacturing',
  },
  {
    id: 2,
    name: 'Retail',
  },
  {
    id: 3,
    name: 'Energy',
  },
  {
    id: 4,
    name: 'Healthcare',
  },
  {
    id: 5,
    name: 'Financial Services',
  },
  {
    id: 6,
    name: 'Public Sector',
  },
  {
    id: 7,
    name: 'Media',
  },
  {
    id: 8,
    name: 'Education',
  },
  {
    id: 10,
    name: 'Telecom',
  },
];

export const technologiesList = [
  {
    id: 'Data',
    name: 'Data',
  },
  {
    id: 'Analytics',
    name: 'Analytics',
  },
  {
    id: 'AI',
    name: 'AI',
  },
];

const demoData = [
  {
    id: 0,
    label: '',
    thumbnailLink: '',
    solutionAcceleratorUrl: '',
    solutionAcceleratorVideoUrl: '',
    demoMateUrl: '',
    demoMateOffline: '',
    popover: {
      title: '',
      body: '',
      customerStoryUrl: '',
      demoScriptUrl: '',
      demoKeyUrl: '',
      walkthroughVideoUrl: '',
      demoSiteUrl: '',
      dDiBLink: '',
      liveHostedDemoLink: '',
    },
    industriesAndSolutionsId: 1,
    orderBy: 0,
    isMSXRequired: false,
    isHidden: false,
  },
];

const pocDemoData = [
  {
    id: 0,
    label: '',
    thumbnailLink: '',
    solutionAcceleratorUrl: '',
    solutionAcceleratorVideoUrl: '',
    popover: {
      title: '',
      body: '',
      customerStoryUrl: '',
      demoScriptUrl: '',
      demoKeyUrl: '',
      walkthroughVideoUrl: '',
      demoSiteUrl: '',
    },
    industriesAndSolutionsId: 1,
    orderBy: 0,
    isHidden: false,
  },
];

const productDemoData = [
  {
    id: 0,
    technology: '',
    product: '',
    title: '',
    description: '',
    mediaLink: '',
    links: [
      {
        id: 0,
        title: '',
        description: '',
        url: '',
        productDemoId: 0,
        orderBy: 0,
      },
    ],
    orderBy: 0,
    isHidden: false,
  },
];

const productDemoLinkData = [
  {
    id: 0,
    title: '',
    description: '',
    url: '',
    orderBy: 0,
    productDemoId: 0,
  },
];

const resourceData = [
  {
    id: 0,
    technology: 'AI',
    category: '',
    name: '',
    link: '',
    isHidden: false,
  },
];

export const ddibColumns = [
  'id',
  'label',
  'image thumbnail link',
  'solution accelerator url',
  'solution accelerator video url',
  'popover title',
  'popover body',
  'popover customer story url',
  'popover demo script url',
  'popover demo key takeaway url',
  'popover walkthrough video url',
  'popover demo site url',
  'industries and solutions id',
  'order',
  'is hidden',
];

export const demoColumns = [
  'id',
  'label',
  'image thumbnail link',
  'solution accelerator url',
  'solution accelerator video url',
  'demo mate url',
  'demo mate offline',
  'popover title',
  'popover body',
  'popover customer story url',
  'popover demo script url',
  'popover demo key takeaway url',
  'popover walkthrough video url',
  'popover demo site url',
  'popover ddib link',
  'popover live hosted demo link',
  'industries and solutions id',
  'order',
  'is msx required',
  'is hidden',
];
export const demoRow = getGridData(
  demoData,
  industriesList,
  'industriesAndSolutionsId'
).rows[0];

export const pocDemoRow = getGridData(
  pocDemoData,
  industriesList,
  'industriesAndSolutionsId'
).rows[0];

export const productDemoRow = getGridData(productDemoData).rows[0];

export const productDemoLinkRow = getGridData(productDemoLinkData);

export const resourceRow = getGridData(
  resourceData,
  technologiesList,
  'technology'
).rows[0];
