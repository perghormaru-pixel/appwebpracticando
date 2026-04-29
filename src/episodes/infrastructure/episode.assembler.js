// episodes/infrastructure/location.assembler.js

import { Episode } from "../domain/model/episode.entity";

export class EpisodeAssembler {

    static toEntity(resource) {
        return new Episode({ ...resource });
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