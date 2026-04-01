import axios from 'axios';


const API_KEY = 'b15139f5d360c79f48237e5764a9ae9c'; 
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

export const getWeatherByCity = async (city: string) => {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        q: city,
        appid: API_KEY,
        units: 'metric',
        lang: 'es',
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error al obtener el clima:", error);
    throw error;
  }
};