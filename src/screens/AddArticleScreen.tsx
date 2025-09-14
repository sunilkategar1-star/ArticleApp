import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { initDatabase } from '../db';
import { v4 as uuidv4 } from 'uuid';

export default function AddArticleScreen() {
  const navigation = useNavigation();
  const route = useRoute<any>();
  const { businessId, article } = route.params || {};
  const [name, setName] = useState(article ? article.name : '');
  const [qty, setQty] = useState(article ? String(article.qty) : '');
  const [sellingPrice, setSellingPrice] = useState(article ? String(article.selling_price) : '');

  const handleSave = async () => {
    if (!name.trim() || !qty || !sellingPrice) {
      Alert.alert('Validation', 'All fields are required');
      return;
    }
    const db = await initDatabase();
    if (article) {
      // Update
      const doc = await db.articles.findOne({ selector: { id: article.id } }).exec();
      if (doc) {
        await doc.incrementalModify((data: any) => {
          data.name = name;
          data.qty = Number(qty);
          data.selling_price = Number(sellingPrice);
          return data;
        });

      }
      Alert.alert('Success', 'Article updated!');
    } else {
      // Create
      await db.articles.insert({
        id: uuidv4(),
        name,
        qty: Number(qty),
        selling_price: Number(sellingPrice),
        business_id: businessId
      });
      Alert.alert('Success', 'Article added!');
    }
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{article ? 'Edit Article' : 'Add Article'}</Text>
      <TextInput
        style={styles.input}
        placeholder="Article Name"
        placeholderTextColor={'grey'}
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Quantity"
        placeholderTextColor={'grey'}
        value={qty}
        onChangeText={setQty}
        keyboardType="numeric"
      />
      <TextInput
        style={styles.input}
        placeholder="Selling Price"
        value={sellingPrice}
        placeholderTextColor={'grey'}
        onChangeText={setSellingPrice}
        keyboardType="numeric"
      />
      <Button title={article ? 'Update' : 'Add'} onPress={handleSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 8, marginBottom: 16, borderRadius: 4 }
});
