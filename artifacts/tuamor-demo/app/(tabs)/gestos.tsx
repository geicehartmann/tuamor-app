import React, { useState } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { Feather } from '@expo/vector-icons';
import colors, {
  FONTS,
  LETTER_COLORS,
  TUAMOR_LETTERS,
  TuAmorLetter,
} from '@/constants/colors';
import { DIMENSIONS, openWhatsAppWithGesture } from '@/data/tuamorData';
import { useTuAmor } from '@/context/TuAmorContext';

const c = colors.light;

export default function GestosScreen() {
  const insets = useSafeAreaInsets();
  const { completedHistory, currentLetter } = useTuAmor();
  const [selectedLetter, setSelectedLetter] = useState<TuAmorLetter>(currentLetter);

  const topPad = Platform.OS === 'web' ? 67 : Math.max(insets.top, 16);
  const bottomPad = Platform.OS === 'web' ? 112 : Math.max(insets.bottom, 20) + 84;
  const activeDim = DIMENSIONS[selectedLetter];

  const handleSelectLetter = (letter: TuAmorLetter) => {
    Haptics.selectionAsync().catch(() => {});
    setSelectedLetter(letter);
  };

  const handleSendWhatsApp = (gestureTitle: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    openWhatsAppWithGesture(gestureTitle).catch(() => {});
  };

  return (
    <View style={styles.root}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          { paddingTop: topPad + 10, paddingBottom: bottomPad },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.eyebrow}>As 6 dimensões</Text>
          <Text style={styles.title}>Gestos de 5 minutos.</Text>
        </View>

        {/* Letter selector row */}
        <View style={styles.lettersRow}>
          {TUAMOR_LETTERS.map((letter) => {
            const active = letter === selectedLetter;
            return (
              <Pressable
                key={letter}
                onPress={() => handleSelectLetter(letter)}
                accessibilityLabel={`${letter} - ${DIMENSIONS[letter].name}`}
                style={({ pressed }) => [
                  styles.letterPill,
                  { backgroundColor: LETTER_COLORS[letter] },
                  !active && styles.letterPillDimmed,
                  active && styles.letterPillActive,
                  pressed && styles.pressed,
                ]}
              >
                <Text style={styles.letterPillText}>{letter}</Text>
              </Pressable>
            );
          })}
        </View>

        {/* Selected dimension overview */}
        <View style={styles.dimCard}>
          <View style={styles.dimHeaderRow}>
            <View
              style={[
                styles.dimBadge,
                { backgroundColor: activeDim.color },
              ]}
            >
              <Text style={styles.dimBadgeText}>{activeDim.letter}</Text>
            </View>
            <View style={styles.dimCopy}>
              <Text style={styles.dimName}>{activeDim.name}</Text>
              <Text style={styles.dimDesc}>{activeDim.description}</Text>
            </View>
          </View>
        </View>

        {/* Gestures for selected dimension */}
        <View style={styles.sectionBlock}>
          <Text style={styles.sectionLabel}>
            Sugestões de {activeDim.name}
          </Text>
          {activeDim.gestures.map((gesture) => (
            <View key={gesture.id} style={styles.gestureItemCard}>
              <View style={styles.gestureItemTop}>
                <Text style={styles.gestureItemTag}>
                  {activeDim.letter} · {activeDim.name}
                </Text>
                <Text style={styles.gestureItemTime}>{gesture.duration}</Text>
              </View>
              <Text style={styles.gestureItemTitle}>{gesture.title}</Text>
              <Pressable
                onPress={() => handleSendWhatsApp(gesture.title)}
                style={({ pressed }) => [
                  styles.sendBtn,
                  pressed && styles.pressed,
                ]}
              >
                <Feather name="send" size={14} color={c.brick} />
                <Text style={styles.sendBtnText}>
                  Mandar pelo WhatsApp
                </Text>
              </Pressable>
            </View>
          ))}
        </View>

        {/* Completed history */}
        <View style={styles.sectionBlock}>
          <Text style={styles.sectionLabel}>Feitos nesta semana</Text>
          {completedHistory.map((item) => (
            <View key={item.id} style={styles.historyRow}>
              <View
                style={[
                  styles.historyLetter,
                  { backgroundColor: LETTER_COLORS[item.letter] },
                ]}
              >
                <Text style={styles.historyLetterText}>{item.letter}</Text>
              </View>
              <View style={styles.historyCopy}>
                <Text style={styles.historyTitle} numberOfLines={2}>
                  {item.title}
                </Text>
                <Text style={styles.historyMeta}>
                  Dia {item.day}
                  {item.feeling ? ` · ${item.feeling}` : ''}
                </Text>
              </View>
              <Feather name="check" size={16} color={c.primary} />
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: c.background,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    gap: 18,
  },
  header: {
    gap: 4,
  },
  eyebrow: {
    fontFamily: FONTS.sansMedium,
    fontSize: 13,
    color: c.mutedForeground,
  },
  title: {
    fontFamily: FONTS.serif,
    fontSize: 33,
    lineHeight: 37,
    color: c.foreground,
  },
  lettersRow: {
    flexDirection: 'row',
    gap: 8,
  },
  letterPill: {
    flex: 1,
    minHeight: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  letterPillDimmed: {
    opacity: 0.45,
  },
  letterPillActive: {
    borderWidth: 2,
    borderColor: c.foreground,
  },
  letterPillText: {
    fontFamily: FONTS.letter,
    fontSize: 18,
    color: c.foreground,
  },
  dimCard: {
    backgroundColor: c.cardWarm,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: c.border,
  },
  dimHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  dimBadge: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dimBadgeText: {
    fontFamily: FONTS.letter,
    fontSize: 20,
    color: c.foreground,
  },
  dimCopy: {
    flex: 1,
    gap: 2,
  },
  dimName: {
    fontFamily: FONTS.sansBold,
    fontSize: 16,
    color: c.foreground,
  },
  dimDesc: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    lineHeight: 18,
    color: c.mutedForeground,
  },
  sectionBlock: {
    gap: 10,
  },
  sectionLabel: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 13,
    color: c.mutedForeground,
  },
  gestureItemCard: {
    backgroundColor: c.card,
    borderRadius: 20,
    padding: 16,
    gap: 10,
    borderWidth: 1,
    borderColor: c.border,
  },
  gestureItemTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  gestureItemTag: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 12,
    color: c.brick,
  },
  gestureItemTime: {
    fontFamily: FONTS.sansMedium,
    fontSize: 12,
    color: c.mutedForeground,
  },
  gestureItemTitle: {
    fontFamily: FONTS.serif,
    fontSize: 22,
    lineHeight: 26,
    color: c.foreground,
  },
  sendBtn: {
    minHeight: 44,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: c.pillWarm,
    paddingHorizontal: 14,
    borderRadius: 999,
  },
  sendBtnText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 13,
    color: c.brick,
  },
  historyRow: {
    backgroundColor: c.card,
    borderRadius: 18,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: c.border,
  },
  historyLetter: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  historyLetterText: {
    fontFamily: FONTS.letter,
    fontSize: 15,
    color: c.foreground,
  },
  historyCopy: {
    flex: 1,
    gap: 2,
  },
  historyTitle: {
    fontFamily: FONTS.sansMedium,
    fontSize: 13,
    lineHeight: 18,
    color: c.foreground,
  },
  historyMeta: {
    fontFamily: FONTS.sans,
    fontSize: 12,
    color: c.mutedForeground,
  },
  pressed: {
    opacity: 0.85,
  },
});
