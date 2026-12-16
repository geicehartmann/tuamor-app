import React from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import colors, { FONTS, LETTER_COLORS, PHASE_COLORS } from '@/constants/colors';
import { JOURNEY_PHASES } from '@/data/tuamorData';
import { useTuAmor } from '@/context/TuAmorContext';

const c = colors.light;
const TOTAL_DAYS = 30;

function getDotColorForDay(dayNumber: number): string {
  if (dayNumber <= 6) return PHASE_COLORS.faisca;
  if (dayNumber <= 12) return PHASE_COLORS.chama;
  if (dayNumber <= 18) return PHASE_COLORS.fogueira;
  if (dayNumber <= 24) return PHASE_COLORS.lareira;
  return PHASE_COLORS.lar;
}

export default function JornadaScreen() {
  const insets = useSafeAreaInsets();
  const { streakDays } = useTuAmor();

  const topPad = Platform.OS === 'web' ? 67 : Math.max(insets.top, 16);
  const bottomPad = Platform.OS === 'web' ? 112 : Math.max(insets.bottom, 20) + 84;
  const filledCount = Math.min(TOTAL_DAYS, Math.max(1, streakDays));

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
          <Text style={styles.eyebrow}>Sua jornada de 30 dias</Text>
          <Text style={styles.title}>A primeira faísca já acendeu.</Text>
        </View>

        {/* 5 phases list from Lar (top) to Faísca (bottom) */}
        <View style={styles.phasesList}>
          {JOURNEY_PHASES.map((phase) => {
            const isCurrent =
              filledCount >= phase.minDay && filledCount <= phase.maxDay;
            return (
              <View
                key={phase.id}
                style={[
                  styles.phaseRow,
                  isCurrent && styles.phaseRowCurrent,
                ]}
              >
                <View
                  style={[styles.phaseDot, { backgroundColor: phase.color }]}
                />
                <View style={styles.phaseCopy}>
                  <Text style={styles.phaseName}>{phase.name}</Text>
                  <Text style={styles.phaseDays}>{phase.daysLabel}</Text>
                </View>
                {isCurrent ? (
                  <View style={styles.hereBadge}>
                    <Text style={styles.hereBadgeText}>Você está aqui</Text>
                  </View>
                ) : null}
              </View>
            );
          })}
        </View>

        {/* 30-dot grid card */}
        <View style={styles.dotsCard}>
          <View style={styles.dotsHeader}>
            <Text style={styles.dotsCount}>{filledCount} de 30 dias</Text>
            <Text style={styles.dotsSub}>Raio-X de novo no dia 30</Text>
          </View>

          <View style={styles.dotsGrid}>
            {Array.from({ length: TOTAL_DAYS }, (_, idx) => {
              const dayNum = idx + 1;
              const isFilled = dayNum <= filledCount;
              const isToday = dayNum === filledCount;
              return (
                <View key={dayNum} style={styles.dotSlot}>
                  <View
                    style={[
                      styles.dotCircle,
                      {
                        backgroundColor: isFilled
                          ? getDotColorForDay(dayNum)
                          : c.muted,
                      },
                      isToday && styles.dotCircleCurrent,
                    ]}
                  />
                </View>
              );
            })}
          </View>
        </View>

        {/* Dark Raio-X card */}
        <View style={styles.raioxCard}>
          <Text style={styles.raioxEyebrow}>Seu Raio-X do dia 1</Text>
          <Text style={styles.raioxBody}>
            Ponto mais forte:{' '}
            <Text style={styles.raioxStrong}>Memória</Text>. Onde um gesto faz
            diferença: <Text style={styles.raioxStrong}>Atenção</Text>. Por isso
            os gestos desta semana focam em escutar.
          </Text>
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
  phasesList: {
    gap: 10,
  },
  phaseRow: {
    backgroundColor: c.card,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderWidth: 1,
    borderColor: c.border,
  },
  phaseRowCurrent: {
    borderColor: c.primary,
    backgroundColor: '#FFF9F4',
  },
  phaseDot: {
    width: 28,
    height: 28,
    borderRadius: 999,
  },
  phaseCopy: {
    flex: 1,
    gap: 1,
  },
  phaseName: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 15,
    color: c.foreground,
  },
  phaseDays: {
    fontFamily: FONTS.sans,
    fontSize: 12,
    color: c.mutedForeground,
  },
  hereBadge: {
    backgroundColor: c.pillWarm,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  hereBadgeText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 12,
    color: c.brick,
  },
  dotsCard: {
    backgroundColor: c.card,
    borderRadius: 22,
    padding: 18,
    gap: 14,
    borderWidth: 1,
    borderColor: c.border,
  },
  dotsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  dotsCount: {
    fontFamily: FONTS.sansBold,
    fontSize: 15,
    color: c.foreground,
  },
  dotsSub: {
    fontFamily: FONTS.sans,
    fontSize: 12,
    color: c.mutedForeground,
  },
  dotsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 10,
  },
  dotSlot: {
    width: '10%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotCircle: {
    width: 22,
    height: 22,
    borderRadius: 999,
  },
  dotCircleCurrent: {
    borderWidth: 2,
    borderColor: c.foreground,
  },
  raioxCard: {
    backgroundColor: c.darkCard,
    borderRadius: 22,
    padding: 18,
    gap: 8,
  },
  raioxEyebrow: {
    fontFamily: FONTS.sansMedium,
    fontSize: 12,
    color: LETTER_COLORS.U,
  },
  raioxBody: {
    fontFamily: FONTS.sans,
    fontSize: 14,
    lineHeight: 21,
    color: c.darkText,
  },
  raioxStrong: {
    fontFamily: FONTS.sansBold,
    color: c.darkText,
  },
});
