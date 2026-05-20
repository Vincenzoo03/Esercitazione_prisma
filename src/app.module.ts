import { Global, Module } from '@nestjs/common'; //va aggiunto global
import { AppController } from './app.controller';
import { AppService } from './app.service'; //prisma=app
import { PrismaModule } from './prisma/prisma.module'; 
import { BookModule } from './book/book.module';

@Global()
@Module({
  imports: [PrismaModule, BookModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
