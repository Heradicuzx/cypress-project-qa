import http from 'k6/http';
import { sleep } from 'k6';


export const options = {
  vus: 50, // Number of virtual users
  duration: '30s', // Duration of the test
};

export default function () {
  const url = 'https://portal-comercial.controlonlineinternational.com/';
  const payload = JSON.stringify({
    username: 'JohnDoe',
    password: 'PruebaH.1234',
  });

  const params = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  http.post(url, payload, params);
    sleep(1); // Simulate user think time
}