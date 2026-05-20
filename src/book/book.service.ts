import { Injectable } from '@nestjs/common';
import { PrismaService} from '../prisma/prisma.service.js';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { Book, Prisma } from '@prisma/client';
import { create } from 'domain';

@Injectable()
export class BookService {
  constructor(private prisma: PrismaService) {}

  async findAll(): Promise<Book[]> {
    return this.prisma.book.findMany();
  }

  async findOne(id: number): Promise <Book | null> {
    return this.prisma.book.findUnique({
      where: {id},
    });
  }

  async create(data: CreateBookDto): Promise<Book> {
    return this.prisma.book.create({
      data,
    });
  }

  async update(id: number, data: UpdateBookDto): Promise<Book> {
    return this.prisma.book.update({
      where: {id},
      data,
    });
  }

  async remove(id: number): Promise<Book> {
    return this.prisma.book.delete({
      where: {id},
    });
  }
}