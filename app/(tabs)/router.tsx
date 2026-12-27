import { useRef, useState } from "react";
import { ActivityIndicator, Linking, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";
import { colors, Icon, styles } from "@/components/router-ui";

export default function RouterWebViewScreen() {
  const web = useRef<WebView>(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  return <SafeAreaView style={styles.safe} edges={["top"]}>
    <View style={{ paddingHorizontal: 18, paddingTop: 12, paddingBottom: 10, backgroundColor: colors.card, borderBottomWidth: 1, borderBottomColor: colors.border, flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between" }}>
      <View style={{ flexDirection: "row-reverse", alignItems: "center", gap: 10 }}><View style={{ width: 35, height: 35, borderRadius: 11, backgroundColor: `${colors.cyan}18`, alignItems: "center", justifyContent: "center" }}><Icon name="router" color={colors.cyan} /></View><View><Text style={{ color: colors.text, fontSize: 16, fontWeight: "800", textAlign: "right" }}>تحكم الراوتر</Text><Text style={{ color: colors.muted, fontSize: 11, textAlign: "right" }}>192.168.100.1</Text></View></View>
      <Pressable onPress={() => web.current?.reload()} style={{ padding: 8 }}><Icon name="refresh" color={colors.cyan} /></Pressable>
    </View>
    {loading ? <View style={{ position: "absolute", top: 115, left: 0, right: 0, zIndex: 2, alignItems: "center", gap: 8 }}><ActivityIndicator color={colors.cyan} /><Text style={{ color: colors.muted, fontSize: 12 }}>جاري فتح لوحة الراوتر...</Text></View> : null}
    {failed ? <View style={{ flex: 1, alignItems: "center", justifyContent: "center", padding: 30, gap: 14 }}><Icon name="wifi-off" size={42} color={colors.orange} /><Text style={{ color: colors.text, fontSize: 18, fontWeight: "800", textAlign: "center" }}>لم يتم عرض صفحة الراوتر داخل التطبيق</Text><Text style={{ color: colors.muted, fontSize: 13, textAlign: "center", lineHeight: 21 }}>تأكد من اتصال الهاتف بالراوتر، ثم افتح الصفحة في Chrome للتحكم الكامل.</Text><Pressable onPress={() => Linking.openURL("http://192.168.100.1")} style={{ backgroundColor: colors.cyan, borderRadius: 13, paddingHorizontal: 22, paddingVertical: 12 }}><Text style={{ color: colors.bg, fontWeight: "800" }}>فتح في Chrome</Text></Pressable><Pressable onPress={() => { setFailed(false); setLoading(true); web.current?.reload(); }} style={{ padding: 10 }}><Text style={{ color: colors.cyan, fontWeight: "700" }}>إعادة المحاولة داخل التطبيق</Text></Pressable></View> : <WebView ref={web} source={{ uri: "http://192.168.100.1" }} onLoadEnd={() => setLoading(false)} onError={() => { setLoading(false); setFailed(true); }} onHttpError={() => { setLoading(false); setFailed(true); }} startInLoadingState javaScriptEnabled domStorageEnabled sharedCookiesEnabled thirdPartyCookiesEnabled mixedContentMode="always" setSupportMultipleWindows={false} userAgent="Mozilla/5.0 (Linux; Android 12; Mobile) AppleWebKit/537.36 Chrome/120.0 Mobile Safari/537.36" style={{ flex: 1, backgroundColor: colors.bg }} />}
  </SafeAreaView>;
}
