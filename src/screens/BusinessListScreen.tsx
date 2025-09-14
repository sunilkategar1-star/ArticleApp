import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Button, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/AppNavigator';
import { initDatabase, BusinessDocType } from '../db';

export default function BusinessListScreen() {
  const [businesses, setBusinesses] = useState<BusinessDocType[]>([]);
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  useEffect(() => {
    let sub: any;
    let dbInst: any;
    (async () => {
      const db = await initDatabase();
      dbInst = db;
      sub = db.businesses.find().$.subscribe((docs: any) => {
        setBusinesses(docs.map((d: any) => d.toJSON()));
      });
    })();
    return () => sub && sub.unsubscribe();
  }, []);

  const handleEdit = (business: BusinessDocType) => {
    navigation.navigate('AddBusiness', { business });
  };

  const handleDelete = async (id: string) => {
    try {
      const db = await initDatabase();
      const doc = await db.businesses.findOne(id).exec();
      if (doc) {
        await doc.remove();
      }
    } catch (err) {
      Alert.alert('Error', 'Failed to delete business');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Businesses</Text>
      <FlatList
        data={businesses}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text>{item.name}</Text>
            <View style={{ flexDirection: 'row', marginTop: 8 }}>
              <Button title="View Articles" onPress={() => navigation.navigate('ArticleList', { businessId: item.id })} />
              <View style={{ width: 8 }} />
              <Button title="Edit" onPress={() => handleEdit(item)} />
              <View style={{ width: 8 }} />
              <Button title="Delete" color="red" onPress={() => handleDelete(item.id)} />
            </View>
          </View>
        )}
      />
      <Button title="Add Business" onPress={() => navigation.navigate('AddBusiness')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
  item: { padding: 12, borderBottomWidth: 1, borderColor: '#ccc', marginBottom: 8 }
});
