import { LocalizedText, showLocalizedAlert } from '../i18n/LocalizedText';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../theme/ThemeContext';
import SnowOrbitAvatar from '../components/SnowOrbitAvatar';
import { getZcStoreCatalog, purchaseZcStoreItem, type ZcStoreProduct } from '../services/zcStoreService';

interface Props { onBack: () => void; }

export default function ShopScreen({ onBack }: Props) {
  const { user, refreshUser } = useAuth();
  const { tokens, isDark } = useTheme();
  const c = tokens.colors;
  const styles = makeStyles(c);
  const [product, setProduct] = useState<ZcStoreProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const [buying, setBuying] = useState(false);

  useEffect(() => {
    let active = true;
    getZcStoreCatalog()
      .then((catalog) => { if (active) setProduct(catalog.items.find((item) => item.id === 'badge_snow_orbit') ?? null); })
      .catch((error) => { if (active) showLocalizedAlert('Shop xatosi', error instanceof Error ? error.message : 'Mahsulot yuklanmadi'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const buy = async () => {
    if (!product || product.owned || buying) return;
    if (Number(user?.zcBalance ?? 0) < product.price) {
      showLocalizedAlert('ZC yetarli emas', 'Bu nishonni sotib olish uchun ZC balansingizni to‘ldiring.');
      return;
    }
    setBuying(true);
    try {
      const result = await purchaseZcStoreItem(product.id);
      await refreshUser();
      setProduct((current) => current ? { ...current, owned: true } : current);
      showLocalizedAlert(result.purchased ? 'Nishon olindi!' : 'Nishon sizda mavjud', 'Qorli Afsona avataringiz atrofiga o‘rnatildi. U profil, reyting va Battle’da ko‘rinadi.');
    } catch (error) {
      showLocalizedAlert('Xarid amalga oshmadi', error instanceof Error ? error.message : 'Qayta urinib ko‘ring.');
    } finally {
      setBuying(false);
    }
  };

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Pressable accessibilityRole="button" accessibilityLabel="Orqaga" style={styles.backButton} onPress={onBack}>
          <Ionicons name="arrow-back" size={22} color={c.text} />
        </Pressable>
        <View style={styles.headerTitleWrap}>
          <LocalizedText style={styles.eyebrow}>ZukkoLab</LocalizedText>
          <LocalizedText style={styles.title}>ZC SHOP</LocalizedText>
        </View>
        <View style={styles.balance}>
          <LocalizedText style={styles.balanceValue}>{Number(user?.zcBalance ?? 0).toLocaleString('en-US')}</LocalizedText>
          <LocalizedText style={styles.balanceLabel}>ZC</LocalizedText>
        </View>
      </View>
      {loading ? <View style={styles.loading}><ActivityIndicator size="large" color={c.primary} /></View> : product ? (
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.sectionHeading}>
            <LocalizedText style={styles.sectionEyebrow}>BIRINCHI MAXSUS NISHON</LocalizedText>
            <LocalizedText style={styles.sectionTitle}>Avatar uchun jonli bezak</LocalizedText>
          </View>
          <LinearGradient colors={isDark ? ['#17283B', '#172039', '#241C39'] : ['#EFF8FF', '#F5F0FF', '#FFF8E8']} style={styles.productCard}>
            <View style={styles.previewStage}>
              <SnowOrbitAvatar active size={92}>
                <View style={styles.previewAvatar}><LocalizedText style={styles.previewInitial}>{(user?.displayName || 'Z')[0].toLocaleUpperCase()}</LocalizedText></View>
              </SnowOrbitAvatar>
            </View>
            <View style={styles.productCopy}>
              <View style={styles.productTitleRow}>
                <LocalizedText style={styles.productTitle}>{product.name}</LocalizedText>
                <View style={styles.limitedPill}><LocalizedText style={styles.limitedText}>MAXSUS</LocalizedText></View>
              </View>
              <LocalizedText style={styles.productDescription}>{product.description}</LocalizedText>
            </View>
            <View style={styles.features}>
              <View style={styles.feature}><Ionicons name="eye-outline" size={16} color={c.primary} /><LocalizedText style={styles.featureText}>Avatarni yopmaydi</LocalizedText></View>
              <View style={styles.feature}><Ionicons name="sync-outline" size={16} color={c.primary} /><LocalizedText style={styles.featureText}>Chetida sekin aylanadi</LocalizedText></View>
              <View style={styles.feature}><Ionicons name="people-outline" size={16} color={c.primary} /><LocalizedText style={styles.featureText}>Boshqalarga ham ko‘rinadi</LocalizedText></View>
            </View>
            <View style={styles.purchaseRow}>
              <View><LocalizedText style={styles.price}>{product.price.toLocaleString('uz-UZ')} ZC</LocalizedText><LocalizedText style={styles.ownership}>Bir marta xarid — doimiy</LocalizedText></View>
              <Pressable style={[styles.buyButton, product.owned && styles.ownedButton]} onPress={() => void buy()} disabled={product.owned || buying}>
                {buying ? <ActivityIndicator size="small" color="#FFFFFF" /> : <LocalizedText style={styles.buyText}>{product.owned ? 'SOTIB OLINGAN' : 'SOTIB OLISH'}</LocalizedText>}
              </Pressable>
            </View>
          </LinearGradient>
        </ScrollView>
      ) : (
        <View style={styles.loading}><LocalizedText style={styles.emptyTitle}>Mahsulot hozircha mavjud emas</LocalizedText></View>
      )}
    </View>
  );
}

function makeStyles(c: ReturnType<typeof useTheme>['tokens']['colors']) {
  return StyleSheet.create({
    screen: { flex: 1, backgroundColor: 'transparent' },
    header: { minHeight: 68, paddingHorizontal: 18, flexDirection: 'row', alignItems: 'center', gap: 12, borderBottomWidth: 1, borderBottomColor: c.border },
    backButton: { width: 42, height: 42, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: c.surface },
    headerTitleWrap: { flex: 1 },
    eyebrow: { color: c.textMuted, fontSize: 9, fontWeight: '800', letterSpacing: 2 },
    title: { color: c.text, fontSize: 17, fontWeight: '900', letterSpacing: 1 },
    balance: { alignItems: 'flex-end' },
    balanceValue: { color: '#D9B65B', fontSize: 18, fontWeight: '900' },
    balanceLabel: { color: c.textMuted, fontSize: 10, fontWeight: '800' },
    loading: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
    content: { padding: 18, paddingBottom: 40 },
    sectionHeading: { marginBottom: 15, gap: 5 },
    sectionEyebrow: { color: c.primary, fontSize: 9, fontWeight: '900', letterSpacing: 1.8 },
    sectionTitle: { color: c.text, fontSize: 19, fontWeight: '900' },
    productCard: { borderRadius: 26, borderWidth: 1, borderColor: c.glassBorder, padding: 18, overflow: 'visible' },
    previewStage: { height: 150, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
    previewAvatar: { width: 92, height: 92, borderRadius: 46, backgroundColor: '#4C3B7A', borderWidth: 2, borderColor: '#D7C4FF', alignItems: 'center', justifyContent: 'center' },
    previewInitial: { color: '#FFFFFF', fontSize: 36, fontWeight: '900' },
    productCopy: { gap: 8 },
    productTitleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
    productTitle: { color: c.text, fontSize: 20, fontWeight: '900', flexShrink: 1 },
    limitedPill: { backgroundColor: 'rgba(217,182,91,0.16)', borderWidth: 1, borderColor: 'rgba(217,182,91,0.45)', borderRadius: 20, paddingHorizontal: 9, paddingVertical: 4 },
    limitedText: { color: '#C59B42', fontSize: 8, fontWeight: '900', letterSpacing: 1 },
    productDescription: { color: c.textMuted, fontSize: 13, lineHeight: 19 },
    features: { borderTopWidth: 1, borderTopColor: c.border, borderBottomWidth: 1, borderBottomColor: c.border, paddingVertical: 13, marginTop: 15, gap: 10 },
    feature: { flexDirection: 'row', alignItems: 'center', gap: 9 },
    featureText: { color: c.text, fontSize: 12, fontWeight: '700' },
    purchaseRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, paddingTop: 16 },
    price: { color: '#D6AE52', fontSize: 20, fontWeight: '900' },
    ownership: { color: c.textMuted, fontSize: 10, marginTop: 3 },
    buyButton: { minWidth: 132, minHeight: 44, borderRadius: 14, paddingHorizontal: 15, backgroundColor: c.primary, alignItems: 'center', justifyContent: 'center' },
    ownedButton: { backgroundColor: '#238B68' },
    buyText: { color: '#FFFFFF', fontSize: 10, fontWeight: '900', letterSpacing: 0.6 },
    emptyTitle: { color: c.text, fontSize: 15, fontWeight: '800', textAlign: 'center' },
  });
}
