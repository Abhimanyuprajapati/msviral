function GridCell(value, type, relatedTable, readonly, rowId) {
  this.value = value;
  this.type = type || 'str';
  this.relatedTable = relatedTable;
  this.readonly = readonly || false;
  this.rowId = rowId;
}

const capitalizeFirstLetter = (string) =>
  string.charAt(0).toUpperCase() + string.slice(1);

const convertStringFromCamelCase = (string) =>
  string.split(/(?=[A-Z])/).join(' ');

const sanitizeString = (string) => string.toLowerCase().replace(/\s/g, '');

const BOOLEAN_OPTIONS = [
  { id: true, name: 'True' },
  { id: false, name: 'False' },
];

export const deepCopyFunction = (inObject) => {
  let outObject, value, key;

  if (typeof inObject !== 'object' || inObject === null) {
    // Return the value if inObject is not an object
    return inObject;
  }

  // Create an array or object to hold the values
  outObject = Array.isArray(inObject) ? [] : {};
  for (key in inObject) {
    value = inObject[key];

    // Recursively (deep) copy for nested objects, including arrays
    outObject[key] = deepCopyFunction(value);
  }
  return outObject;
};

const getGridColumns = (row) => {
  const columns = [];
  for (let [key, value] of Object.entries(row)) {
    // flat if value is object but not array (1 level)
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      for (let [k] of Object.entries(value)) {
        k = `${key}${capitalizeFirstLetter(k)}`;
        columns.push(convertStringFromCamelCase(k));
      }
    } else {
      columns.push(convertStringFromCamelCase(key));
    }
  }

  return columns;
};

export const addGridRow = (row, data, cb) => {
  let newRow = deepCopyFunction(row);
  const gridData = { ...data };
  gridData.rows.push(newRow);
  cb(gridData);
};

export const removeGridRow = (row, data, cb) => {
  const gridData = { ...data };
  gridData.rows = gridData.rows.filter((r) => {
    return r[0].value.value !== row;
  });
  cb(gridData);
};

export const getIndustriesList = (industries) => {
  return industries.map((i) => {
    return {
      id: i.id,
      name: i.name,
    };
  });
};

export const getResourcesList = (resources) => {
  const localResources = deepCopyFunction(resources);
  let technologiesList = groupArrayBy(localResources, [], 'technology');
  technologiesList.forEach((tech) => {
    tech.categories = groupArrayBy(tech.categories, [], 'category');
  });
  return technologiesList;
};

export const getGridData = (data, relatedData, keyName, defaultColumns) => {
  const rows = [];
  const columns = defaultColumns || getGridColumns(data[0]);

  data.forEach((d) => {
    const row = [];
    for (let key in d) {
      const value = d[key];

      // if value requires its own table
      if (Array.isArray(value)) {
        let nestedTable = null;
        if (value.length > 0) {
          nestedTable = getGridData(value);
        }
        row.push(
          new GridCell(key, 'arr', {
            parentId: d.id,
            nestedTable,
          })
        );
      }
      // flat if value is object but not array (1 level)
      else if (value && typeof value === 'object') {
        for (let k in value) {
          const gridCellValue = {
            parent: key,
            key: k,
            value: value[k],
          };
          row.push(new GridCell(gridCellValue, 'obj'));
        }
      }
      // for boolean i.e. isMSXRequired
      else if (typeof value === 'boolean') {
        row.push(
          new GridCell(
            {
              value: {
                fk: value,
                label: value ? 'True' : 'False',
                options: BOOLEAN_OPTIONS,
              },
              key,
            },
            'bool'
          )
        );
      } else {
        row.push(
          new GridCell(
            { value, key },
            'str',
            null,
            // typeof value === 'number' || key === 'id' || value === 'id'
            key === 'id' || value === 'id'
          )
        );
      }
    }

    relatedData &&
      row.forEach((cell) => {
        if (cell.value.key === keyName) {
          cell.type = 'select';
          cell.value.value = {
            fk: cell.value.value,
            label: relatedData.find((d) => d.id === cell.value.value).name,
            options: relatedData,
          };
          cell.readonly = false;
        }
      });
    rows.push(row);
  });

  return {
    rows,
    columns,
  };
};

const groupArrayBy = (originalList, newList, groupBy) => {
  originalList.forEach((item) => {
    const group = newList.find((t) => {
      return sanitizeString(item[groupBy]) === sanitizeString(t[groupBy]);
    });
    if (group) {
      group.categories.push(item);
    } else {
      const newGroup = {};
      newGroup[groupBy] = item[groupBy];
      newGroup.categories = [item];
      newList.push(newGroup);
    }
  });
  return newList;
};
