using UnityEngine;

/// <summary>
/// Example Unity script for React Native integration
/// Place this script in your Unity project's Assets/Scripts folder
/// Attach it to a GameObject named "GameController" in your scene
/// </summary>
public class ReactNativeBridge : MonoBehaviour
{
    private bool isPaused = false;
    private int currentScore = 0;

    void Start()
    {
        Debug.Log("ReactNativeBridge initialized");
        SendMessageToReactNative("unity_ready");
    }

    #region Methods called from React Native

    /// <summary>
    /// Called when React Native wants to pause/resume the game
    /// </summary>
    public void Pause(string isPausedStr)
    {
        isPaused = bool.Parse(isPausedStr);
        Time.timeScale = isPaused ? 0 : 1;

        Debug.Log("Game " + (isPaused ? "paused" : "resumed"));
        SendMessageToReactNative(isPaused ? "game_paused" : "game_resumed");
    }

    /// <summary>
    /// Called when React Native wants to restart the game
    /// </summary>
    public void Restart(string message)
    {
        Debug.Log("Restarting game...");
        currentScore = 0;
        Time.timeScale = 1;
        isPaused = false;

        // Reset your game state here
        // Example: UnityEngine.SceneManagement.SceneManager.LoadScene(
        //     UnityEngine.SceneManagement.SceneManager.GetActiveScene().name
        // );

        SendMessageToReactNative("game_restarted");
        UpdateScore(0);
    }

    /// <summary>
    /// Test method to receive messages from React Native
    /// </summary>
    public void TestMessage(string message)
    {
        Debug.Log("Received test message from React Native: " + message);
        SendMessageToReactNative("test_received:" + message);
    }

    /// <summary>
    /// Start the game with a specific level
    /// </summary>
    public void StartGame(string level)
    {
        Debug.Log("Starting game with level: " + level);
        Time.timeScale = 1;
        isPaused = false;
        currentScore = 0;

        // Your level loading logic here
        SendMessageToReactNative("game_started:" + level);
    }

    /// <summary>
    /// Receive player data from React Native
    /// </summary>
    public void SetPlayerData(string jsonData)
    {
        Debug.Log("Received player data: " + jsonData);

        // Parse JSON data
        // Example using Unity's JsonUtility:
        // PlayerData data = JsonUtility.FromJson<PlayerData>(jsonData);

        SendMessageToReactNative("player_data_received");
    }

    #endregion

    #region Methods to send data to React Native

    /// <summary>
    /// Send a message to React Native
    /// </summary>
    private void SendMessageToReactNative(string message)
    {
        #if UNITY_ANDROID
        try
        {
            AndroidJavaClass jc = new AndroidJavaClass("com.unity3d.player.UnityPlayer");
            AndroidJavaObject activity = jc.GetStatic<AndroidJavaObject>("currentActivity");
            activity.Call("receiveUnityMessage", message);
        }
        catch (System.Exception e)
        {
            Debug.LogWarning("Could not send message to React Native: " + e.Message);
        }
        #elif UNITY_IOS
        // iOS implementation would go here
        Debug.Log("iOS: Sending message to React Native: " + message);
        #else
        Debug.Log("Editor: Would send to React Native: " + message);
        #endif
    }

    /// <summary>
    /// Update and send score to React Native
    /// </summary>
    public void UpdateScore(int newScore)
    {
        currentScore = newScore;
        SendMessageToReactNative("score:" + currentScore);
    }

    /// <summary>
    /// Send level complete message
    /// </summary>
    public void LevelComplete(int level, int stars)
    {
        string message = string.Format("level_complete:{{\"level\":{0},\"stars\":{1}}}", level, stars);
        SendMessageToReactNative(message);
    }

    /// <summary>
    /// Send game over message
    /// </summary>
    public void GameOver(int finalScore)
    {
        SendMessageToReactNative("game_over:" + finalScore);
    }

    #endregion

    #region Example Game Logic

    // Example: Call this when player scores
    void OnPlayerScored(int points)
    {
        currentScore += points;
        UpdateScore(currentScore);
    }

    // Example: Detect input
    void Update()
    {
        if (isPaused) return;

        // Your game logic here
        // Example:
        // if (Input.GetKeyDown(KeyCode.Space))
        // {
        //     OnPlayerScored(10);
        // }
    }

    #endregion
}

/// <summary>
/// Example data structure for player data
/// </summary>
[System.Serializable]
public class PlayerData
{
    public string name;
    public int score;
}
