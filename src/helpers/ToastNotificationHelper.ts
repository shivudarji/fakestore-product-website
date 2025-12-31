import { toast } from "react-toastify";

export const successMessage = (msg: string): void => {
  toast.success(msg);
};

export const errorMessage = (msg: string): void => {
  toast.error(msg);
};
