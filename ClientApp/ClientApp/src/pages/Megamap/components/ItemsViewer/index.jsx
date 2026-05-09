import { useContext, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

// local imports
import './ItemsViewer.scss';
import Industries from '../Industries';
import { setDefaultActive } from '../../../../slices';
const ItemsViewer = (props) => {
  let { selectedMenuItem, defaultActive } = useSelector((state) => state.nav);
  useEffect(() => {
    if (props.defaultActiveMenu) {
      setDefaultActive(props.defaultActiveMenu);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultActive]);

  return (
    <div className="items_viewer-wrapper">
      {selectedMenuItem ? (
        <div className="items_viewer">
          {(selectedMenuItem?.keyPath?.slice(-1)[0] === 'industry' ||
            selectedMenuItem?.keyPath?.slice(-1)[0] === 'pocs' ||
            selectedMenuItem?.keyPath?.slice(-1)[0] === 'system') && (
            <Industries
              selectedMenuItem={selectedMenuItem}
              open={props.open}
              openwhich={props.openwhich}
              openId={props.openId}
            />
          )}
        </div>
      ) : (
        <></>
      )}
    </div>
  );
};

export default ItemsViewer;
