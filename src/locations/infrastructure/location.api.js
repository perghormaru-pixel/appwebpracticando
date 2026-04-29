// locations/infrastructure/location.api.js

import { BaseApi } from "@/shared/infrastructure/base-api";
import { BaseEndpoint } from "@/shared/infrastructure/base-endpoint";

const api = new BaseApi('https://rickandmortyapi.com/api');

export class LocationApi {
    #endpoint;

    constructor() {
        this.#endpoint = new BaseEndpoint(api, '/location');
    }

    getAll(page = 1) {
        return this.#endpoint.getAll(`?page=${page}`);
    }

    getById(id) {
        return this.#endpoint.getById(id);
    }
}