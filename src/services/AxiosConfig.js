import axios from "axios";

const axiosConfig = async (method, url, data) => {
    return await axios({
        method: method,
        url: url,
        data: data
    });
};

export default axiosConfig;