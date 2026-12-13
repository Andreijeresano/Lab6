import React, { useState } from 'react';
import { View, Text, Image, ScrollView, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const NAME = 'Andrei Jeresano'; // Replace with your name.
const COURSE = 'BS Information Technology';
const HOBBIES = ['Reading', 'Gaming', 'Basketball', 'Cooking', 'Photography', 'Learning new technologies'];
const ONLINE_IMAGE = 'https://picsum.photos/id/1015/600/360';

function ProfileScreen() {
  const [imageFailed, setImageFailed] = useState(false);
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <View style={styles.screen}>
        <View style={styles.header}>
          <Image source={require('./assets/profile.png')} style={styles.avatar} accessibilityLabel="Profile picture" />
          <Text style={styles.name}>{NAME}</Text>
          <Text style={styles.course}>{COURSE}</Text>
        </View>
        <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
          <Text style={styles.sectionTitle}>About Me</Text>
          <Text style={styles.paragraph}>Hi! I am an information technology student who enjoys building mobile applications and learning new tools. I like exploring how technology can solve everyday problems and make tasks easier.</Text>
          <Text style={styles.paragraph}>I am currently learning React Native, JavaScript, and database management. I enjoy experimenting with layouts, creating reusable components, and improving my programming skills through hands-on activities.</Text>
          <Text style={styles.sectionTitle}>Hobbies</Text>
          {HOBBIES.map((hobby) => (
            <View key={hobby} style={styles.hobbyRow}>
              <View style={styles.dot} />
              <Text style={styles.hobbyText}>{hobby}</Text>
            </View>
          ))}
          <Text style={styles.sectionTitle}>Online Photo (URI)</Text>
          {imageFailed ? (
            <View style={styles.imagePlaceholder}><Text style={styles.paragraph}>Online image unavailable. Check your internet connection and reload the app.</Text></View>
          ) : (
            <Image source={{ uri: ONLINE_IMAGE }} style={styles.onlineImage} resizeMode="cover" onError={() => setImageFailed(true)} accessibilityLabel="Mountain landscape loaded from the internet" />
          )}
          <Text style={styles.caption}>Image loaded from an online URL.</Text>
          <Text style={styles.sectionTitle}>My Goals</Text>
          <Text style={styles.paragraph}>My goal is to become a skilled developer who creates useful, accessible, and well-organized applications. I want to practice working with different mobile components and improve my understanding of Flexbox and responsive layouts.</Text>
          <Text style={styles.paragraph}>Through this laboratory exercise, I learned how to organize content using View, display text and images, and keep the screen readable even when the content extends beyond the available space.</Text>
        </ScrollView>
        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2026 {NAME} | Laboratory 6</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
export default function App() {
  return <SafeAreaProvider><ProfileScreen /></SafeAreaProvider>;
}
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#174A41' },
  screen: { flex: 1, flexDirection: 'column', backgroundColor: '#F5F7F6' },
  header: { backgroundColor: '#174A41', alignItems: 'center', justifyContent: 'center', padding: 20 },
  avatar: { width: 92, height: 92, borderRadius: 46, borderWidth: 3, borderColor: '#FFFFFF', marginBottom: 10 },
  name: { color: '#FFFFFF', fontSize: 24, fontWeight: 'bold' },
  course: { color: '#D3E8E2', fontSize: 14, marginTop: 5 },
  body: { flex: 1 },
  bodyContent: { padding: 20, paddingBottom: 28 },
  sectionTitle: { fontSize: 19, fontWeight: 'bold', color: '#174A41', marginTop: 14, marginBottom: 9 },
  paragraph: { fontSize: 15, lineHeight: 23, color: '#35443F', marginBottom: 12 },
  hobbyRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 7 },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#36866F', marginRight: 12 },
  hobbyText: { fontSize: 15, color: '#35443F' },
  onlineImage: { width: '100%', height: 180, borderRadius: 12, backgroundColor: '#E1E9E5' },
  imagePlaceholder: { height: 180, borderRadius: 12, backgroundColor: '#E1E9E5', justifyContent: 'center', padding: 15 },
  caption: { fontSize: 12, color: '#526760', marginTop: 8, marginBottom: 8 },
  footer: { padding: 14, backgroundColor: '#174A41', alignItems: 'center', justifyContent: 'center' },
  footerText: { color: '#FFFFFF', fontSize: 12 },
});
