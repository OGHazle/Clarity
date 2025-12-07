export type Sender = 'user' | 'bot';

export interface Message {
  id: number;
  sender: Sender;
  text: string;
}