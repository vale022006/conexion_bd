import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot(), // Para leer variables de entorno
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST || 'db',
      port: parseInt(process.env.DB_PORT || '3306', 10),
      username: process.env.DB_USER || 'user_nest',
      password: process.env.DB_PASSWORD || 'user_password',
      database: process.env.DB_NAME || 'nest_db',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true, // ¡Cuidado! Solo usar true en desarrollo (auto-crea tablas)
    }),
  ],
})
export class AppModule { }