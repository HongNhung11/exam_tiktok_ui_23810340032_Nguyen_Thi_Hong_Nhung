import React from 'react';
import { View, Text, Image, FlatList, TextInput, StyleSheet, TouchableOpacity, Dimensions, Modal } from 'react-native';

const { height } = Dimensions.get('window');

const DATA = [
  { id: '1', user: 'martini_rond', text: 'How neatly I write the date in my book', time: '22h', likes: '8098', avatar: require('../assets/img/u1.png') },
  { id: '2', user: 'maxjacobson', text: 'Now that’s a skill very talented', time: '22h', likes: '8098', avatar: require('../assets/img/u2.png') },
  { id: '3', user: 'zackjohn', text: 'Doing this would make me so anxious', time: '22h', likes: '8098', avatar: require('../assets/img/u3.png') },
  { id: '4', user: 'kiero_d', text: 'Use that on r air forces to whiten them', time: '21h', likes: '8098', avatar: require('../assets/img/u4.png') },
  { id: '5', user: 'mis_potter', text: 'Sjpuld’ve used that on his forces \uD83D\uDE01\uD83D\uDE01', time: '13h', likes: '8098', avatar: require('../assets/img/u5.png') },
  { id: '6', user: 'karennne', text: 'No prressure', time: '22h', likes: '8098', avatar: require('../assets/img/u6.png') },
  { id: '7', user: 'joshua_l', text: 'My OCD couldn’t do it', time: '15h', likes: '8098', avatar: require('../assets/img/u7.png') },
];

export default function Comments({ visible, onClose }) {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose} 
    >
      <View style={styles.overlay}>
        <TouchableOpacity 
          style={styles.topSpace} 
          onPress={onClose} 
          activeOpacity={1} 
        />
        
        <View style={styles.commentContainer}>
          <View style={styles.header}>
            <Text style={styles.title}>579 comments</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Text style={styles.close}>✕</Text>
            </TouchableOpacity>
          </View>

          <FlatList
            data={DATA}
            keyExtractor={item => item.id}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <View style={styles.commentRow}>
                <Image source={item.avatar} style={styles.avatar} />
                <View style={styles.content}>
                  <Text style={styles.userName}>{item.user}</Text>
                  <Text style={styles.text}>{item.text} <Text style={styles.time}>{item.time}</Text></Text>
                  <Text style={styles.replies}>View replies (4) ∨</Text>
                </View>
                <View style={styles.likeCol}>
                  <Image source={require('../assets/img/tym.png')} style={styles.smallHeart} />
                  <Text style={styles.likeText}>{item.likes}</Text>
                </View>
              </View>
            )}
            contentContainerStyle={{ paddingBottom: 100 }} 
          />

          <View style={styles.inputRow}>
            <TextInput 
              placeholder="Add comment..." 
              placeholderTextColor="#999"
              style={styles.input} 
            />
            <Image source={require('../assets/img/tag.png')} style={styles.inputIcon} />
            <Image source={require('../assets/img/Emoji.png')} style={styles.inputIcon} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: 'flex-end' }, 
  topSpace: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)' }, 
  commentContainer: { 
    height: height * 0.7, 
    backgroundColor: 'white', 
    borderTopLeftRadius: 15, 
    borderTopRightRadius: 15,
  }, 
  header: { flexDirection: 'row', justifyContent: 'center', padding: 15, borderBottomWidth: 0.5, borderColor: '#eee' },
  title: { fontWeight: 'bold', fontSize: 13, color: 'black' },
  closeBtn: { position: 'absolute', right: 15, top: 12 },
  close: { fontSize: 22, color: '#333' },
  commentRow: { flexDirection: 'row', padding: 15, alignItems: 'flex-start' },
  avatar: { width: 35, height: 35, borderRadius: 20 },
  content: { flex: 1, marginLeft: 10 },
  userName: { color: '#888', fontWeight: 'bold', fontSize: 12 },
  text: { fontSize: 14, marginTop: 3, lineHeight: 18, color: 'black' },
  time: { color: '#aaa', fontSize: 12 },
  replies: { color: '#888', marginTop: 8, fontSize: 12, fontWeight: 'bold' },
  likeCol: { alignItems: 'center', width: 40 },
  smallHeart: { width: 18, height: 18, tintColor: '#ccc', resizeMode: 'contain' },
  likeText: { color: '#888', fontSize: 11 },
  inputRow: { 
    position: 'absolute', 
    bottom: 0, left: 0, right: 0,
    flexDirection: 'row', 
    padding: 10, 
    borderTopWidth: 0.5, 
    borderColor: '#eee', 
    alignItems: 'center', 
    backgroundColor: 'white', 
    paddingBottom: 25
  },
  input: { flex: 1, backgroundColor: '#f2f2f2', height: 40, borderRadius: 20, paddingHorizontal: 15, color: 'black' },
  inputIcon: { width: 22, height: 22, marginLeft: 15, resizeMode: 'contain' }
});