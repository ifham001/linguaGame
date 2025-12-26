# Unity Integration Guide

This project integrates Unity game engine with React Native using Expo.

## Setup Complete

The following has been configured:

1. **React Native Unity Package**: `@azesmway/react-native-unity` installed
2. **Unity Component**: Created at `components/UnityView.tsx`
3. **Game Screen**: Created at `app/(tabs)/game.tsx`
4. **Android Configuration**:
   - Unity library linked in `android/settings.gradle`
   - Dependencies added to `android/app/build.gradle`
5. **Navigation**: Game tab added to the bottom navigation

## Project Structure

```
hun/
├── android/
│   └── UnityExports/          # Unity exported Android project
│       └── unityLibrary/       # Unity library module
├── app/
│   └── (tabs)/
│       └── game.tsx            # Unity game screen
├── components/
│   └── UnityView.tsx           # Unity view component
└── utils/
    └── unityBridge.ts          # Helper for Unity communication
```

## Running the App

### Android

1. **Build the Android app**:
   ```bash
   cd hun
   npm run android
   ```

2. **Start the Metro bundler** (if not started automatically):
   ```bash
   npm start
   ```

### Development

```bash
cd hun
npm start
```

## Unity Communication

### Sending Messages from React Native to Unity

```typescript
import { UnityBridge } from '@/utils/unityBridge';

// Send a custom message
UnityBridge.sendMessage('GameController', 'StartGame', 'level1');

// Pause/Resume game
UnityBridge.pauseGame();
UnityBridge.resumeGame();

// Restart game
UnityBridge.restartGame();

// Set player data
UnityBridge.setPlayerData('PlayerName', 100);
```

### Receiving Messages from Unity to React Native

In your Unity C# scripts, send messages like this:

```csharp
// In Unity C# script
public void SendScoreToReactNative(int score)
{
    UnityMessageManager.Instance.SendMessageToRN("score:" + score);
}
```

Then handle them in React Native:

```typescript
const handleUnityMessage = (message: string) => {
  console.log('Message from Unity:', message);
  if (message.startsWith('score:')) {
    const score = message.split(':')[1];
    // Update your state
  }
};

<UnityGame onUnityMessage={handleUnityMessage} />
```

## Unity Export Instructions

When exporting your Unity project:

1. **Build Settings** in Unity:
   - Platform: Android
   - Export Project: Checked ✓
   - Export to: `hun/android/UnityExports`

2. **Player Settings**:
   - Minimum API Level: 24 or higher
   - Scripting Backend: IL2CPP
   - Target Architectures: ARM64 (required)

3. **Export**:
   - File → Build Settings
   - Select Android
   - Check "Export Project"
   - Export to the `android/UnityExports` folder

## Common Unity GameObjects for Communication

Create these GameObjects in your Unity scene:

- **GameController**: Main game controller
  - Methods: `StartGame`, `Pause`, `Resume`, `Restart`

- **PlayerManager**: Player data management
  - Methods: `SetPlayerData`, `UpdateScore`

- **SceneManager**: Scene transitions
  - Methods: `LoadScene`, `ReloadCurrentScene`

## Troubleshooting

### Build Issues

1. **Clean build**:
   ```bash
   cd hun/android
   ./gradlew clean
   ```

2. **Rebuild**:
   ```bash
   cd hun
   npm run android
   ```

### Unity not loading

- Ensure Unity library is properly exported
- Check that minSdkVersion is compatible (24+)
- Verify ARM64 architecture is enabled

### Performance

- Use `androidKeepPlayerMounted={true}` to keep Unity loaded between screen switches
- Consider pausing Unity when not on the game screen to save battery

## Example Unity C# Script

```csharp
using UnityEngine;

public class ReactNativeBridge : MonoBehaviour
{
    // Call this from React Native
    public void StartGame(string level)
    {
        Debug.Log("Starting game with level: " + level);
        // Your game logic
    }

    // Send message to React Native
    void SendScore(int score)
    {
        UnityMessageManager.Instance.SendMessageToRN("score:" + score.ToString());
    }

    // Pause/Resume handling
    public void Pause(string isPaused)
    {
        bool pause = bool.Parse(isPaused);
        Time.timeScale = pause ? 0 : 1;
    }
}
```

## Next Steps

1. Export your Unity project to `android/UnityExports`
2. Add C# scripts in Unity to handle React Native messages
3. Test the integration by running the Android app
4. Customize the `game.tsx` screen with your UI controls

## Resources

- [React Native Unity Documentation](https://github.com/azesmway/react-native-unity)
- [Unity Android Export Guide](https://docs.unity3d.com/Manual/android-BuildProcess.html)
- [Expo Documentation](https://docs.expo.dev/)
