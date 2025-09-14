import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { initDatabase } from '../db';
import { v4 as uuidv4 } from 'uuid';

export default function AddBusinessScreen() {
  const navigation = useNavigation();
  const route = useRoute<any>();
  const editingBusiness = route.params?.business;
  const [name, setName] = useState(editingBusiness ? editingBusiness.name : '');

  const handleSave = async () => {
  if (!name.trim()) {
    Alert.alert('Validation', 'Business name is required');
    return;
  }
  try {
    const db = await initDatabase();
    if (editingBusiness) {
      // Update
      const doc = await db.businesses.findOne({ selector: { id: editingBusiness.id } }).exec();
      if (doc) {
        await doc.incrementalModify((data: any) => {
          data.name = name;
          return data;
        });
      }
      Alert.alert('Success', 'Business updated!');
    } else {
      // Create
      await db.businesses.insert({ id: uuidv4(), name });
      Alert.alert('Success', 'Business added!');
    }
    navigation.goBack();
  } catch (err) {
    console.error('Save failed:', err);
    Alert.alert('Error', JSON.stringify(err));
  }
};



//   const handleAdd = async () => {
//     if (!name.trim()) {
//       Alert.alert('Validation', 'Business name is required');
//       return;
//     }
//     const db = await initDatabase();
//     await db.businesses.insert({ id: uuidv4(), name });
//     navigation.goBack();
//   };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{editingBusiness ? 'Edit Business' : 'Add Business'}</Text>
      <TextInput
        style={styles.input}
        placeholder="Business Name"
        placeholderTextColor={'grey'}
        value={name}
        onChangeText={setName}
      />
      <Button title={editingBusiness ? 'Update' : 'Add'} onPress={handleSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 8, marginBottom: 16, borderRadius: 4 }
});
