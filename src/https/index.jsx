import axios from "axios";


const headers = {
    Accept: 'application/json',
    'Content-type': 'application/json'
};

export const $authHost = axios.create({
    withCredentials: true,
    headers,
})

// export const $host = axios.create({ baseURL: process.env.API_URL });
// export const $authHost = axios.create({ baseURL: process.env.API_URL, withCredentials: true, headers });