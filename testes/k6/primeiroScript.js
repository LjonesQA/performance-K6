import http from 'k6/http';
import { sleep, check } from 'k6';


export const options = {
  vus: 10,
  duration: '20s',
  // iterations: 20,
  thresholds: {
    http_req_duration: ['p(95)<4'], // 95% das requisições devem ser respondidas em menos de 4ms
    http_req_failed: ['rate<0.01'] // taxa de falha deve ser menor que 1%
  }
};



export default function() {
  //  let responseCreateLogin = http.post(
  //   'http://localhost:3000/instructors/register',
  //   JSON.stringify({
  //         name: "Luiz Junior",
  //         email: "lj1@test.com",
  //         password: "123456"
  //   }),
  //   { 
  //       headers: { 'Content-Type': 'application/json' } 
  //   });

  let responseInstuctorLogin = http.post(
    'http://localhost:3000/instructors/login',
    JSON.stringify({
          email: "lj@test.com",
          password: "123456"
    }),
    { 
        headers: { 'Content-Type': 'application/json' } 
    });
  
  
    let responselesson = http.post(
    'http://localhost:3000/lessons',
    JSON.stringify({
          title: "Aula de Teste",
          description: "Aula voltada para usar o token gerado no login",
    }),
    { 
        headers: { 
          'Authorization': `Bearer ${responseInstuctorLogin.json('token')}`,
          'Content-Type': 'application/json'
         } 
    });

    // console.log(responselesson);

    check(responselesson, {
      'lesson created successfully': (r) => r.status === 201,
    });

  sleep(1);
}
