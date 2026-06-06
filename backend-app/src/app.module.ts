import { Module } from '@nestjs/common'
import { ChatModule } from './chat/chat.module'
import { AiModule } from './ai/ai.module'
import { PrismaModule } from './prisma/prisma.module'
import { UsersModule } from './users/users.module'

@Module({
  imports: [
    UsersModule,
    PrismaModule,
    AiModule,
    ChatModule,
  ],
})
export class AppModule {}