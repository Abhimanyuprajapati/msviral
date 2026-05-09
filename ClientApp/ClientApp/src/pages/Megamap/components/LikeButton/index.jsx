import { useState, useContext } from 'react';
import styles from './LikeButton.module.scss';
import services from '../../../../services';
import { useMsal } from '@azure/msal-react';
import { DemosContext } from '../../../../context/demosContext';

const LikeButton = ({ demoId, demoType, isLiked }) => {
  const [liked, setLiked] = useState(isLiked);
  const { accounts } = useMsal();
  const { updateFavorite } = useContext(DemosContext);
  const handleLikeClick = async () => {
    setLiked(!liked);
    const response = await services.addOrRemoveFavorite({
      demoId,
      emailId: accounts?.[0]?.username,
      demoType,
      like: !liked,
    });
    if (response.status === 200) {
      updateFavorite(demoId, demoType, !liked);
    }
  };

  return (
    <div onClick={handleLikeClick} className={styles.buttonWrapper}>
      {liked ? (
        <span
          title="Dislike"
          className={`k-icon k-font-icon k-i-heart ${styles.likeButton}`}
        />
      ) : (
        <span
          title="Like"
          className={`k-icon k-font-icon k-i-heart-outline ${styles.likeButton}`}
        />
      )}
    </div>
  );
};

export default LikeButton;
