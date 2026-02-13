import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { AssignUserRolesDto } from 'src/module/role/dto/assign-user-roles.dto';
import { CreateRoleDto } from 'src/module/role/dto/creaate-role.dto';
import { RoleEntity } from 'src/module/role/entities/role.entity';
import { UserRoleEntity } from 'src/module/role/entities/user-role.entity';
import { In, Repository } from 'typeorm';

@Injectable()
export class RoleService {
  constructor(
    @InjectRepository(RoleEntity) private readonly roleRepository: Repository<RoleEntity>,
    @InjectRepository(UserRoleEntity) private readonly userRoleRepository: Repository<UserRoleEntity>,
  ) {}

  async createRole(dto: CreateRoleDto) {
    const roleCode = dto.roleCode.trim().toUpperCase();

    const existedRole = await this.roleRepository.findOne({
      where: { RoleCode: roleCode },
    });

    if (existedRole) {
      throw new BadRequestException('Role code already exists');
    }

    const role = this.roleRepository.create({
      RoleCode: roleCode,
      RoleName: dto.roleName,
    });

    return await this.roleRepository.save(role);
  }

  async assignRolesToUser(dto: AssignUserRolesDto) {
    const { userId, roleIds } = dto;

    const existingUserRoles = await this.userRoleRepository.find({
      where: { userId },
    });

    const existingRoleIds = existingUserRoles.map((ur) => ur.roleId);
    const roleIdsToAdd = roleIds.filter((roleId) => !existingRoleIds.includes(roleId));
    const roleIdsToRemove = existingRoleIds.filter((roleId) => !roleIds.includes(roleId));

    if (roleIdsToRemove.length > 0) {
      await this.userRoleRepository.delete({
        userId,
        roleId: In(roleIdsToRemove),
      });
    }

    if (roleIdsToAdd.length > 0) {
      const userRoles = roleIdsToAdd.map((roleId) =>
        this.userRoleRepository.create({
          userId,
          roleId,
        }),
      );

      await this.userRoleRepository.save(userRoles);
    }

    return {
      message: 'Roles updated successfully',
      added: roleIdsToAdd.length,
      removed: roleIdsToRemove.length,
    };
  }

  async getUserRoles(userId: number) {
    const result = await this.userRoleRepository.query(
      `
    SELECT 
      r.RoleID,
      r.RoleCode,
      r.RoleName,
      r.CreatedAt,
      ur.UserRoleID,
      ur.UserID,
      CASE 
        WHEN ur.UserRoleID IS NOT NULL THEN CAST(1 AS BIT)
        ELSE CAST(0 AS BIT)
      END as HasRole
    FROM tbl_Roles r
    LEFT JOIN tbl_UserRoles ur ON r.RoleID = ur.RoleID AND ur.UserID = @0
    ORDER BY r.RoleName ASC
    `,
      [userId],
    );

    return result;
  }

  async removeUserRole(userId: number, roleId: number) {
    return await this.userRoleRepository.delete({ userId, roleId });
  }

  async removeAllUserRoles(userId: number) {
    return await this.userRoleRepository.delete({ userId });
  }
}
