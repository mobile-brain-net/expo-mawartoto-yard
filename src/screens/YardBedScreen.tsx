import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { YardStackParamList } from '../navigation/YardNavigator';
import { yardColors } from '../theme/yardColors';
import { logYardPlanting, RoseBed, strikeYardRow, useYardRow, YARD_VARIETIES, type YardVariety } from '../yard';

type Props = NativeStackScreenProps<YardStackParamList, 'YardBed'>;

export function YardBedScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { standingStems, yesterdayStanding, todayKey } = useYardRow();
  const [variety, setVariety] = useState<YardVariety>(YARD_VARIETIES[0]);
  const [notice, setNotice] = useState<string | null>(null);
  const shownNotice =
    notice ??
    (yesterdayStanding > 0 ? 'Yesterday still has a standing row.' : 'Yesterday has no standing row.');

  const stemLine = standingStems === 1 ? '1 stem in the bed' : `${standingStems} stems in the bed`;

  function onLogPlanting() {
    logYardPlanting(variety, todayKey);
    setNotice(`${variety} is logged on today. The bed gained a stem.`);
  }

  function onStrikeYesterday() {
    const struck = strikeYardRow();
    if (!struck) {
      setNotice('Yesterday has no standing row.');
      return;
    }
    setNotice(`Struck yesterday’s ${struck.variety}. The bed lost a stem.`);
  }

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={{ paddingBottom: insets.bottom + 28 }}
    >
      <RoseBed stems={standingStems} />
      <View style={styles.content}>
        <Text style={styles.count}>{stemLine}</Text>
        <Text style={styles.notice}>{shownNotice}</Text>

        <Text style={styles.choiceLabel}>What goes in today’s row</Text>
        <View style={styles.choices}>
          {YARD_VARIETIES.map((name) => {
            const selected = name === variety;
            return (
              <Pressable
                key={name}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                onPress={() => setVariety(name)}
                style={[styles.choice, selected ? styles.choiceOn : styles.choiceOff]}
              >
                <Text style={[styles.choiceText, selected ? styles.choiceTextOn : styles.choiceTextOff]}>{name}</Text>
              </Pressable>
            );
          })}
        </View>

        <Pressable accessibilityRole="button" onPress={onLogPlanting} style={styles.logButton}>
          <Text style={styles.logLabel}>Log today's planting</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={onStrikeYesterday}
          style={[styles.strikeButton, yesterdayStanding === 0 && styles.strikeQuiet]}
        >
          <Text style={styles.strikeLabel}>Strike yesterday's row</Text>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={() => navigation.navigate('YardDay')} style={styles.dayLink}>
          <Text style={styles.dayLinkLabel}>Open the day</Text>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={() => navigation.navigate('YardLog')} style={styles.logLink}>
          <Text style={styles.logLinkLabel}>Open the yard log</Text>
        </Pressable>
      </View>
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
  },
  count: {
    color: yardColors.letter,
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 4,
  },
  notice: {
    color: yardColors.rose,
    fontSize: 15,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 18,
  },
  choiceLabel: {
    color: yardColors.letter,
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.3,
    marginBottom: 8,
  },
  choices: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  choice: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1.5,
  },
  choiceOn: {
    backgroundColor: yardColors.rose,
    borderColor: yardColors.rose,
  },
  choiceOff: {
    backgroundColor: 'transparent',
    borderColor: yardColors.leaf,
  },
  choiceText: {
    fontSize: 14,
    fontWeight: '600',
  },
  choiceTextOn: {
    color: yardColors.field,
  },
  choiceTextOff: {
    color: yardColors.letter,
  },
  logButton: {
    backgroundColor: yardColors.leaf,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 10,
  },
  logLabel: {
    color: yardColors.letter,
    fontSize: 17,
    fontWeight: '700',
  },
  strikeButton: {
    backgroundColor: yardColors.rose,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 10,
  },
  strikeQuiet: {
    opacity: 0.72,
  },
  strikeLabel: {
    color: yardColors.field,
    fontSize: 17,
    fontWeight: '700',
  },
  dayLink: {
    backgroundColor: yardColors.letter,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 10,
  },
  dayLinkLabel: {
    color: yardColors.field,
    fontSize: 17,
    fontWeight: '700',
  },
  logLink: {
    borderColor: yardColors.rose,
    borderWidth: 1.5,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
  },
  logLinkLabel: {
    color: yardColors.letter,
    fontSize: 16,
    fontWeight: '700',
  },
});
