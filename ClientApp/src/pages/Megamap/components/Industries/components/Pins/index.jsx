import { useEffect } from 'react';
import { Popover } from '@progress/kendo-react-tooltip';

// local imports
import './Pins.scss';
import PopoverModal from '../PopoverModal';
import { useSelector } from 'react-redux';

const Pins = ({
  pins,
  demos,
  handleOnMouseEnter,
  open,
  openId,
  selectedPin,
  showOnlySelected,
  pocOrDemo,
}) => {
  const { industries } = useSelector((state) => state.demo);
  useEffect(() => {
    (async () => {
      if (open) {
        if (pins) {
          await handleOnMouseEnter(open);
          if (openId) {
            let j = document.getElementById(openId.concat('demosa'));
            if (j) {
              j.click();
            }
          }
        }
      }
    })();
  }, [handleOnMouseEnter, industries, open, openId, pins]);

  return (
    <>
      {pins.map((pin, i) => {
        const isSelected = selectedPin === pin.id;
        const pinTop = `${pin.top}vw`;
        const pinLeft = `${pin.left}vw`;
        const pinStyle = {
          top: pinTop,
          left: pinLeft,
          display: 'flex',
        };
        const popStyle = {
          zIndex: 6,
          transformOrigin: pin.popoverPlace,
        };

        if (!showOnlySelected || isSelected) {
          return (
            <span
              className="pin"
              onMouseEnter={() => handleOnMouseEnter(pin.id)}
              style={pinStyle}
              key={i}
            >
              {/* <SVG
                src={PinIcon}
                alt="pin icon"
                className="pin-icon"
                style={pinStyle}
              /> */}

              <Popover
                className={`pin-${pocOrDemo}-${i}`}
                style={popStyle}
                callout={false}
                // place={pin.popoverPlace}
                // tipSize={8}
                show={isSelected}
              >
                <PopoverModal
                  data={pin}
                  demos={demos}
                  key={i}
                  pocOrDemo={pocOrDemo}
                />
              </Popover>
            </span>
          );
        }
      })}
    </>
  );
};

export default Pins;
