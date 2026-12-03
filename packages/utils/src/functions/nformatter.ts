export function nFormatter(
  number?: number | bigint,
  opts: { digits?: number; full?: boolean } = {
    digits: 1,
  },
) {
  const num = number !== undefined ? Number(number) : undefined;

  if (!num) {
    return "0";
  }

  if (opts.full) {
    return Intl.NumberFormat("en-US").format(num);
  }

  const rx = /\.0+$|(\.[0-9]*[1-9])0+$/;

  if (num < 1) {
    return num.toFixed(opts.digits).replace(rx, "$1");
  }

  const lookup = [
    { value: 1, symbol: "" },
    { value: 1e3, symbol: "K" },
    { value: 1e6, symbol: "M" },
    { value: 1e9, symbol: "G" },
    { value: 1e12, symbol: "T" },
    { value: 1e15, symbol: "P" },
    { value: 1e18, symbol: "E" },
  ];
  let index = lookup.length - 1;
  while (num < lookup[index].value) {
    index--;
  }

  let item = lookup[index];
  let scaled = (num / item.value).toFixed(opts.digits);

  // rounding can push the value to 1000 (e.g. 999999 -> "1000K"), so move up a unit
  if (Number(scaled) >= 1000 && index < lookup.length - 1) {
    item = lookup[index + 1];
    scaled = (num / item.value).toFixed(opts.digits);
  }

  return scaled.replace(rx, "$1") + item.symbol;
}
