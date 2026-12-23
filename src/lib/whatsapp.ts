export const enquiryId = (date: string) => `SEA-${date.replaceAll("-", "")}-${Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, "0")}`;
export const lines = (head: string[], fields: [string, string][], tail: string[] = []) => [...head, ...fields.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`), ...tail].join("\n");
