import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { toggleFavorite } from '../redux/favoritesSlice';
import { colors } from '../utils/colors';

export default function EventCard({ item }) {
  const dispatch = useDispatch();
  const favorites = useSelector(s => s.favorites);
  const [imageError, setImageError] = useState(false);

  const {
    event_id,
    id,
    event_name,
    name,
    title,
    readable_from_date,
    readable_to_date,
    date,
    start_date,
    end_date,
    city,
    location,
    country,
    event_price_from,
    event_price_to,
    keywords = [],
    tags,
    description = '',
    danceStyles = [],
  } = item;

  const eventId = event_id || id;
  const eventName = event_name || name || title || 'Event';
  const eventDate = readable_from_date || date || start_date;
  const eventDateTo = readable_to_date || end_date;
  const eventCity = city || location || '';
  const eventCountry = country || '';
  const eventKeywords = keywords || tags || [];

  const isFav = favorites.some(f => f.id === eventId || f.event_id === eventId);

  const eventImage =
    item?.event_profile_img?.trim?.() ||
    (item?.event_profile_pic?.trim?.() &&
      `https://techeruditestaging.com/projects/plie-api/public/uploads/event/${item.event_profile_pic.trim()}`) ||
    item?.image?.trim?.() ||
    null;

  const formatPrice = () => {
    if (event_price_from === 0 && event_price_to === 0) return 'Free';
    if (event_price_from && event_price_to && event_price_from !== event_price_to)
      return `€${event_price_from} - €${event_price_to}`;
    return event_price_from ? `€${event_price_from}` : '';
  };

  const locationText = eventCountry
    ? `${eventCity}${eventCity ? ', ' : ''}${eventCountry}`
    : eventCity;

  return (
    <View style={styles.container}>
      {eventImage && !imageError ? (
        <Image
          source={{ uri: eventImage, cache: 'force-cache' }}
          style={styles.image}
          resizeMode="cover"
          onError={() => setImageError(true)}
          onLoadStart={() => setImageError(false)}
        />
      ) : (
        <View style={styles.imagePlaceholder}>
          <Text style={styles.placeholderText}>📷</Text>
        </View>
      )}

      <View style={styles.content}>
        <Text style={styles.name}>{eventName}</Text>

        {eventDate && (
          <Text style={styles.date}>
            {eventDateTo ? `${eventDate} - ${eventDateTo}` : eventDate}
          </Text>
        )}

        {(event_price_from !== undefined || event_price_to !== undefined) && (
          <Text style={styles.price}>{formatPrice()}</Text>
        )}

        {!!locationText && (
          <Text style={styles.location}>{locationText}</Text>
        )}

        {eventKeywords.length > 0 && (
          <View style={styles.tagsContainer}>
            {eventKeywords.slice(0, 4).map((t, i) => (
              <View key={i} style={styles.tag}>
                <Text style={styles.tagText}>{t}</Text>
              </View>
            ))}
          </View>
        )}

        {danceStyles.length > 0 && (
          <View style={styles.danceStylesContainer}>
            {danceStyles.map((s, i) => (
              <View key={s.ds_id || i} style={styles.danceStyleTag}>
                <Text style={styles.danceStyleText}>{s.ds_name}</Text>
              </View>
            ))}
          </View>
        )}
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.arrowIcon}>→</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.uploadIcon}>↑</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => dispatch(toggleFavorite({ ...item, id: eventId }))}
        >
          <Text style={[styles.heartIcon, isFav && styles.heartIconFilled]}>
            {isFav ? '♥' : '♡'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 12,
    marginVertical: 8,
    marginHorizontal: 16,
    backgroundColor: colors.cardBackground,
    borderRadius: 8,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
    backgroundColor: colors.border,
  },
  imagePlaceholder: {
    width: 80,
    height: 80,
    backgroundColor: colors.border,
    borderRadius: 8,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 32,
    opacity: 0.5,
  },
  content: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  date: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  price: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 4,
    fontWeight: '500',
  },
  location: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 8,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tag: {
    backgroundColor: colors.border,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  tagText: {
    fontSize: 10,
    color: colors.textSecondary,
  },
  danceStylesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 4,
  },
  danceStyleTag: {
    backgroundColor: colors.primary + '20',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  danceStyleText: {
    fontSize: 10,
    color: colors.primary,
    fontWeight: '500',
  },
  actions: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginLeft: 8,
  },
  actionButton: {
    padding: 4,
    marginVertical: 2,
  },
  arrowIcon: {
    fontSize: 18,
    color: colors.textSecondary,
  },
  uploadIcon: {
    fontSize: 18,
    color: colors.textSecondary,
  },
  heartIcon: {
    fontSize: 20,
    color: colors.inactive,
  },
  heartIconFilled: {
    color: colors.favorite,
  },
});
