// shared/infrastructure/base-api.js

export class BaseApi {
    #baseUrl;

    constructor(baseUrl) {
        this.#baseUrl = baseUrl;
    }

    async get(url) {
        const res = await fetch(`${this.#baseUrl}${url}`);
        return res.json();
    }

    async post(url, body) {
        const res = await fetch(`${this.#baseUrl}${url}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body)
        });

        return res.json();
    }

    async put(url, body) {
        const res = await fetch(`${this.#baseUrl}${url}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body)
        });

        return res.json();
    }

    async delete(url) {
        const res = await fetch(`${this.#baseUrl}${url}`, {
            method: 'DELETE'
        });

        return res.json();
    }
}