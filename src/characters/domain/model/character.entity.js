// characters/domain/model/character.entity.js

export class Character {
    constructor({
                    id = null,
                    name = '',
                    status = '',
                    species = '',
                    gender = '',
                    image = '',
                    origin = {},
                    location = {}
                }) {
        this.id = id;
        this.name = name;
        this.status = status;
        this.species = species;
        this.gender = gender;
        this.image = image;
        this.origin = origin;
        this.location = location;
    }
}