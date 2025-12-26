import React, { useEffect, forwardRef, useImperativeHandle, useRef } from 'react';
import { StyleSheet } from 'react-native';
import UnityView from '@azesmway/react-native-unity';
import type { UnityViewRef } from '@azesmway/react-native-unity';

interface UnityGameProps {
  onUnityMessage?: (message: string) => void;
  onLoaded?: () => void;
}

export interface UnityGameRef {
  postMessage: (gameObject: string, method: string, message: string) => void;
}

const UnityGame = forwardRef<UnityGameRef, UnityGameProps>(
  ({ onUnityMessage, onLoaded }, ref) => {
    const unityRef = useRef<UnityViewRef>(null);

    useImperativeHandle(ref, () => ({
      postMessage: (gameObject: string, method: string, message: string) => {
        if (unityRef.current) {
          unityRef.current.postMessage(gameObject, method, message);
        }
      },
    }));

    useEffect(() => {
      if (unityRef.current) {
        console.log('Unity View mounted');
      }
    }, []);

    const handleMessage = (message: string) => {
      console.log('Message from Unity:', message);
      if (onUnityMessage) {
        onUnityMessage(message);
      }
    };

    const handleUnityLoaded = () => {
      console.log('Unity loaded successfully');
      if (onLoaded) {
        onLoaded();
      }
    };

    return (
      <UnityView
        ref={unityRef}
        style={styles.unity}
        androidKeepPlayerMounted={true}
        onUnityMessage={handleMessage}
        onPlayerUnload={() => console.log('Unity player unloaded')}
        onPlayerQuit={() => console.log('Unity player quit')}
      />
    );
  }
);

UnityGame.displayName = 'UnityGame';

export default UnityGame;

const styles = StyleSheet.create({
  unity: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
});
