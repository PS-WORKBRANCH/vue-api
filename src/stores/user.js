import { ref, computed } from "vue";
import { defineStore } from "pinia";
import { fetchApi, userToken } from "@/config";
import { useRouter } from "vue-router";

export const useUserStore = defineStore("user", () => {
  const router = useRouter();
  const user = ref(null);
  const isAuth = computed(() => Boolean(userToken.value));

  const getUser = async () => {
    if (!userToken.value) return;
    try {
      const res = await fetchApi("user");
      if (res?.id) {
        user.value = res;
      } else if (res?.status === 401) {
        clearUser();
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  const login = async (form) => {
    const response = await fetchApi("auth", {
      formData: form,
      method: "POST",
    });

    if (response?.token) {
      userToken.value = response.token;
      localStorage.setItem("token", response.token);
      user.value = response.user || null;
      if (!user.value) await getUser();
    }

    return response;
  };

  const clearUser = () => {
    user.value = null;
    userToken.value = null;
    localStorage.removeItem("token");
  };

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
    getUser,
  };
});
