export const parseProductDemos = (productDemos) => {
  const menus = [];

  productDemos.forEach((pd) => {
    const sortedProducts = [...(pd?.products || [])]
      .sort((a, b) => a.title.localeCompare(b.title))
      .map((p) => ({
        id: 'sub_' + p.title.toLowerCase().replaceAll(' ', '_'),
        label: p.title,
        selected: false,
        parentId: 'top_' + pd.title.toLowerCase().replaceAll(' ', '_'),
        isNested: true,
        visible: false,
        topParent: 'product',
      }));

    if (pd?.name === 'Azure AI Services') {
      const index = sortedProducts.findIndex(
        (demo) => demo.label === 'Azure OpenAI Service'
      );
      const element = sortedProducts.splice(index, 1)[0];
      sortedProducts.unshift(element);
    }

    if (
      pd?.name === 'Azure AI Services' ||
      pd?.name === 'Azure Machine Learning Platform'
    ) {
      const index = sortedProducts.findIndex(
        (demo) => demo.label === 'AI DREAM Demo Mega Map'
      );
      const element = sortedProducts.splice(index, 1)[0];
      sortedProducts.push(element);
    }

    if (pd?.title === 'Analytics') {
      const index = sortedProducts.findIndex(
        (demo) => demo.label === 'Microsoft Fabric'
      );
      if (index > -1) {
        const element = sortedProducts.splice(index, 1)[0];
        sortedProducts.unshift(element);
      }

      const indexADX = sortedProducts.findIndex((demo) => demo.label === 'ADX');
      if (indexADX > -1) {
        const elementADX = sortedProducts.splice(indexADX, 1)[0];
        sortedProducts.push(elementADX);
      }
    }

    menus.push({
      id: 'top_' + pd.title.toLowerCase().replaceAll(' ', '_'),
      label: pd.title,
      selected: false,
      parentId: 'product',
      'data-expanded': false,
      isSub: true,
      visible: false,
      children: sortedProducts,
    });
  });

  return menus;
};

export const parsePoc = (industries) => {
  return industries
    ?.map((ind) => {
      return {
        selected: false,
        label: ind.name,
        parentId: 'pocs',
        id: 'poc' + ind.id,
        visible: false,
      };
    })
    .filter(
      (item) =>
        item.id === 'poc' + 1 ||
        item.id === 'poc' + 2 ||
        item.id === 'poc' + 4 ||
        item.id === 'poc' + 7 ||
        item.id === 'poc' + 5 ||
        item.id === 'poc' + 6
    );
};

export const parseIndustries = (industries) => {
  return industries
    ?.map((ind) => {
      return {
        selected: false,
        label: ind.name,
        parentId: 'industry',
        id: 'industry' + ind.id,
        visible: false,
      };
    })
    .filter(
      (item) =>
        item.id === 'industry' + 1 ||
        item.id === 'industry' + 2 ||
        item.id === 'industry' + 4 ||
        // item.id === 'industry' + 7 ||
        item.id === 'industry' + 5 ||
        // item.id === 'industry' + 6 ||
        // item.id === 'industry' + 8 ||
        item.id === 'industry' + 10
    );
};
