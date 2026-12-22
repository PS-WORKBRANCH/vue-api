import { ref } from "vue";

export const URL_API = "https://gdjkmfc-m14.prof.ru/api";
export const WS_URL = "ws://gdjkmfc-m14.prof.ru:8088";
// export const URL_API = "https://uikrsgsz-m15.prof.ru/api";
export const userToken = ref(localStorage.getItem("token"));
export const newRecipe = ref(false);
// tnzjyxmh/ 9BYEYF

export const fetchApi = async (url, data = {}) => {
  try {
    let body;
    const headers = {};

    if (data.formData instanceof FormData) {
      
      body = data.formData;
    } else if (data.formData) {
      headers["Content-Type"] = "application/json";
      body = JSON.stringify(data.formData);
    }

    if (userToken.value) {
      headers.Authorization = `Bearer ${userToken.value}`;
    }

    const response = await fetch(`${URL_API}/${url}`, {
      body,
      headers,
      method: data.method,
    });

    if (response.status === 204) {
      return { success: true };
    }

    return await response.json();
  } catch (error) {
    throw new Error(error.message);
  }
};



export const formatError = (errors) => {
  const result = {};
  for (const key in errors) {
    result[key] = errors[key][0];
  }

  return result;
};
