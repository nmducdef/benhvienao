import { Body, Controller, Delete, Get, Param, Post, Put, Query, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import { CreateUserDto } from 'src/module/user/dto/create-user.dto';
import { QueryUserDto } from 'src/module/user/dto/query-user.dto';
import { UpdateUserDto } from 'src/module/user/dto/update-user.dto';
import { Permission } from 'src/shared/decorators/permission.decorator';
import { PermissionGuard } from 'src/shared/guards/permission.guard';
import { UserService } from './user.service';

@ApiTags('Người dùng')
@Controller('user')
@ApiBearerAuth('JWT-auth')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post('create')
  @ApiOperation({ summary: 'Tạo người dùng' })
  async createUser(@Body() dto: CreateUserDto) {
    return this.userService.createUser(dto);
  }

  @Get('get-list')
  @UseGuards(PermissionGuard)
  @Permission('USER.VIEW')
  @ApiOperation({ summary: 'Lấy danh sách người dùng' })
  async getUsers(@Query() query: QueryUserDto) {
    return await this.userService.getUsers(query);
  }

  @Get('by-username/:username')
  @ApiOperation({ summary: 'Lấy người dùng theo username' })
  @ApiParam({
    name: 'username',
    example: 'admin_center_1',
  })
  async findByUsername(@Param('username') username: string) {
    return this.userService.findByUsername(username);
  }

  @Get('get-by-id/:id')
  @UseGuards(PermissionGuard)
  @Permission('USER.VIEW')
  @ApiOperation({ summary: 'Lấy người dùng theo ID' })
  @ApiParam({
    name: 'id',
    example: 1,
  })
  async getUserById(@Param('id') id: number) {
    return this.userService.getUserById(id);
  }

  @Get('profile')
  @ApiOperation({ summary: 'Lấy thông tin cá nhân người dùng' })
  async getProfile(@Req() req: any) {
    console.log(req.user);
    return this.userService.getProfile(req.user.sub);
  }

  @Put('update/:id')
  @UseGuards(PermissionGuard)
  @Permission('USER.UPDATE')
  update(@Param('id') id: number, @Body() dto: UpdateUserDto) {
    return this.userService.updateUser(id, dto);
  }

  @Delete('delete/:id')
  @UseGuards(PermissionGuard)
  @Permission('USER.DELETE')
  remove(@Param('id') id: number) {
    return this.userService.deleteUser(id);
  }
}
