# React Native + Unity Game Integration

A React Native Expo application with Unity game engine integration for Android.

## 🎮 What You Have

This is a fully configured React Native + Unity hybrid app with:

- ✅ **React Native UI** - Built with Expo and TypeScript
- ✅ **Unity Game View** - Embedded Unity player in React Native
- ✅ **Bi-directional Communication** - Send/receive messages between Unity and React Native
- ✅ **Game Controls** - Pause, Resume, Restart, and custom controls
- ✅ **Android Configuration** - Fully set up for Android builds
- ✅ **Example Scripts** - Unity C# script templates included

## 📁 What Was Created

### New Files
- [app/(tabs)/game.tsx](app/(tabs)/game.tsx) - Unity game screen with controls
- [components/UnityView.tsx](components/UnityView.tsx) - Unity view component wrapper
- [utils/unityBridge.ts](utils/unityBridge.ts) - Helper functions for Unity communication
- [UnityScripts/ReactNativeBridge.cs](UnityScripts/ReactNativeBridge.cs) - Example Unity C# script
- [QUICKSTART.md](QUICKSTART.md) - Quick start guide
- [UNITY_INTEGRATION.md](UNITY_INTEGRATION.md) - Detailed integration guide

### Modified Files
- [android/settings.gradle](android/settings.gradle) - Added Unity library
- [android/app/build.gradle](android/app/build.gradle) - Added Unity dependency
- [app/(tabs)/_layout.tsx](app/(tabs)/_layout.tsx) - Added Game tab
- [app/(tabs)/index.tsx](app/(tabs)/index.tsx) - Updated welcome screen
- [package.json](package.json) - Added `@azesmway/react-native-unity`

## 🚀 Quick Start

### 1. Run the App Now (Without Unity Game)
```bash
cd hun
npm install
npm run android
```

This will run the app with a placeholder Unity view.

### 2. Add Your Unity Game

**In Unity:**
1. Copy `UnityScripts/ReactNativeBridge.cs` to your Unity project's `Assets/Scripts/`
2. Create a GameObject named "GameController" and attach the script
3. File → Build Settings → Android
4. Set: IL2CPP, ARM64, Min API 24
5. Check "Export Project" ✓
6. Export to: `hun/android/UnityExports/`

**In React Native:**
```bash
cd hun
npm run android
```

The app will rebuild with your Unity game integrated!

## 📱 App Structure

```
┌─────────────────────────┐
│   React Native App      │
│  ┌──────────────────┐   │
│  │  Tab Navigation  │   │
│  │  ┌────┬────┬────┐│   │
│  │  │Home│Game│Exp │   │
│  │  └────┴────┴────┘│   │
│  └──────────────────┘   │
│         ↓                │
│  ┌──────────────────┐   │
│  │   Unity View     │   │
│  │  ┌────────────┐  │   │
│  │  │            │  │   │
│  │  │ Your Unity │  │   │
│  │  │    Game    │  │   │
│  │  │            │  │   │
│  │  └────────────┘  │   │
│  │  [Pause][Resume] │   │
│  └──────────────────┘   │
└─────────────────────────┘
```

## 🔄 Communication Flow

### React Native → Unity
```typescript
// In React Native
UnityBridge.sendMessage('GameController', 'StartGame', 'level1');
```
```csharp
// In Unity C#
public void StartGame(string level)
{
    Debug.Log("Starting level: " + level);
}
```

### Unity → React Native
```csharp
// In Unity C#
UnityMessageManager.Instance.SendMessageToRN("score:100");
```
```typescript
// In React Native
const handleUnityMessage = (message: string) => {
    if (message.startsWith('score:')) {
        const score = parseInt(message.split(':')[1]);
        console.log('Score:', score);
    }
};
```

## 🎯 Key Features

### Game Screen Features
- Real-time Unity game rendering
- Connection status indicator
- Score display
- Control buttons (Pause, Resume, Restart)
- Message log from Unity
- Full-screen game view

### Unity Bridge Features
```typescript
// Available methods
UnityBridge.pauseGame()
UnityBridge.resumeGame()
UnityBridge.restartGame()
UnityBridge.setPlayerData(name, score)
UnityBridge.sendMessage(gameObject, method, message)
```

## 📖 Documentation

- **[QUICKSTART.md](QUICKSTART.md)** - Step-by-step setup guide
- **[UNITY_INTEGRATION.md](UNITY_INTEGRATION.md)** - Detailed integration documentation
- **[UnityScripts/ReactNativeBridge.cs](UnityScripts/ReactNativeBridge.cs)** - Example Unity script

## 🛠️ Development Commands

```bash
# Start development server
npm start

# Run on Android
npm run android

# Run on iOS (requires additional setup)
npm run ios

# Clean build
cd android && ./gradlew clean && cd ..
```

## 📦 Dependencies Added

- `@azesmway/react-native-unity` - Unity integration for React Native
- Expo packages (already included)
- React Navigation (already included)

## 🔧 Configuration

The Android configuration has been updated to:
1. Include the Unity library module
2. Link Unity dependencies
3. Support IL2CPP and ARM64 architectures
4. Handle Unity lifecycle events

## 🎨 Customization

### Change Game Screen UI
Edit [app/(tabs)/game.tsx](app/(tabs)/game.tsx):
```typescript
// Add custom buttons
<TouchableOpacity onPress={() => {
  UnityBridge.sendMessage('Player', 'CustomAction', '');
}}>
  <Text>Custom Button</Text>
</TouchableOpacity>
```

### Add Unity Communication Methods
Edit [utils/unityBridge.ts](utils/unityBridge.ts):
```typescript
static jumpPlayer() {
  this.sendMessage('Player', 'Jump', '');
}
```

### Unity GameObject Methods
Edit your Unity C# script:
```csharp
public void CustomMethod(string data)
{
    // Your game logic
    SendMessageToReactNative("custom_response:" + data);
}
```

## 📊 Project Stats

- **Platform**: Android (iOS requires additional setup)
- **React Native**: 0.81.5
- **Expo**: ~54.0
- **Unity Integration**: @azesmway/react-native-unity
- **Language**: TypeScript

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Unity not loading | Export Unity to `android/UnityExports/unityLibrary/` |
| Build fails | Check Unity settings: IL2CPP, ARM64, Min API 24 |
| Messages not working | Verify GameObject name matches in both Unity and React |
| Black screen | Check Unity export completed successfully |

## 🎓 Learning Resources

1. Start with [QUICKSTART.md](QUICKSTART.md)
2. Review the example Unity script in `UnityScripts/`
3. Test the pre-built controls in the Game tab
4. Read [UNITY_INTEGRATION.md](UNITY_INTEGRATION.md) for advanced features

## 💡 Tips

- Use the "Test" button to verify Unity communication
- Check the message log at the bottom of the Game screen
- Unity keeps running when you switch tabs (configurable)
- Use `npm run android` after any Unity export
- Monitor Android logcat for debugging

## 🔗 Related Links

- [React Native Unity Package](https://github.com/azesmway/react-native-unity)
- [Expo Documentation](https://docs.expo.dev/)
- [Unity Android Documentation](https://docs.unity3d.com/Manual/android.html)

## ✨ Next Steps

1. Run the app: `npm run android`
2. Check out the Game tab
3. Export your Unity project
4. Test the integration
5. Customize the UI
6. Build your game!

---

**Need help?** Check [QUICKSTART.md](QUICKSTART.md) or [UNITY_INTEGRATION.md](UNITY_INTEGRATION.md) for detailed guides.

**Ready to play?** Run `npm run android` and tap the 🎮 Game tab!
