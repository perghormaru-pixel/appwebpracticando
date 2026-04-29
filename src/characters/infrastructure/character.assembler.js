// characters/infrastructure/character.assembler.js

import { Character } from "../domain/model/character.entity";

export class CharacterAssembler {

    static toEntity(resource) {
        return new Character({ ...resource });
    }

    static toEntities(data) {
        return data.results.map(item => this.toEntity(item));
    }

    static toInfo(data) {
        return {
            count: data.info.count,
            pages: data.info.pages
        };
    }
}