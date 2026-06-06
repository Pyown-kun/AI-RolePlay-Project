import React from 'react'

import {
  TextInput,
  TouchableOpacity,
  View,
  Text,
} from 'react-native'

import { chatThemes } from './chatTheme'

type ThemeKey =
  keyof typeof chatThemes

type Props = {
  value: string
  onChangeText: (
    text: string,
  ) => void
  onSend: () => void
  theme?: ThemeKey
}

export default function ChatInput({
  value,
  onChangeText,
  onSend,
  theme = 'vintage',
}: Props) {
  const currentTheme =
    chatThemes[theme]

  return (
    <View className="absolute bottom-5 left-4 right-4">
      <View
        style={{
          backgroundColor:
            currentTheme.receiverBg,

          borderColor:
            currentTheme.border,
        }}
        className="flex-row items-center border-2 rounded-full px-4 py-2"
      >
        {/* clip icon */}
        <Text
          style={{
            color:
              currentTheme.accent,
          }}
          className="text-2xl mr-3"
        >
          📎
        </Text>

        <TextInput
          value={value}
          onChangeText={
            onChangeText
          }
          placeholder="Type your message..."
          placeholderTextColor={
            currentTheme.border
          }
          style={{
            color:
              currentTheme.text,
          }}
          className="flex-1"
        />

        {/* star */}
        <TouchableOpacity className="mr-3">
          <Text
            style={{
              color:
                currentTheme.accent,
            }}
            className="text-xl"
          >
            ⭐
          </Text>
        </TouchableOpacity>

        {/* send button */}
        <TouchableOpacity
          onPress={onSend}
          style={{
            backgroundColor:
              currentTheme.accent,

            borderColor:
              currentTheme.border,
          }}
          className="w-14 h-14 rounded-full items-center justify-center border-2"
        >
          <Text className="text-white text-xl">
            ➤
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}