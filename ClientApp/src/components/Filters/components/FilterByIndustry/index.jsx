import React from 'react';
import styles from './styles.module.scss';
import { useDispatch, useSelector } from 'react-redux';
import { parseIndustries } from '../../../../util/menu';
import { Checkbox } from '@progress/kendo-react-inputs';
import { setSelectedIndustries,setSelectedMenuItem } from '../../../../slices';

export const FilterByIndustry = () => {
  const { industries } = useSelector((state) => state.demo);
  const { selectedIndustries } = useSelector((state) => state.filter);
  const dispatch = useDispatch();
  return (
    <div>
      <div className={styles.filterHeader}>Industry</div>
      <hr />
      <div className={styles.filterList}>
        {[
          ...parseIndustries(industries ?? []).map((i) => ({
            label: i.label,
            id: i.id,
          })),
        ].map((r, id) => (
          <Checkbox
            key={id}
            className={styles.checkbox}
            checked={selectedIndustries.some((item) => item.id === r.id)}
            onClick={() => {
              const isSelected = selectedIndustries.some(
                (item) => item.id === r.id
              );
              if (isSelected) {
              
                dispatch(
                  setSelectedIndustries(
                    selectedIndustries.filter((t) => t.id !== r.id)
                  )
                );
              } else {
                dispatch(setSelectedMenuItem(null,null))
                dispatch(setSelectedIndustries([...selectedIndustries, r]));
              }
            }}
            label={r.label}
          />
        ))}
      </div>
    </div>
  );
};
