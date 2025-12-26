/**
 * Unity Bridge Utilities
 * Helper functions for communicating with Unity
 */

export interface UnityMessage {
  gameObject: string;
  method: string;
  message: string;
}

export class UnityBridge {
  private static unityRef: any = null;

  static setUnityRef(ref: any) {
    this.unityRef = ref;
  }

  /**
   * Send a message to Unity
   * @param gameObject - The name of the GameObject in Unity
   * @param method - The method name to call on the GameObject
   * @param message - The message/data to send
   */
  static sendMessage(gameObject: string, method: string, message: string = '') {
    if (this.unityRef && this.unityRef.current) {
      console.log(`Sending to Unity: ${gameObject}.${method}(${message})`);
      this.unityRef.current.postMessage(gameObject, method, message);
    } else {
      console.warn('Unity reference not set. Cannot send message.');
    }
  }

  /**
   * Pause the Unity game
   */
  static pauseGame() {
    this.sendMessage('GameController', 'Pause', 'true');
  }

  /**
   * Resume the Unity game
   */
  static resumeGame() {
    this.sendMessage('GameController', 'Pause', 'false');
  }

  /**
   * Restart the Unity game
   */
  static restartGame() {
    this.sendMessage('GameController', 'Restart', '');
  }

  /**
   * Set player name or score
   */
  static setPlayerData(playerName: string, score?: number) {
    const data = JSON.stringify({ name: playerName, score: score || 0 });
    this.sendMessage('PlayerManager', 'SetPlayerData', data);
  }
}
