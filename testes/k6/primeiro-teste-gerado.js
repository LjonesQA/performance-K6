import http from 'k6/http';
import { sleep, check } from 'k6';
import {expect} from 'https://jslib.k6.io/k6-testing/0.5.0/index.js';

export const options = {
  vus: 10,
  duration: '30s',
};

export default function() {
  let res = http.get('https://quickpizza.grafana.com');
  
  check(res, {
     "status is 200": (res) => res.status === 200,
     "status text deve ser igual a OK": (res) => res.status_text === "200 OK",});
    
    expect(res.status, 'verifica se o status é 200').toBe(200);
    expect(res.status_text, 'verifica se o status text é OK').toBe("200 OK");

  sleep(1);
}
