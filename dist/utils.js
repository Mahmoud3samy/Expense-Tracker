//Sum By
export function sumBy(list, getter) {
    return list.reduce((total, item) => total + getter(item), 0);
}
//Group By
export function groupBy(list, key) {
    const result = {};
    list.forEach((item) => {
        const category = key(item);
        if (!result[category]) {
            result[category] = [];
        }
        result[category].push(item);
    });
    return result;
}
