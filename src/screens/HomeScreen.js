import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, TextInput, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; 
import { getHikes, deleteHike, deleteAllHikes } from '../db/database';

export default function HomeScreen({ navigation, route }) {
  const [hikes, setHikes] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    getHikes(setHikes);
  }, [route?.params?.refreshKey]);

  const handleDelete = (id) => {
    Alert.alert("Delete", "Remove this hike?", [
      { text: "Cancel" }, 
      { text: "Delete", style: "destructive", onPress: () => deleteHike(id, () => getHikes(setHikes)) }
    ]);
  };

  const handleReset = () => {
    Alert.alert("Reset", "Delete ALL data?", [
      { text: "Cancel" },
      { text: "Delete All", style: "destructive", onPress: () => deleteAllHikes(() => getHikes(setHikes)) }
    ]);
  };

  const filteredHikes = hikes.filter(h => 
    h.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchWrapper}>
        <Ionicons name="search" size={20} color="#9CA3AF" />
        <TextInput 
          placeholder="Search your hikes..." 
          placeholderTextColor="#9CA3AF"
          style={styles.searchInput}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <FlatList
        data={filteredHikes}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 100 }}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.itemContainer}
            onPress={() => navigation.navigate('HikeDetail', { hike: item })}
            onLongPress={() => handleDelete(item.id)}
          >
            <View style={styles.iconBox}>
              <Ionicons name="md-leaf" size={24} color="#2E7D32" />
            </View>
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.sub}>{item.location} • {item.date}</Text>
            </View>
            <Ionicons name="chevron-forward-outline" size={20} color="#E5E7EB" />
          </TouchableOpacity>
        )}
      />

      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('AddHike')}>
        <Ionicons name="add-outline" size={32} color="white" />
      </TouchableOpacity>

      <TouchableOpacity onPress={handleReset} style={styles.resetBtn}>
        <Text style={styles.resetText}>Reset All</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF', paddingHorizontal: 20, paddingTop: 10 },
  searchWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F3F4F6', padding: 15, borderRadius: 20, marginBottom: 20 },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 16, fontWeight: '500' },
  itemContainer: { flexDirection: 'row', alignItems: 'center', paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  iconBox: { width: 50, height: 50, borderRadius: 15, backgroundColor: '#F0FDF4', justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  info: { flex: 1 },
  name: { fontSize: 17, fontWeight: 'bold', color: '#111827' },
  sub: { fontSize: 13, color: '#6B7280', marginTop: 4 },
  fab: { position: 'absolute', right: 20, bottom: 40, backgroundColor: '#111827', width: 64, height: 64, borderRadius: 32, justifyContent: 'center', alignItems: 'center' },
  resetBtn: { alignItems: 'center', paddingBottom: 20 },
  resetText: { color: '#EF4444', fontSize: 12, fontWeight: '600' }
});
