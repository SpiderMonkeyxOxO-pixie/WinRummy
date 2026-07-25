export type SocialChannelKind = "community" | "support";
export type SocialChannelId = "whatsapp" | "telegram" | "facebook" | "support";

export interface SocialChannel {
  readonly id: SocialChannelId;
  readonly label: string;
  readonly description: string;
  readonly url: string;
  readonly kind: SocialChannelKind;
}
