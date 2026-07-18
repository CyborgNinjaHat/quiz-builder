import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateQuizDto } from './dto/create-quiz.dto.js';
import { PrismaService } from '../prisma.service.js';
import { Prisma } from '../generated/prisma/client.js';

const quizDetailSelect = {
  id: true,
  title: true,
  createdAt: true,
  updatedAt: true,
  questions: {
    select: {
      id: true,
      text: true,
      type: true,
      options: true,
      correctAnswer: true,
      position: true,
    },
    orderBy: { position: 'asc' },
  },
} satisfies Prisma.QuizSelect;

@Injectable()
export class QuizService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createQuizDto: CreateQuizDto) {
    return this.prisma.quiz.create({
      data: {
        title: createQuizDto.title,
        questions: {
          create: createQuizDto.questions.map((question, position) => ({
            text: question.text,
            type: question.type,
            options: question.options ?? [],
            correctAnswer: question.correctAnswer,
            position,
          })),
        },
      },
      select: quizDetailSelect,
    });
  }

  async findAll() {
    const quizzes = await this.prisma.quiz.findMany({
      select: {
        id: true,
        title: true,
        _count: {
          select: { questions: true },
        },
      },
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
    });

    return quizzes.map(({ id, title, _count }) => ({
      id,
      title,
      questionsCount: _count.questions,
    }));
  }

  async findOne(id: string) {
    const quiz = await this.prisma.quiz.findUnique({
      where: { id },
      select: quizDetailSelect,
    });

    if (!quiz) {
      throw new NotFoundException('Quiz not found');
    }

    return quiz;
  }

  async remove(id: string) {
    try {
      await this.prisma.quiz.delete({
        where: { id },
        select: { id: true },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
        throw new NotFoundException('Quiz not found');
      }

      throw error;
    }
  }
}
