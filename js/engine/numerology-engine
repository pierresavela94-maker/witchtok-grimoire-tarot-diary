export function reduceNumber(num, keepMaster = true) {
  let n = Number(num);
  while (n > 9 && !(keepMaster && [11, 22, 33].includes(n))) {
    n = String(n).split("").map(Number).reduce((a, b) => a + b, 0);
  }
  return n;
}

export function textToNumerology(str = "") {
  const clean = str.toUpperCase().replace(/[^A-ZÅÄÖ]/g, "");
  if (!clean) return null;
  const pythagoreanMap = {
    A: 1, J: 1, S: 1, Å: 1, Ä: 1,
    B: 2, K: 2, T: 2,
    C: 3, L: 3, U: 3,
    D: 4, M: 4, V: 4,
    E: 5, N: 5, W: 5,
    F: 6, O: 6, X: 6, Ö: 6,
    G: 7, P: 7, Y: 7,
    H: 8, Q: 8, Z: 8,
    I: 9, R: 9
  };
  const sum = clean.split("").reduce((acc, ch) => acc + (pythagoreanMap[ch] || 0), 0);
  return sum ? reduceNumber(sum, true) : null;
}

export function calculateNumerologyProfile(dateStr, cityName = "", fullName = "") {
  if (!dateStr || !dateStr.includes("-")) return null;
  const [yearStr, monthStr, dayStr] = dateStr.split("-");
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);

  const lifePath = reduceNumber(
    reduceNumber(year, true) + reduceNumber(month, true) + reduceNumber(day, true),
    true
  );
  const birthday = reduceNumber(day, true);
  const currentYear = new Date().getFullYear();
  const personalYear = reduceNumber(
    reduceNumber(currentYear, false) + reduceNumber(month, false) + reduceNumber(day, false),
    true
  );
  const birthPlaceNum = textToNumerology((cityName || "").split(",")[0]);
  const expressionNum = textToNumerology(fullName);

  return {
    lifePath,
    birthday,
    personalYear,
    currentYear,
    birthPlaceNum,
    expressionNum,
    cityName
  };
}
