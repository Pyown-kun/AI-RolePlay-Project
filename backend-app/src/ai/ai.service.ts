import { Injectable } from '@nestjs/common'
import { HttpService } from '@nestjs/axios'
import { firstValueFrom } from 'rxjs'

@Injectable()
export class AiService {
  constructor(private readonly httpService: HttpService) {}

  async chat(prompt: string) {
    try {
      const response = await firstValueFrom(
        this.httpService.post('http://localhost:11434/api/generate', {
          model: 'qwen2.5:0.5b', // ganti sesuai model ollama kamu
          prompt,
          stream: false,
        }),
      )

      return {
        success: true,
        response: response.data.response,
      }
    } catch (error: any) {
      throw new Error(
        error.response?.data?.message ||
          error.message ||
          'Failed to connect to Ollama',
      )
    }
  }
}