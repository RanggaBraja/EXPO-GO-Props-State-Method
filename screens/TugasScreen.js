import React, { useState } from 'react';
import { View, Text, Button, TextInput, StyleSheet } from 'react-native';

const Message = (props) => {
  return <Text style={styles.textMessage}>{props.text}</Text>;
};

export default function TugasScreen() {
  const [showMessage, setShowMessage] = useState(false);
  const [inputText, setInputText] = useState('');
  const [submittedText, setSubmittedText] = useState('');

  const toggleMessage = () => {
    setShowMessage(!showMessage);
  };

  const handleSubmit = () => {
    setSubmittedText(inputText);
    setInputText('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tugas Props, State, dan Method</Text>
      <Button title={showMessage ? 'Sembunyikan' : 'Tampilkan'} onPress={toggleMessage} />
      {showMessage && <Message text="Hello World!" />}

      <TextInput
        style={styles.input}
        placeholder="Ketik sesuatu..."
        value={inputText}
        onChangeText={setInputText}
      />
      <Button title="Submit" onPress={handleSubmit} />
      {submittedText ? <Text style={styles.output}>{submittedText}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
  textMessage: { fontSize: 18, color: 'blue', margin: 10 },
  input: { borderWidth: 1, width: '80%', padding: 10, marginVertical: 10 },
  output: { fontSize: 18, marginTop: 10, color: 'green' },
});
