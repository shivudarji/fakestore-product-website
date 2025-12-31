import { decryptObject } from "./CommonHelper";

export const getUserInfo = (): any => {
  const userInfo =
    localStorage.getItem("userInfo") || sessionStorage.getItem("userInfo");

  if (userInfo) {
    return decryptObject(userInfo);
  }
  return null;
};

export const getUserAuthToken = (): string => {
  const userInfo = getUserInfo();
  let authorization = "";
  if (userInfo) {
    authorization = userInfo.token;
  }
  return authorization;
};
