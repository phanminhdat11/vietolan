import type { AxiosError, AxiosRequestConfig } from "axios";

import { http } from "@/services/api/http";

type BaseQueryArgs = {
  url: string;
  method?: AxiosRequestConfig["method"];
  params?: AxiosRequestConfig["params"];
  data?: AxiosRequestConfig["data"];
  headers?: AxiosRequestConfig["headers"];
};

export function axiosBaseQuery() {
  return async ({ url, method = "GET", params, data, headers }: BaseQueryArgs) => {
    try {
      const result = await http.request({
        url,
        method,
        params,
        data,
        headers,
      });
      return { data: result.data };
    } catch (error) {
      const axiosError = error as AxiosError<{ message?: string; code?: string }>;
      return {
        error: {
          status: axiosError.response?.status ?? 500,
          data: axiosError.response?.data ?? { message: axiosError.message },
        },
      };
    }
  };
}

