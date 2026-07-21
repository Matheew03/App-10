import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { onValue, ref } from 'firebase/database';
import { db } from '../firebase/config';

export default function PerfilScreen() {
  const [usuario, setusuario] = useState({})

  useEffect(() => {
    leerUsuario("IcziJs6YTOfXX0vpVpnsvZ0zugh1")
  }, [])


  function leerUsuario(uid : string) {
    const starCountRef = ref(db, 'usuarios/' + uid);
    onValue(starCountRef, (snapshot) => {
      const data = snapshot.val();
      setusuario(data)
    });
  }

  return (
    <View>
      <Text>LeerScreen</Text>
      <Text style={{ fontSize: 25 }}>{usuario.nick}</Text>
      <Text style={{ fontSize: 25 }}>{usuario.correo}</Text>
      <Text style={{ fontSize: 25 }}>{usuario.edad}</Text>
    </View>
  )
}
