// locations/application/location.store.js

import { defineStore } from 'pinia';
import { LocationApi } from '../infrastructure/location.api';
import { LocationAssembler } from '../infrastructure/location.assembler';

const api = new LocationApi();

export const useStoreLocations = defineStore('locations', {
  state: () => ({
    locations: [],
    location: null,
    locationsInfos: {},
    loading: false,
    page: 1,
    disablePrevBtn: false,
    disableNextBtn: false
  }),

  actions: {
    async getAllLocations(page = 1) {
      this.loading = true;

      try {
        const data = await api.getAll(page);

        this.locations = LocationAssembler.toEntities(data);
        this.locationsInfos = LocationAssembler.toInfo(data);

        this.loading = false;
      } catch (error) {
        this.loading = false;
        console.error(error);
      }
    },

    async getLocationById(id) {
      this.loading = true;

      try {
        const data = await api.getById(id);
        this.location = LocationAssembler.toEntity(data);

        this.loading = false;
      } catch (error) {
        console.error(error);
      }
    },

    handlePages(type) {
      if (type === 'prev' && this.page > 1) {
        this.page--;
      } else if (type === 'next' && this.page < this.locationsInfos.pages) {
        this.page++;
      }

      this.getAllLocations(this.page);
      this.defaultDisablePaginationBtns();
    },

    defaultDisablePaginationBtns() {
      this.disablePrevBtn = this.page === 1;
      this.disableNextBtn = this.page === this.locationsInfos.pages;
    }
  }
});