/**
 * App screens a notification can open when tapped. The keys are a contract
 * with the SplitPe app (src/services/notificationNavigation.js
 * SCREEN_TARGETS) and functions/index.js (NOTIFICATION_SCREENS) — add a new
 * key to all three. "" = no screen: the tap opens the app's Notifications.
 * An app too old to know a key also falls back to Notifications.
 */
export type ScreenKey =
  | ""
  | "home" | "groups" | "activity" | "profile"
  | "add_expense" | "create_group" | "add_friend" | "friends"
  | "balances" | "insights" | "personal" | "recurring"
  | "invite" | "features" | "notification_settings" | "appearance" | "help" | "notifications";

export const SCREENS: { key: ScreenKey; label: string; group: string }[] = [
  { key: "", label: "Notifications list (default)", group: "Default" },
  { key: "home", label: "Home", group: "Tabs" },
  { key: "groups", label: "Groups", group: "Tabs" },
  { key: "activity", label: "Activity", group: "Tabs" },
  { key: "profile", label: "Profile", group: "Tabs" },
  { key: "add_expense", label: "Add Expense", group: "Actions" },
  { key: "create_group", label: "Create Group", group: "Actions" },
  { key: "add_friend", label: "Add Friend", group: "Actions" },
  { key: "invite", label: "Invite Friends", group: "Actions" },
  { key: "balances", label: "Balances (who owes whom)", group: "Money" },
  { key: "friends", label: "Friends", group: "Money" },
  { key: "insights", label: "Insights", group: "Money" },
  { key: "personal", label: "Personal Expenses", group: "Money" },
  { key: "recurring", label: "Recurring Expenses (app 1.5.0+)", group: "Money" },
  { key: "features", label: "Features", group: "App" },
  { key: "notification_settings", label: "Notification Settings", group: "App" },
  { key: "appearance", label: "Appearance (dark mode)", group: "App" },
  { key: "help", label: "Help & Support", group: "App" },
  { key: "notifications", label: "Notifications list", group: "App" },
];

export const screenLabel = (key?: string | null) => (key ? SCREENS.find((s) => s.key === key)?.label || key : "Notifications list");
