// src/utils/axios.ts
import axios from 'axios';

const instance = axios.create({
  baseURL: 'http://https://inventory-project-backend-kryx.onrender.com', //backend port
  withCredentials: true, 
});

export default instance;
