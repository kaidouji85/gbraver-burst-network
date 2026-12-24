/** エラー */
export type Error = {
  action: "error";
  /* oxlint-disable-next-line typescript/no-explicit-any */
  error: any;
};

/** 不正なリクエストボディなのでエラー（定数） */
export const INVALID_REQUEST_BODY_ERROR: Error = {
  action: "error",
  error: "invalid request body",
};
