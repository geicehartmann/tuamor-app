import React, { useEffect, useRef, useState } from 'react';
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
import { StatusBar } from 'expo-status-bar';
import * as Clipboard from 'expo-clipboard';
import * as Haptics from 'expo-haptics';
import { Feather, Ionicons } from '@expo/vector-icons';
import Animated, {
  FadeIn,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import colors, { FONTS } from '@/constants/colors';
import {
  buildInviteMessage,
  CASINHA_IMAGES,
  openWhatsAppWithInvite,
} from '@/data/tuamorData';
import {
  MAX_FREE_MONTHS_PER_YEAR,
  useTuAmor,
} from '@/context/TuAmorContext';

const c = colors.light;

function NeighborHouseSlot({
  isReady,
  index,
}: {
  isReady: boolean;
  index: number;
}) {
  const scale = useSharedValue(1);
  const prevReady = useRef(isReady);

  useEffect(() => {
    if (isReady && !prevReady.current) {
      scale.value = withSequence(
        withTiming(0.8, { duration: 90 }),
        withSpring(1.12, { damping: 10, stiffness: 180 }),
        withSpring(1, { damping: 14, stiffness: 140 })
      );
    }
    prevReady.current = isReady;
  }, [isReady, scale]);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <View style={styles.houseSlot}>
      <View style={styles.houseVisualBox}>
        {isReady ? <View style={styles.houseGlow} /> : null}
        <Animated.View style={animStyle}>
          <Image
            source={isReady ? CASINHA_IMAGES[7] : CASINHA_IMAGES[1]}
            style={[
              styles.houseImage,
              !isReady && styles.houseImageEmpty,
            ]}
            resizeMode="contain"
            accessibilityLabel={
              isReady
                ? `Casinha ${index + 1} pronta`
                : `Casinha ${index + 1} vazia`
            }
          />
        </Animated.View>
      </View>
      <Text
        style={[
          styles.houseStatusLabel,
          isReady && styles.houseStatusLabelReady,
        ]}
      >
        {isReady ? 'Pronta' : 'Vazia'}
      </Text>
    </View>
  );
}

export default function VizinhancaScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const {
    neighborsReady,
    earnedMonthsThisYear,
    addSimulatedNeighbor,
    resetNeighborsAfterCelebration,
  } = useTuAmor();

  const [copied, setCopied] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const [isResettingRound, setIsResettingRound] = useState(false);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copiedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const topPad = Platform.OS === 'web' ? 67 : Math.max(insets.top, 16);
  const bottomPad = Platform.OS === 'web' ? 34 : Math.max(insets.bottom, 20);
  const reachedYearLimit = earnedMonthsThisYear >= MAX_FREE_MONTHS_PER_YEAR;

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
      if (copiedTimerRef.current) clearTimeout(copiedTimerRef.current);
    };
  }, []);

  const handleBack = () => {
    Haptics.selectionAsync().catch(() => {});
    router.back();
  };

  const handleInviteWhatsApp = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    openWhatsAppWithInvite().catch(() => {});
  };

  const handleCopyInvite = async () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    const text = buildInviteMessage();
    try {
      if (Platform.OS === 'web' && typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(text);
      } else {
        await Clipboard.setStringAsync(text);
      }
    } catch {
      // Clipboard fallback ignored
    }
    setCopied(true);
    if (copiedTimerRef.current) clearTimeout(copiedTimerRef.current);
    copiedTimerRef.current = setTimeout(() => setCopied(false), 2500);
  };

  const handleSimulateNeighbor = () => {
    if (reachedYearLimit || isResettingRound) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});

    const result = addSimulatedNeighbor();
    if (result.completedRound) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      setCelebrating(true);
      if (!result.reachedLimit) {
        setIsResettingRound(true);
        if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
        resetTimerRef.current = setTimeout(() => {
          resetNeighborsAfterCelebration();
          setIsResettingRound(false);
        }, 1200);
      }
    } else {
      setCelebrating(false);
    }
  };

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          { paddingTop: topPad + 8, paddingBottom: bottomPad + 28 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Top bar */}
        <View style={styles.topBar}>
          <Pressable
            testID="voltar-vizinhanca-btn"
            onPress={handleBack}
            accessibilityLabel="Voltar"
            style={({ pressed }) => [
              styles.backCircle,
              pressed && styles.pressed,
            ]}
          >
            <Feather name="chevron-left" size={22} color={c.foreground} />
          </Pressable>
        </View>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.eyebrow}>Indique o TuAmor</Text>
          <Text style={styles.title}>Sua vizinhança</Text>
          <Text style={styles.description}>
            A cada 3 pessoas que começarem a usar o TuAmor pelo seu convite, você
            ganha 1 mês de Premium. Até 3 meses por ano.
          </Text>
        </View>

        {/* 3 casinhas card */}
        <View style={styles.housesCard}>
          <View style={styles.housesHeader}>
            <Text style={styles.housesTitle}>Casinhas desta rodada</Text>
            <View style={styles.countPill}>
              <Text style={styles.countPillText}>{neighborsReady} de 3</Text>
            </View>
          </View>

          <View style={styles.housesRow}>
            {[0, 1, 2].map((index) => (
              <NeighborHouseSlot
                key={index}
                index={index}
                isReady={index < neighborsReady}
              />
            ))}
          </View>
        </View>

        {/* Celebration or annual limit message */}
        {reachedYearLimit ? (
          <Animated.View
            entering={FadeIn.duration(280)}
            style={styles.limitBanner}
          >
            <Ionicons name="heart" size={18} color={c.brick} />
            <Text style={styles.limitBannerText}>
              Você chegou ao limite de 3 meses grátis este ano. Obrigado por
              espalhar o cuidado!
            </Text>
          </Animated.View>
        ) : celebrating ? (
          <Animated.View
            entering={FadeIn.duration(280)}
            style={styles.celebrationBanner}
          >
            <Ionicons name="flame" size={18} color={c.primary} />
            <Text style={styles.celebrationBannerText}>
              Vizinhança completa! Você ganhou 1 mês de Premium.
            </Text>
          </Animated.View>
        ) : null}

        {/* Annual counter card */}
        <View style={styles.counterCard}>
          <View style={styles.counterRow}>
            <Text style={styles.counterLabel}>
              Meses ganhos este ano: {earnedMonthsThisYear} de 3
            </Text>
            <View style={styles.monthDotsRow}>
              {[0, 1, 2].map((i) => (
                <View
                  key={i}
                  style={[
                    styles.monthDot,
                    i < earnedMonthsThisYear && styles.monthDotFilled,
                  ]}
                />
              ))}
            </View>
          </View>

          <Text style={styles.finePrint}>
            A indicação conta quando seu amigo faz o primeiro gesto no app. Quem
            você convidar ganha 14 dias de Premium grátis.
          </Text>
        </View>

        {/* Action buttons */}
        <View style={styles.actionsBlock}>
          <Pressable
            testID="convidar-whatsapp-btn"
            onPress={handleInviteWhatsApp}
            style={({ pressed }) => [
              styles.primaryBtn,
              pressed && styles.pressedScale,
            ]}
          >
            <Feather name="send" size={17} color={c.primaryForeground} />
            <Text style={styles.primaryBtnText}>Convidar pelo WhatsApp</Text>
          </Pressable>

          <Pressable
            testID="copiar-convite-btn"
            onPress={handleCopyInvite}
            style={({ pressed }) => [
              styles.secondaryBtn,
              pressed && styles.pressedScale,
            ]}
          >
            <Feather
              name={copied ? 'check' : 'copy'}
              size={17}
              color={copied ? c.primary : c.foreground}
            />
            <Text
              style={[
                styles.secondaryBtnText,
                copied && styles.secondaryBtnTextCopied,
              ]}
            >
              {copied ? 'Convite copiado' : 'Copiar meu convite'}
            </Text>
          </Pressable>

          {/* Discreet demo button */}
          <Pressable
            testID="simular-amigo-btn"
            onPress={handleSimulateNeighbor}
            disabled={reachedYearLimit || isResettingRound}
            style={({ pressed }) => [
              styles.simulateBtn,
              (reachedYearLimit || isResettingRound) && styles.simulateBtnDisabled,
              pressed && styles.pressed,
            ]}
          >
            <Feather
              name="user-plus"
              size={15}
              color={c.mutedForeground}
            />
            <Text style={styles.simulateBtnText}>
              {reachedYearLimit
                ? 'Limite anual atingido nesta demo'
                : 'Simular amigo entrando'}
            </Text>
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
    paddingHorizontal: 20,
    gap: 18,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backCircle: {
    width: 44,
    height: 44,
    borderRadius: 999,
    backgroundColor: c.card,
    borderWidth: 1,
    borderColor: c.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    gap: 6,
  },
  eyebrow: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 13,
    color: c.primary,
  },
  title: {
    fontFamily: FONTS.serif,
    fontSize: 34,
    lineHeight: 38,
    color: c.foreground,
  },
  description: {
    fontFamily: FONTS.sans,
    fontSize: 15,
    lineHeight: 22,
    color: c.mutedForeground,
    marginTop: 2,
  },
  housesCard: {
    backgroundColor: c.cardWarm,
    borderRadius: 24,
    padding: 18,
    gap: 16,
    borderWidth: 1,
    borderColor: c.border,
  },
  housesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  housesTitle: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 14,
    color: c.foreground,
  },
  countPill: {
    backgroundColor: c.card,
    borderWidth: 1,
    borderColor: c.border,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
  },
  countPillText: {
    fontFamily: FONTS.sansBold,
    fontSize: 13,
    color: c.brick,
  },
  housesRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 10,
  },
  houseSlot: {
    flex: 1,
    alignItems: 'center',
    gap: 8,
  },
  houseVisualBox: {
    width: 92,
    height: 92,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  houseGlow: {
    position: 'absolute',
    width: 82,
    height: 82,
    borderRadius: 999,
    backgroundColor: c.glowWarm,
  },
  houseImage: {
    width: 86,
    height: 86,
  },
  houseImageEmpty: {
    opacity: 0.72,
  },
  houseStatusLabel: {
    fontFamily: FONTS.sansMedium,
    fontSize: 12,
    color: c.mutedForeground,
  },
  houseStatusLabelReady: {
    fontFamily: FONTS.sansSemiBold,
    color: c.brick,
  },
  celebrationBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: c.pillWarm,
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: c.primary,
  },
  celebrationBannerText: {
    flex: 1,
    fontFamily: FONTS.sansSemiBold,
    fontSize: 14,
    lineHeight: 20,
    color: c.foreground,
  },
  limitBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: c.card,
    borderRadius: 18,
    padding: 14,
    borderWidth: 1.5,
    borderColor: c.brick,
  },
  limitBannerText: {
    flex: 1,
    fontFamily: FONTS.sansSemiBold,
    fontSize: 14,
    lineHeight: 20,
    color: c.foreground,
  },
  counterCard: {
    backgroundColor: c.card,
    borderRadius: 22,
    padding: 18,
    gap: 10,
    borderWidth: 1,
    borderColor: c.border,
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  counterLabel: {
    fontFamily: FONTS.sansBold,
    fontSize: 15,
    color: c.foreground,
  },
  monthDotsRow: {
    flexDirection: 'row',
    gap: 6,
  },
  monthDot: {
    width: 12,
    height: 12,
    borderRadius: 999,
    backgroundColor: c.muted,
  },
  monthDotFilled: {
    backgroundColor: c.primary,
  },
  finePrint: {
    fontFamily: FONTS.sans,
    fontSize: 12,
    lineHeight: 18,
    color: c.mutedForeground,
  },
  actionsBlock: {
    gap: 10,
    marginTop: 2,
  },
  primaryBtn: {
    minHeight: 54,
    borderRadius: 999,
    backgroundColor: c.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingHorizontal: 22,
  },
  primaryBtnText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 15,
    color: c.primaryForeground,
  },
  secondaryBtn: {
    minHeight: 52,
    borderRadius: 999,
    backgroundColor: c.card,
    borderWidth: 1,
    borderColor: c.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingHorizontal: 22,
  },
  secondaryBtnText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 15,
    color: c.foreground,
  },
  secondaryBtnTextCopied: {
    color: c.primary,
  },
  simulateBtn: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    marginTop: 2,
  },
  simulateBtnDisabled: {
    opacity: 0.48,
  },
  simulateBtnText: {
    fontFamily: FONTS.sansMedium,
    fontSize: 13,
    color: c.mutedForeground,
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
