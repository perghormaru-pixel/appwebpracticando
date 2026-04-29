// episodes/application/episode.store.js

import { defineStore } from 'pinia';
import { EpisodeApi } from '../infrastructure/episode.api';
import { EpisodeAssembler } from '../infrastructure/episode.assembler';

const api = new EpisodeApi();

export const useStoreEpisodes = defineStore('episodes', {
  state: () => ({
    episodes: [],
    episode: null,
    episodesInfos: {},
    loading: false,
    page: 1,
    disablePrevBtn: false,
    disableNextBtn: false
  }),

  actions: {
    async getAllEpisodes(page = 1) {
      this.loading = true;

      try {
        const data = await api.getAll(page);

        this.episodes = EpisodeAssembler.toEntities(data);
        this.episodesInfos = EpisodeAssembler.toInfo(data);

        this.loading = false;
      } catch (error) {
        this.loading = false;
        console.error(error);
      }
    },

    async getEpisodeById(id) {
      this.loading = true;

      try {
        const data = await api.getById(id);
        this.episode = EpisodeAssembler.toEntity(data);

        this.loading = false;
      } catch (error) {
        console.error(error);
      }
    },

    handlePages(type) {
      if (type === 'prev' && this.page > 1) {
        this.page--;
      } else if (type === 'next' && this.page < this.episodesInfos.pages) {
        this.page++;
      }

      this.getAllEpisodes(this.page);
      this.defaultDisablePaginationBtns();
    },

    defaultDisablePaginationBtns() {
      this.disablePrevBtn = this.page === 1;
      this.disableNextBtn = this.page === this.episodesInfos.pages;
    }
  }
});
