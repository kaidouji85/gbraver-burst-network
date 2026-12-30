/**
 * JSONパースを行う
 * JSONパースできなかった場合はnullを返す
 *
 * @param origin パース元
 * @returns パース結果
 */
/* oxlint-disable-next-line typescript/no-explicit-any */
export function parseJSON(origin: any): any {
  try {
    return JSON.parse(origin);
  } catch {
    return null;
  }
}
