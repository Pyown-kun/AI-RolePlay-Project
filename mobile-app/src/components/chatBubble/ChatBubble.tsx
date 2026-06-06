import React from 'react'
import {
  Text,
  View,
} from 'react-native'

import { chatThemes } from './chatTheme'

type ThemeKey =
  keyof typeof chatThemes

type Props = {
  message: string
  sender: 'user' | 'bot'
  time?: string
  theme?: ThemeKey
}

export default function ChatBubble({
  message,
  sender,
  time,
  theme = 'vintage',
}: Props) {
  const currentTheme =
    chatThemes[theme]

  const isUser =
    sender === 'user'

  return (
    <View
      className={`px-4 mb-4 ${
        isUser
          ? 'items-end'
          : 'items-start'
      }`}
    >
      <View
        style={{
          backgroundColor: isUser
            ? currentTheme.senderBg
            : currentTheme.receiverBg,

          borderColor:
            currentTheme.border,
        }}
        className={`
          max-w-[82%]
          rounded-[28px]
          border-2
          px-5
          py-4
          shadow-md
          ${
            isUser
              ? 'rounded-br-md'
              : 'rounded-bl-md'
          }
        `}
      >
        <Text
          style={{
            color:
              currentTheme.text,
          }}
          className="text-[16px] leading-6 font-medium"
        >
          {message}
        </Text>

        {time && (
          <Text
            style={{
              color:
                currentTheme.border,
            }}
            className="text-[11px] mt-2 self-end"
          >
            {time}
          </Text>
        )}
      </View>
    </View>
  )
}