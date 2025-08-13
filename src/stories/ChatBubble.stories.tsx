import type { Meta, StoryObj } from '@storybook/react'
import { ChatBubble } from '../components/chat/ChatBubble'

const meta = {
  title: 'Chat/ChatBubble',
  component: ChatBubble,
} satisfies Meta<typeof ChatBubble>

export default meta
type Story = StoryObj<typeof meta>

export const User: Story = { args: { role: 'user', content: 'Hello' } }
export const Assistant: Story = { args: { role: 'assistant', content: 'Hi! How can I help?' } }

