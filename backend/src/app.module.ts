import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller.js';
import { QuizModule } from './quiz/quiz.module.js';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), QuizModule],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}
