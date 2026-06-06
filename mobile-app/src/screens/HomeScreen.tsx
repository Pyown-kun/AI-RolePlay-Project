// import { useState } from 'react';
// import {
//     Button,
//     Text,
//     View,
// } from 'react-native';

// import {
//     createUser,
//     getUsers,
// } from '../api/user.api';

// export default function HomeScreen() {
//   const [result, setResult] = useState<any>(null);

//   const handleGetUsers = async () => {
//     try {
//       const data = await getUsers();
//       setResult(data);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const handleCreateUser = async () => {
//     try {
//       const data = await createUser();
//       setResult(data);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   return (
//     <View style={{ padding: 20, marginTop: 50 }}>
//       <Button
//         title="GET USERS"
//         onPress={handleGetUsers}
//       />

//       <View style={{ height: 20 }} />

//       <Button
//         title="CREATE USER"
//         onPress={handleCreateUser}
//       />

//       <Text>
//         {JSON.stringify(result, null, 2)}
//       </Text>
//     </View>
//   );
// }