import React from 'react';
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
import colors, { FONTS } from '@/constants/colors';
import { BRAND_IMAGES } from '@/data/tuamorData';
import { INITIAL_DEMO_DAY, useTuAmor } from '@/context/TuAmorContext';

const c = colors.light;

export default function PerfilScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const {
    userName,
    day,
    streakDays,
    affectionPoints,
    selectedPlan,
    neighborsReady,
    earnedMonthsThisYear,
    setDemoDay,
    resetDemo,
  } = useTuAmor();

  const topPad = Platform.OS === 'web' ? 67 : Math.max(insets.top, 16);
  const bottomPad = Platform.OS === 'web' ? 112 : Math.max(insets.bottom, 20) + 84;

  const handleOpenDay8 = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    router.push('/dia-8');
  };

  const handleOpenVizinhanca = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    router.push('/vizinhanca');
  };

  const handleReset = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    resetDemo();
  };

  const handleChangeDay = (nextDay: number) => {
    Haptics.selectionAsync().catch(() => {});
    setDemoDay(nextDay);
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
          <Text style={styles.eyebrow}>Seu espaço no TuAmor</Text>
          <Text style={styles.title}>{userName}</Text>
        </View>

        {/* Mascot summary card */}
        <View style={styles.profileCard}>
          <Image
            source={BRAND_IMAGES.mascot}
            style={styles.mascot}
            resizeMode="contain"
          />
          <View style={styles.profileStats}>
            <View style={styles.statLine}>
              <Ionicons name="flame" size={16} color={c.primary} />
              <Text style={styles.statLineText}>
                {streakDays} {streakDays === 1 ? 'dia seguido' : 'dias seguidos'}
              </Text>
            </View>
            <View style={styles.statLine}>
              <Ionicons name="heart" size={16} color={c.brick} />
              <Text style={styles.statLineText}>
                {affectionPoints} pontos de afeto
              </Text>
            </View>
            <Text style={styles.planTag}>
              {selectedPlan === 'premium'
                ? 'Plano: Premium (demo)'
                : selectedPlan === 'free'
                  ? 'Plano: Gratuito (demo)'
                  : 'Semana 1 · Casinha em construção'}
            </Text>
          </View>
        </View>

        {/* Vizinhança card */}
        <Pressable
          testID="vizinhanca-perfil-card"
          onPress={handleOpenVizinhanca}
          style={({ pressed }) => [
            styles.demoActionRow,
            pressed && styles.pressed,
          ]}
        >
          <View style={styles.demoIconWrap}>
            <Feather name="home" size={18} color={c.brick} />
          </View>
          <View style={styles.demoActionCopy}>
            <Text style={styles.demoActionTitle}>
              Vizinhança: ganhe Premium
            </Text>
            <Text style={styles.demoActionSub}>
              {neighborsReady} de 3 casinhas · {earnedMonthsThisYear} de 3 meses
              este ano
            </Text>
          </View>
          <Feather name="chevron-right" size={18} color={c.mutedForeground} />
        </Pressable>

        {/* About TuAmor */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Um gesto pequeno por dia</Text>
          <Text style={styles.infoBody}>
            No TuAmor, só uma pessoa do casal usa o aplicativo. Você dedica 5
            minutos por dia e a casinha de barro do João-de-barro cresce uma
            camada por vez.
          </Text>
        </View>

        {/* Demo navigation controls */}
        <View style={styles.demoSection}>
          <Text style={styles.sectionLabel}>Atalhos da demonstração</Text>

          <Pressable
            testID="ver-dia-8-btn"
            onPress={handleOpenDay8}
            style={({ pressed }) => [
              styles.demoActionRow,
              pressed && styles.pressed,
            ]}
          >
            <View style={styles.demoIconWrap}>
              <Ionicons name="flame-outline" size={18} color={c.primary} />
            </View>
            <View style={styles.demoActionCopy}>
              <Text style={styles.demoActionTitle}>Ver dia 8</Text>
              <Text style={styles.demoActionSub}>
                Casinha pronta com a chama e escolha de plano
              </Text>
            </View>
            <Feather name="chevron-right" size={18} color={c.mutedForeground} />
          </Pressable>

          {/* Day switcher for testing all 7 casinha stages */}
          <View style={styles.dayPickerCard}>
            <Text style={styles.dayPickerLabel}>
              Ver camadas da casinha (Dia {day} de 7)
            </Text>
            <View style={styles.dayButtonsRow}>
              {[1, 2, 3, 4, 5, 6, 7].map((d) => {
                const active = d === day;
                return (
                  <Pressable
                    key={d}
                    onPress={() => handleChangeDay(d)}
                    style={({ pressed }) => [
                      styles.dayChip,
                      active && styles.dayChipActive,
                      pressed && styles.pressed,
                    ]}
                  >
                    <Text
                      style={[
                        styles.dayChipText,
                        active && styles.dayChipTextActive,
                      ]}
                    >
                      {d}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <Pressable
            testID="reiniciar-demo-btn"
            onPress={handleReset}
            style={({ pressed }) => [
              styles.resetBtn,
              pressed && styles.pressed,
            ]}
          >
            <Feather name="rotate-ccw" size={16} color={c.mutedForeground} />
            <Text style={styles.resetBtnText}>
              Reiniciar demo para o Dia {INITIAL_DEMO_DAY}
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
  header: {
    gap: 2,
  },
  eyebrow: {
    fontFamily: FONTS.sansMedium,
    fontSize: 13,
    color: c.mutedForeground,
  },
  title: {
    fontFamily: FONTS.serif,
    fontSize: 34,
    lineHeight: 38,
    color: c.foreground,
  },
  profileCard: {
    backgroundColor: c.cardWarm,
    borderRadius: 24,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderWidth: 1,
    borderColor: c.border,
  },
  mascot: {
    width: 96,
    height: 78,
  },
  profileStats: {
    flex: 1,
    gap: 6,
  },
  statLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statLineText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 14,
    color: c.foreground,
  },
  planTag: {
    fontFamily: FONTS.sans,
    fontSize: 12,
    color: c.mutedForeground,
    marginTop: 2,
  },
  infoCard: {
    backgroundColor: c.card,
    borderRadius: 22,
    padding: 18,
    gap: 6,
    borderWidth: 1,
    borderColor: c.border,
  },
  infoTitle: {
    fontFamily: FONTS.sansBold,
    fontSize: 15,
    color: c.foreground,
  },
  infoBody: {
    fontFamily: FONTS.sans,
    fontSize: 14,
    lineHeight: 20,
    color: c.mutedForeground,
  },
  demoSection: {
    gap: 10,
  },
  sectionLabel: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 13,
    color: c.mutedForeground,
  },
  demoActionRow: {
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
  demoIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: c.pillWarm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  demoActionCopy: {
    flex: 1,
    gap: 2,
  },
  demoActionTitle: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 15,
    color: c.foreground,
  },
  demoActionSub: {
    fontFamily: FONTS.sans,
    fontSize: 12,
    color: c.mutedForeground,
  },
  dayPickerCard: {
    backgroundColor: c.card,
    borderRadius: 20,
    padding: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: c.border,
  },
  dayPickerLabel: {
    fontFamily: FONTS.sansMedium,
    fontSize: 13,
    color: c.foreground,
  },
  dayButtonsRow: {
    flexDirection: 'row',
    gap: 6,
  },
  dayChip: {
    flex: 1,
    minHeight: 44,
    borderRadius: 12,
    backgroundColor: c.cardWarm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayChipActive: {
    backgroundColor: c.primary,
  },
  dayChipText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 14,
    color: c.foreground,
  },
  dayChipTextActive: {
    color: c.primaryForeground,
  },
  resetBtn: {
    minHeight: 48,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: c.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: c.card,
  },
  resetBtnText: {
    fontFamily: FONTS.sansMedium,
    fontSize: 14,
    color: c.mutedForeground,
  },
  pressed: {
    opacity: 0.85,
  },
});
