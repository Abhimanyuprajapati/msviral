import { NavLink } from 'react-router-dom';
import { getFileIcon } from '../../util';
import styles from './styles.module.scss';

export const ResourceCard = ({ data }: any) => {
  return (
    <div
      className={styles.fileContainer}
      // onClick={() => onClick(data?.isResource ? 'resources' : '', data.id)}
    >
      <div className={styles.file}>
        <img src={getFileIcon(data.type)} alt="file-icon" />
        <NavLink target="_blank" to={data.url} title={data.name}>
          {data.name}
        </NavLink>
      </div>
    </div>
  );
};
