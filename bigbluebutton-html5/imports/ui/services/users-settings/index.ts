import { localUserSettings } from '../../core/local-states/useUserSettings';

// The stored value comes from the join userdata: raw text sent by the
// integration, parsed as JSON when possible. It is checked against the type of
// the default, so a caller never gets a string where it expects a boolean.
const matchDefault = (value: unknown, defaultValue: unknown): unknown => {
  if (typeof defaultValue === 'boolean') {
    return typeof value === 'boolean' ? value : defaultValue;
  }

  if (typeof defaultValue === 'string') {
    if (typeof value === 'string') return value;
    // text such as "2024" or "true" is turned into a number or a boolean by the JSON parse
    if (typeof value === 'number' || typeof value === 'boolean') return String(value);
    return defaultValue;
  }

  if (Array.isArray(defaultValue)) {
    return Array.isArray(value) ? value : defaultValue;
  }

  // null, undefined or an object: nothing to compare with
  return value;
};

export default function getFromUserSettings<T>(setting: string, defaultValue: T): T {
  const userSetting: unknown = localUserSettings()[setting];
  if (userSetting === undefined) return defaultValue;

  return matchDefault(userSetting, defaultValue) as T;
}
