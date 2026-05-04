

const getLabelFromKey = function (key: string) {
    const array = key.split('-');
    key = array.join(' ');
    return key.charAt(0).toUpperCase() + key.slice(1);
};

const isArray = function (item: any) {
    return Array.isArray(item);
  };

export {
    getLabelFromKey,
    isArray
};