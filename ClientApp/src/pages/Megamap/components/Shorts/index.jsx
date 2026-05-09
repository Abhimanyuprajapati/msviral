import React, { useContext } from 'react';
import { HistoryContext } from '../../../../context/historyContext';
import './Shorts.scss';
import ShortsCard from '../ShortsCard';
import { useSelector } from 'react-redux';

const { SELLER_SHORTS } = window.config;

const Shorts = () => {
  const { filteredShorts, shorts, filteredShortsLoading } = useSelector(
    (state) => state.demo
  );

  const { selectedMenuItem } = useSelector((state) => state.nav);
  const { state } = useContext(HistoryContext);
  const isSellerShortsSelected =
    selectedMenuItem?.keyPath?.[0] === 'seller-shorts';

  return isSellerShortsSelected ? (
    <ShortsCard data={shorts.filter((s) => SELLER_SHORTS.includes(s.id))} />
  ) : !filteredShortsLoading && filteredShorts && filteredShorts.length > 0 ? (
    <ShortsCard data={filteredShorts} />
  ) : !filteredShortsLoading && shorts.length > 0 ? (
    <ShortsCard
      data={
        state?.shortIds?.length > 0
          ? shorts.filter((s) => state?.shortIds.includes(s.id))
          : shorts
      }
    />
  ) : (
    <div className="favorite-demos-shorts">
      {/* Render this div when filteredShorts is empty or has 10 or fewer items */}
    </div>
  );
};

export default Shorts;
