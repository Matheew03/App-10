import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { getAuth, onAuthStateChanged } from 'firebase/auth'
import { auth, db } from '../firebase/config';
import { onValue, ref } from 'firebase/database';

export default function LeerScreen() {

  const [usuario, setusuario] = useState({})

  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        const uid = user.uid;
        //console.log(uid);
        leerUsuario(uid)
      } else {
      }
    });

  }, [])


  function leerUsuario(uid: string) {
    const starCountRef = ref(db, 'usuarios/' + uid);
    onValue(starCountRef, (snapshot) => {
      const data = snapshot.val();
      setusuario(data)

    });

  }
  return (
    <View>
      <Text>LeerScreen</Text>
      <Text style= {{fontSize:25}}>{usuario.nick}</Text>
      <Text style= {{fontSize:25}}>{usuario.correo}</Text>
      <Text style= {{fontSize:25}}>{usuario.edad}</Text>
    </View>
  )
}

const styles = StyleSheet.create({})
