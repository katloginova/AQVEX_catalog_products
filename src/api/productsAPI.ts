import axios from "axios";

const URL = '/api/v1/products'

export const productsAPI = {
        get: () =>
            axios
                .get(URL)
                .then((res) => res.data.data.products)
    }