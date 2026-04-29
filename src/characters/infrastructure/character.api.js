// characters/infrastructure/character.api.js

import { BaseApi } from "@/shared/infrastructure/base-api";
import { BaseEndpoint } from "@/shared/infrastructure/base-endpoint";

const api = new BaseApi('https://rickandmortyapi.com/api');

export class CharacterApi {
    #endpoint;

    constructor() {
        this.#endpoint = new BaseEndpoint(api, '/character');
    }

    getAll(page = 1, name = '') {
        let query = `?page=${page}`;
        if (name) query += `&name=${name}`;

        return this.#endpoint.getAll(query);
    }

    getById(id) {
        return this.#endpoint.getById(id);
    }
}