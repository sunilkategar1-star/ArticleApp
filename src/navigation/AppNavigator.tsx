import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BusinessListScreen from '../screens/BusinessListScreen';
import AddBusinessScreen from '../screens/AddBusinessScreen';
import ArticleListScreen from '../screens/ArticleListScreen';
import AddArticleScreen from '../screens/AddArticleScreen';

export type RootStackParamList = {
  BusinessList: undefined;
  AddBusiness?: { business?: import('../db').BusinessDocType };
  ArticleList: { businessId: string };
  AddArticle: { businessId: string; article?: import('../db').ArticleDocType };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="BusinessList">
        <Stack.Screen name="BusinessList" component={BusinessListScreen} options={{ title: 'Businesses' }} />
        <Stack.Screen name="AddBusiness" component={AddBusinessScreen} options={{ title: 'Add Business' }} />
        <Stack.Screen name="ArticleList" component={ArticleListScreen} options={{ title: 'Articles' }} />
        <Stack.Screen name="AddArticle" component={AddArticleScreen} options={{ title: 'Add Article' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
