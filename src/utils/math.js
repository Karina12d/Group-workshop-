// Adds two numeric values (accepts strings from inputs)
// Rounded to 12 significant digits to avoid results like 0.30000000000000004
export const sum = (a, b) => Number((Number(a) + Number(b)).toPrecision(12))
