/**
 * Hello World - SimplyTerm Example Plugin v1.1.1
 *
 * Demonstrates:
 * - Plugin lifecycle (onLoad / onUnload)
 * - Notifications
 * - Status bar item with dynamic updates
 * - Command registration
 * - Session awareness
 */

window.SimplyTermPlugins = window.SimplyTermPlugins || {};

window.SimplyTermPlugins["com.simplyterm.hello-world"] = {
  init(api) {
    // Show a welcome notification
    api.showNotification("Hello World v1.1.1 loaded!", "success");

    // Add a status bar item showing active session count
    const sessions = api.getSessions ? api.getSessions() : [];
    const statusItem = api.addStatusBarItem({
      id: "hello-status",
      text: `Sessions: ${sessions.length}`,
      icon: "terminal",
      tooltip: "Hello World Plugin - Active sessions",
      position: "right",
      onClick: () => {
        const current = api.getSessions ? api.getSessions() : [];
        api.showNotification(
          `You have ${current.length} active session(s)`,
          "info"
        );
      },
    });

    // Register a command in the command palette
    api.registerCommand({
      id: "hello-world.greet",
      title: "Hello: Say Hello",
      handler: () => {
        api.showNotification("Hello from SimplyTerm! v1.1.1", "info");
      },
    });

    // Cleanup on unload
    api.onUnload(() => {
      statusItem.dispose();
    });
  },
};
