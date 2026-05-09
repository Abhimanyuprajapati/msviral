import manufacturing from '../../../../../assets/images/Map-Manufacturing.png';
import financialServices from '../../../../../assets/images/Map-FinancialServices.png';
import energy from '../../../../../assets/images/Map-Energy.png';
import publicSector from '../../../../../assets/images/Map-PublicSector.png';
import health from '../../../../../assets/images/Map-Healthcare.png';
import retail from '../../../../../assets/images/Map-Retail.png';
import media from '../../../../../assets/images/Map-Media.png';

export const pins = [
  {
    id: 'Retail',
    mapOverlay: retail,
    top: 54,
    left: 79,
    popoverPlace: 'left',
  },
  {
    id: 'Manufacturing',
    mapOverlay: manufacturing,
    top: 60,
    left: 27,
    popoverPlace: 'right',
  },
  {
    id: 'Energy',
    mapOverlay: energy,
    top: 51,
    left: 15,
    popoverPlace: 'right',
  },
  {
    id: 'Financial Services',
    mapOverlay: financialServices,
    top: 20,
    left: 77.4,
    popoverPlace: 'left',
  },
  {
    id: 'Healthcare',
    mapOverlay: health,
    top: 40,
    left: 26,
    popoverPlace: 'right',
  },
  {
    id: 'Public Sector',
    mapOverlay: publicSector,
    top: 48,
    left: 50,
    popoverPlace: 'right',
  },
  {
    id: 'Sustainability',
    mapOverlay: publicSector,
    top: 48,
    left: 50,
    popoverPlace: 'right',
  },
  {
    id: 'Media',
    mapOverlay: media,
    top: 20,
    left: 45,
    popoverPlace: 'right',
  },
  {
    id: 'Education',
    mapOverlay: media,
    top: 20,
    left: 45,
    popoverPlace: 'right',
  },
];
