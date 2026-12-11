import { authOptions } from "@/config/nextAuthConfigOptions";
import { BASE_URL } from "@/const";

export const fetchUtil = async (
  url: Request | string,
  options?: RequestInit,
) => {
  let token = "";
  try {
    const { body, method = "GET", headers: headerOptions } = options || {};
    // when used in client components
    if (typeof window !== "undefined") {
      const { getSession } = await import("next-auth/react");
      const session: any = await getSession();
      token = session?.backendAccessToken;
    } else {
      // when used in server components
      const { getServerSession } = await import("next-auth");
      const session: any = await getServerSession(authOptions);
      token = session?.backendAccessToken;
    }

    let finalUrl: string = "";
    try {
      const newUrl = new URL(url as string);
      if (newUrl.origin && newUrl.origin) finalUrl = url as string;
    } catch (e) {
      finalUrl = `${BASE_URL}${url}`;
    }

    const response = await fetch(finalUrl, {
      method,
      body,
      headers: {
        Authorization: token,
        "Content-Type": "application/json",
        ...headerOptions,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      if (typeof window !== "undefined" && response.status === 401) {
        const toastClientEvent = new CustomEvent("toast-error", {
          detail: { ...data, status: response.status },
        });
        window.dispatchEvent(toastClientEvent);
      }
      return { ...data, status: response.status }; // assuming data.error
    }
    return data;
  } catch (e) {
    return { error: e };
  }
};
