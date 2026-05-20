import {Injectable, OnModuleInit } from '@nestjs/common'; //Va aggiunto OnModuleInit all'import
import {PrismaClient} from '@prisma/client' //Va aggiunto questo import.

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit{
    async onModuleInit() {
        await this.$connect();
    }
}

