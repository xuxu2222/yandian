import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

export default function PartnerPostScreen() {
  const navigation = useNavigation<any>();
  const [partnerType, setPartnerType] = useState<'一起磕线' | '保护搭档' | '野攀搭子'>('一起磕线');
  const [timeSlot, setTimeSlot] = useState('');
  const [message, setMessage] = useState('');

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backBtn}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>发起约伴</Text>
        <View style={{ width: 30 }} />
      </View>
      <ScrollView style={styles.content}>
        <Text style={styles.label}>约伴类型</Text>
        <View style={styles.typeRow}>
          {(['一起磕线', '保护搭档', '野攀搭子'] as const).map((type) => (
            <TouchableOpacity
              key={type}
              style={[styles.typeBtn, partnerType === type && styles.typeBtnActive]}
              onPress={() => setPartnerType(type)}
            >
              <Text style={[styles.typeBtnText, partnerType === type && styles.typeBtnTextActive]}>
                {type}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>时间段</Text>
        <TextInput
          style={styles.input}
          placeholder="例如：今晚 19:00-21:00"
          placeholderTextColor="#999"
          value={timeSlot}
          onChangeText={setTimeSlot}
        />

        <Text style={styles.label}>留言</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="说说你想爬什么线，或者需要什么搭档..."
          placeholderTextColor="#999"
          multiline
          numberOfLines={4}
          value={message}
          onChangeText={setMessage}
        />

        <TouchableOpacity style={styles.submitBtn}>
          <Text style={styles.submitBtnText}>发布约伴</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  backBtn: {
    fontSize: 20,
    color: '#333',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  content: {
    padding: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
    marginTop: 16,
  },
  typeRow: {
    flexDirection: 'row',
  },
  typeBtn: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    marginRight: 8,
  },
  typeBtnActive: {
    backgroundColor: '#E85D3F',
  },
  typeBtnText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  typeBtnTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: '#333',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  submitBtn: {
    backgroundColor: '#E85D3F',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 30,
  },
  submitBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
