import axios from 'axios';

const BASE_URL = 'https://rickandmortyapi.com/api';

export const getCharacters = async (page: number) => {
  const { data } = await axios.get(`${BASE_URL}/character?page=${page}`);
  return data;
};

export const getCharacterById = async (id: string) => {
  const { data } = await axios.get(`${BASE_URL}/character/${id}`);
  return data;
};