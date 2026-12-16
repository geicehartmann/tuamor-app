import React from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as Haptics from 'expo-haptics';
import { Feather } from '@expo/vector-icons';
import Animated, { FadeIn } from 'react-native-reanimated';
import colors, { FONTS } from '@/constants/colors';
import { DIMENSIONS, openWhatsAppWithGesture } from '@/data/tuamorData';
import { useTuAmor } from '@/context/TuAmorContext';

const c = colors.light;

export default function GestoDoDiaScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const {
    day,
    currentLetter,
    currentGesture,
    swapGesture,
    completeCurrentGesture,
  } = useTuAmor();

  const dimension = DIMENSIONS[currentLetter];
  const topPad = Platform.OS === 'web' ? 67 : Math.max(insets.top, 16);
  const bottomPad = Platform.OS === 'web' ? 34 : Math.max(insets.bottom, 20);

  const handleBack = () => {
    Haptics.selectionAsync().catch(() => {});
    router.back();
  };

  const handleComplete = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    completeCurrentGesture();
    router.replace('/gesto-feito');
  };

  const handleWhatsApp = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    openWhatsAppWithGesture(currentGesture.title).catch(() => {});
  };

  const handleSwap = () => {
    Haptics.selectionAsync().catch(() => {});
    swapGesture(currentLetter);
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      {/* Subtle giant watermark letter in background */}
      <Text
        style={[styles.watermark, { top: topPad + 24 }]}
        pointerEvents="none"
        accessibilityElementsHidden
      >
        {currentLetter}
      </Text>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          { paddingTop: topPad + 8, paddingBottom: bottomPad + 24 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Top bar */}
        <View style={styles.topBar}>
          <Pressable
            testID="voltar-gesto-btn"
            onPress={handleBack}
            accessibilityLabel="Voltar"
            style={({ pressed }) => [
              styles.backCircle,
              pressed && styles.pressed,
            ]}
          >
            <Feather name="chevron-left" size={22} color={c.darkText} />
          </Pressable>

          <Text style={styles.topMeta}>
            Dia {day} de 7 · {currentGesture.duration}
          </Text>
        </View>

        {/* Dimension badge & description */}
        <View style={styles.dimHeader}>
          <View
            style={[
              styles.letterBadge,
              { backgroundColor: dimension.color },
            ]}
          >
            <Text style={styles.letterBadgeText}>{dimension.letter}</Text>
          </View>

          <Text style={[styles.dimTitle, { color: dimension.color }]}>
            {dimension.name}
          </Text>
          <Text style={styles.dimDesc}>{dimension.description}</Text>
        </View>

        {/* Main gesture sentence */}
        <Animated.View key={currentGesture.id} entering={FadeIn.duration(260)}>
          <Text style={styles.gestureTitle}>{currentGesture.title}</Text>
        </Animated.View>

        {/* Como fazer card */}
        <View style={styles.stepsCard}>
          <Text style={styles.stepsHeading}>Como fazer</Text>
          <View style={styles.stepsList}>
            {currentGesture.steps.map((step, index) => (
              <View key={index} style={styles.stepRow}>
                <Text style={[styles.stepNumber, { color: dimension.color }]}>
                  {index + 1}
                </Text>
                <Text style={styles.stepText}>{step}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Reassurance note */}
        <Text style={styles.reassurance}>
          Seu par não precisa saber que é um gesto do app. Você faz a sua parte.
        </Text>

        {/* Bottom action buttons */}
        <View style={styles.actionsBlock}>
          <Pressable
            testID="fiz-este-gesto-btn"
            onPress={handleComplete}
            style={({ pressed }) => [
              styles.primaryBtn,
              pressed && styles.pressedScale,
            ]}
          >
            <Text style={styles.primaryBtnText}>Fiz este gesto</Text>
          </Pressable>

          <Pressable
            testID="mandar-gesto-btn"
            onPress={handleWhatsApp}
            style={({ pressed }) => [
              styles.secondaryBtn,
              pressed && styles.pressedScale,
            ]}
          >
            <Feather name="mail" size={16} color={c.darkText} />
            <Text style={styles.secondaryBtnText}>
              Mandar esse gesto pro meu amor
            </Text>
          </Pressable>

          <Pressable
            testID="trocar-outro-gesto-btn"
            onPress={handleSwap}
            style={({ pressed }) => [
              styles.linkBtn,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.linkBtnText}>Trocar por outro gesto</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: c.darkBg,
    position: 'relative',
  },
  watermark: {
    position: 'absolute',
    right: -18,
    fontFamily: FONTS.letter,
    fontSize: 260,
    color: 'rgba(220, 120, 68, 0.11)',
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 22,
    gap: 20,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backCircle: {
    width: 44,
    height: 44,
    borderRadius: 999,
    backgroundColor: 'rgba(247, 240, 229, 0.09)',
    borderWidth: 1,
    borderColor: c.darkBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topMeta: {
    fontFamily: FONTS.sansMedium,
    fontSize: 13,
    color: c.darkMuted,
  },
  dimHeader: {
    gap: 8,
    marginTop: 4,
  },
  letterBadge: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  letterBadgeText: {
    fontFamily: FONTS.letter,
    fontSize: 26,
    color: c.darkBg,
  },
  dimTitle: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 16,
  },
  dimDesc: {
    fontFamily: FONTS.sans,
    fontSize: 14,
    lineHeight: 20,
    color: c.darkMuted,
    maxWidth: '88%',
  },
  gestureTitle: {
    fontFamily: FONTS.serif,
    fontSize: 33,
    lineHeight: 38,
    color: c.darkText,
  },
  stepsCard: {
    backgroundColor: c.darkCard,
    borderRadius: 22,
    padding: 18,
    gap: 14,
    borderWidth: 1,
    borderColor: c.darkBorder,
  },
  stepsHeading: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 15,
    color: c.darkText,
  },
  stepsList: {
    gap: 12,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  stepNumber: {
    fontFamily: FONTS.sansBold,
    fontSize: 14,
    width: 16,
    marginTop: 1,
  },
  stepText: {
    flex: 1,
    fontFamily: FONTS.sans,
    fontSize: 14,
    lineHeight: 20,
    color: c.darkText,
  },
  reassurance: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    lineHeight: 19,
    color: c.darkMuted,
  },
  actionsBlock: {
    gap: 10,
    marginTop: 6,
  },
  primaryBtn: {
    minHeight: 54,
    borderRadius: 999,
    backgroundColor: c.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  primaryBtnText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 16,
    color: c.primaryForeground,
  },
  secondaryBtn: {
    minHeight: 52,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(247, 240, 229, 0.28)',
    backgroundColor: 'rgba(247, 240, 229, 0.05)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 20,
  },
  secondaryBtnText: {
    fontFamily: FONTS.sansMedium,
    fontSize: 14,
    color: c.darkText,
  },
  linkBtn: {
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  linkBtnText: {
    fontFamily: FONTS.sansMedium,
    fontSize: 14,
    color: c.darkMuted,
    textDecorationLine: 'underline',
  },
  pressed: {
    opacity: 0.78,
  },
  pressedScale: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
});
