import { defineStore } from 'pinia';
import { CharacterApi } from '../infrastructure/character.api';
import { CharacterAssembler } from '../infrastructure/character.assembler';

const api = new CharacterApi();

export const useStoreCharacters = defineStore('characters', {
  state: () => ({
    search: '',
    characters: [],
    character: null,
    charactersInfos: {},
    loading: false,
    page: 1,
    disablePrevBtn: false,
    disableNextBtn: false
  }),

  actions: {
    async getAllCharacters(page = 1, name = '') {
      this.loading = true;

      try {
        const data = await api.getAll(page, name);

        this.characters = CharacterAssembler.toEntities(data);
        this.charactersInfos = CharacterAssembler.toInfo(data);

        this.loading = false;
      } catch (error) {
        this.loading = false;
        console.error(error);
      }
    },

    async getCharacterById(id) {
      this.loading = true;

      try {
        const data = await api.getById(id);
        this.character = CharacterAssembler.toEntity(data);

        this.loading = false;
      } catch (error) {
        console.error(error);
      }
    },

    handlePages(type) {
      if (type === 'prev' && this.page > 1) {
        this.page--;
      } else if (type === 'next' && this.page < this.charactersInfos.pages) {
        this.page++;
      }

      this.getAllCharacters(this.page, this.search);
      this.defaultDisablePaginationBtns();
    },

    defaultDisablePaginationBtns() {
      this.disablePrevBtn = this.page === 1;
      this.disableNextBtn = this.page === this.charactersInfos.pages;
    }
  }
});