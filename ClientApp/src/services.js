import { store } from './store';

//export const API = 'https://localhost:7138/api';
export const API = 'https://caip-whiteboard-experiences.azurewebsites.net/api';

const uploadFile = async (route, file) => {
  try {
    const response = await fetch(API + route, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + store.getState().user?.accessToken,
      },
      body: file,
      redirect: 'follow',
    });
    return response.json();
  } catch (er) {
    console.error(er);
  }
};
const getTags = async (token) => {
  return await getData('/tags', token);
};
const createData = async (route, data) => {
  try {
    const response = await fetch(API + route, {
      method: 'POST',
      mode: 'cors',
      cache: 'no-cache',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + store.getState().user?.accessToken,
      },
      body: JSON.stringify(data),
    });
    return response.json();
  } catch (er) {
    console.error(er);
  }
};
const createDataWithStatusCode = async (route, data) => {
  try {
    const response = await fetch(API + route, {
      method: 'POST',
      mode: 'cors',
      cache: 'no-cache',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + store.getState().user?.accessToken,
      },
      body: JSON.stringify(data),
    });
    return response;
  } catch (er) {
    console.error(er);
  }
};
const getData = async (route, email) => {
  const headers = {
    'Content-Type': 'application/json',
  };

  headers['Authorization'] = 'Bearer ' + store.getState().user?.accessToken;
  try {
    const response = await fetch(API + route + `?email=${email}`, {
      method: 'GET',
      mode: 'cors',
      cache: 'no-cache',
      headers: headers,
    });
    return response.json();
  } catch (er) {
    console.error(er);
  }
};

const updateData = async (route, data) => {
  try {
    await fetch(API + route, {
      method: 'PUT',
      mode: 'cors',
      cache: 'no-cache',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + store.getState().user?.accessToken,
      },
      body: JSON.stringify(data),
    });
  } catch (er) {
    console.error(er);
  }
};

const deleteData = async (route) => {
  try {
    await fetch(API + route, {
      method: 'DELETE',
      mode: 'cors',
      cache: 'no-cache',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + store.getState().user?.accessToken,
      },
    });
  } catch (er) {
    console.error(er);
  }
};

const Services = () => {
  const getConfig = async () => {
    try {
      const response = await fetch(API + '/config');
      return await response.json();
    } catch (err) {
      console.error(err);
    }
  };

  const getAppInsightsKey = async () => {
    try {
      const response = await fetch(API + '/appinsightskey');
      return await response.text();
    } catch (err) {
      console.error(err);
    }
  };

  const registerUser = async (data) => {
    return await createData('/users/register', data);
  };
  const addOrRemoveFavorite = async (data) => {
    return await createDataWithStatusCode('/users/addOrRemoveFavorite', data);
  };
  const getUser = async () => {
    return await getData('/users/me', true);
  };

  const uploadDemoFile = async (file) => {
    return await uploadFile('/storage', file);
  };

  const loadIndustries = async (email) => {
    return await getData('/industries-and-solutions', email);
  };

  const createDemo = async (data) => {
    return await createData('/demos', data);
  };

  const loadDemos = async (email) => {
    return await getData('/demos', email);
  };

  const updateDemos = async (data) => {
    await updateData(`/demos/${data.id}`, data);
  };

  const deleteDemo = async (id) => {
    await deleteData(`/demos/${id}`);
  };

  const createPocDemo = async (data) => {
    return await createData('/poc-demos', data);
  };

  const loadPocDemos = async (email) => {
    return await getData('/poc-demos', email);
  };

  const updatePocDemos = async (data) => {
    await updateData(`/poc-demos/${data.id}`, data);
  };

  const deletePocDemo = async (id) => {
    await deleteData(`/poc-demos/${id}`);
  };

  const createProductDemo = async (data) => {
    return await createData('/product-demos', data);
  };

  const loadProductDemos = async (email) => {
    return await getData('/product-demos', email);
  };

  const loadVideos = async (email) => {
    return await getData('/videos', email);
  };

  const loadShorts = async (email) => {
    return await getData('/shorts', email);
  };

  const searchShorts = async (searchTerm) => {
    return await getData('/shorts?searchTerm=' + searchTerm);
  };

  const loadProductDemosByTechnology = async (email) => {
    return await getData('/product-demos/list', email);
  };

  const updateProductDemos = async (data) => {
    await updateData(`/product-demos/${data.id}`, data);
  };

  const deleteProductDemo = async (id) => {
    await deleteData(`/product-demos/${id}`);
  };

  const createResource = async (data) => {
    return await createData('/resources', data);
  };

  const loadResources = async (email) => {
    return await getData('/resources', email);
  };

  const updateResources = async (data) => {
    await updateData(`/resources/${data.id}`, data);
  };

  const deleteResource = async (id) => {
    await deleteData(`/resources/${id}`);
  };

  const loadEmails = async (email) => {
    return await getData('/emails', email);
  };

  const loadShortNSweetDemos = async (email) => {
    return await getData('/short-n-sweet', email);
  };

  const loadDemoLabs = async (email) => {
    return await getData('/demo-labs', email);
  };

  const loadEventsKit = async (email) => {
    return await getData('/events-kit', email);
  };

  return {
    registerUser,
    getConfig,
    loadEmails,
    getAppInsightsKey,
    getUser,
    uploadDemoFile,
    loadIndustries,
    createDemo,
    loadDemos,
    updateDemos,
    deleteDemo,
    createPocDemo,
    loadPocDemos,
    updatePocDemos,
    deletePocDemo,
    createProductDemo,
    loadProductDemos,
    loadProductDemosByTechnology,
    updateProductDemos,
    deleteProductDemo,
    createResource,
    loadResources,
    updateResources,
    deleteResource,
    loadVideos,
    loadShorts,
    loadShortNSweetDemos,
    searchShorts,
    addOrRemoveFavorite,
    getTags,
    loadDemoLabs,
    loadEventsKit,
  };
};

export default Services();
