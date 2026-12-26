// The prefix exists at creation, before a title, provider status or snooze reaches the client.
export const botStatusPrefix = "bot-prototype-";
export function isBotStatusThread(id: string) {
  return id.startsWith(botStatusPrefix);
}
