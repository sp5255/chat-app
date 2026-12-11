export const BASE_URL =
  process.env.NODE_ENV === "development"
    ? process.env.NEXT_PUBLIC_LOCAL_BACKEND_BASE_URL
    : process.env.NEXT_PUBLIC_PROD_BACKEND_BASE_URL;

export const USER_ACTIVE_STATUS: { [key: number]: string } = {
  0: "Offline",
  1: "Online",
};
