import React, { useState, useRef } from 'react';
import { StyleSheet, View, TouchableOpacity, SafeAreaView, Alert } from 'react-native';
import UnityGame, { UnityGameRef } from '@/components/UnityView';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { UnityBridge } from '@/utils/unityBridge';

export default function GameScreen() {
  const [isUnityLoaded, setIsUnityLoaded] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [messages, setMessages] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const unityRef = useRef<UnityGameRef>(null);

  const handleUnityMessage = (message: string) => {
    console.log('Received from Unity:', message);
    setMessages((prev) => [...prev, message].slice(-5));

    // Parse score messages
    if (message.startsWith('score:')) {
      const newScore = parseInt(message.split(':')[1]);
      setScore(newScore);
    }
  };

  const handleUnityLoaded = () => {
    setIsUnityLoaded(true);
    UnityBridge.setUnityRef(unityRef);
    console.log('Unity game loaded successfully!');
  };

  const togglePause = () => {
    if (isPaused) {
      UnityBridge.resumeGame();
    } else {
      UnityBridge.pauseGame();
    }
    setIsPaused(!isPaused);
  };

  const handleRestart = () => {
    Alert.alert(
      'Restart Game',
      'Are you sure you want to restart?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Restart',
          style: 'destructive',
          onPress: () => {
            UnityBridge.restartGame();
            setScore(0);
            setMessages([]);
          },
        },
      ]
    );
  };

  const sendTestMessage = () => {
    UnityBridge.sendMessage('GameController', 'TestMessage', 'Hello from React Native!');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ThemedView style={styles.header}>
        <View>
          <ThemedText type="title">Unity Game</ThemedText>
          {isUnityLoaded && (
            <ThemedText type="default" style={styles.scoreText}>
              Score: {score}
            </ThemedText>
          )}
        </View>
        {isUnityLoaded ? (
          <View style={styles.statusIndicator}>
            <View style={styles.statusDot} />
            <ThemedText type="default" style={styles.statusText}>
              Connected
            </ThemedText>
          </View>
        ) : (
          <ThemedText type="default" style={styles.loadingText}>
            Loading Unity...
          </ThemedText>
        )}
      </ThemedView>

      <View style={styles.gameContainer}>
        <UnityGame ref={unityRef} onUnityMessage={handleUnityMessage} onLoaded={handleUnityLoaded} />
      </View>

      {isUnityLoaded && (
        <ThemedView style={styles.controls}>
          <TouchableOpacity style={styles.button} onPress={togglePause}>
            <ThemedText type="defaultSemiBold" style={styles.buttonText}>
              {isPaused ? '▶ Resume' : '⏸ Pause'}
            </ThemedText>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button} onPress={handleRestart}>
            <ThemedText type="defaultSemiBold" style={styles.buttonText}>
              ↻ Restart
            </ThemedText>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button} onPress={sendTestMessage}>
            <ThemedText type="defaultSemiBold" style={styles.buttonText}>
              Test
            </ThemedText>
          </TouchableOpacity>
        </ThemedView>
      )}

      {messages.length > 0 && (
        <ThemedView style={styles.messagesContainer}>
          <ThemedText type="subtitle">Unity Messages:</ThemedText>
          {messages.map((msg, index) => (
            <ThemedText key={index} type="default" style={styles.message}>
              {msg}
            </ThemedText>
          ))}
        </ThemedView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  scoreText: {
    fontSize: 16,
    marginTop: 4,
    fontWeight: '600',
  },
  gameContainer: {
    flex: 1,
    backgroundColor: '#000',
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#4CAF50',
  },
  statusText: {
    fontSize: 14,
    color: '#4CAF50',
  },
  loadingText: {
    fontSize: 14,
    opacity: 0.7,
  },
  controls: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
    justifyContent: 'space-around',
  },
  button: {
    flex: 1,
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
  },
  messagesContainer: {
    padding: 16,
    maxHeight: 120,
    borderTopWidth: 1,
    borderTopColor: '#333',
  },
  message: {
    fontSize: 12,
    marginTop: 4,
    opacity: 0.8,
    fontFamily: 'monospace',
  },
});
