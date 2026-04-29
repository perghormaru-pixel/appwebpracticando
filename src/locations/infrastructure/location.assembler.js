// locations/infrastructure/location.assembler.js

import { Location } from "../domain/model/location.entity";

export class LocationAssembler {

    static toEntity(resource) {
        return new Location({ ...resource });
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