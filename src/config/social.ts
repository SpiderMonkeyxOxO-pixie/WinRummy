import type { SocialChannel } from "@app-types/social";

export const SOCIAL_CHANNELS: readonly SocialChannel[] = [
  {
    id: "whatsapp",
    label: "WhatsApp Channel",
    description: "Follow for updates.",
    url: "https://www.whatsapp.com/channel/0029Vb8RRnNCxoB2y0S6XC1W",
    kind: "community",
  },
  {
    id: "telegram",
    label: "Telegram Group",
    description: "Join the community discussion.",
    url: "https://t.me/addlist/lqAbWOpr_wk2MzZi",
    kind: "community",
  },
  {
    id: "facebook",
    label: "Facebook Page",
    description: "Follow for updates.",
    url: "https://www.facebook.com/share/1D55bKUP9X/?mibextid=wwXIfr",
    kind: "community",
  },
  {
    id: "support",
    label: "Support Chat (Third-Party, Unverified)",
    description: "External live-chat link. We have not verified who operates it.",
    url: "https://www.winrummysupport.com/chat/pc/v6/index.html?sysnum=35653814f1804b1baad2585bcead5f6f",
    kind: "support",
  },
] as const;
