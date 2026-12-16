import React, { useEffect, useState } from 'react';
import {
  Image,
  Platform,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import colors, { FONTS } from '@/constants/colors';
import {
  BRAND_IMAGES,
  CASINHA_IMAGES,
  FEELING_OPTIONS,
  FeelingOption,
  openWhatsAppWithGesture,
} from '@/data/tuamorData';
import { useTuAmor } from '@/context/TuAmorContext';

const c = colors.light;

export default function GestoFeitoScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const {
    day,
    streakDays,
    lastFeeling,
    setLastFeeling,
    lastPointsEarned,
  } = useTuAmor();

  const [displayedPoints, setDisplayedPoints] = useState(0);

  const topPad = Platform.OS === 'web' ? 67 : Math.max(insets.top, 16);
  const bottomPad = Platform.OS === 'web' ? 34 : Math.max(insets.bottom, 20);

  // Animations: new clay layer rising & gentle glow + perched bird settling in
  const houseScale = useSharedValue(0.84);
  const houseTranslateY = useSharedValue(18);
  const houseOpacity = useSharedValue(0);
  const glowScale = useSharedValue(0.88);
  const birdTranslateX = useSharedValue(-16);
  const birdOpacity = useSharedValue(0);

  useEffect(() => {
    houseOpacity.value = withTiming(1, { duration: 420 });
    houseScale.value = withSpring(1, { damping: 13, stiffness: 120 });
    houseTranslateY.value = withSpring(0, { damping: 14, stiffness: 110 });

    glowScale.value = withRepeat(
      withSequence(
        withTiming(1.08, { duration: 1800, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.95, { duration: 1800, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );

    birdOpacity.value = withDelay(220, withTiming(1, { duration: 380 }));
    birdTranslateX.value = withDelay(
      220,
      withSpring(0, { damping: 12, stiffness: 130 })
    );

    // Count up +15 points smoothly
    let current = 0;
    const interval = setInterval(() => {
      current += 1;
      setDisplayedPoints(current);
      if (current >= lastPointsEarned) {
        clearInterval(interval);
      }
    }, 36);

    return () => clearInterval(interval);
  }, [lastPointsEarned]);

  const houseAnimStyle = useAnimatedStyle(() => ({
    opacity: houseOpacity.value,
    transform: [
      { translateY: houseTranslateY.value },
      { scale: houseScale.value },
    ],
  }));

  const glowAnimStyle = useAnimatedStyle(() => ({
    transform: [{ scale: glowScale.value }],
  }));

  const birdAnimStyle = useAnimatedStyle(() => ({
    opacity: birdOpacity.value,
    transform: [{ translateX: birdTranslateX.value }],
  }));

  const handleSelectFeeling = (option: FeelingOption) => {
    Haptics.selectionAsync().catch(() => {});
    setLastFeeling(option);
  };

  const handleBackHome = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    router.replace('/(tabs)');
  };

  const handleShareCasinha = async () => {
    Haptics.selectionAsync().catch(() => {});
    const message = `Mais uma camada na nossa casinha no TuAmor! Dia ${day} de 7 (${streakDays} dias seguidos).`;
    if (Platform.OS === 'web') {
      openWhatsAppWithGesture(`cheguei ao Dia ${day} de 7 da nossa casinha no TuAmor`).catch(() => {});
      return;
    }
    try {
      await Share.share({ message });
    } catch {
      // User dismissed share sheet
    }
  };

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          { paddingTop: topPad + 16, paddingBottom: bottomPad + 24 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.eyebrow}>Gesto feito · Dia {day} de 7</Text>
          <Text style={styles.title}>Mais uma camada na{'\n'}casinha.</Text>
        </View>

        {/* Casinha + warm glow + perched bird */}
        <View style={styles.heroWrap}>
          <Animated.View style={[styles.warmGlowOuter, glowAnimStyle]} />
          <View style={styles.warmGlowInner} />

          <Animated.View style={[styles.houseWrap, houseAnimStyle]}>
            <Image
              source={CASINHA_IMAGES[day] ?? CASINHA_IMAGES[5]}
              style={styles.casinhaImage}
              resizeMode="contain"
            />
          </Animated.View>

          <Animated.View style={[styles.birdWrap, birdAnimStyle]}>
            <Image
              source={BRAND_IMAGES.birdPerched}
              style={styles.birdImage}
              resizeMode="contain"
            />
          </Animated.View>
        </View>

        {/* Celebration pills */}
        <View style={styles.pillsRow}>
          <View style={styles.celebrationPill}>
            <Ionicons name="heart" size={15} color={c.brick} />
            <Text style={styles.celebrationPillText}>
              +{displayedPoints} pontos de afeto
            </Text>
          </View>

          <View style={[styles.celebrationPill, styles.streakPill]}>
            <Ionicons name="flame" size={15} color={c.primary} />
            <Text style={styles.celebrationPillText}>
              {streakDays} {streakDays === 1 ? 'dia' : 'dias'}
            </Text>
          </View>
        </View>

        {/* Como foi? card */}
        <View style={styles.feelingCard}>
          <Text style={styles.feelingTitle}>Como foi?</Text>
          <Text style={styles.feelingSub}>
            Só você vê. Ajuda a montar o seu caminho.
          </Text>

          <View style={styles.feelingOptionsRow}>
            {FEELING_OPTIONS.map((option) => {
              const selected = lastFeeling === option;
              return (
                <Pressable
                  key={option}
                  onPress={() => handleSelectFeeling(option)}
                  style={({ pressed }) => [
                    styles.feelingChip,
                    selected && styles.feelingChipSelected,
                    pressed && styles.pressed,
                  ]}
                >
                  <Text
                    style={[
                      styles.feelingChipText,
                      selected && styles.feelingChipTextSelected,
                    ]}
                  >
                    {option}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Actions */}
        <View style={styles.actionsBlock}>
          <Pressable
            testID="voltar-para-hoje-btn"
            onPress={handleBackHome}
            style={({ pressed }) => [
              styles.primaryBtn,
              pressed && styles.pressedScale,
            ]}
          >
            <Text style={styles.primaryBtnText}>Voltar para hoje</Text>
          </Pressable>

          <Pressable
            testID="compartilhar-casinha-btn"
            onPress={handleShareCasinha}
            style={({ pressed }) => [
              styles.shareLinkBtn,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.shareLinkText}>Compartilhar minha casinha</Text>
          </Pressable>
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
    paddingHorizontal: 22,
    alignItems: 'center',
    gap: 20,
  },
  header: {
    alignItems: 'center',
    gap: 8,
  },
  eyebrow: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 13,
    color: c.primary,
  },
  title: {
    fontFamily: FONTS.serif,
    fontSize: 36,
    lineHeight: 40,
    color: c.foreground,
    textAlign: 'center',
  },
  heroWrap: {
    width: 260,
    height: 220,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  warmGlowOuter: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 999,
    backgroundColor: 'rgba(233, 158, 82, 0.22)',
  },
  warmGlowInner: {
    position: 'absolute',
    width: 156,
    height: 156,
    borderRadius: 999,
    backgroundColor: 'rgba(243, 201, 105, 0.28)',
  },
  houseWrap: {
    width: 186,
    height: 186,
    alignItems: 'center',
    justifyContent: 'center',
  },
  casinhaImage: {
    width: 180,
    height: 180,
  },
  birdWrap: {
    position: 'absolute',
    left: 16,
    bottom: 18,
  },
  birdImage: {
    width: 72,
    height: 72,
  },
  pillsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    flexWrap: 'wrap',
  },
  celebrationPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: c.card,
    borderWidth: 1,
    borderColor: c.border,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 999,
  },
  streakPill: {
    backgroundColor: c.pillWarm,
    borderColor: 'transparent',
  },
  celebrationPillText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 13,
    color: c.foreground,
  },
  feelingCard: {
    width: '100%',
    backgroundColor: c.card,
    borderRadius: 24,
    padding: 18,
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: c.border,
  },
  feelingTitle: {
    fontFamily: FONTS.sansBold,
    fontSize: 16,
    color: c.foreground,
  },
  feelingSub: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    color: c.mutedForeground,
    textAlign: 'center',
    marginBottom: 8,
  },
  feelingOptionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    width: '100%',
  },
  feelingChip: {
    minHeight: 44,
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: c.background,
    borderWidth: 1,
    borderColor: c.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  feelingChipSelected: {
    backgroundColor: c.pillWarm,
    borderColor: c.primary,
    borderWidth: 1.5,
  },
  feelingChipText: {
    fontFamily: FONTS.sansMedium,
    fontSize: 13,
    color: c.foreground,
  },
  feelingChipTextSelected: {
    fontFamily: FONTS.sansSemiBold,
    color: c.brick,
  },
  actionsBlock: {
    width: '100%',
    gap: 8,
    marginTop: 4,
  },
  primaryBtn: {
    minHeight: 54,
    borderRadius: 999,
    backgroundColor: c.brick,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  primaryBtnText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 16,
    color: c.brickForeground,
  },
  shareLinkBtn: {
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shareLinkText: {
    fontFamily: FONTS.sansMedium,
    fontSize: 14,
    color: c.brick,
    textDecorationLine: 'underline',
  },
  pressed: {
    opacity: 0.82,
  },
  pressedScale: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
});
