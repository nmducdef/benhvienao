import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreatePermissionDto } from 'src/module/permission/dto/create-permission.dto';
import { PermissionEntity } from 'src/module/permission/entities/permission.entity';
import { Repository } from 'typeorm';

@Injectable()
export class PermissionService {
  constructor(@InjectRepository(PermissionEntity) private readonly permissionRepo: Repository<PermissionEntity>) {}

  async assignPermissions(dto: CreatePermissionDto) {
    const { roleId, functions } = dto;

    const permissionsToInsert: PermissionEntity[] = [];

    for (const func of functions) {
      for (const commandId of func.commands) {
        permissionsToInsert.push(
          this.permissionRepo.create({
            RoleID: roleId,
            FunctionID: func.functionId,
            CommandID: commandId,
          }),
        );
      }
    }

    await this.permissionRepo.delete({ RoleID: roleId });
    return await this.permissionRepo.save(permissionsToInsert);
  }

  async getPermissionsByRoles(roles: string[]): Promise<string[]> {
    if (!roles || roles.length === 0) return [];

    const placeholders = roles.map((_, i) => `@${i}`).join(',');

    const result = await this.permissionRepo.query(
      `
    SELECT DISTINCT
        f.FunctionCode + '.' + c.CommandCode AS permission
    FROM tbl_Permissions p
    JOIN tbl_Roles r ON p.RoleID = r.RoleID
    JOIN tbl_Functions f ON p.FunctionID = f.FunctionID
    JOIN tbl_Commands c ON p.CommandID = c.CommandID
    WHERE r.RoleCode IN (${placeholders})
    `,
      roles,
    );

    return result.map((r) => r.permission);
  }

  async getAllFunctionsWithCommands(userId?: number) {
    let query = `
    SELECT 
      f.FunctionID,
      f.FunctionCode,
      f.FunctionName,
      c.CommandID,
      c.CommandCode,
      c.CommandName
  `;

    if (userId) {
      query += `,
      MAX(CASE 
        WHEN p.PermissionID IS NOT NULL THEN 1 
        ELSE 0 
      END) AS HasPermission
    `;
    }

    query += `
    FROM tbl_Functions f
    CROSS JOIN tbl_Commands c
  `;

    if (userId) {
      query += `
    LEFT JOIN tbl_UserRoles ur ON ur.UserID = @0
    LEFT JOIN tbl_Permissions p ON p.RoleID = ur.RoleID 
      AND p.FunctionID = f.FunctionID 
      AND p.CommandID = c.CommandID
    `;
    }

    if (userId) {
      query += `
    GROUP BY f.FunctionID, f.FunctionCode, f.FunctionName, c.CommandID, c.CommandCode, c.CommandName
    `;
    }

    query += `
    ORDER BY f.FunctionID, c.CommandID
  `;

    const params = userId ? [userId] : [];
    const result = await this.permissionRepo.query(query, params);

    const functionsMap = new Map<number, any>();

    for (const row of result) {
      if (!functionsMap.has(row.FunctionID)) {
        functionsMap.set(row.FunctionID, {
          functionId: row.FunctionID,
          functionCode: row.FunctionCode,
          functionName: row.FunctionName,
          commands: [],
        });
      }

      const func = functionsMap.get(row.FunctionID);
      func.commands.push({
        commandId: row.CommandID,
        commandCode: row.CommandCode,
        commandName: row.CommandName,
        hasPermission: userId ? row.HasPermission === 1 : false,
      });
    }

    return Array.from(functionsMap.values());
  }
}
