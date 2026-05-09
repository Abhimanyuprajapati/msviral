import { useState, useContext } from 'react';

// local imports
import { AuthContext } from '../../../../../../context/authContext';
import './PopoverModal.scss';
import { useHistory } from 'react-router-dom';
import LikeButton from '../../../LikeButton';
import { getDemoLinks } from '../../../../../../constants';

const DemoLinks = ({ demo, solutionAcc, pocOrDemo }) => {
  const { trackDemo, trackDemoDW, trackPOC, trackPOCVW } =
    useContext(AuthContext);

  const PowerAppLink = 'https://aka.ms/DreamsDemo?link=';
  const trackDemoLaunch = () => {
    trackDemo(demo);
  };

  const trackDemoDownload = () => {
    trackDemoDW(demo);
  };

  const trackPOCLaunch = () => {
    trackPOC(demo);
  };
  if (solutionAcc) {
    trackPOCVW(demo);
  }

  //For POCs only i.e. pocOrDemo = 1
  if (pocOrDemo === 1) {
    return (
      <div className="links">
        {Object.values(getDemoLinks(1, demo)).map(
          (demo, i) =>
            demo.value && (
              <a
                key={`poc-${i}`}
                onClick={
                  demo?.name?.toLowerCase().includes('download') &&
                  trackPOCLaunch
                }
                href={
                  demo.isMSXRequired
                    ? PowerAppLink +
                      encodeURIComponent(demo.value) +
                      '&demoname=' +
                      demo.label +
                      '&category=' +
                      demo.industriesAndSolutionsId +
                      '&section=' +
                      demo.id
                    : demo.value
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                {demo.name}
              </a>
            )
        )}
      </div>
    );
  }
  return (
    <div className="links">
      {Object.values(getDemoLinks(2, demo)).map(
        (demo, i) =>
          demo.value && (
            <a
              key={`demos-${i}`}
              onClick={
                demo.name.toLowerCase().includes('site')
                  ? trackDemoLaunch
                  : demo.name.toLowerCase().includes('download') &&
                    trackDemoDownload
              }
              href={
                demo.isMSXRequired
                  ? PowerAppLink +
                    encodeURIComponent(demo.value) +
                    '&demoname=' +
                    demo.label +
                    '&category=' +
                    demo.industriesAndSolutionsId +
                    '&section=' +
                    demo.id
                  : demo.value
              }
              target="_blank"
              rel="noopener noreferrer"
            >
              {demo.name}
            </a>
          )
      )}
    </div>
  );
};

const PopoverModal = ({ data, demos, pocOrDemo }) => {
  const { id, popoverPlace } = data;
  const history = useHistory();

  const [selectedDemo, setSelectedDemo] = useState(null);
  return (
    <div
      className="popover-modal"
      style={{ transformOrigin: popoverPlace === 'right' ? 'left' : 'right' }}
      key={id}
    >
      {!selectedDemo && (
        <div>
          <div className="industry-title">
            <b className="title" style={{ display: 'block' }}>
              {id}
            </b>
            <span className="info" style={{ marginLeft: 0 }}>
              Select demo:
            </span>
          </div>
          <div className="demo-pins">
            {demos &&
              demos.map((demo) => {
                const cssid = demo.id + 'demosa';
                return (
                  <div
                    className="demo-pin"
                    onClick={() => {
                      setSelectedDemo(demo);
                    }}
                    key={demo.id}
                    id={cssid}
                  >
                    <img src={demo.thumbnailLink} alt="demo" />
                    <div className="demo-title">{demo.label}</div>
                  </div>
                );
              })}
          </div>
        </div>
      )}
      {selectedDemo && (
        <div>
          <div className="industry-title-demo">
            <div
              className="title"
              onClick={() => {
                history.replace('/map');
                setSelectedDemo(null);
              }}
            >
              {id}
            </div>
            <span className="separator">{'>'}</span>
            {selectedDemo.label}
          </div>
          <div className="demo-data">
            <div>
              <img src={selectedDemo.thumbnailLink} alt="demo" />
            </div>
            <div>
              <b key="title">{selectedDemo.popover.title}</b>
              <p key="body">{selectedDemo.popover.body}</p>
              <DemoLinks
                demo={selectedDemo}
                links={selectedDemo.popover}
                solutionAcc={selectedDemo.solutionAcceleratorUrl}
                solutionAccVideo={selectedDemo.solutionAcceleratorVideoUrl}
                demoMateUrl={selectedDemo.demoMateUrl}
                demoOfflineUrl={selectedDemo.demoOfflineUrl}
                pocOrDemo={pocOrDemo}
              />
            </div>
            {/* <div key={selectedDemo.id} className="likeButtonWrapper">
              <LikeButton
                demoId={selectedDemo.id}
                demoType={pocOrDemo === 1 ? 2 : 1}
                isLiked={selectedDemo.isLiked}
              />
            </div> */}
          </div>
        </div>
      )}
    </div>
  );
};

export default PopoverModal;
