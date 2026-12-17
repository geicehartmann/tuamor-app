import React, { useEffect, useState } from 'react';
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
import * as Haptics from 'expo-haptics';
import { Feather } from '@expo/vector-icons';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import colors, { FONTS, LETTER_COLORS } from '@/constants/colors';
import { CASINHA_IMAGES } from '@/data/tuamorData';
import { useTuAmor } from '@/context/TuAmorContext';

const c = colors.light;

const PREMIUM_BENEFITS = [
  'Um gesto novo todo dia',
  'A casinha continua crescendo até virar Lar',
  'Raio-X do casal todo mês',
  'Só uma pessoa assina',
];

export default function Dia8Screen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { setSelectedPlan } = useTuAmor();
  const [demoChoiceMessage, setDemoChoiceMessage] = useState<string | null>(
    null
  );

  const topPad = Platform.OS === 'web' ? 67 : Math.max(insets.top, 16);
  const bottomPad = Platform.OS === 'web' ? 34 : Math.max(insets.bottom, 20);

  const glowPulse = useSharedValue(0.92);

  useEffect(() => {
    glowPulse.value = withRepeat(
      withSequence(
        withTiming(1.08, { duration: 1900, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.92, { duration: 1900, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );
  }, []);

  const glowStyle = useAnimatedStyle(() => ({
    transform: [{ scale: glowPulse.value }],
  }));

  const handleClose = () => {
    Haptics.selectionAsync().catch(() => {});
    router.back();
  };

  const handleChoosePremium = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    setSelectedPlan('premium');
    setDemoChoiceMessage(
      'Modo demonstração: nenhum pagamento foi cobrado. No app completo, sua semana 2 seguiria com 1 gesto novo por dia.'
    );
  };

  const handleChooseFree = () => {
    Haptics.selectionAsync().catch(() => {});
    setSelectedPlan('free');
    router.back();
  };

  const handleOpenVizinhanca = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    router.push('/vizinhanca');
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          { paddingTop: topPad + 8, paddingBottom: bottomPad + 24 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Discreet close button */}
        <View style={styles.topRow}>
          <View style={styles.spacer} />
          <Pressable
            testID="fechar-dia-8-btn"
            onPress={handleClose}
            accessibilityLabel="Fechar"
            style={({ pressed }) => [
              styles.closeBtn,
              pressed && styles.pressed,
            ]}
          >
            <Feather name="x" size={20} color={c.darkText} />
          </Pressable>
        </View>

        {/* Casinha dia 7 with glowing flame */}
        <View style={styles.heroWrap}>
          <Animated.View style={[styles.flameGlow, glowStyle]} />
          <Image
            source={CASINHA_IMAGES[7]}
            style={styles.casinha7}
            resizeMode="contain"
          />
        </View>

        {/* Title & subtitle */}
        <View style={styles.headerBlock}>
          <Text style={styles.eyebrow}>7 dias seguidos</Text>
          <Text style={styles.title}>Sua primeira casinha está pronta.</Text>
          <Text style={styles.subtitle}>
            Agora começa a semana 2. Como você quer seguir?
          </Text>
        </View>

        {/* Premium Card */}
        <View style={styles.premiumCard}>
          <View style={styles.premiumTopRow}>
            <Text style={styles.premiumLabel}>Premium</Text>
            <View style={styles.priceRow}>
              <Text style={styles.priceValue}>R$ 9,90</Text>
              <Text style={styles.priceUnit}>/mês</Text>
            </View>
          </View>

          <View style={styles.benefitsList}>
            {PREMIUM_BENEFITS.map((benefit) => (
              <View key={benefit} style={styles.benefitRow}>
                <Feather name="check" size={16} color={c.primary} />
                <Text style={styles.benefitText}>{benefit}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Gratuito Card */}
        <View style={styles.freeCard}>
          <Text style={styles.freeTitle}>Gratuito</Text>
          <Text style={styles.freeDesc}>
            Um gesto a cada 3 dias. A casinha cresce devagar.
          </Text>
        </View>

        {/* Demo feedback banner if tapped Premium */}
        {demoChoiceMessage ? (
          <View style={styles.demoNotice}>
            <Text style={styles.demoNoticeText}>{demoChoiceMessage}</Text>
          </View>
        ) : null}

        {/* Actions */}
        <View style={styles.actionsBlock}>
          <Pressable
            testID="seguir-premium-btn"
            onPress={handleChoosePremium}
            style={({ pressed }) => [
              styles.primaryBtn,
              pressed && styles.pressedScale,
            ]}
          >
            <Text style={styles.primaryBtnText}>Seguir com o Premium</Text>
          </Pressable>

          <Pressable
            testID="continuar-gratuito-btn"
            onPress={handleChooseFree}
            style={({ pressed }) => [
              styles.freeLinkBtn,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.freeLinkText}>Continuar no gratuito</Text>
          </Pressable>

          <Pressable
            testID="dia-8-vizinhanca-link"
            onPress={handleOpenVizinhanca}
            style={({ pressed }) => [
              styles.freeLinkBtn,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.inviteLinkText}>
              Ou chame 3 pessoas e ganhe 1 mês de Premium
            </Text>
          </Pressable>

          <Text style={styles.footerNote}>
            Pix ou cartão. Cancele quando quiser.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: c.darkBg,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 22,
    alignItems: 'center',
    gap: 16,
  },
  topRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  spacer: {
    width: 44,
  },
  closeBtn: {
    width: 44,
    height: 44,
    borderRadius: 999,
    backgroundColor: 'rgba(247, 240, 229, 0.08)',
    borderWidth: 1,
    borderColor: c.darkBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroWrap: {
    width: 190,
    height: 164,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginTop: -8,
  },
  flameGlow: {
    position: 'absolute',
    width: 170,
    height: 170,
    borderRadius: 999,
    backgroundColor: c.glowFlame,
  },
  casinha7: {
    width: 156,
    height: 156,
  },
  headerBlock: {
    alignItems: 'center',
    gap: 8,
  },
  eyebrow: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 13,
    color: LETTER_COLORS.U,
  },
  title: {
    fontFamily: FONTS.serif,
    fontSize: 33,
    lineHeight: 37,
    color: c.darkText,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: FONTS.sans,
    fontSize: 14,
    lineHeight: 20,
    color: c.darkMuted,
    textAlign: 'center',
  },
  premiumCard: {
    width: '100%',
    backgroundColor: c.card,
    borderRadius: 24,
    padding: 20,
    gap: 14,
  },
  premiumTopRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  premiumLabel: {
    fontFamily: FONTS.sansBold,
    fontSize: 18,
    color: c.foreground,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 2,
  },
  priceValue: {
    fontFamily: FONTS.sansBold,
    fontSize: 22,
    color: c.brick,
  },
  priceUnit: {
    fontFamily: FONTS.sansMedium,
    fontSize: 13,
    color: c.brick,
  },
  benefitsList: {
    gap: 10,
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  benefitText: {
    flex: 1,
    fontFamily: FONTS.sans,
    fontSize: 14,
    lineHeight: 19,
    color: c.foreground,
  },
  freeCard: {
    width: '100%',
    backgroundColor: c.darkCard,
    borderRadius: 20,
    padding: 18,
    gap: 4,
    borderWidth: 1,
    borderColor: c.darkBorder,
  },
  freeTitle: {
    fontFamily: FONTS.sansBold,
    fontSize: 15,
    color: c.darkText,
  },
  freeDesc: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    lineHeight: 19,
    color: c.darkMuted,
  },
  demoNotice: {
    width: '100%',
    backgroundColor: 'rgba(233, 158, 82, 0.16)',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: 'rgba(233, 158, 82, 0.35)',
  },
  demoNoticeText: {
    fontFamily: FONTS.sansMedium,
    fontSize: 13,
    lineHeight: 18,
    color: c.darkText,
    textAlign: 'center',
  },
  actionsBlock: {
    width: '100%',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  primaryBtn: {
    width: '100%',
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
  freeLinkBtn: {
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  freeLinkText: {
    fontFamily: FONTS.sansMedium,
    fontSize: 14,
    color: c.darkText,
    textDecorationLine: 'underline',
  },
  inviteLinkText: {
    fontFamily: FONTS.sansMedium,
    fontSize: 13,
    color: LETTER_COLORS.U,
    textDecorationLine: 'underline',
    textAlign: 'center',
  },
  footerNote: {
    fontFamily: FONTS.sans,
    fontSize: 12,
    color: c.darkMuted,
    marginTop: 2,
  },
  pressed: {
    opacity: 0.8,
  },
  pressedScale: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
});
