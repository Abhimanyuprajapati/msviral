import React from 'react';

// local imports
import './Loading.scss';
import LoadingRing from './components/LoadingRing';

const Loading = () => {
  return (
    <div className="loading">
      <LoadingRing />
    </div>
  );
}
 
export default Loading;