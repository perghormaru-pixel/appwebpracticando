// locations/domain/model/location.entity.js

export class Location {
    constructor({
                    id = null,
                    name = '',
                    type = '',
                    dimension = '',
                    residents = []
                }) {
        this.id = id;
        this.name = name;
        this.type = type;
        this.dimension = dimension;
        this.residents = residents;
    }
}