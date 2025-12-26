# Quick Start Guide - React Native Unity Game

This project is a React Native Expo app with Unity integration for mobile gaming.

## What's Been Set Up

✅ React Native (Expo) project
✅ Unity view component
✅ Game screen with controls (Pause, Resume, Restart)
✅ Unity-React Native communication bridge
✅ Android build configuration for Unity
✅ Navigation with game tab

## Project Structure

```
hun/
├── app/
│   ├── (tabs)/
│   │   ├── index.tsx          # Home screen
│   │   ├── game.tsx           # Unity game screen ⭐
│   │   ├── explore.tsx        # Explore screen
│   │   └── _layout.tsx        # Tab navigation
│   └── _layout.tsx
├── components/
│   └── UnityView.tsx          # Unity component wrapper ⭐
├── utils/
│   └── unityBridge.ts         # Unity communication helpers ⭐
├── android/
│   ├── UnityExports/          # Place Unity export here ⭐
│   │   └── unityLibrary/      # Unity library module
│   ├── app/build.gradle       # Modified for Unity
│   └── settings.gradle        # Modified for Unity
└── UnityScripts/
    └── ReactNativeBridge.cs   # Example Unity C# script ⭐
```

## Running the App

### 1. Install Dependencies
```bash
cd hun
npm install
```

### 2. Run on Android
```bash
npm run android
```

The app will:
- Install on your Android device/emulator
- Show 3 tabs: Home, Game, Explore
- The Game tab contains the Unity integration

### 3. Run Development Server
```bash
npm start
```

## Adding Your Unity Game

### Step 1: Prepare Your Unity Project

1. Open your Unity project
2. Install the Unity Export package for React Native if needed
3. Add the `ReactNativeBridge.cs` script to your Unity project
   - Copy from `hun/UnityScripts/ReactNativeBridge.cs`
   - Place in `Assets/Scripts/` in your Unity project
4. Create a GameObject named "GameController" in your main scene
5. Attach the `ReactNativeBridge.cs` script to it

### Step 2: Configure Unity Build Settings

1. **File → Build Settings**
2. Select **Android** platform
3. Set these Player Settings:
   - **Minimum API Level**: 24 (Android 7.0)
   - **Scripting Backend**: IL2CPP
   - **Target Architectures**: ARM64 ✓ (must be checked)
   - **Install Location**: Auto
4. **Important**: Check ✅ "Export Project"

### Step 3: Export Unity Project

1. In Build Settings, click **Export**
2. Navigate to: `hun/android/UnityExports/`
3. Export the project there
4. This will create/update the `unityLibrary` folder

### Step 4: Rebuild the App

```bash
cd hun
npm run android
```

## Unity ↔ React Native Communication

### From React Native to Unity

```typescript
import { UnityBridge } from '@/utils/unityBridge';

// Send message to Unity GameObject
UnityBridge.sendMessage('GameController', 'StartGame', 'level1');

// Pause game
UnityBridge.pauseGame();

// Resume game
UnityBridge.resumeGame();

// Restart game
UnityBridge.restartGame();
```

### From Unity to React Native

```csharp
// In your Unity C# script
public class GameController : MonoBehaviour
{
    void SendScore(int score)
    {
        // Send to React Native
        UnityMessageManager.Instance.SendMessageToRN("score:" + score);
    }
}
```

React Native receives it in the `onUnityMessage` handler:

```typescript
const handleUnityMessage = (message: string) => {
  if (message.startsWith('score:')) {
    const score = parseInt(message.split(':')[1]);
    setScore(score);
  }
};
```

## Customizing the Game Screen

Edit [app/(tabs)/game.tsx](app/(tabs)/game.tsx) to:
- Add custom controls
- Change the UI/styling
- Add game-specific features
- Handle Unity messages differently

Example:
```typescript
// Add a custom button
<TouchableOpacity onPress={() => {
  UnityBridge.sendMessage('Player', 'Jump', '');
}}>
  <Text>Jump</Text>
</TouchableOpacity>
```

## Common Unity Messages

The example `ReactNativeBridge.cs` supports these methods:

| Method | Parameters | Description |
|--------|------------|-------------|
| `Pause` | "true" or "false" | Pause/resume game |
| `Restart` | "" | Restart the game |
| `StartGame` | "level1" | Start with specific level |
| `SetPlayerData` | JSON string | Send player data |
| `TestMessage` | any string | Test communication |

## Debugging

### Check Unity is loaded
Look for this in the Game screen header:
- 🟢 "Connected" - Unity loaded successfully
- "Loading Unity..." - Still initializing

### View Unity messages
Messages from Unity appear at the bottom of the game screen in the "Unity Messages" section.

### Check logs
```bash
# Android logs
npx react-native log-android

# Or use Android Studio logcat
```

### Test communication
Press the "Test" button in the game screen to send a test message to Unity.

## Troubleshooting

### "Unity not loading"
1. Ensure Unity is exported to `android/UnityExports/unityLibrary/`
2. Check that `settings.gradle` includes `:unityLibrary`
3. Rebuild: `cd android && ./gradlew clean && cd .. && npm run android`

### Build errors
1. Make sure Unity export settings are correct (IL2CPP, ARM64)
2. Check minimum SDK version is 24 or higher
3. Clean and rebuild:
   ```bash
   cd hun/android
   ./gradlew clean
   cd ..
   npm run android
   ```

### Messages not working
1. Verify GameObject name matches (e.g., "GameController")
2. Check Unity script method names match
3. Look for errors in logcat/console

## Files You'll Edit Most

1. **[app/(tabs)/game.tsx](app/(tabs)/game.tsx)** - Game screen UI and controls
2. **[utils/unityBridge.ts](utils/unityBridge.ts)** - Add custom Unity communication methods
3. **Your Unity C# scripts** - Game logic and React Native communication

## Next Steps

1. ✅ Run the app to see the starter template
2. ✅ Export your Unity game to `android/UnityExports/`
3. ✅ Rebuild the app
4. ✅ Test Unity ↔ React Native communication
5. ✅ Customize the game screen UI
6. ✅ Add your game-specific features

## Resources

- [Full Unity Integration Guide](UNITY_INTEGRATION.md)
- [React Native Unity Package](https://github.com/azesmway/react-native-unity)
- [Expo Documentation](https://docs.expo.dev/)
- [Unity Android Export](https://docs.unity3d.com/Manual/android-BuildProcess.html)

## Getting Help

- Check the [UNITY_INTEGRATION.md](UNITY_INTEGRATION.md) for detailed docs
- Review the example scripts in `UnityScripts/`
- Check React Native logs: `npx react-native log-android`
- Check Unity logs in Android Studio logcat

---

**Ready to start?** Run `npm run android` and tap the Game tab! 🎮
