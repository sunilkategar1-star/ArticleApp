import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Button, StyleSheet } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/AppNavigator';
import { initDatabase, ArticleDocType } from '../db';

export default function ArticleListScreen() {
  const [articles, setArticles] = useState<ArticleDocType[]>([]);
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute();
  const { businessId } = (route.params || {}) as { businessId: string };

  useEffect(() => {
    let sub: any;
    (async () => {
      const db = await initDatabase();
      sub = db.articles.find({ selector: { business_id: businessId } }).$.subscribe((docs: any) => {
        setArticles(docs.map((d: any) => d.toJSON()));
      });
    })();
    return () => sub && sub.unsubscribe();
  }, [businessId]);

  const handleEdit = (article: ArticleDocType) => {
    navigation.navigate('AddArticle', { businessId, article });
  };

  const handleDelete = async (id: string) => {
    try {
      const db = await initDatabase();
      const doc = await db.articles.findOne(id).exec();
      if (doc) {
        await doc.remove();
      }
    } catch (err) {
      // Optionally show error
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Articles</Text>
      <FlatList
        data={articles}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text>{item.name} (Qty: {item.qty}, Price: {item.selling_price})</Text>
            <View style={{ flexDirection: 'row', marginTop: 8 }}>
              <Button title="Edit" onPress={() => handleEdit(item)} />
              <View style={{ width: 8 }} />
              <Button title="Delete" color="red" onPress={() => handleDelete(item.id)} />
            </View>
          </View>
        )}
      />
      <Button title="Add Article" onPress={() => navigation.navigate('AddArticle', { businessId })} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
  item: { padding: 12, borderBottomWidth: 1, borderColor: '#ccc', marginBottom: 8 }
});
