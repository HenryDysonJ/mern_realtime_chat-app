import { useCallback, useState } from "react";
import api from "../apis/instance";

const useApis = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const request = useCallback(async (method, url, body = null, config = {}) => {
        try {
            setLoading(true);
            setError(null);

            const responds = await api({
                method,
                url,
                data: body,
                ...config
            })

            setData(responds.data);
            setLoading(false)
            return responds

        } catch (err) {
            setError(
                err.response?.data?.message || err.message || "Something went wrong"
            );
            setLoading(false);
            throw err;
        }

    });

    return { data, loading, error, request };

}

export default useApis;