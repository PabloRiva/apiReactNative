// src/services/api.ts
import axios from 'axios';

const API_URL = 'https://rickandmortyapi.com/api/character';

export const fetchCharacters = async (page: number = 1) => {
  try {
    const response = await axios.get(API_URL, {
      params: { page },
    });
    return response.data;
  } catch (error) {
    console.error('Error al obtener personajes:', error);
    throw error;
  }
};
