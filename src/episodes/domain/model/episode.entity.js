// episodes/domain/model/location.entity.js

export class Episode {
    constructor({
                    id = null,
                    name = '',
                    air_date = '',
                    episode = '',
                    characters = []
                }) {
        this.id = id;
        this.name = name;
        this.air_date = air_date;
        this.episode = episode;
        this.characters = characters;
    }
}