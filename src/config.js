import { ref } from "vue";

export const URL_API = "https://gdjkmfc-m14.prof.ru/api";
// export const URL_API = "https://uikrsgsz-m15.prof.ru/api";
export const userToken = ref(localStorage.getItem("token"));

// tnzjyxmh/ 9BYEYF

export const fetchApi = async (url, data = {}) => {
  try {
    let body;

    const headers = {
      "Content-Type": "application/json",
    };

    if (data.formData) {
      body = JSON.stringify(data.formData);
    }

    if (userToken.value) {
      headers.Authorization = `Bearer ${userToken.value}`;
    }

    console.log({
      body,
      headers,
      method: data.method,
    });
    
    const response = await fetch(`${URL_API}/${url}`, {
      body,
      headers,
      method: data.method,
    });

    const json = await response.json();

    return json;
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
