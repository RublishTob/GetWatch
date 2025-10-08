import React, { useState } from 'react';
import { View, Text, Button, Modal, StyleSheet } from 'react-native';
import{useRouter} from "expo-router"

export default function TwoStepModal() {
  const [firstModalVisible, setFirstModalVisible] = useState(false);
  const [secondModalVisible, setSecondModalVisible] = useState(false);
  const router = useRouter();

  const handleFirstOk = () => {
    setFirstModalVisible(false);
    setSecondModalVisible(true);
  };

  const handleSecondOk = () => {
    setSecondModalVisible(false);
    router.push("/allClients"); // ← Название экрана для перехода
  };

  return (
    <View style={styles.container}>
      <Button title="Открыть модалку" onPress={() => setFirstModalVisible(true)} />

      {/* 🔹 Первое модальное окно */}
      <Modal
        transparent
        visible={firstModalVisible}
        animationType="fade"
        onRequestClose={() => setFirstModalVisible(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalBox}>
            <Text style={styles.text}>Это первое окно 👋</Text>
            <Button title="ОК" onPress={handleFirstOk} />
          </View>
        </View>
      </Modal>

      {/* 🔹 Второе модальное окно */}
      <Modal
        transparent
        visible={secondModalVisible}
        animationType="fade"
        onRequestClose={() => setSecondModalVisible(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalBox}>
            <Text style={styles.text}>Это второе окно ✅</Text>
            <Button title="ОК" onPress={handleSecondOk} />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBox: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 16,
    width: 280,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  text: {
    fontSize: 16,
    marginBottom: 12,
    textAlign: 'center',
  },
});