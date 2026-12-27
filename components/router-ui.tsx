import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export const colors = {
  bg: "#07111F",
  card: "#0D1B2A",
  card2: "#102338",
  border: "#1B354B",
  text: "#E6F1FA",
  muted: "#8DA5B9",
  cyan: "#22D3EE",
  green: "#10B981",
  orange: "#F59E0B",
  red: "#F87171",
};

export function Icon({ name, size = 22, color = colors.text }: { name: React.ComponentProps<typeof MaterialIcons>["name"]; size?: number; color?: string }) {
  return <MaterialIcons name={name} size={size} color={color} />;
}

export function Header({ eyebrow, title, right }: { eyebrow: string; title: string; right?: ReactNode }) {
  return (
    <View style={styles.header}>
      <View style={{ flex: 1 }}>
        <Text style={styles.eyebrow}>{eyebrow}</Text>
        <Text style={styles.title}>{title}</Text>
      </View>
      {right}
    </View>
  );
}

export function Card({ children, style }: { children: ReactNode; style?: object }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function SectionTitle({ title, action, onPress }: { title: string; action?: string; onPress?: () => void }) {
  return (
    <View style={styles.sectionTitle}>
      <Text style={styles.sectionText}>{title}</Text>
      {action ? <Pressable onPress={onPress}><Text style={styles.action}>{action}</Text></Pressable> : null}
    </View>
  );
}

export function StatCard({ icon, label, value, helper, accent = colors.cyan }: { icon: React.ComponentProps<typeof MaterialIcons>["name"]; label: string; value: string; helper: string; accent?: string }) {
  return (
    <Card style={styles.statCard}>
      <View style={[styles.iconBox, { backgroundColor: `${accent}18` }]}><Icon name={icon} size={19} color={accent} /></View>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statHelper}>{helper}</Text>
    </Card>
  );
}

export function ProgressBar({ value, color = colors.cyan }: { value: number; color?: string }) {
  return <View style={styles.progressTrack}><View style={[styles.progressFill, { width: `${Math.max(0, Math.min(value, 100))}%`, backgroundColor: color }]} /></View>;
}

export const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  scroll: { padding: 20, paddingBottom: 120, gap: 18 },
  header: { flexDirection: "row-reverse", alignItems: "center", gap: 14, marginBottom: 4 },
  eyebrow: { color: colors.muted, fontSize: 12, textAlign: "right", marginBottom: 5 },
  title: { color: colors.text, fontSize: 28, fontWeight: "800", textAlign: "right" },
  card: { backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1, borderRadius: 20, padding: 17 },
  sectionTitle: { flexDirection: "row-reverse", justifyContent: "space-between", alignItems: "center", marginTop: 4 },
  sectionText: { color: colors.text, fontSize: 17, fontWeight: "800", textAlign: "right" },
  action: { color: colors.cyan, fontSize: 13, fontWeight: "700" },
  statCard: { flex: 1, minWidth: 100, gap: 7 },
  iconBox: { width: 35, height: 35, borderRadius: 12, alignItems: "center", justifyContent: "center", alignSelf: "flex-end" },
  statLabel: { color: colors.muted, fontSize: 12, textAlign: "right" },
  statValue: { color: colors.text, fontSize: 20, fontWeight: "800", textAlign: "right" },
  statHelper: { color: colors.muted, fontSize: 11, textAlign: "right" },
  progressTrack: { height: 8, borderRadius: 8, backgroundColor: "#183149", overflow: "hidden" },
  progressFill: { height: "100%", borderRadius: 8 },
  row: { flexDirection: "row-reverse", alignItems: "center", gap: 12 },
  rowBetween: { flexDirection: "row-reverse", justifyContent: "space-between", alignItems: "center" },
});
