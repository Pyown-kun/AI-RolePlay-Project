import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import { AiService } from '../ai/ai.service'



@Injectable()
export class ChatService {
  constructor(
    private prisma: PrismaService,
    private aiService: AiService,
  ) {}

  async sendMessage(message: string, userId?: number) {
    // 1. ambil history terakhir (opsional memory)
    const history = await this.prisma.chat.findMany({
      where: { userId },
      orderBy: { createdAt: 'asc' },
      take: 5,
    })

    // 2. gabungkan prompt + history
    const context = history
      .map(h => `User: ${h.message}\nAI: ${h.response}`)
      .join('\n')

    const finalPrompt = `
${context}
User: ${message}
AI:
    `

    // 3. kirim ke AI
    const aiResponse = await this.aiService.chat(finalPrompt)

    // 4. simpan ke database
    await this.prisma.chat.create({
      data: {
        message,
        response: aiResponse.response,
        userId,
      },
    })

    return aiResponse
  }

}
