import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UserResponseDto } from './dto/user-response.dto';
import { ConfigService } from '@nestjs/config';
import { getPasswordHash } from 'src/utils/auth';
import * as bcrypt from 'bcrypt';
import { LoginDto } from 'src/auth/dto/login.dto';

@Injectable()
export class UsersService {
  constructor(
    private prisma: PrismaService,
    private config: ConfigService,
  ) {}
  async createUser(createUserDto: CreateUserDto): Promise<UserResponseDto> {
    const exisitngUser = await this.prisma.user.findUnique({
      where: { email: createUserDto.email },
    });

    if (exisitngUser) {
      throw new ConflictException(
        `User with ${createUserDto.email} already exists`,
      );
    }
    const user = await this.prisma.user.create({
      data: {
        ...createUserDto,
        password: {
          create: {
            hash: await getPasswordHash(createUserDto.password),
          },
        },
      },
    });
    return new UserResponseDto(user);
  }
  async findByEmail(email: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) {
      throw new NotFoundException(`User with email ${email} not found`);
    }
    return user;
  }
  async findById(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: { notes: true },
    });
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }
  async getUserPassword(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        password: { select: { hash: true } },
      },
    });

    return user;
  }
  async validateUser(loginDto: LoginDto): Promise<UserResponseDto | null> {
    const user = await this.prisma.user.findUnique({
      where: { email: loginDto.email },
      include: { password: true },
    });
    if (!user) {
      throw new NotFoundException(`User with ${loginDto.email} not found`);
    }
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument, @typescript-eslint/no-unsafe-member-access
    const comparePassword = await bcrypt.compare(
      loginDto.password,
      user.password!.hash,
    );
    if (user && comparePassword) {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { password, ...restUser } = user;
      return { ...restUser };
    }
    return null;
  }
}
