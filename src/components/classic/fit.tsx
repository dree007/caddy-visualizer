/**
 * Number in a table column. The numbers are right-aligned among themselves
 * and the longest one starts on the column's axis (see `.fit` in globals.css).
 */
export function Fit({ value, longest }: { value: string; longest: string }) {
  return (
    <span className="fit" data-fit={longest}>
      {value}
    </span>
  );
}

export const longestOf = (values: string[]) =>
  values.reduce((a, b) => (b.length > a.length ? b : a), "");
