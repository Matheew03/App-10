import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { onValue, ref, update } from 'firebase/database';
import { db, auth } from '../firebase/config';
import { signOut } from 'firebase/auth';

export default function PerfilScreen({ navigation }: any) {
  const [usuario, setusuario] = useState<any>({})
  const [nick, setNick] = useState("")
  const [edad, setEdad] = useState(0)
  const [uidActual, setUidActual] = useState("")

  useEffect(() => {
    const user = auth.currentUser;
    if (user) {
      setUidActual(user.uid);
      leerUsuario(user.uid);
    }
  }, [])

  function leerUsuario(uid: string) {
    const starCountRef = ref(db, 'usuarios/' + uid);
    onValue(starCountRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setusuario(data);
        setNick(data.nick || "");
        setEdad(data.edad || 0);
      }
    }, { onlyOnce: true });
  }

  function actualizarPerfil() {
    if (!uidActual) return;
    const dbRef = ref(db, 'usuarios/' + uidActual);
    update(dbRef, {
      nick: nick,
      edad: edad
    }).then(() => {
      Alert.alert("Éxito", "Datos actualizados!!");
    }).catch((error) => {
      Alert.alert("Error", error.message);
    });
  }

  function cerrarSesion() {
    signOut(auth).then(() => {
      navigation.replace('Login');
    }).catch((error) => {
      Alert.alert("Error", error.message);
    });
  }

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 25, fontWeight: 'bold', marginBottom: 20 }}>Perfil de Usuario</Text>
      
      <Text>Correo:</Text>
      <Text style={{ fontSize: 18, marginBottom: 10, color: 'gray' }}>{usuario.correo}</Text>

      <Text>Nick:</Text>
      <TextInput
        style={{ borderWidth: 1, borderColor: '#ccc', padding: 8, marginBottom: 10, borderRadius: 5 }}
        value={nick}
        onChangeText={setNick}
      />

      <Text>Edad:</Text>
      <TextInput
        style={{ borderWidth: 1, borderColor: '#ccc', padding: 8, marginBottom: 20, borderRadius: 5 }}
        keyboardType='numeric'
        value={edad ? edad.toString() : ""}
        onChangeText={(text) => setEdad(Number(text))}
      />

      <Button title="Actualizar Datos" onPress={actualizarPerfil} />
      
      <View style={{ marginTop: 15 }}>
        <Button title="Cerrar Sesión (Logout)" color="red" onPress={cerrarSesion} />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({})