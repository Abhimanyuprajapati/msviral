import React, { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { useAppDispatch, useAppSelector } from '../../hooks';
import styles from './styles.module.scss';
import { axiosInstance } from '../../util/index';
import { useHistory, useLocation } from 'react-router-dom';
import { setOpenKeys, setSelectedKeys, setSelectedName, setSelectedMenuItem } from '../../slices';
import { fetchEvents } from '../../api/events';
import { fetchAzureTV } from '../../api/azureTV';
import { fetchResources } from '../../api/resources';
import {
  ExpandedVideoCard,
  ResourceCard,
  VideoCard,
} from '../../components';
import { Video } from '../../components/MKPlayer';
import axios from 'axios';
import AzureHomeIcon from '../../assets/AzureHomeIcon';

const { SEISMIC_LINK, FABCON_LINK, LEARNINGPATH_LINK, AZUREASSETFINDER } = window?.config;

const Description = ({ data }: { data: string }) => {
  // Check if "Speakers:" is in the description
  if (data) {
    const hasSpeakers = data.includes('Speakers:');

    if (hasSpeakers) {
      // Split the at "Speakers:"
      const [before, after] = data.split('Speakers:');

      return (
        <p>
          {before}
          <strong>Speakers:</strong>
          {after}
        </p>
      );
    } else {
      // If "Speakers:" is not in the, just render it as is
      return <p>{data}</p>;
    }
  }
};

const Card = ({ data, onClick, id }: any) => {
  const [selectedCard, setSelectedCard] = useState(null);
  const mainTitle = data?.mainTitle
    ?.toLowerCase()
    ?.replace(/:/g, '-')
    ?.replace(/\+/g, '-')
    ?.replace(/ /g, '-')
    ?.replace(/\//g, '-');

  return (
    <div className={styles.card} key={`${id}-card-${data?.id}`}>
      <div>
        {data?.isProductDemo && data?.mediaLink ? (
          <img src={data?.mediaLink} alt="thumb" />
        ) : data?.body?.includes('ep-default') ? (
            <Video
              loop
              autoPlay
              src={data?.body}
              hidden={false}
              id={`${id}-card-${data?.id}`}
              height="18vh"
            />
        ) : data?.thumbnail?.includes('.png') ||
          data?.thumbnail?.includes('.jfif') ? (
          <img src={data?.thumbnail} alt="thumb" />
        ) : (
          data?.thumbnail?.includes('ep-default') && (
            <Video
              loop
              autoPlay
              src={data?.thumbnail}
              hidden={false}
              id={`${id}-card-${data?.id}`}
              height="18vh"
            />
          )
        )}
      </div>
      <div
        className={styles.cardTitle}
        onClick={() =>
          onClick(
            data?.isAzureTV
              ? 'azure-tv'
              : data?.isEvent
              ? 'events'
              : data?.isCommunityCall
              ? 'community-calls'
              : data?.isDemoChamps
              ? 'demo-champs'
              : data?.isSecurity
              ? 'security-portal'
              : data?.isProductDemo
              ? 'fabric-demos'
              : data?.isResource
              ? 'resources'
              : '',
            data?.isAzureTV ? data?.url : mainTitle || data.id
          )
        }
      >
        {data?.name}
      </div>
      <div className={styles.content}>
        <div
          className={`${styles.description} 
                        ${
                          selectedCard !== data.id && styles.ellipsisDescription
                        }
                        `}
        >
          <Description data={data?.description} />
        </div>
        {!data?.description?.includes('Speakers:') && (
          <div
            onClick={(e) => {
              e.stopPropagation();
              setSelectedCard(selectedCard === data.id ? null : data.id);
            }}
            className={styles.viewMore}
          >
            Read {selectedCard === data.id ? 'Less' : 'More'}
          </div>
        )}
      </div>

      <div>
        {data?.createdAt &&
          (data?.id === 103
            ? 'March 18th and March 19th 2025'
            : format(data.createdAt, 'MMMM do, yyyy'))}
      </div>
    </div>
  );
};

export const Home = ({ initialKey, title }: { initialKey?: string; title?: string }) => {
  const {
    events,
    communityCalls,
    resourcesWithoutGroup,
    demoChamps,
    securityPortals,
    endToEndTrainingsWithoutGroup,
    decksWithoutGroup,
    productDemos,
    selectedItem,
    azureTVsWithoutGroup,
    liveLandingShow,
    openKeys,
    selectedName,
    isChatOpen,
    selectedMenuItem,
  } = useAppSelector((state:any) => state.demo);
  const { assets = [], technologies = [], businessProcesses = [] } = useAppSelector(
    (state:any) => state.filter || {}
  );

  const history = useHistory();
  const location = useLocation();
  const dispatch = useAppDispatch();
  
  // Determine the page title based on the menu selection
  const getPageTitle = () => {
    if (title) return title;
    const params = new URLSearchParams(location.search);
    const menu = params.get('menu');
    if (menu === 'technical-events') return 'Technical Events';
    if (menu === 'caip-tv') return 'Caip TV';
    if (selectedMenuItem?.key === 'technical-events') return 'Technical Events';
    if (selectedMenuItem?.key === 'caip-tv') return 'Caip TV';
    return 'Events & Resources';
  };

  const pageTitle = getPageTitle();
  const { filteredDemos } = useAppSelector((state:any) => state.chat || { filteredDemos: null });
  const array: any = [
    //hide video with no thumbnail video
    ...(events || []),
    ...(communityCalls || []),
    ...(demoChamps || []),
    ...(securityPortals || []),
    ...(resourcesWithoutGroup || []).filter((r:any) => r?.thumbnail),
    ...(azureTVsWithoutGroup || []),
    ...(liveLandingShow || []),
  ].sort((a, b) => (a?.order || 0) - (b?.order || 0));
  const azureTVs = (azureTVsWithoutGroup || []).filter((c: any) => c?.instanceId === 14);
  const frh = array.filter((c: any) => c?.instanceId === 4);
  const sql = array.filter((c: any) => c?.instanceId === 6);
  const bmaa = array.filter((c: any) => c?.instanceId === 5);

  const homeArray = [
    ...frh.slice(0, 4),
    ...azureTVs.slice(0, 4),
    ...sql.slice(0, 4),
    ...bmaa.slice(0, 4),
  ];

  const [demos, setDemos] = useState<any>({
    events: [],
    communityCalls: [],
    resources: [],
    demoChamps: [],
    securityPortals: [],
    endToEndTrainings: [],
    decks: [],
    fabricDemos: [],
    videos: [],
  });

  const [selectedVideo, setSelectedVideo] = useState<any>(null);

  const generateVideoToken = async ({
    videoId,
    resourceGroup,
    videoIndexer,
    subscriptionId,
    accessToken,
  }: {
    [key: string]: string;
  }) => {
    const { data } = await axios.post(
      `https://management.azure.com/subscriptions/${
        subscriptionId ?? '3f01ab49-a56f-4ee7-97fa-d23155156b42'
      }/resourceGroups/${resourceGroup}/providers/Microsoft.VideoIndexer/accounts/${videoIndexer}/generateAccessToken?api-version=2024-01-01`,
      {
        permissionType: 'Reader',
        scope: 'Video',
        videoId: videoId,
      },
      {
        headers: {
          Authorization: 'Bearer ' + accessToken,
        },
      }
    );
    return data?.accessToken;
  };

  useEffect(() => {
    setDemos((old: any) => ({
      ...old,
      resources: (resourcesWithoutGroup || []).filter((r:any) => {
        if (
          ((assets?.length || 0) === 0 || assets?.includes(r?.type)) &&
          ((technologies?.length || 0) === 0 || technologies?.includes(r?.subTitle)) &&
          ((businessProcesses?.length || 0) === 0 ||
            businessProcesses?.includes(r?.mainTitle))
        ) {
          return true;
        }
        return false;
      }),
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [assets, technologies, businessProcesses]);

  const onClick = (type: string, id: number | string) => {
    switch (type) {
      case 'fabric-demos':
        return;
      case 'azure-tv':
        return window.open(id.toString(), '_blank');
      case 'security-portal':
        return id === 21
          ? window.open(SEISMIC_LINK, '_blank')
          : id === 60
          ? window.open(FABCON_LINK, '_blank')
          : id === 76
          ? window.open(LEARNINGPATH_LINK, '_blank')
          : id === 77
          ? window.open(AZUREASSETFINDER, '_blank')
          : null;
      case 'events':
        return id === 76
          ? window.open(LEARNINGPATH_LINK, '_blank')
          : id === 77
          ? window.open(AZUREASSETFINDER, '_blank')
          : window.open('/events/' + id, '_blank');
      default:
        dispatch(setOpenKeys([type]));
        dispatch(setSelectedKeys([`${type}-${id}`]));
        history.push(`/${type}/${id}`);
    }
  };
  useEffect(() => {
    if (initialKey) {
      dispatch(setOpenKeys([initialKey]));
    }
  }, [initialKey, dispatch]);

  // Fetch all required data on component mount
  useEffect(() => {
    // Fetch events if not already loaded
    if (!events || events.length === 0) {
      fetchEvents(dispatch);
    }
    // Fetch Azure TV videos if not already loaded
    if (!azureTVsWithoutGroup || azureTVsWithoutGroup.length === 0) {
      fetchAzureTV(dispatch);
    }
    // Fetch resources if not already loaded
    if (!resourcesWithoutGroup || resourcesWithoutGroup.length === 0) {
      fetchResources(dispatch);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    setSelectedVideo(null);
    if (filteredDemos?.events) {
      setDemos((old: any) => ({
        ...old,

        events: events?.filter((e:any) => filteredDemos?.events.includes(e.id)),
      }));
    }
    if (filteredDemos?.communityCalls) {
      setDemos((old: any) => ({
        ...old,

        communityCalls: communityCalls.filter((e:any) =>
          filteredDemos?.communityCalls.includes(e.id)
        ),
      }));
    }
    if (filteredDemos?.securityPortals) {
      setDemos((old: any) => ({
        ...old,

        securityPortals: securityPortals?.filter((e:any) =>
          filteredDemos?.securityPortals.includes(e.id)
        ),
      }));
    }

    if (filteredDemos?.fabricDemos) {
      setDemos((old: any) => ({
        ...old,
        fabricDemos: productDemos?.filter((e:any) =>
          filteredDemos?.fabricDemos.includes(e.id)
        ),
      }));
    }

    if (filteredDemos?.endToEndTrainings) {
      setDemos((old: any) => ({
        ...old,

        endToEndTrainings: endToEndTrainingsWithoutGroup.filter((e:any) =>
          filteredDemos?.endToEndTrainings.includes(e.id)
        ),
      }));
    }

    if (filteredDemos?.decks) {
      setDemos((old: any) => ({
        ...old,

        decks: decksWithoutGroup.filter((e:any) =>
          filteredDemos?.decks.includes(e.id)
        ),
      }));
    }

    if (filteredDemos?.resources) {
      setDemos((old: any) => ({
        ...old,

        resources: resourcesWithoutGroup.filter((e:any) =>
          filteredDemos?.resources.includes(e.id)
        ),
      }));
    }
  }, [
    communityCalls,
    events,
    filteredDemos,
    resourcesWithoutGroup,
    securityPortals,
    decksWithoutGroup,
    // demoChamps,
    endToEndTrainingsWithoutGroup,
    productDemos,
  ]);

  useEffect(() => {
    const fetchData = async () => {
      if (filteredDemos?.video_response) {
        let aadToken = '';

        axiosInstance.post('/users/access-token').then(async (res: any) => {
          aadToken = res?.data?.token;

          try {
            const updatedVideos = await Promise.all(
              filteredDemos.video_response.map(async (video: any) => {
                const matchingResource = resourcesWithoutGroup.find(
                  (resource: any) =>
                    resource.type === 4 &&
                    resource.name.includes(video.videoName)
                );

                const accessToken = await generateVideoToken({
                  videoId: video?.video_id,
                  resourceGroup: video?.RG,
                  videoIndexer: video?.acc_name,
                  subscriptionId: video?.subscriptionId,
                  accessToken: aadToken,
                });
                if (matchingResource) {
                  return {
                    ...video,
                    ...matchingResource,
                    accessToken: accessToken,
                  };
                } else {
                  const accessToken = await generateVideoToken({
                    videoId: video?.video_id,
                    resourceGroup: video?.RG,
                    videoIndexer: video?.acc_name,
                    subscriptionId: video?.subscriptionId,
                    accessToken: aadToken,
                  });
                  return { ...video, accessToken };
                }
              })
            );

            setDemos((old: any) => ({
              ...old,
              videos: updatedVideos,
            }));
          } catch (error) {
            console.error('Error fetching data:', error);
          }
        });
      }
    };

    fetchData();
  }, [filteredDemos, resourcesWithoutGroup]);

  const getDemosArray = (key: any) => {
    let demosArray = [];
    switch (key) {
      case 'bmaa':
        demosArray = bmaa;
        break;
      case 'sql':
        demosArray = sql;
        break;
      case 'frh':
        demosArray = frh;
        break;
      case 'azure-tv':
        demosArray = azureTVs;
        break;
      default:
        demosArray = homeArray;
        break;
    }
    return demosArray.slice(0, 16);
  };

  useEffect(() => {
    if (filteredDemos?.answer) {
      dispatch(setSelectedName('Copilot Response'));
    } else {
      switch (openKeys?.[0]) {
        case 'bmaa':
          dispatch(setSelectedName('Build and Modernize AI Apps'));
          break;
        case 'sql':
          dispatch(setSelectedName('SQL Resource Hub'));
          break;
        case 'frh':
          dispatch(setSelectedName('Analytics Resource Hub'));
          break;
        default:
          dispatch(setSelectedName(''));
          break;
      }
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openKeys, filteredDemos]);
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
            {pageTitle}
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
        className={`${styles.contentContainer} ${isChatOpen ? styles.withChatbot : ''}`}
        style={{ margin: "10px 20px 20px 20px" }}
      >
        <div 
          className={styles.container} 
          key={selectedItem?.key}
        >
      {((assets?.length || 0) > 0 ||
        (technologies?.length || 0) > 0 ||
        (businessProcesses?.length || 0) > 0) &&
        !demos?.resources?.length && (
          <div className={styles.empty}>No Resources Found!</div>
        )}

      {/* {setCardShow ? (
              setDemos((old: any) => ({
                ...old,
        
                videos: null,
              }))
            ) : (
              <div className={styles.videoContainer}>
                {demos?.videos?.map((v: any) => (
                  <VideoCard
                    data={v}
                    onExpand={() => {
                      setSelectedVideo(v);
                    }}
                  />
                ))}
              </div>
            )} */}

      {filteredDemos?.video_response?.length > 0 &&
        demos?.videos?.length > 0 && (
          <div
            className={styles.resourcesContainer}
            style={{ padding: 0, paddingBottom: 12 }}
          >
            <div style={{ marginBottom: 12 }} className={styles.group}>
              Results from Videos
            </div>
            {selectedVideo ? (
              <ExpandedVideoCard
                selectedVideo={selectedVideo}
                onClose={() => setSelectedVideo(null)}
                videos={demos?.videos?.filter(
                  (v: any) => v.video_id !== selectedVideo?.video_id
                )}
                onExpand={(v: any) => {
                  setSelectedVideo(v);
                }}
              />
            ) : (
              <div className={styles.videoContainer}>
                {demos?.videos?.map((v: any) => (
                  <VideoCard
                    data={v}
                    onExpand={() => {
                      setSelectedVideo(v);
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      {filteredDemos?.answer &&
        [
          ...demos.events,
          ...demos.communityCalls,
          ...demos.securityPortals,
          ...demos.fabricDemos,
        ]?.length > 0 && (
          <div className={styles.resourcesContainer}>
            <div
              style={{
                marginBottom: 12,
                width: '100%',
              }}
              className={styles.group}
            >
              Results from Website Resources
            </div>
            <div className={styles.cardContainer} key={openKeys?.[0]}>
              {filteredDemos?.answer &&
                [
                  ...demos.events,
                  ...demos.communityCalls,
                  ...demos.securityPortals,
                  ...demos.fabricDemos,
                ].map(
                  (d, i) =>
                    (d?.body?.includes('ep-default') ||
                      d?.thumbnail ||
                      d?.mediaLink) && (
                      <Card
                        key={`demo-${i}`}
                        data={d}
                        id={i}
                        onClick={onClick}
                      />
                    )
                )}
            </div>
          </div>
        )}

      {/* Show 4x5 grid (4 columns when chatbot open, 5 columns when closed) when no filters are active */}
      {!(selectedName === 'Copilot Response') &&
        !(assets?.length || 0) &&
        !(technologies?.length || 0) &&
        !(businessProcesses?.length || 0) &&
        !filteredDemos?.events?.length &&
        !filteredDemos?.communityCalls?.length &&
        !filteredDemos?.securityPortals?.length &&
        !filteredDemos?.demoChamps?.length &&
        !filteredDemos?.endToEndTrainings?.length &&
        !filteredDemos?.decks?.length &&
        !filteredDemos?.resources?.length &&
        !filteredDemos?.fabricDemos?.length &&
        !filteredDemos?.video_response?.length &&
        !filteredDemos?.answer && (
          <div 
            className={`${styles.cardContainer} ${!isChatOpen ? styles.fiveColumns : ''}`} 
            key={openKeys?.[0] || 'default'}
          >
            {getDemosArray(openKeys?.[0]).map((a: any, i: number) => (
              <Card key={`array-${i}`} data={a} id={i} onClick={onClick} />
            ))}
          </div>
        )}

      {!filteredDemos?.video_response?.length &&
        selectedName === 'Copilot Response' && (
          <div
            style={{
              marginTop: 12,
              width: '100%',
            }}
            className={styles.group}
          >
            No Videos found
          </div>
        )}

      {((assets?.length || 0) > 0 ||
        (technologies?.length || 0) > 0 ||
        (businessProcesses?.length || 0) > 0 ||
        filteredDemos?.answer) &&
        (demos?.resources || demos?.endToEndTrainings || demos?.decks)?.length >
          0 && (
          <div className={styles.resourcesContainer}>
            <div className={styles.group}>Resources</div>
            <hr />
            {[
              ...(demos?.resources ?? []),
              ...(demos?.endToEndTrainings ?? []),
              ...(demos?.decks ?? []),
            ]
              ?.slice()
              .sort((a: any, b: any) => a.type - b.type)
              .map((r: any, i: number) => (
                <ResourceCard key={`resources-${i}`} data={r} />
              ))}
          </div>
        )}
        </div>
      </div>
    </>
  );
};
