import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

import { chats as startChats, messagesByChat as startMessages, type Chat } from '../data/chat-data';
import { loadChatData, saveChatData } from '../storage/chat-storage';

type Message = { id: string; text: string; time: string; sender: string; senderName?: string };
type Messages = { [key: string]: Message[] };

type ChatContextType = {
  chats: Chat[];
  messagesByChat: Messages;
  addChat: (chat: Chat) => void;
  sendMessage: (chatId: string, message: Message) => void;
  updateChat: (chat: Chat) => void;
  deleteChat: (chatId: string) => void;
};

const ChatContext = createContext<ChatContextType | null>(null);

export function ChatProvider({ children }: { children: ReactNode }) {
  const [chats, setChats] = useState<Chat[]>(startChats);
  const [messagesByChat, setMessagesByChat] = useState<Messages>(startMessages);
  const [isReady, setIsReady] = useState(false);

  // load the saved data once
  useEffect(() => {
    async function load() {
      const saved = await loadChatData();
      if (saved) {
        setChats(saved.chats);
        setMessagesByChat(saved.messagesByChat);
      }
      setIsReady(true);
    }
    load();
  }, []);

  // save every time the data changes
  useEffect(() => {
    if (isReady) {
      saveChatData({ chats, messagesByChat });
    }
  }, [chats, messagesByChat, isReady]);

  function addChat(chat: Chat) {
    setChats([chat, ...chats]);
    setMessagesByChat({ ...messagesByChat, [chat.id]: [] });
  }

  function sendMessage(chatId: string, message: Message) {
    const oldMessages = messagesByChat[chatId] || [];
    setMessagesByChat({ ...messagesByChat, [chatId]: [...oldMessages, message] });

    // move this chat to the top of the list
    const chat = chats.find((item) => item.id === chatId);
    if (chat) {
      const others = chats.filter((item) => item.id !== chatId);
      setChats([{ ...chat, message: message.text, time: 'Now' }, ...others]);
    }
  }

  function updateChat(updated: Chat) {
    setChats(chats.map((item) => (item.id === updated.id ? updated : item)));
  }

  function deleteChat(chatId: string) {
    setChats(chats.filter((item) => item.id !== chatId));
  }

  if (!isReady) {
    return null;
  }

  return (
    <ChatContext.Provider
      value={{ chats, messagesByChat, addChat, sendMessage, updateChat, deleteChat }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChats() {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChats must be inside ChatProvider');
  }
  return context;
}
