import styles from './styles.module.scss';
import { ChevronLeft24Regular } from '@fluentui/react-icons';
import {
  setDemoType,
  setFilteredDemos,
  setSelectedIndustries,
  setShowFilters,
  setTechnologies,
} from '../../slices';
import { Checkbox } from '@progress/kendo-react-inputs';
import { Accordion } from '../Accordion';
import { useDispatch, useSelector } from 'react-redux';
import { parseIndustries } from '../../util/menu';
import { setSelectedMenuItem } from '../../slices';

const { DEMO_TYPE } = window.config;

export const Filters = () => {
  const { industries: demoIndustries, tagsByGroup } = useSelector(
    (state) => state.demo
  );
  const dispatch = useDispatch();
  const { technologies, selectedIndustries, demoType } = useSelector(
    (state) => state.filter
  );

  return (
    <div className={styles.filtersContainer}>
      <div
        className={styles.title}
        onClick={() => {
          dispatch(setShowFilters(false));
          dispatch(setTechnologies([]));
          dispatch(setSelectedIndustries([]));
          dispatch(setFilteredDemos([]));
          dispatch(setDemoType([]));
          dispatch(setSelectedIndustries([]));
        }}
      >
        <ChevronLeft24Regular /> Filters
      </div>
      <div className={styles.accordionContainer}>
        <Accordion
          defaultOpen={true}
          items={[
            {
              title: <div className={styles.filterHeader}>Industry</div>,
              content: (
                <div className={styles.filterList}>
                  {[
                    ...parseIndustries(demoIndustries ?? []).map((i) => ({
                      label: i.label,
                      id: i.id,
                    })),
                  ].map((r, id) => (
                    <Checkbox
                      key={id}
                      className={styles.checkbox}
                      checked={selectedIndustries.some(
                        (item) => item.id === r.id
                      )}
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
                          dispatch(setSelectedMenuItem(null, null));
                          dispatch(
                            setSelectedIndustries([...selectedIndustries, r])
                          );
                        }
                      }}
                      label={r.label}
                    />
                  ))}
                </div>
              ),
            },
            {
              title: <div className={styles.filterHeader}>Demo Type</div>,
              content: (
                <div className={styles.filterList}>
                  {DEMO_TYPE.map((r, id) => (
                    <Checkbox
                      key={id}
                      className={styles.checkbox}
                      checked={demoType.includes(r)}
                      onClick={() => {
                        const isSelected = demoType.includes(r);
                        if (isSelected) {
                          dispatch(
                            setDemoType(demoType.filter((t) => t !== r))
                          );
                        } else {
                          dispatch(setDemoType([...demoType, r]));
                        }
                      }}
                      label={r}
                    />
                  ))}
                </div>
              ),
            },

            {
              title: <div className={styles.filterHeader}>Technology</div>,
              content: (
                <div className={styles.filterList}>
                  {Object.keys(tagsByGroup)
                    ?.sort()
                    ?.map(
                      (g, id) =>
                        // Check if g is not "Others"
                        g !== 'Others' && (
                          <Accordion
                            key={id}
                            defaultOpen={false}
                            className={styles.subAccordion}
                            items={[
                              {
                                title: (
                                  <div className={styles.filterHeader}>{g}</div>
                                ),
                                content: (
                                  <div className={styles.filterList}>
                                    {g === 'AI' &&
                                    tagsByGroup[g].some(
                                      (item) => item.subCategory
                                    )
                                      ? // If the category is "AI" and has subcategories, add nested accordions
                                        Object.entries(
                                          tagsByGroup[g].reduce((acc, item) => {
                                            acc[item.subCategory] =
                                              acc[item.subCategory] || [];
                                            acc[item.subCategory].push(
                                              item.title
                                            );
                                            return acc;
                                          }, {})
                                        )
                                          .sort()
                                          .map(
                                            (
                                              [
                                                aiSubCategory,
                                                subCategoryTitles,
                                              ],
                                              subId
                                            ) => (
                                              <Accordion
                                                key={subId}
                                                defaultOpen={false}
                                                className={styles.subAccordion}
                                                items={[
                                                  {
                                                    title: (
                                                      <div
                                                        className={
                                                          styles.filterHeader
                                                        }
                                                      >
                                                        {aiSubCategory}
                                                      </div>
                                                    ),
                                                    content: (
                                                      <div
                                                        className={
                                                          styles.filterList
                                                        }
                                                      >
                                                        {subCategoryTitles.map(
                                                          (r, id) => (
                                                            <Checkbox
                                                              key={id}
                                                              className={
                                                                styles.checkbox
                                                              }
                                                              checked={technologies.includes(
                                                                r
                                                              )}
                                                              onClick={() => {
                                                                const isSelected =
                                                                  technologies.includes(
                                                                    r
                                                                  );
                                                                if (
                                                                  isSelected
                                                                ) {
                                                                  dispatch(
                                                                    setTechnologies(
                                                                      technologies.filter(
                                                                        (t) =>
                                                                          t !==
                                                                          r
                                                                      )
                                                                    )
                                                                  );
                                                                } else {
                                                                  dispatch(
                                                                    setTechnologies(
                                                                      [
                                                                        ...technologies,
                                                                        r,
                                                                      ]
                                                                    )
                                                                  );
                                                                }
                                                              }}
                                                              label={r}
                                                            />
                                                          )
                                                        )}
                                                      </div>
                                                    ),
                                                  },
                                                ]}
                                              />
                                            )
                                          )
                                      : // If not "AI" category or no subcategories, render checkboxes directly
                                        [
                                          ...new Set(
                                            tagsByGroup[g]
                                              .map((r) => r.title)
                                              .sort()
                                          ),
                                        ].map((r, id) => (
                                          <Checkbox
                                            key={id}
                                            className={styles.checkbox}
                                            checked={technologies.includes(r)}
                                            onClick={() => {
                                              const isSelected =
                                                technologies.includes(r);
                                              if (isSelected) {
                                                dispatch(
                                                  setTechnologies(
                                                    technologies.filter(
                                                      (t) => t !== r
                                                    )
                                                  )
                                                );
                                              } else {
                                                dispatch(
                                                  setTechnologies([
                                                    ...technologies,
                                                    r,
                                                  ])
                                                );
                                              }
                                            }}
                                            label={r}
                                          />
                                        ))}
                                  </div>
                                ),
                              },
                            ]}
                          />
                        )
                    )}
                </div>
              ),
            },
          ]}
        />
      </div>
    </div>
  );
};
