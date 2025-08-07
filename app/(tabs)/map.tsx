import React from 'react';
import {
  Image,
  ImageStyle,
  ScrollView,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle
} from 'react-native';
import MapView from 'react-native-maps';
import { SafeScreen } from '../../components/SafeScreen';
import { globalStyles, spacing, typography } from '../../constants/AppStyles';
import { Colors } from '../../constants/Colors';

export default function MapScreen() {
  const nearbyParks = [
    {
      id: '1',
      name: 'Golden Gate Dog Park',
      distance: '0.5 miles',
      dogsNow: 12,
      image: 'https://via.placeholder.com/100',
    },
    {
      id: '2',
      name: 'Marina Green',
      distance: '1.2 miles',
      dogsNow: 8,
      image: 'https://via.placeholder.com/100',
    },
    {
      id: '3',
      name: 'Crissy Field',
      distance: '2.3 miles',
      dogsNow: 15,
      image: 'https://via.placeholder.com/100',
    },
  ];

  return (
    <SafeScreen style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Nearby Parks</Text>
        <TouchableOpacity>
          <Text>🔍</Text>
        </TouchableOpacity>
      </View>

      {/* Map View */}
      <View style={[globalStyles.mapCard, styles.mapContainer]}>
        <MapView
          style={styles.map}
          initialRegion={{
            latitude: 37.78825,
            longitude: -122.4324,
            latitudeDelta: 0.0922,
            longitudeDelta: 0.0421,
          }}
        />
      </View>

      {/* Parks List */}
      <ScrollView style={styles.parksList}>
        <Text style={styles.listTitle}>Popular Parks Nearby</Text>
        {nearbyParks.map((park) => (
          <TouchableOpacity key={park.id} style={styles.parkItem}>
            <Image source={{ uri: park.image }} style={styles.parkImage} />
            <View style={styles.parkInfo}>
              <Text style={styles.parkName}>{park.name}</Text>
              <Text style={styles.parkDistance}>{park.distance}</Text>
              <Text style={styles.dogsCount}>🐕 {park.dogsNow} dogs there now</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeScreen>
  );
}

type Styles = {
  container: ViewStyle;
  header: ViewStyle;
  title: TextStyle;
  mapContainer: ViewStyle;
  map: ViewStyle;
  parksList: ViewStyle;
  listTitle: TextStyle;
  parkItem: ViewStyle;
  parkImage: ImageStyle;
  parkInfo: ViewStyle;
  parkName: TextStyle;
  parkDistance: TextStyle;
  dogsCount: TextStyle;
  arrow: TextStyle;
};

const styles = StyleSheet.create<Styles>({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    backgroundColor: Colors.primary,
  },
  title: {
    ...typography.screenTitle,
    color: Colors.text.light,
  },
  mapContainer: {
    margin: spacing.md,
  },
  map: {
    width: '100%',
    height: 300,
    borderRadius: spacing.sm,
  },
  parksList: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: spacing.md,
  },
  listTitle: {
    ...typography.sectionHead,
    color: Colors.text.primary,
    marginBottom: spacing.md,
  },
  parkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    marginBottom: spacing.sm,
    backgroundColor: Colors.background,
    padding: spacing.md,
    borderRadius: spacing.sm,
  },
  parkImage: {
    width: 60,
    height: 60,
    borderRadius: spacing.sm,
    marginRight: spacing.md,
  },
  parkInfo: {
    flex: 1,
  },
  parkName: {
    ...typography.cardTitle,
    color: Colors.text.primary,
  },
  parkDistance: {
    ...typography.subhead,
    color: Colors.text.secondary,
    marginTop: spacing.xs,
  },
  dogsCount: {
    ...typography.subhead,
    color: Colors.primary,
    marginTop: spacing.xs,
  },
  arrow: {
    fontSize: typography.sectionHead.fontSize,
    color: Colors.text.secondary,
  },
});