
export type Chat = {
  id: string;
  name: string;
  message: string;
  time: string;
  unread: number;
  avatar: string;
  pinned: boolean;
  description?: string;
  type?: string;
  channelType?: string;
  members?: string[];
  muted?: boolean;
};

export const chats: Chat[] = [
  {
    id: 'channel-1',
    name: 'Tech News',
    message: 'Welcome to our channel!',
    time: '10:30',
    unread: 0,
    avatar: 'T',
    pinned: false,
    type: 'channel',
    description: 'Daily technology news.',
    channelType: 'Public',
  },
  {
    id: 'contact-1',
    name: 'Ahmed Ali',
    message: 'مرحبا',
    time: 'Now',
    unread: 0,
    avatar: 'A',
    pinned: false,
  },
  {
    id: '1',
    name: 'Sara Ahmed',
    message: 'بتحبيني؟',
    time: 'Now',
    unread: 2,
    avatar: 'S',
    pinned: true,
  },
  {
    id: '2',
    name: 'Mohammed Ali',
    message: 'See you tomorrow.',
    time: '09:45',
    unread: 0,
    avatar: 'M',
    pinned: true,
  },
  {
    id: 'group-1',
    type: 'group',
    description: 'Our family group.',
    members: ['1', '2', '5'],
    muted: true,
    name: 'Family Group',
    message: 'Mom: Good morning ❤️',
    time: 'Yesterday',
    unread: 5,
    avatar: 'F',
    pinned: false,
  },
  {
    id: 'group-2',
    type: 'group',
    description: 'Study group.',
    members: ['3', '4', '6'],
    name: 'University Friends',
    message: 'We have a new assignment.',
    time: 'Yesterday',
    unread: 0,
    avatar: 'U',
    pinned: false,
  },
  {
    id: '5',
    name: 'Omar Khaled',
    message: 'Thank you!',
    time: 'Monday',
    unread: 0,
    avatar: 'O',
    pinned: false,
  },
];

export const messagesByChat: {
  [key: string]: {
    id: string;
    text: string;
    time: string;
    sender: string;
    senderName?: string;
  }[];
} = {
  '1': [
    {
      id: '1',
      text: 'Hello! How are you?',
      time: '10:20',
      sender: 'other',
    },
    {
      id: '2',
      text: 'I am fine, thank you!',
      time: '10:22',
      sender: 'me',
    },
    {
      id: '3',
      text: 'Are you free today?',
      time: '10:25',
      sender: 'other',
    },
    {
      id: '4',
      text: 'بتحبيني؟',
      time: 'Now',
      sender: 'me',
    },
  ],

  'group-1': [
    { id: '1', text: 'Good morning everyone', time: '08:00', sender: 'other', senderName: 'Sara Ahmed' },
    { id: '2', text: 'Good morning!', time: '08:05', sender: 'other', senderName: 'Ahmed Ali' },
    { id: '3', text: 'Have a nice day', time: '08:10', sender: 'me' },
  ],

  'group-2': [
    { id: '1', text: 'We have a new assignment.', time: '12:00', sender: 'other', senderName: 'Khaled Omar' },
    { id: '2', text: 'When is the deadline?', time: '12:03', sender: 'other', senderName: 'Yousef Samir' },
  ],

  'contact-1': [
    {
      id: '1',
      text: 'مرحبا',
      time: 'Now',
      sender: 'me',
    },
  ],
};

export const contacts = [
  {
    id: '1',
    name: 'Ahmed Ali',
    status: 'online',
    avatar: 'A',
  },
  {
    id: '2',
    name: 'Fatima Hassan',
    status: 'last seen recently',
    avatar: 'F',
  },
  {
    id: '3',
    name: 'Khaled Omar',
    status: 'online',
    avatar: 'K',
  },
  {
    id: '4',
    name: 'Mohammed Saleh',
    status: 'last seen yesterday',
    avatar: 'M',
  },
  {
    id: '5',
    name: 'Sara Ahmed',
    status: 'online',
    avatar: 'S',
  },
  {
    id: '6',
    name: 'Yousef Samir',
    status: 'last seen recently',
    avatar: 'Y',
  },
];
