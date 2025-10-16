import React, { useState } from 'react';
import { View, Text, Button, TextInput, StyleSheet } from 'react-native';

// 🔸 Komponen dengan Props
const Message = (props) => {
  return (
    <Text style={styles.textMessage}>{props.text}</Text>
  );
};

export default function App() {
  // 🔹 State untuk menampilkan atau menyembunyikan teks Hello World
  const [showMessage, setShowMessage] = useState(false);

  // 🔹 State untuk input dan hasil submit
  const [inputText, setInputText] = useState('');
  const [submittedText, setSubmittedText] = useState('');

  // 🔹 Method untuk toggle teks Hello World
  const toggleMessage = () => {
    setShowMessage(!showMessage);
  };

  // 🔹 Method untuk handle submit input
  const handleSubmit = () => {
    setSubmittedText(inputText);
    setInputText('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tugas Props, State, dan Method</Text>

      {showMessage && <Message text="Hello World!" />}
      <Button
        title={showMessage ? "Sembunyikan" : "Tampilkan"}
        onPress={toggleMessage}
      />

      <View style={styles.inputSection}>
        <TextInput
          style={styles.input}
          placeholder="Ketik sesuatu..."
          value={inputText}
          onChangeText={(text) => setInputText(text)}
        />
        <Button title="Submit" onPress={handleSubmit} />

        {submittedText !== '' && (
          <Text style={styles.outputText}>Teks yang diketik: {submittedText}</Text>
        )}
      </View>
    </View>
  );
}

// 🔹 Styling
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f5f9',
    padding: 20,
  },
  title: {
    fontSize: 22,
    marginBottom: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  textMessage: {
    fontSize: 20,
    marginVertical: 10,
    color: '#007AFF',
  },
  inputSection: {
    marginTop: 40,
    width: '100%',
    alignItems: 'center',
  },
  input: {
    width: '80%',
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  outputText: {
    marginTop: 10,
    fontSize: 16,
    color: '#333',
  },
});
