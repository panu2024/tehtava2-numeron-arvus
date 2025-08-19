import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, Alert } from 'react-native';

export default function App() {
  const [target, setTarget] = useState(() => Math.floor(Math.random() * 100) + 1);
  const [guess, setGuess] = useState('');
  const [message, setMessage] = useState('Guess a number between 1-100');
  const [tries, setTries] = useState(0);

  const makeGuess = () => {
    const n = parseInt(guess, 10);
    if (Number.isNaN(n)) return;

    const nextTries = tries + 1;
    setTries(nextTries);

    if (n === target) {
      Alert.alert(`You guessed the number in ${nextTries} guesses`,   undefined,   [
        {
          text: 'OK',
          onPress: () => {
            
            setTarget(Math.floor(Math.random() * 100) + 1);
            setMessage('Guess a number between 1-100');
            setTries(0);
            setGuess('');
          },
        },
      ]);
    } else if (n < target) {
      setMessage(`Your guess ${n} is too low`);
  
    } else {
      setMessage(`Your guess ${n} is too high`);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{message}</Text>

      <TextInput
        style={styles.input}
        value={guess}
        onChangeText={setGuess}
        keyboardType="numeric"
      />

      <Button title="MAKE GUESS" onPress={makeGuess} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  title: { fontSize: 18, marginBottom: 16, textAlign: 'center' },
  input: {
    borderWidth: 1,
    borderColor: '#888',
    width: 80,
    marginBottom: 16,
    textAlign: 'center',
    paddingVertical: 4,
    paddingHorizontal: 6,
  },
});
