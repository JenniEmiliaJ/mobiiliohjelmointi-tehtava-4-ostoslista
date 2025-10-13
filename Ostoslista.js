import React, { useState } from 'react';
import { View, Text, TextInput, FlatList, StyleSheet } from 'react-native';
import { Button, Card } from 'react-native-paper';
import { Text as PaperText } from 'react-native-paper';

export default function Ostoslista() {
  const [ostos, setOstos] = useState('');
  const [lista, setLista] = useState([]);

  function lisaaOstosListaan() {
    if (ostos.trim() === '') return;
    setLista([...lista, { id: Date.now().toString(), nimi: ostos }]);
    setOstos('');
  }

  function tyhjennaOstosLista() {
    setLista([]);
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Lisää tuote ostoslistaan:"
        value={ostos}
        onChangeText={setOstos}
      />

      <View style={styles.buttonRow}>
        <Button mode="contained" onPress={lisaaOstosListaan}>
          Lisää
        </Button>
        <Button mode="outlined" onPress={tyhjennaOstosLista}>
          Tyhjennä
        </Button>
      </View>

      <PaperText
        variant="headlineMedium"
        style={{ marginTop: 16, color: '#501172ff' }}
      >
        Ostoslista
      </PaperText>

      <FlatList
        style={{ marginTop: 10, width: '90%' }}
        data={lista}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Card style={{ marginBottom: 10 }}>
            <Card.Title title={item.nimi} />
          </Card>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    gap: 12,
  },
  listItem: {
    backgroundColor: '#fff',
    borderRadius: 15,
    fontSize: 15,
    marginTop: 2,
  },
  input: {
    width: '80%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
});
