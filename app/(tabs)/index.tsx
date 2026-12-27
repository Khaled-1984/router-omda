import { ScrollView, Text, View, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, Card, Header, Icon, ProgressBar, SectionTitle, StatCard, styles } from "@/components/router-ui";

export default function DashboardScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Header eyebrow="HG8145V5 • متصل الآن" title="لوحة التحكم" right={<View style={{ backgroundColor: `${colors.green}20`, borderRadius: 16, padding: 11 }}><Icon name="wifi" color={colors.green} /></View>} />
        <Card style={{ gap: 14 }}>
          <View style={styles.rowBetween}><View style={{ flexDirection: "row", alignItems: "center", gap: 7 }}><View style={{ width: 8, height: 8, borderRadius: 8, backgroundColor: colors.green }} /><Text style={{ color: colors.green, fontWeight: "700" }}>متصل</Text></View><Text style={{ color: colors.muted, fontSize: 12 }}>192.168.100.1</Text></View>
          <View style={styles.rowBetween}><View><Text style={{ color: colors.muted, fontSize: 12, textAlign: "right" }}>سرعة الخط الحالية</Text><Text style={{ color: colors.text, fontSize: 27, fontWeight: "800", textAlign: "right", marginTop: 4 }}>38.6 <Text style={{ color: colors.cyan, fontSize: 14 }}>Mbps</Text></Text></View><View style={{ alignItems: "center", gap: 3 }}><Icon name="speed" size={30} color={colors.cyan} /><Text style={{ color: colors.muted, fontSize: 11 }}>تحميل</Text></View></View>
          <View style={{ height: 1, backgroundColor: colors.border }} />
          <View style={styles.rowBetween}><Text style={{ color: colors.muted, fontSize: 12 }}>آخر تحديث منذ دقيقة</Text><Text style={{ color: colors.cyan, fontSize: 13, fontWeight: "700" }}>تحديث البيانات ↻</Text></View>
        </Card>
        <View style={{ flexDirection: "row-reverse", gap: 10 }}><StatCard icon="devices" label="أجهزة متصلة" value="8" helper="من أصل 32" accent={colors.cyan} /><StatCard icon="cloud-download" label="استهلاك اليوم" value="3.8 GB" helper="+12% عن أمس" accent={colors.orange} /><StatCard icon="shield" label="محظور" value="2" helper="جهاز غير مصرح" accent={colors.red} /></View>
        <SectionTitle title="الباقة الشهرية" action="إعدادات الباقة" />
        <Card style={{ gap: 15 }}>
          <View style={styles.rowBetween}><View><Text style={{ color: colors.muted, fontSize: 12, textAlign: "right" }}>المستخدم من 140 جيجابايت</Text><Text style={{ color: colors.text, fontSize: 25, fontWeight: "800", textAlign: "right", marginTop: 5 }}>46.2 <Text style={{ color: colors.muted, fontSize: 13 }}>GB</Text></Text></View><View style={{ width: 62, height: 62, borderRadius: 32, borderWidth: 6, borderColor: colors.green, alignItems: "center", justifyContent: "center" }}><Text style={{ color: colors.green, fontWeight: "800" }}>33%</Text></View></View>
          <ProgressBar value={33} color={colors.green} />
          <View style={styles.rowBetween}><Text style={{ color: colors.muted, fontSize: 12 }}>يتجدد في 26 يناير</Text><Text style={{ color: colors.green, fontSize: 13, fontWeight: "700" }}>93.8 GB متبقي</Text></View>
        </Card>
        <SectionTitle title="أكثر الأجهزة استهلاكًا" action="عرض الكل" />
        <Card style={{ gap: 16 }}>
          {[{ name: "Galaxy A54", amount: "12.4 GB", color: colors.cyan, icon: "smartphone" as const }, { name: "PlayStation 5", amount: "9.8 GB", color: colors.orange, icon: "sports-esports" as const }, { name: "iPhone 13", amount: "6.1 GB", color: colors.green, icon: "phone-iphone" as const }].map((device, index) => <View key={device.name} style={{ gap: 8 }}><View style={styles.rowBetween}><Text style={{ color: colors.text, fontWeight: "700" }}>{device.amount}</Text><View style={{ flexDirection: "row-reverse", alignItems: "center", gap: 10 }}><View style={{ width: 32, height: 32, borderRadius: 10, backgroundColor: `${device.color}18`, alignItems: "center", justifyContent: "center" }}><Icon name={device.icon} size={17} color={device.color} /></View><Text style={{ color: colors.text, fontSize: 13 }}>{device.name}</Text></View></View><ProgressBar value={[82, 64, 42][index]} color={device.color} /></View>)}
        </Card>
        <Pressable style={{ backgroundColor: colors.cyan, borderRadius: 16, padding: 15, alignItems: "center" }}><Text style={{ color: colors.bg, fontWeight: "800" }}>فحص الأجهزة الآن</Text></Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
