import { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { List, Map as MapIcon, SlidersHorizontal } from 'lucide-react-native';
import ScreenHeader from '@/components/ScreenHeader';
import MapView from '@/components/MapView';
import HouseholdListItem from '@/components/HouseholdListItem';
import { households } from '@/lib/mockData';
import { colors } from '@/lib/theme';

export default function MapScreen() {
  const [view, setView] = useState<'map' | 'list'>('map');
  const subset = households.slice(0, 14);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Map View" leading="menu" trailing="filter" />

      {view === 'map' ? (
        <MapView households={subset} height={520} />
      ) : (
        <FlatList
          data={subset}
          keyExtractor={(h) => h.id}
          renderItem={({ item }) => <HouseholdListItem household={item} showStatus />}
          style={{ backgroundColor: colors.paper }}
        />
      )}

      <View style={styles.toolbar}>
        <TouchableOpacity style={styles.toolBtn} onPress={() => setView('list')}>
          <List color={view === 'list' ? colors.forest : colors.muted} size={16} />
          <Text style={[styles.toolText, { color: view === 'list' ? colors.forest : colors.muted }]}>List View</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolBtn} onPress={() => setView('map')}>
          <MapIcon color={view === 'map' ? colors.forest : colors.muted} size={16} />
          <Text style={[styles.toolText, { color: view === 'map' ? colors.forest : colors.muted }]}>Map View</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolBtn}>
          <SlidersHorizontal color={colors.muted} size={16} />
          <Text style={[styles.toolText, { color: colors.muted }]}>Filters</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.sand },
  toolbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: colors.line,
    backgroundColor: colors.paper,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  toolBtn: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  toolText: { fontSize: 13, fontWeight: '700' },
});
