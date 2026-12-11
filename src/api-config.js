export const API_URL = 'https://gdjkmfc-m2.prof.ru/api';
export const POST_URL = `${API_URL}/posts`;


export const fetchApi = async (url, data = {}) => {
    try {
        let params = {
            ...data,
            signal: AbortSignal.timeout(60000),
        };

        if (data?.method === "POST" || data?.method === "PUT" || data?.method === "DELETE") {
            params = {
                ...params,
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                    ...data?.headers,
                },
            }
        }

        const response = await fetch (url, params);

        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        return await response.json();
    } catch(error) {
        throw new Error(error.message);
    }
}