import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from 'src/module/user/dto/create-user.dto';
import { QueryUserDto } from 'src/module/user/dto/query-user.dto';
import { UpdateUserDto } from 'src/module/user/dto/update-user.dto';
import { UserEntity } from 'src/module/user/entities/user.entity';
import { HashingService } from 'src/shared/services/hashing.service';
import { Repository } from 'typeorm';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(UserEntity) private readonly userRepository: Repository<UserEntity>,
    private readonly hashingService: HashingService,
  ) {}

  async createUser(dto: CreateUserDto) {
    const existedUser = await this.userRepository.findOne({
      where: { Username: dto.username },
    });

    if (existedUser) {
      throw new BadRequestException('Username already exists');
    }

    if (dto.workDistrictId && !dto.workProvinceId) {
      throw new BadRequestException('Phải chọn Tỉnh/TP khi chọn Quận/Huyện');
    }

    const hashedPassword = await this.hashingService.hash(dto.password);

    const user = this.userRepository.create({
      Username: dto.username,
      Password: hashedPassword,
      FullName: dto.fullName,
      Phone: dto.phone,
      Email: dto.email,
      CenterID: dto.centerId,
      WorkAddress: dto.workAddress,
      WorkProvinceID: dto.workProvinceId,
      WorkDistrictID: dto.workDistrictId,
      Status: 'ACTIVE',
    });

    return await this.userRepository.save(user);
  }

  async getUserById(userId: number) {
    const user = await this.userRepository.findOne({
      where: { UserID: userId },
      select: ['UserID', 'Username', 'FullName', 'Phone', 'Email', 'CenterID', 'Status', 'CreatedAt', 'UpdatedAt'],
    });

    if (!user) {
      throw new BadRequestException('User not found');
    }

    return user;
  }

  async getUsers(query?: QueryUserDto) {
    const { page = 1, limit = 10, username, fullName, phone, status } = query;
    const skip = (page - 1) * limit;

    const qb = this.userRepository
      .createQueryBuilder('u')
      .leftJoin('tbl_Centers', 'c', 'c.CenterID = u.CenterID')
      .leftJoin('L_Surveys', 'p', 'p.Survey_ID = u.WorkProvinceID')
      .leftJoin('L_Surveys', 'd', 'd.Survey_ID = u.WorkDistrictID')
      .select([
        'u.UserID AS UserID',
        'u.Username AS Username',
        'u.FullName AS FullName',
        'u.Phone AS Phone',
        'u.Email AS Email',
        'u.CenterID AS CenterID',
        'u.WorkAddress AS WorkAddress',
        'u.WorkProvinceID AS WorkProvinceID',
        'u.WorkDistrictID AS WorkDistrictID',
        'u.Status AS Status',
        'u.CreatedAt AS CreatedAt',
        'u.UpdatedAt AS UpdatedAt',
        'c.CenterName AS CenterName',
        'p.Survey_Name AS WorkProvinceName',
        'd.Survey_Name AS WorkDistrictName',
      ]);

    if (username) {
      qb.andWhere('u.Username LIKE :username', { username: `%${username}%` });
    }

    if (fullName) {
      qb.andWhere('u.FullName LIKE :fullName', { fullName: `%${fullName}%` });
    }

    if (phone) {
      qb.andWhere('u.Phone LIKE :phone', { phone: `%${phone}%` });
    }

    if (status) {
      qb.andWhere('u.Status = :status', { status });
    }

    qb.orderBy('u.CreatedAt', 'DESC').skip(skip).take(limit);

    const [data, total] = await Promise.all([qb.getRawMany(), qb.getCount()]);

    return {
      data,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findByUsername(username: string): Promise<UserEntity | null> {
    return await this.userRepository.findOne({
      where: {
        Username: username,
      },
    });
  }

  async findRolesByUserId(userId: number): Promise<string[]> {
    const result = await this.userRepository.query(
      `
    SELECT DISTINCT r.RoleCode
    FROM tbl_UserRoles ur
    JOIN tbl_Roles r ON ur.RoleID = r.RoleID
    WHERE ur.UserID = @0
    `,
      [userId],
    );

    return result.map((r) => r.RoleCode);
  }

  async getProfile(userId: number) {
    return await this.userRepository.findOne({
      where: { UserID: userId },
      select: ['UserID', 'Username', 'FullName', 'Phone', 'Email', 'CenterID', 'Status'],
    });
  }

  async updateUser(userId: number, dto: UpdateUserDto) {
    const user = await this.userRepository.findOne({
      where: { UserID: userId },
    });

    if (!user) {
      throw new BadRequestException('User not found');
    }

    if (dto.username && dto.username !== user.Username) {
      const existed = await this.userRepository.findOne({
        where: { Username: dto.username },
      });

      if (existed) {
        throw new BadRequestException('Username already exists');
      }

      user.Username = dto.username;
    }

    if (dto.password) {
      user.Password = await this.hashingService.hash(dto.password);
    }

    if (dto.fullName !== undefined) user.FullName = dto.fullName;
    if (dto.phone !== undefined) user.Phone = dto.phone;
    if (dto.email !== undefined) user.Email = dto.email;
    if (dto.centerId !== undefined) user.CenterID = dto.centerId;
    if (dto.status !== undefined) user.Status = dto.status;

    return await this.userRepository.save(user);
  }

  async deleteUser(userId: number) {
    const user = await this.userRepository.findOne({
      where: { UserID: userId },
    });

    if (!user) {
      throw new BadRequestException('User not found');
    }

    user.Status = 'INACTIVE';

    return await this.userRepository.save(user);
  }
}
