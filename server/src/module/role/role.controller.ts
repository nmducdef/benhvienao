import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AssignUserRolesDto } from 'src/module/role/dto/assign-user-roles.dto';
import { CreateRoleDto } from 'src/module/role/dto/creaate-role.dto';
import { Public } from 'src/shared/decorators/customize';
import { RoleService } from './role.service';

@ApiTags('Role Management')
@Controller('role')
@ApiBearerAuth('JWT-auth')
export class RoleController {
  constructor(private readonly roleService: RoleService) {}

  @Public()
  @Post('create')
  createRole(@Body() dto: CreateRoleDto) {
    return this.roleService.createRole(dto);
  }

  @Public()
  @Post('assign')
  async assignRolesToUser(@Body() dto: AssignUserRolesDto) {
    const result = await this.roleService.assignRolesToUser(dto);
    return result;
  }

  @Public()
  @Get(':userId')
  async getUserRoles(@Param('userId') userId: number) {
    const result = await this.roleService.getUserRoles(userId);
    return result;
  }
}
