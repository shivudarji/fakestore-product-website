import CryptoJS from "crypto-js";
import { CRYPTO_SECRET_KEY } from "../config/app.config";

export const decryptObject = (obj: string): object => {
  return JSON.parse(
    CryptoJS.AES.decrypt(obj, CRYPTO_SECRET_KEY).toString(CryptoJS.enc.Utf8),
  );
};
