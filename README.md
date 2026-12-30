# Telegram Clone

A user interface prototype of Telegram with 20 screens, built with React Native, Expo and Expo Router. It uses fictional local data only. There is no server and no real SMS.

## How to run

```bash
npm install
npx expo start -c
```

Then scan the QR code with Expo Go on your phone.

## Demo verification code

**12345**

## Screens

| No. | Screen | File |
|---|---|---|
| 1 | Welcome | `index.tsx` |
| 2 | Phone Number | `phone-number.tsx` |
| 3 | Verification Code | `verification-code.tsx` |
| 4 | Chat List | `chat-list.tsx` |
| 5 | Global Search | `global-search.tsx` |
| 6 | Contacts | `contacts.tsx` |
| 7 | New Message | `new-message.tsx` |
| 8 | Private Chat | `private-chat.tsx` |
| 9 | Contact Profile | `contact-profile.tsx` |
| 10 | Shared Media | `shared-media.tsx` |
| 11 | Media Viewer | `media-viewer.tsx` |
| 12 | Group Chat | `group-chat.tsx` |
| 13 | Group Information | `group-information.tsx` |
| 14 | New Group: Select Members | `new-group-select.tsx` |
| 15 | New Group: Details | `new-group-details.tsx` |
| 16 | Channel Feed | `channel-feed.tsx` |
| 17 | Channel Information | `channel-information.tsx` |
| 18 | New Channel | `new-channel.tsx` |
| 19 | Settings | `settings.tsx` |
| 20 | Chat Appearance | `chat-appearance.tsx` |

## Project structure

```text
telegram-clone/
├── assets/                 images and icons
├── src/
│   ├── app/                screens (Expo Router)
│   │   ├── _layout.tsx     providers and navigation stack
│   │   └── ... the 20 screen files listed above
│   ├── components/
│   │   └── MessageBubble.tsx   reusable message bubble
│   ├── context/
│   │   ├── ChatContext.tsx     shared chats and messages
│   │   └── ThemeContext.tsx    shared color, background and text size
│   ├── data/
│   │   └── chat-data.ts        sample chats, messages and contacts
│   ├── storage/
│   │   └── chat-storage.ts     save and load with AsyncStorage
│   ├── constants/          from the Expo template
│   └── hooks/              from the Expo template
├── app.json
├── package.json
└── tsconfig.json
```

The project also contains some default files from the Expo template.

## Main features

- Simulated sign-in with a fixed code
- Private chats, group chats and channels
- Search in chats and messages
- Create a new group or channel
- Light and dark chat themes, accent color and text size
- Data is saved on the device with AsyncStorage
