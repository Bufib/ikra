// app/(tabs)/index.tsx
import React, { useMemo, useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  View,
  Platform,
  useColorScheme,
  Text,
} from "react-native";

import { ThemedText } from "@/components/themedText";
import { ThemedView } from "@/components/themedView";
import { Colors, LevelAccents } from "@/constants/theme";
import { learningRoadmap } from "@/data/arabicCurriculumTopics";
import { RoadmapListItem } from "@/constants/types";
import { toStableGroupId } from "../helper/stableGroupId";
import { StatusBar } from "expo-status-bar";

// ─── Constants ──────────────────────────────────────────────
const PATH_COLUMN_WIDTH = 52;
const MILESTONE_SIZE = 40;
const WAYPOINT_SIZE = 12;
const WAYPOINT_RING_SIZE = 24;

// ─── Flag icon (destination marker) ─────────────────────────
function FlagMarker({ color }: { color: string }) {
  return (
    <View style={flagStyles.container}>
      <View style={[flagStyles.pole, { backgroundColor: color }]} />
      <View style={[flagStyles.flag, { backgroundColor: color }]} />
    </View>
  );
}

const flagStyles = StyleSheet.create({
  container: {
    width: 16,
    height: 18,
    position: "relative",
  },
  pole: {
    position: "absolute",
    left: 0,
    top: 0,
    width: 2,
    height: 18,
    borderRadius: 1,
  },
  flag: {
    position: "absolute",
    left: 2,
    top: 0,
    width: 12,
    height: 10,
    borderTopRightRadius: 2,
    borderBottomRightRadius: 2,
  },
});

export default function Index() {
  const colorScheme = useColorScheme() || "light";
  const isDark = colorScheme === "dark";

  const roadmapTitle = learningRoadmap.pfad ?? "Arabisch Lernplan";

  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>(
    () => {
      const initialState: Record<string, boolean> = {};
      learningRoadmap.niveaus.slice(0, 1).forEach((level) => {
        initialState[toStableGroupId(level.niveau)] = true;
      });
      return initialState;
    },
  );

  const listItems: (RoadmapListItem & { groupIndex: number })[] =
    useMemo(() => {
      const items: (RoadmapListItem & { groupIndex: number })[] = [];
      let groupIndex = 0;

      for (const level of learningRoadmap.niveaus) {
        const groupId = toStableGroupId(level.niveau);
        const groupTitle = `${level.niveau} · ${level.titel}`;
        items.push({ type: "groupHeader", groupId, groupTitle, groupIndex });

        level.themengebiete.forEach((topicTitle, topicIndex) => {
          items.push({
            type: "topic",
            groupId,
            groupTitle,
            topicId: `${groupId}:${topicIndex}`,
            topicTitle,
            groupIndex,
          });
        });
        groupIndex++;
      }

      for (const optionalPath of learningRoadmap.optionale_pfade ?? []) {
        const groupId = toStableGroupId(`Optional:${optionalPath.name}`);
        const groupTitle = `Optional · ${optionalPath.name}`;
        items.push({ type: "groupHeader", groupId, groupTitle, groupIndex });

        optionalPath.themengebiete.forEach((topicTitle, topicIndex) => {
          items.push({
            type: "topic",
            groupId,
            groupTitle,
            topicId: `${groupId}:${topicIndex}`,
            topicTitle,
            groupIndex,
          });
        });
        groupIndex++;
      }

      return items;
    }, []);

  const topicCountsByGroup = useMemo(() => {
    const counts: Record<string, number> = {};
    listItems.forEach((item) => {
      if (item.type === "topic") {
        counts[item.groupId] = (counts[item.groupId] ?? 0) + 1;
      }
    });
    return counts;
  }, [listItems]);

  const totalTopicCount = useMemo(
    () => listItems.filter((item) => item.type === "topic").length,
    [listItems],
  );

  function toggleGroup(groupId: string) {
    setExpandedGroups((previous) => ({
      ...previous,
      [groupId]: !(previous[groupId] ?? true),
    }));
  }

  function handleTopicPress(topicId: string) {
    console.log("Selected topicId:", topicId);
  }

  function getAccentForLevel(index: number) {
    return LevelAccents[index % LevelAccents.length];
  }

  function getTopicNumber(
    item: RoadmapListItem & { groupIndex: number },
  ): number {
    if (item.type !== "topic") return 0;
    const segments = item.topicId.split(":");
    return parseInt(segments[segments.length - 1], 10) + 1;
  }

  function isLastVisibleTopicInGroup(currentIndex: number): boolean {
    const nextItem = listItems[currentIndex + 1];
    if (!nextItem) return true;
    if (nextItem.type === "groupHeader") return true;
    return false;
  }

  return (
    <ThemedView style={[styles.screen]}>
      <StatusBar style="light" />
      {/* ── Header ────────────────────────────────────── */}
      <View
        style={[
          styles.header,
          { backgroundColor: Colors[colorScheme].headerBackground },
        ]}
      >
        <View
          style={[
            styles.headerDecorCircle,
            { backgroundColor: Colors[colorScheme].headerDecoration },
          ]}
        />

        <View style={styles.headerContent}>
          {/* Route badge */}
          <View
            style={[
              styles.routeBadge,
              { backgroundColor: Colors[colorScheme].statPillBackground },
            ]}
          >
            <FlagMarker color={Colors[colorScheme].flagAccent} />
            <Text
              style={[
                styles.routeBadgeText,
                { color: Colors[colorScheme].headerSubtext },
              ]}
            >
              Lernpfad
            </Text>
          </View>

          <Text
            style={[
              styles.headerTitle,
              { color: Colors[colorScheme].headerText },
            ]}
          >
            {roadmapTitle}
          </Text>

          <Text
            style={[
              styles.headerSubtitle,
              { color: Colors[colorScheme].headerSubtext },
            ]}
          >
            Deine Lernreise — Schritt für Schritt zum Ziel
          </Text>

          {/* Stats row */}
          <View style={styles.statsRow}>
            <View
              style={[
                styles.statItem,
                { borderColor: Colors[colorScheme].statPillBorder },
              ]}
            >
              <Text
                style={[
                  styles.statValue,
                  { color: Colors[colorScheme].headerText },
                ]}
              >
                {learningRoadmap.niveaus.length}
              </Text>
              <Text
                style={[
                  styles.statCaption,
                  { color: Colors[colorScheme].headerSubtext },
                ]}
              >
                Meilensteine
              </Text>
            </View>

            <View
              style={[
                styles.statSeparator,
                { backgroundColor: Colors[colorScheme].statPillBorder },
              ]}
            />

            <View
              style={[
                styles.statItem,
                { borderColor: Colors[colorScheme].statPillBorder },
              ]}
            >
              <ThemedText
                style={[
                  styles.statValue,
                  { color: Colors[colorScheme].headerText },
                ]}
              >
                {totalTopicCount}
              </ThemedText>
              <ThemedText
                style={[
                  styles.statCaption,
                  { color: Colors[colorScheme].headerSubtext },
                ]}
              >
                Wegpunkte
              </ThemedText>
            </View>
          </View>
        </View>
      </View>

      {/* ── Roadmap List ──────────────────────────────── */}
      <FlatList
        data={listItems}
        keyExtractor={(item) =>
          item.type === "groupHeader"
            ? `group:${item.groupId}`
            : `topic:${(item as any).topicId}`
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => {
          const levelAccent = getAccentForLevel(item.groupIndex);
          const accentColor = isDark ? levelAccent.darkText : levelAccent.text;
          const accentBackground = isDark ? levelAccent.darkBg : levelAccent.bg;

          // ── Milestone (Group Header) ──────────
          if (item.type === "groupHeader") {
            const isExpanded = expandedGroups[item.groupId] ?? true;
            const topicCount = topicCountsByGroup[item.groupId] ?? 0;
            const levelLabel = item.groupTitle.split(" · ")[0];
            const levelTitle = item.groupTitle
              .split(" · ")
              .slice(1)
              .join(" · ");

            return (
              <Pressable
                onPress={() => toggleGroup(item.groupId)}
                style={({ pressed }) => [
                  styles.milestoneRow,
                  { opacity: pressed ? 0.85 : 1 },
                ]}
              >
                {/* Path column: milestone circle */}
                <View style={styles.pathColumn}>
                  {/* Line above */}
                  {index > 0 && (
                    <View
                      style={[
                        styles.pathLineSegment,
                        { backgroundColor: Colors[colorScheme].pathLine },
                      ]}
                    />
                  )}

                  {/* Milestone circle */}
                  <View
                    style={[
                      styles.milestoneCircle,
                      {
                        backgroundColor:
                          Colors[colorScheme].milestoneBackground,
                        borderColor: accentColor,
                      },
                    ]}
                  >
                    <ThemedText
                      style={[styles.milestoneNumber, { color: accentColor }]}
                    >
                      {item.groupIndex + 1}
                    </ThemedText>
                  </View>

                  {/* Line below */}
                  <View
                    style={[
                      styles.pathLineSegment,
                      {
                        backgroundColor: isExpanded
                          ? Colors[colorScheme].pathLine
                          : Colors[colorScheme].pathLineDashed,
                      },
                    ]}
                  />
                </View>

                {/* Milestone content card */}
                <View
                  style={[
                    styles.milestoneCard,
                    {
                      backgroundColor: Colors[colorScheme].surface,
                      borderColor: Colors[colorScheme].border,
                      ...(Platform.OS === "ios"
                        ? {
                            shadowColor: Colors[colorScheme].cardShadow,
                            shadowOffset: { width: 0, height: 4 },
                            shadowOpacity: 1,
                            shadowRadius: 14,
                          }
                        : { elevation: 3 }),
                    },
                  ]}
                >
                  {/* Top row: badge + count + chevron */}
                  <View style={styles.milestoneTopRow}>
                    <View
                      style={[
                        styles.levelPill,
                        { backgroundColor: accentBackground },
                      ]}
                    >
                      <ThemedText
                        style={[styles.levelPillText, { color: accentColor }]}
                      >
                        {levelLabel}
                      </ThemedText>
                    </View>

                    <View style={styles.milestoneRightRow}>
                      <View
                        style={[
                          styles.topicCountChip,
                          {
                            backgroundColor:
                              Colors[colorScheme].badgeBackground,
                          },
                        ]}
                      >
                        <ThemedText
                          style={[
                            styles.topicCountChipText,
                            { color: Colors[colorScheme].badgeText },
                          ]}
                        >
                          {topicCount} Themen
                        </ThemedText>
                      </View>

                      <ThemedText
                        style={[
                          styles.expandChevron,
                          { color: Colors[colorScheme].chevron },
                        ]}
                      >
                        {isExpanded ? "▲" : "▼"}
                      </ThemedText>
                    </View>
                  </View>

                  {/* Title */}
                  <ThemedText
                    style={[
                      styles.milestoneTitle,
                      { color: Colors[colorScheme].textPrimary },
                    ]}
                  >
                    {levelTitle}
                  </ThemedText>
                </View>
              </Pressable>
            );
          }

          // ── Waypoint (Topic) ──────────────────
          const isGroupExpanded = expandedGroups[item.groupId] ?? true;
          if (!isGroupExpanded) return null;

          const topicNumber = getTopicNumber(item);
          const isLastInGroup = isLastVisibleTopicInGroup(index);

          return (
            <Pressable
              onPress={() => handleTopicPress(item.topicId)}
              style={({ pressed }) => [
                styles.waypointRow,
                { opacity: pressed ? 0.75 : 1 },
              ]}
            >
              {/* Path column: waypoint dot */}
              <View style={styles.pathColumn}>
                <View
                  style={[
                    styles.pathLineSegment,
                    { backgroundColor: Colors[colorScheme].pathLine },
                  ]}
                />

                {/* Outer ring */}
                <View
                  style={[
                    styles.waypointRing,
                    { backgroundColor: Colors[colorScheme].waypointRing },
                  ]}
                >
                  <View
                    style={[
                      styles.waypointDot,
                      {
                        backgroundColor: Colors[colorScheme].waypointFill,
                        borderColor: Colors[colorScheme].waypointBorder,
                      },
                    ]}
                  />
                </View>

                {/* Line below (hidden for last in group) */}
                {!isLastInGroup ? (
                  <View
                    style={[
                      styles.pathLineSegment,
                      { backgroundColor: Colors[colorScheme].pathLine },
                    ]}
                  />
                ) : (
                  <View style={styles.pathLineSegment} />
                )}
              </View>

              {/* Waypoint card */}
              <View
                style={[
                  styles.waypointCard,
                  {
                    backgroundColor: Colors[colorScheme].surface,
                    borderColor: Colors[colorScheme].border,
                    ...(Platform.OS === "ios"
                      ? {
                          shadowColor: Colors[colorScheme].cardShadow,
                          shadowOffset: { width: 0, height: 1 },
                          shadowOpacity: 1,
                          shadowRadius: 4,
                        }
                      : { elevation: 1 }),
                  },
                ]}
              >
                {/* Step number */}
                <View
                  style={[
                    styles.stepNumberBadge,
                    { backgroundColor: accentBackground },
                  ]}
                >
                  <ThemedText
                    style={[styles.stepNumberText, { color: accentColor }]}
                  >
                    {String(topicNumber).padStart(2, "0")}
                  </ThemedText>
                </View>

                {/* Title */}
                <ThemedText
                  style={[
                    styles.waypointTitle,
                    { color: Colors[colorScheme].textPrimary },
                  ]}
                  numberOfLines={2}
                >
                  {item.topicTitle}
                </ThemedText>

                {/* Arrow */}
                <View
                  style={[
                    styles.arrowCircle,
                    { backgroundColor: Colors[colorScheme].accentSoft },
                  ]}
                >
                  <ThemedText
                    style={[
                      styles.arrowText,
                      { color: Colors[colorScheme].accentText },
                    ]}
                  >
                    →
                  </ThemedText>
                </View>
              </View>
            </Pressable>
          );
        }}
      />
    </ThemedView>
  );
}

// ─── Helpers ──────────────────────────────────────────────────

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },

  /* ── Header ─────────────────────────────────── */
  header: {
    paddingTop: Platform.select({ ios: 58, android: 46, default: 30 }),
    paddingBottom: 28,
    overflow: "hidden",
  },
  headerDecorCircle: {
    position: "absolute",
    top: -60,
    right: -50,
    width: 200,
    height: 200,
    borderRadius: 100,
  },
  headerContent: {
    paddingHorizontal: 24,
  },
  routeBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 16,
  },
  routeBadgeText: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 2,
    textTransform: "uppercase",
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: -0.5,
    marginBottom: 6,
  },
  headerSubtitle: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 22,
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
  },
  statItem: {
    alignItems: "center",
    paddingHorizontal: 18,
  },
  statSeparator: {
    width: 1,
    height: 30,
  },
  statValue: {
    fontSize: 24,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  statCaption: {
    fontSize: 11,
    fontWeight: "500",
    letterSpacing: 0.3,
    marginTop: 1,
  },

  /* ── List ────────────────────────────────────── */
  listContent: {
    paddingTop: 20,
    paddingBottom: 60,
    paddingRight: 16,
  },

  /* ── Path Column (shared by milestone + waypoint) */
  pathColumn: {
    width: PATH_COLUMN_WIDTH,
    alignItems: "center",
  },
  pathLineSegment: {
    width: 2,
    flex: 1,
    borderRadius: 1,
  },

  /* ── Milestone (Group Header) ────────────────── */
  milestoneRow: {
    flexDirection: "row",
    alignItems: "stretch",
    minHeight: 90,
    marginTop: 8,
  },
  milestoneCircle: {
    width: MILESTONE_SIZE,
    height: MILESTONE_SIZE,
    borderRadius: MILESTONE_SIZE / 2,
    borderWidth: 2.5,
    alignItems: "center",
    justifyContent: "center",
  },
  milestoneNumber: {
    fontSize: 15,
    fontWeight: "800",
  },
  milestoneCard: {
    flex: 1,
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 16,
    gap: 8,
    marginVertical: 4,
  },
  milestoneTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  levelPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  levelPillText: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.4,
  },
  milestoneRightRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  topicCountChip: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  topicCountChipText: {
    fontSize: 11,
    fontWeight: "600",
  },
  expandChevron: {
    fontSize: 9,
  },
  milestoneTitle: {
    fontSize: 17,
    fontWeight: "600",
    lineHeight: 24,
    letterSpacing: -0.2,
  },

  /* ── Waypoint (Topic) ────────────────────────── */
  waypointRow: {
    flexDirection: "row",
    alignItems: "stretch",
    minHeight: 56,
  },
  waypointRing: {
    width: WAYPOINT_RING_SIZE,
    height: WAYPOINT_RING_SIZE,
    borderRadius: WAYPOINT_RING_SIZE / 2,
    alignItems: "center",
    justifyContent: "center",
  },
  waypointDot: {
    width: WAYPOINT_SIZE,
    height: WAYPOINT_SIZE,
    borderRadius: WAYPOINT_SIZE / 2,
    borderWidth: 2,
  },
  waypointCard: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 13,
    borderWidth: StyleSheet.hairlineWidth,
    paddingVertical: 12,
    paddingHorizontal: 14,
    gap: 12,
    marginVertical: 3,
  },
  stepNumberBadge: {
    width: 34,
    height: 34,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  stepNumberText: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  waypointTitle: {
    flex: 1,
    fontSize: 14,
    fontWeight: "500",
    lineHeight: 20,
    letterSpacing: -0.1,
  },
  arrowCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  arrowText: {
    fontSize: 16,
    fontWeight: "500",
  },
});
