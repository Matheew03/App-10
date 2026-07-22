import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { db } from '../firebase/config'
import { push, ref, set } from 'firebase/database'

export default function GuardarScreen() {
  const [titulo, setTitulo] = useState("")
  const [genero, setGenero] = useState("")
  const [anio, setAnio] = useState("")

  function guardarPelicula() {
    if (!titulo || !genero || !anio) {
      Alert.alert("Error", "Por favor completa todos los campos");
      return;
    }

    const peliculasRef = ref(db, 'peliculas');
    const nuevaPeliculaRef = push(peliculasRef);

    set(nuevaPeliculaRef, {
      titulo: titulo,
      genero: genero,
      anio: anio
    }).then(() => {
      Alert.alert("Éxito", "Película guardada correctamente");
      setTitulo("");
      setGenero("");
      setAnio("");
    }).catch((error) => {
      Alert.alert("Error", error.message);
    });
  }

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 25, fontWeight: 'bold', marginBottom: 20 }}>Guardar Película</Text>

      <TextInput
        placeholder='Título de la película'
        style={{ borderWidth: 1, borderColor: '#ccc', padding: 8, marginBottom: 10, borderRadius: 5 }}
        value={titulo}
        onChangeText={setTitulo}
      />

      <TextInput
        placeholder='Género'
        style={{ borderWidth: 1, borderColor: '#ccc', padding: 8, marginBottom: 10, borderRadius: 5 }}
        value={genero}
        onChangeText={setGenero}
      />

      <TextInput
        placeholder='Año'
        style={{ borderWidth: 1, borderColor: '#ccc', padding: 8, marginBottom: 20, borderRadius: 5 }}
        keyboardType='numeric'
        value={anio}
        onChangeText={setAnio}
      />

      <Button title="Guardar Película" onPress={guardarPelicula} />
    </View>
  )
}

const styles = StyleSheet.create({})