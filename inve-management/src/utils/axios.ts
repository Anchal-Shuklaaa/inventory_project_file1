// src/utils/axios.ts
import axios from 'axios';

const instance = axios.create({
  baseURL: 'http://localhost:8000', //backend port
  withCredentials: true, 
});

export default instance;
