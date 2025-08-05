import { SafeAreaView, ScrollView, Text, View, TextInput, StyleSheet, Image, Button } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [name, setName] = useState('');
  const [team, setTeam] = useState('');
  const [message, setMessage] = useState('Welcome to my app');

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Text style={styles.header}>My Info Card</Text>

        <Image source={require('./assets/Proteas.png')} style={styles.image}
         />
         <TextInput
  style={styles.input}
  placeholder="Enter your name"
  value={name}
  onChangeText={setName}
/>

<TextInput style={styles.input}
  placeholder="Enter your Team"
  value={team}
  onChangeText={setTeam}
/>

<Button title="Show Greeting" onpress={() => setMessage(`Hello ${name}, enjoy ${team}`)} />
<Text style={{ textAlign: 'center', marginTop: 10 }}>{message}</Text>


<View style={styles.card}>
  <Text style={styles.cardText}>Hello, {name}</Text>
  <Text style={styles.cardText}>Your team is {team}</Text>
</View>


<Image source={{ uriImage:'https://i0.wp.com/www.dailymaverick.co.za/wp-content/uploads/2025/06/TL_2410816.jpg?w=1440&quality=89&ssl=1'}} style={styles.onlineImage} />


<Text style={styles.extra}>Proteas Mens Team</Text>
<Text style={styles.extra}>Barcelona (ESP) </Text>
<Text style={styles.extra}>Manchester United(ENG)</Text>
<Text style={styles.extra}>LA Lakers(USA)</Text>
<Text style={styles.extra}>Cleveland Brown(USA)</Text>

<Text style={styles.extra}>Old Trafford is my Favorite Stadium to Visit(ENG)</Text>








      </ScrollView>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'yellow',
    padding: 20
  },
  header: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20
  },
  input: {
    borderWidth: 3,
    borderColor: 'black',
    padding: 10,
    marginVertical: 10,
    borderRadius: 5
  },
  card: {
    marginTop: 20,
    padding: 20,
    backgroundColor: '#f0f0f0',
    borderRadius: 10
  },
  cardText: {
    fontSize: 18,
    marginBottom: 10
  },
  image: {
    width: 150,
    height: 150,
    alignSelf: 'center',
    borderRadius: 75,
    marginBottom: 20
  },
  onlineImage: {
    width: 200,
    height: 200,
    alignSelf: 'center',
    marginTop: 20,
    borderRadius: 10
  },
  extra: {
    fontSize: 16,
    marginVertical: 5
  }
});

