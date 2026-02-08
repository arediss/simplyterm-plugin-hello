/**
 * Hello World - SimplyTerm Example Plugin
 *
 * Demonstrates:
 * - Plugin lifecycle (onLoad / onUnload)
 * - Notifications
 * - Status bar item
 * - Command registration
 */

window.SimplyTermPlugins = window.SimplyTermPlugins || {};

window.SimplyTermPlugins["com.simplyterm.hello-world"] = {
  init(api) {
    // Show a welcome notification
    api.showNotification("Hello World plugin loaded!", "success");

    // Add a status bar item
    const statusItem = api.addStatusBarItem({
      id: "hello-status",
      text: "Hello!",
      icon: "smile",
      tooltip: "Hello World Plugin",
      position: "right",
      onClick: () => {
        api.showNotification("Hello from SimplyTerm! 👋", "info");
      },
    });

    // Register a command in the command palette
    api.registerCommand({
      id: "hello-world.greet",
      title: "Hello: Say Hello",
      handler: () => {
        api.showNotification("Hello, SimplyTerm user!", "info");
      },
    });

    // Cleanup on unload
    api.onUnload(() => {
      statusItem.dispose();
    });
  },
};
