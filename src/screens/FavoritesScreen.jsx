import React from 'react';
import { FlatList, Text, View, StyleSheet, SafeAreaView } from 'react-native';
import { useSelector } from 'react-redux';
import EventCard from '../components/EventCard';
import { colors } from '../utils/colors';

export default function FavoritesScreen() {
  const favorites = useSelector(state => state.favorites);

  if (!favorites.length) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerText}>Favourites</Text>
        </View>
        <View style={styles.center}>
          <Text style={styles.emptyText}>No favorites yet</Text>
          <Text style={styles.emptySubtext}>Events you favorite will appear here</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Favourites</Text>
      </View>
      <FlatList
        data={favorites}
        keyExtractor={item => item.event_date_id?.toString() || item.id?.toString() || Math.random().toString()}
        renderItem={({ item }) => <EventCard item={item} />}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 10,
    backgroundColor: colors.background,
  },
  headerText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  list: {
    paddingVertical: 10,
    paddingBottom: 20,
  },
});