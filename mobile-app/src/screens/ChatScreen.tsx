import React, {
  useRef,
  useState,
} from 'react'

import {
  View,
  FlatList,
  ImageBackground,
  Text,
} from 'react-native'

import ChatBubble from '../components/chatBubble/ChatBubble'
import ChatInput from '../components/chatBubble/ChatInput'

import { sendChat } from '../api/api'

type Message = {
  id: string
  text: string
  sender: 'user' | 'bot'
}

export default function ChatScreen() {
  const [text, setText] =
    useState('')

  const [typing, setTyping] =
    useState(false)

  const [messages, setMessages] =
    useState<Message[]>([
      {
        id: '1',
        text: 'Welcome to the adventure! 🌿',
        sender: 'bot',
      },
    ])

  const flatListRef =
    useRef<FlatList>(null)

  const handleSend =
    async () => {
      if (!text.trim()) return

      const userMessage = {
        id: Date.now().toString(),
        text,
        sender: 'user' as const,
      }

      // tampilkan bubble user
      setMessages(prev => [
        ...prev,
        userMessage,
      ])

      const userText = text

      // reset input
      setText('')

      // tampilkan typing
      setTyping(true)

      try {
        // hit backend AI
        const response =
          await sendChat(
            userText,
          )

        const botMessage = {
          id: (
            Date.now() + 1
          ).toString(),
          text:
            response.response ||
            'No response',
          sender: 'bot' as const,
        }

        // tambah response AI
        setMessages(prev => [
          ...prev,
          botMessage,
        ])
      } catch (error) {
        console.log(
          'CHAT ERROR:',
          error,
        )

        // fallback error bubble
        setMessages(prev => [
          ...prev,
          {
            id:
              Date.now().toString(),
            text:
              'Adventure AI gagal merespon ⚠️',
            sender: 'bot',
          },
        ])
      } finally {
        setTyping(false)

        // auto scroll bawah
        setTimeout(() => {
          flatListRef.current?.scrollToEnd(
            {
              animated: true,
            },
          )
        }, 100)
      }
    }

  return (
    <ImageBackground
      source={{
        uri:
          'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986',
      }}
      resizeMode="cover"
      className="flex-1"
    >
      {/* overlay */}
      <View className="flex-1 bg-[#09051B]/90">
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={item =>
            item.id
          }
          contentContainerStyle={{
            paddingTop: 80,
            paddingBottom: 120,
          }}
          renderItem={({
            item,
          }) => (
            <ChatBubble
              message={item.text}
              sender={
                item.sender
              }
              time="20:15"
              theme="vintage"
            />
          )}
        />

        {/* typing indicator */}
        {typing && (
          <View className="px-5 mb-24">
            <View className="self-start bg-[#EFE7DA] border border-[#9CAF90] rounded-full px-5 py-3">
              <Text className="text-[#4B5A47]">
                Adventure AI
                typing...
              </Text>
            </View>
          </View>
        )}

        {/* input */}
        <ChatInput
          value={text}
          onChangeText={
            setText
          }
          onSend={
            handleSend
          }
          theme="vintage"
        />
      </View>
    </ImageBackground>
  )
}