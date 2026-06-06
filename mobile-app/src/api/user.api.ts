// import {API_URL} from './api';
// // ganti dengan IP laptop kamu

// export const getUsers = async () => {
//   try {
//     console.log('REQUEST TO:',
//       `${API_URL}/api/users`);

//     const response = await fetch(
//       `${API_URL}/api/users`,
//     );

//     console.log(
//       'STATUS:',
//       response.status,
//     );

//     const text =
//       await response.text();

//     console.log(
//       'RAW RESPONSE:',
//       text,
//     );

//     return JSON.parse(text);
//   } catch (error) {
//     console.log(
//       'FETCH ERROR:',
//       JSON.stringify(error),
//     );

//     console.log(error);

//     throw error;
//   }

// }

// export const createUser = async () => {
//   try {
//     const response = await fetch(`${API_URL}/api/users`, {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify({
//         username: 'Andrea',
//         password: '123456',
//       }),
//     });

//     const data = await response.json();

//     console.log('CREATE USER:', data);

//     return data;
//   } catch (error) {
//     console.error('Create user error:', error);
//     throw error;
//   }

// };


