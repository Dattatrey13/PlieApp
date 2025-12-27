import React, { useEffect, useState } from 'react';
import { FlatList, View, Text, StyleSheet, SafeAreaView, Alert, RefreshControl } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { getEvents } from '../api/eventApi';
import EventCard from '../components/EventCard';
import { colors } from '../utils/colors';
import tokenStorage from '../utils/tokenStorage';

export default function EventListScreen() {
  const { params } = useRoute();
  const navigation = useNavigation();

  const [token, setToken] = useState(params?.token);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [userName, setUserName] = useState('User');

  useEffect(() => {
    (async () => {
      if (!token) {
        const storedToken = await tokenStorage.getToken();
        if (storedToken) setToken(storedToken);
      }

      const user = await tokenStorage.getUserData();
      if (user?.name || user?.username)
        setUserName(user.name || user.username);
    })();
  }, []);

  const fetchEvents = async (authToken) => {
    if (!authToken) return console.warn('fetchEvents called without token');

    setLoading(true);
    try {
      const res = await getEvents(authToken);
      const list = res?.data?.data?.events;
      setEvents(Array.isArray(list) ? list : []);
    } catch (err) {
      if (err?.response?.status === 401) {
        await tokenStorage.removeToken();
        navigation.replace('Login');
        return;
      }

      Alert.alert(
        'Error',
        err.message ||
          err?.response?.data?.message ||
          'Network error: Please check your connection.'
      );
      setEvents([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    token && fetchEvents(token);
  }, [token]);

  const onRefresh = async () => {
    setRefreshing(true);
    const authToken = token || (await tokenStorage.getToken());
    authToken && (await fetchEvents(authToken));
    setRefreshing(false);
  };

  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <Text style={styles.greeting}>Hello {userName}!</Text>
      <Text style={styles.subGreeting}>Are you ready to dance?</Text>
    </View>
  );

  if (!token)
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerContent}>
          <Text style={styles.emptyText}>Please login to view events</Text>
        </View>
      </SafeAreaView>
    );

  if (loading && !events.length)
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerContent}>
          <Text style={styles.loadingText}>Loading events...</Text>
        </View>
      </SafeAreaView>
    );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={events}
        keyExtractor={item => {
          return item.event_date_id?.toString() || item.event_id?.toString() || Math.random().toString();
        }}
        renderItem={({ item }) => <EventCard item={item} />}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No events available</Text>
          </View>
        }
        contentContainerStyle={events.length === 0 ? styles.emptyListContent : styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[colors.primary]}
            tintColor={colors.primary}
          />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  headerContainer: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
    backgroundColor: colors.background,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  subGreeting: {
    fontSize: 16,
    fontWeight: '400',
    color: colors.textSecondary,
  },
  listContent: {
    paddingBottom: 24,
  },
  emptyListContent: {
    flexGrow: 1,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
    paddingHorizontal: 20,
  },
  emptyText: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: colors.text,
  },
});