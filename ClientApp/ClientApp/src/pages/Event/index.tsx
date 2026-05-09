import React, { useContext, useEffect } from 'react';
import { NavLink, useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { format } from 'date-fns';
import styles from './styles.module.scss';
import { getBreadcrumb, getFileIcon } from '../../util/index';
import { setSelectedName, setSelectedItem } from '../../slices';
import { LoggingContext } from '../../context/LoggingContext';
import { fetchEvents } from '../../api/events';

export const Event = () => {
  const { id } = useParams();
  const { events = [], selectedItem, openKeys = [] } = useAppSelector(
    (state: any) => state.demo || {}
  );
  const dispatch = useAppDispatch();
  const { trackResources } = useContext(LoggingContext);

  // Fetch events data on component mount if not already loaded
  useEffect(() => {
    if (!events || events.length === 0) {
      fetchEvents(dispatch);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const event = events?.find((e: any) => e.id.toString() === id) || events?.filter((e: any) => e.id.toString() === id)?.[0];
  const eventRes = event?.resources || [];
  const sortedEventData = (eventRes || []).sort((a: any, b: any) => {
    const dayA = parseInt(a?.mainTitle?.split(' ')[1] || '0'); // Extract the day number (e.g., 1 from 'Day 1')
    const dayB = parseInt(b?.mainTitle?.split(' ')[1] || '0'); // Extract the day number (e.g., 2 from 'Day 2')
    return dayA - dayB; // Compare the numbers to sort in ascending order
  });

  const info = {
    key: 'events-' + id,
    keyPath: ['events-' + id, 'events'],
  };
  
  const copyToClipboard = () => {
    const fullUrl = `${window.location.href}`;
    navigator.clipboard.writeText(fullUrl).then(
      () => {
        console.log('Text copied to clipboard');
      },
      (err) => {
        console.error('Could not copy text: ', err);
      }
    );
  };

  useEffect(() => {
    if (event?.name) {
      dispatch(setSelectedName(getBreadcrumb(openKeys?.[0], event?.name?.trim())));
    }
    if (!selectedItem) {
      dispatch(setSelectedItem(info));
    }
  }, [event, openKeys, selectedItem, dispatch, info]);

  if (!event) {
    return (
      <div className={styles.container}>
        <div>Loading event...</div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div
        className={styles.headerContainer}
        style={{ backgroundImage: `url('${event?.backgroundImageUrl}')` }}
      >
        {' '}
        <div className={styles.overlay}></div>
        <div className={styles.title}>{event?.name}</div>
        {event?.updatedAt && (
          <div className={styles.date}>
            {event?.id === 103
              ? 'March 18th and March 19th 2025'
              : format(event.updatedAt, 'MMMM do, yyyy')}
          </div>
        )}
      </div>
      <div className={styles.bodyContainer}>
        {' '}
        <div className={styles.copyIconContainer}>
          {' '}
          <button onClick={copyToClipboard} className={styles.copyButton}>
            <img
              className={styles.copyIcon}
              src={'https://sttechexperiencesassets.blob.core.windows.net/techexperience/Copy.png'}
              alt="logo"
            />
          </button>
        </div>
        <div dangerouslySetInnerHTML={{ __html: event?.body }} />
        {event?.body && <hr />}
        <div className={styles.resourcesContainer}>
          {sortedEventData.map((r: any, i: number) => {
            return (
              <React.Fragment key={i}>
                <div className={styles.day}>{r.mainTitle}</div>
                {r?.resources?.map((s: any, idx: number) => (
                  <div className={styles.resource} key={idx}>
                    <div className={styles.group}>{s.title}</div>
                    <div className={styles.fileContainer}>
                      {s?.resources
                        ?.slice()
                        .sort((a: any, b: any) => a.type - b.type)
                        .sort((a: any, b: any) => a.order - b.order)
                        .map((f: any, fileIdx: number) => (
                          <div
                            key={fileIdx}
                            className={styles.file}
                            onClick={() => {
                              trackResources('Resources', f.name);
                            }}
                          >
                            <img src={getFileIcon(f.type)} alt="file-icon" />
                            <NavLink target="_blank" to={f.url}>
                              {f.name}
                            </NavLink>
                          </div>
                        ))}
                    </div>
                  </div>
                ))}
                {i + 1 !== (event?.resources?.length || 0) && <hr />}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};
