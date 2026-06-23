import { useMemo, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search as SearchIcon, SlidersHorizontal } from 'lucide-react-native';
import ScreenHeader from '@/components/ScreenHeader';
import HouseholdListItem from '@/components/HouseholdListItem';
import { searchHouseholds } from '@/lib/mockData';
import { colors, radius } from '@/lib/theme';

const recent = ['Ndlovu', '1287', 'KMS-MDLZ-1287'];

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const results = useMemo(() => searchHouseholds(query), [query]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Search" />

      <View style={styles.searchBarWrap}>
        <View style={styles.searchBar}>
          <SearchIcon color={colors.muted} size={16} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search by surname, house number or address…"
            placeholderTextColor={colors.muted}
            style={styles.input}
          />
          <SlidersHorizontal color={colors.muted} size={16} />
        </View>
      </View>

      {query.trim() === '' ? (
        <View style={{ paddingHorizontal: 20 }}>
          <Text style={styles.sectionLabel}>Recent Searches</Text>
          <View style={styles.chipRow}>
            {recent.map((r) => (
              <TouchableOpacity key={r} style={styles.chip} onPress={() => setQuery(r)}>
                <Text style={styles.chipText}>{r}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ) : (
        <View style={{ flex: 1 }}>
          <Text style={[styles.sectionLabel, { paddingHorizontal: 20 }]}>
            {results.length} {results.length === 1 ? 'Result' : 'Results'}
          </Text>
          {results.length > 0 ? (
            <FlatList
              data={results}
              keyExtractor={(h) => h.id}
              renderItem={({ item }) => <HouseholdListItem household={item} />}
              style={{ backgroundColor: colors.paper }}
            />
          ) : (
            <Text style={styles.empty}>
              No households match &ldquo;{query}&rdquo;. Try a surname, house number, or digital
              address.
            </Text>
          )}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.sand },
  searchBarWrap: { paddingHorizontal: 20, paddingVertical: 16 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.paper,
    borderRadius: radius.lg,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  input: { flex: 1, fontSize: 14, color: colors.ink },
  sectionLabel: { fontSize: 12, fontWeight: '700', color: colors.muted, marginBottom: 8 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.paper,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  chipText: { fontSize: 12, fontWeight: '600', color: colors.ink },
  empty: { textAlign: 'center', color: colors.muted, fontSize: 13, paddingHorizontal: 24, paddingTop: 24 },
});
