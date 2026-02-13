import { BadRequestException, Injectable } from '@nestjs/common';
import { LoginDto } from 'src/module/auth/dto/login.dto';
import { UserService } from 'src/module/user/user.service';
import { HashingService } from 'src/shared/services/hashing.service';
import { TokenService } from 'src/shared/services/token.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly hashingServer: HashingService,
    private readonly tokenService: TokenService,
    private readonly userService: UserService,
  ) {}

  async login(loginRequestDto: LoginDto) {
    const user = await this.userService.findByUsername(loginRequestDto.username);

    if (!user) {
      throw new BadRequestException('Tài khoản không tồn tại.');
    }

    if (user.Status === 'INACTIVE') {
      throw new BadRequestException('Tài khoản đã bị khóa hoặc ngừng hoạt động');
    }

    const isPasswordValid = await this.hashingServer.compare(loginRequestDto.password, user.Password);

    if (!isPasswordValid) {
      throw new BadRequestException('Sai tài khoản hoặc mật khẩu');
    }

    const roles = await this.userService.findRolesByUserId(user.UserID);

    const payload = {
      sub: user.UserID,
      username: user.Username,
      center: user.CenterID,
      province: user.WorkProvinceID,
      roles,
    };

    const accessToken = await this.tokenService.signAccessToken(payload);
    const refreshToken = await this.tokenService.signRefreshToken(payload);

    return {
      accessToken,
      refreshToken,
      roles,
    };
  }
}
