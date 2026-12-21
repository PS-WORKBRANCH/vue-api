import { ref, computed } from "vue";
import { defineStore } from "pinia";
import { fetchApi, userToken } from "@/config";
import { useRouter } from "vue-router";

export const useUserStore = defineStore("user", () => {
  const router = useRouter();
  const user = ref(null);
  
  const isAuth = computed(() => Boolean(userToken.value));
  
  
  const login = async (form) => {
    const response = await fetchApi("auth", {
      formData: form,
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    });
    // console.log(response);

    if (response?.token) {
      userToken.value = response.token;
      localStorage.setItem("token", response.token);
      
      user.value = response.user;
      // console.log(user.value);
      
    }

    return response;
  };

  const clearUser = () => {
    user.value = null;
    userToken.value = null;
    localStorage.clear();
  }

  const logout = async () => {
    try {
      const data = await fetchApi("logout", {
        method: "POST",
      });
      // console.log(data);
      if (data?.success || data?.status === 401) {
        clearUser();
        router.push("/login");
      return true;
      };
        return false;
      
    } catch (error) {
      // console.log(error);

      // const       if ()
      throw new Error(error.message);
    }
  };

  return {
    user,
    isAuth,
    login,
    logout,
  };
});
