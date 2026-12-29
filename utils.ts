//Sum By
export function sumBy<T> (
  list: readonly T[],
  getter: (item: T) => number 
):number {
  return list.reduce(
    (total,item) => total + getter(item), 0
  );
}

//Group By
export function groupBy<T, K extends string>(
  list: readonly T[],
  key:(item: T) => K
): Partial<Record<K, T[]>> {

  const result: Partial<Record<K, T[]>>={};

  list.forEach((item) => {
    const category = key(item);

    if (!result[category]) {
      result[category] = [];
    }

    result[category]!.push(item);
  });
  return result;
}
