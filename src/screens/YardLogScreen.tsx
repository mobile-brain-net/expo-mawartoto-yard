import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { yardColors } from '../theme/yardColors';
import { groupYardDays, useYardRow } from '../yard';

export function YardLogScreen() {
  const insets = useSafeAreaInsets();
  const { rows, todayKey, yesterdayKey, standingStems } = useYardRow();
  const days = groupYardDays(rows, todayKey, yesterdayKey);
  const stemLine = standingStems === 1 ? '1 stem still standing' : `${standingStems} stems still standing`;

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 28 }]}
    >
      <Text style={styles.lead}>{stemLine}</Text>
      <Text style={styles.sub}>
        Today and yesterday stay on the page. A standing row is a stem in the bed. A struck row has lost its stem.
      </Text>
      {days.map((day) => (
        <View key={day.dayKey} style={styles.card}>
          <Text style={styles.dayLabel}>{day.label}</Text>
          <Text style={styles.dateLine}>{day.dateLine}</Text>
          {day.rows.length === 0 ? (
            <Text style={styles.empty}>Nothing planted on this day.</Text>
          ) : (
            day.rows.map((row) => (
              <View key={row.id} style={styles.entry}>
                <View style={styles.mark}>
                  <View style={[styles.bloom, row.struck ? styles.bloomStruck : styles.bloomStanding]} />
                  <View style={[styles.stem, row.struck ? styles.stemStruck : styles.stemStanding]} />
                </View>
                <View style={styles.entryCopy}>
                  <Text style={[styles.variety, row.struck && styles.varietyStruck]}>{row.variety}</Text>
                  <Text style={styles.status}>
                    {row.struck ? 'Struck — the stem left the bed' : 'Standing — the stem is in the bed'}
                  </Text>
                </View>
              </View>
            ))
          )}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: yardColors.field,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  lead: {
    color: yardColors.letter,
    fontSize: 26,
    fontWeight: '700',
  },
  sub: {
    color: yardColors.rose,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
    marginBottom: 18,
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderColor: 'rgba(244,183,200,0.45)',
    borderWidth: 1,
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 12,
  },
  dayLabel: {
    color: yardColors.leaf,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  dateLine: {
    color: yardColors.letter,
    fontSize: 20,
    fontWeight: '700',
    marginTop: 2,
    marginBottom: 10,
  },
  empty: {
    color: yardColors.rose,
    fontSize: 15,
    lineHeight: 21,
  },
  entry: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
  },
  mark: {
    width: 28,
    alignItems: 'center',
  },
  bloom: {
    width: 16,
    height: 16,
    borderRadius: 8,
  },
  bloomStanding: {
    backgroundColor: yardColors.rose,
  },
  bloomStruck: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: yardColors.roseDeep,
  },
  stem: {
    width: 3,
    height: 18,
    borderRadius: 2,
    marginTop: 2,
  },
  stemStanding: {
    backgroundColor: yardColors.leaf,
  },
  stemStruck: {
    backgroundColor: yardColors.roseDeep,
  },
  entryCopy: {
    flex: 1,
  },
  variety: {
    color: yardColors.letter,
    fontSize: 17,
    fontWeight: '700',
  },
  varietyStruck: {
    color: yardColors.rose,
    textDecorationLine: 'line-through',
  },
  status: {
    color: yardColors.rose,
    fontSize: 13,
    lineHeight: 18,
    marginTop: 2,
  },
});
