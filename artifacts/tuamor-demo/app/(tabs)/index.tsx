import React, { useState } from 'react';
import {
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Feather, Ionicons } from '@expo/vector-icons';
import colors, {
  FONTS,
  LETTER_COLORS,
  TUAMOR_LETTERS,
  TuAmorLetter,
} from '@/constants/colors';
import {
  BRAND_IMAGES,
  CASINHA_IMAGES,
  CASINHA_STAGE_TITLES,
  DIMENSIONS,
  getFormattedPortugueseDate,
  openWhatsAppWithGesture,
} from '@/data/tuamorData';
import { useTuAmor } from '@/context/TuAmorContext';

const c = colors.light;
const SEGMENT_COLORS = [
  LETTER_COLORS.T,
  LETTER_COLORS.U,
  LETTER_COLORS.A,
  LETTER_COLORS.M,
  LETTER_COLORS.O,
  LETTER_COLORS.R,
  '#B5332B',
];

export default function HojeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const {
    userName,
    day,
    streakDays,
    affectionPoints,
    completedToday,
    currentLetter,
    currentGesture,
    litLettersCount,
    swapGesture,
  } = useTuAmor();

  const [inspectedLetter, setInspectedLetter] = useState<TuAmorLetter | null>(null);

  const topPad = Platform.OS === 'web' ? 67 : Math.max(insets.top, 16);
  const bottomPad = Platform.OS === 'web' ? 112 : Math.max(insets.bottom, 20) + 84;

  const remainingGestures = Math.max(0, 7 - day);
  const casinhaStageTitle = CASINHA_STAGE_TITLES[day] ?? 'A casa toma forma';
  const currentDimension = DIMENSIONS[currentLetter];
  const dateLabel = getFormattedPortugueseDate();

  const greetingText = (() => {
    if (completedToday) {
      return `Oi, ${userName}. Sua casinha ganhou mais uma camada.`;
    }
    if (day === 1) {
      return `Oi, ${userName}. Hoje começa a sua casinha.`;
    }
    if (day >= 7) {
      return `Oi, ${userName}. A chama da sua casinha acendeu.`;
    }
    return `Oi, ${userName}. Sua casinha cresceu ontem.`;
  })();

  const handleOpenGesture = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    router.push('/gesto');
  };

  const handleSwap = () => {
    Haptics.selectionAsync().catch(() => {});
    swapGesture(currentLetter);
  };

  const handleWhatsApp = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    openWhatsAppWithGesture(currentGesture.title).catch(() => {});
  };

  const handleLetterPress = (letter: TuAmorLetter) => {
    Haptics.selectionAsync().catch(() => {});
    setInspectedLetter((prev) => (prev === letter ? null : letter));
  };

  return (
    <View style={styles.root}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          { paddingTop: topPad + 8, paddingBottom: bottomPad },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Top bar: logo + streak + affection points */}
        <View style={styles.topBar}>
          <Image
            source={BRAND_IMAGES.logoHorizontal}
            style={styles.logo}
            resizeMode="contain"
            accessibilityLabel="TuAmor"
          />
          <View style={styles.badgesRow}>
            <View style={styles.statBadge}>
              <Ionicons name="flame" size={14} color={c.primary} />
              <Text style={styles.statBadgeText}>
                {streakDays} {streakDays === 1 ? 'dia' : 'dias'}
              </Text>
            </View>
            <View style={styles.statBadge}>
              <Ionicons name="heart" size={14} color={c.brick} />
              <Text style={styles.statBadgeText}>{affectionPoints}</Text>
            </View>
          </View>
        </View>

        {/* Date & greeting */}
        <View style={styles.greetingBlock}>
          <Text style={styles.dateText}>{dateLabel}</Text>
          <Text style={styles.greetingTitle}>{greetingText}</Text>
        </View>

        {/* Casinha progress card */}
        <View style={styles.casinhaCard}>
          <View style={styles.casinhaImageWrap}>
            <Image
              source={CASINHA_IMAGES[day] ?? CASINHA_IMAGES[4]}
              style={styles.casinhaImage}
              resizeMode="contain"
            />
          </View>
          <View style={styles.casinhaInfo}>
            <Text style={styles.casinhaEyebrow}>Semana 1 · Dia {day} de 7</Text>
            <Text style={styles.casinhaStage}>{casinhaStageTitle}</Text>

            <View style={styles.segmentRow}>
              {SEGMENT_COLORS.map((segColor, index) => {
                const filled = index < day;
                return (
                  <View
                    key={index}
                    style={[
                      styles.segmentBar,
                      {
                        backgroundColor: filled ? segColor : c.muted,
                      },
                    ]}
                  />
                );
              })}
            </View>

            <Text style={styles.casinhaCaption}>
              {remainingGestures === 0
                ? 'A chama acendeu dentro da sua casinha.'
                : remainingGestures === 1
                  ? 'Falta 1 gesto para a chama acender'
                  : `Faltam ${remainingGestures} gestos para a chama acender`}
            </Text>
          </View>
        </View>

        {/* Dark card: Gesto de hoje */}
        <View style={styles.gestureCard}>
          <Text
            style={styles.gestureWatermark}
            pointerEvents="none"
            accessibilityElementsHidden
          >
            {currentLetter}
          </Text>

          <View style={styles.gestureCardTop}>
            <Text style={styles.gestureMeta}>
              Gesto de hoje · {currentDimension.name}
            </Text>
            <View style={styles.durationPill}>
              <Text style={styles.durationText}>{currentGesture.duration}</Text>
            </View>
          </View>

          <Text style={styles.gestureQuote}>{currentGesture.title}</Text>

          <View style={styles.gestureActionsRow}>
            <Pressable
              testID="ver-gesto-btn"
              onPress={handleOpenGesture}
              style={({ pressed }) => [
                styles.primaryPillBtn,
                pressed && styles.pressedScale,
              ]}
            >
              <Text style={styles.primaryPillText}>Ver o gesto</Text>
            </Pressable>

            <Pressable
              testID="trocar-sugestao-hoje-btn"
              onPress={handleSwap}
              accessibilityLabel="Outra sugestão de gesto"
              style={({ pressed }) => [
                styles.swapCircleBtn,
                pressed && styles.pressedScale,
              ]}
            >
              <Feather name="refresh-cw" size={18} color={c.darkText} />
            </Pressable>
          </View>
        </View>

        {/* Sua semana TuAmor */}
        <View style={styles.weekSection}>
          <Text style={styles.sectionLabel}>Sua semana TuAmor</Text>
          <View style={styles.lettersRow}>
            {TUAMOR_LETTERS.map((letter, idx) => {
              const isLit = idx < litLettersCount;
              const isHighlighted = idx === litLettersCount - 1;
              return (
                <Pressable
                  key={letter}
                  onPress={() => handleLetterPress(letter)}
                  accessibilityLabel={`${letter} de ${DIMENSIONS[letter].name}`}
                  style={({ pressed }) => [
                    styles.letterTile,
                    isLit
                      ? { backgroundColor: LETTER_COLORS[letter] }
                      : { backgroundColor: c.cardWarm },
                    isHighlighted && styles.letterTileHighlighted,
                    pressed && styles.pressedScale,
                  ]}
                >
                  <Text
                    style={[
                      styles.letterTileText,
                      isLit
                        ? { color: c.foreground }
                        : { color: c.mutedForeground, opacity: 0.55 },
                    ]}
                  >
                    {letter}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {inspectedLetter ? (
            <View style={styles.letterTooltip}>
              <View
                style={[
                  styles.letterTooltipDot,
                  { backgroundColor: LETTER_COLORS[inspectedLetter] },
                ]}
              />
              <Text style={styles.letterTooltipText}>
                <Text style={styles.letterTooltipBold}>
                  {inspectedLetter} · {DIMENSIONS[inspectedLetter].name}:{' '}
                </Text>
                {DIMENSIONS[inspectedLetter].description}
              </Text>
            </View>
          ) : null}
        </View>

        {/* WhatsApp card */}
        <Pressable
          testID="whatsapp-hoje-card"
          onPress={handleWhatsApp}
          style={({ pressed }) => [
            styles.whatsappCard,
            pressed && styles.pressedCard,
          ]}
        >
          <View style={styles.whatsappIconWrap}>
            <Feather name="mail" size={18} color={c.brick} />
          </View>
          <View style={styles.whatsappCopy}>
            <Text style={styles.whatsappTitle}>
              Mandar o gesto de hoje pro seu amor
            </Text>
            <Text style={styles.whatsappSub}>
              Pelo WhatsApp, com a frase pronta
            </Text>
          </View>
          <Feather name="chevron-right" size={18} color={c.mutedForeground} />
        </Pressable>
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
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    width: 118,
    height: 36,
  },
  badgesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: c.pillLight,
    borderWidth: 1,
    borderColor: c.border,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 999,
  },
  statBadgeText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 13,
    color: c.foreground,
  },
  greetingBlock: {
    gap: 4,
    marginTop: 2,
  },
  dateText: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    color: c.mutedForeground,
  },
  greetingTitle: {
    fontFamily: FONTS.serif,
    fontSize: 32,
    lineHeight: 36,
    color: c.foreground,
  },
  casinhaCard: {
    backgroundColor: c.cardWarm,
    borderRadius: 24,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderWidth: 1,
    borderColor: c.border,
  },
  casinhaImageWrap: {
    width: 96,
    height: 96,
    alignItems: 'center',
    justifyContent: 'center',
  },
  casinhaImage: {
    width: 94,
    height: 94,
  },
  casinhaInfo: {
    flex: 1,
    gap: 6,
  },
  casinhaEyebrow: {
    fontFamily: FONTS.sansMedium,
    fontSize: 12,
    color: c.mutedForeground,
  },
  casinhaStage: {
    fontFamily: FONTS.sansBold,
    fontSize: 17,
    lineHeight: 21,
    color: c.foreground,
  },
  segmentRow: {
    flexDirection: 'row',
    gap: 4,
    marginTop: 2,
  },
  segmentBar: {
    flex: 1,
    height: 7,
    borderRadius: 999,
  },
  casinhaCaption: {
    fontFamily: FONTS.sans,
    fontSize: 12,
    lineHeight: 16,
    color: c.mutedForeground,
    marginTop: 2,
  },
  gestureCard: {
    backgroundColor: c.darkCard,
    borderRadius: 26,
    padding: 20,
    gap: 14,
    overflow: 'hidden',
    position: 'relative',
  },
  gestureWatermark: {
    position: 'absolute',
    right: -6,
    top: -12,
    fontFamily: FONTS.letter,
    fontSize: 140,
    color: 'rgba(247, 240, 229, 0.05)',
  },
  gestureCardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  gestureMeta: {
    fontFamily: FONTS.sansMedium,
    fontSize: 13,
    color: LETTER_COLORS.U,
  },
  durationPill: {
    backgroundColor: 'rgba(247, 240, 229, 0.12)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  durationText: {
    fontFamily: FONTS.sansMedium,
    fontSize: 12,
    color: c.darkText,
  },
  gestureQuote: {
    fontFamily: FONTS.serif,
    fontSize: 25,
    lineHeight: 30,
    color: c.darkText,
  },
  gestureActionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 4,
  },
  primaryPillBtn: {
    flex: 1,
    minHeight: 48,
    backgroundColor: c.primary,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  primaryPillText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 15,
    color: c.primaryForeground,
  },
  swapCircleBtn: {
    width: 48,
    height: 48,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(247, 240, 229, 0.24)',
    backgroundColor: 'rgba(247, 240, 229, 0.07)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  weekSection: {
    gap: 10,
  },
  sectionLabel: {
    fontFamily: FONTS.sansMedium,
    fontSize: 13,
    color: c.mutedForeground,
  },
  lettersRow: {
    flexDirection: 'row',
    gap: 8,
  },
  letterTile: {
    flex: 1,
    minHeight: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  letterTileHighlighted: {
    borderWidth: 2,
    borderColor: c.foreground,
    transform: [{ translateY: -2 }],
  },
  letterTileText: {
    fontFamily: FONTS.letter,
    fontSize: 19,
  },
  letterTooltip: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    backgroundColor: c.card,
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: c.border,
  },
  letterTooltipDot: {
    width: 10,
    height: 10,
    borderRadius: 999,
    marginTop: 4,
  },
  letterTooltipText: {
    flex: 1,
    fontFamily: FONTS.sans,
    fontSize: 13,
    lineHeight: 18,
    color: c.foreground,
  },
  letterTooltipBold: {
    fontFamily: FONTS.sansSemiBold,
  },
  whatsappCard: {
    backgroundColor: c.card,
    borderRadius: 20,
    padding: 14,
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: c.border,
  },
  whatsappIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: c.pillWarm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  whatsappCopy: {
    flex: 1,
    gap: 2,
  },
  whatsappTitle: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 14,
    color: c.foreground,
  },
  whatsappSub: {
    fontFamily: FONTS.sans,
    fontSize: 12,
    color: c.mutedForeground,
  },
  pressedScale: {
    opacity: 0.88,
    transform: [{ scale: 0.98 }],
  },
  pressedCard: {
    opacity: 0.85,
  },
});
