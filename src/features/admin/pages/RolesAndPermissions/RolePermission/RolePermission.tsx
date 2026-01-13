import Skeleton from "react-loading-skeleton";
import {
  useRolePermission,
  useUpdateRolePermission,
} from "../../../hooks/useRolesPermission";
import { Card } from "../../../../common/components/Card";
import type { Permission, Role } from "../../../../../type/role";
import { useState } from "react";
import AppSwitch from "../../../components/Switch";
import Title from "../../../../common/components/Title";

const RolePermission = () => {
  const [selectedRole, setSelectedRole] = useState<string>("1");
  const { data, isLoading } = useRolePermission(selectedRole);
  const { updateItem } = useUpdateRolePermission();

  const handleChange = (checked: boolean, permission: Permission) => {
    const permissionArr = checked
      ? [...data.data.selected_permissions, permission.name]
      : [
          data.data.selected_permissions.filter(
            (perm: string) => perm != permission.name
          ),
        ];
    updateItem({
      role_id: selectedRole,
      permissions: permissionArr,
    });
  };

  if (isLoading) return <Skeleton className="h-12 my-2" count={5} />;
  return (
    <div>
      <Title title="RolesPermissions" />
      <div className="mt-6">
        <Card
          children={
            <div>
              <label className="me-5 font-bold">Select Role</label>
              <select
                className="border-2 rounded-sm border-gray-300 px-1 py-1 md:w-sm focus:outline-none focus:border-red-800"
                onChange={(e) => setSelectedRole(e.target.value)}
                value={selectedRole}
              >
                {data?.data.roles.map((role: Role) => (
                  <option key={role.id} value={role.id}>
                    {role.name}
                  </option>
                ))}
              </select>

              <div className="my-5 grid md:grid-cols-3 grid-cols-1">
                {data.data.permissions.map((permission: Permission) => {
                  const checked =
                    data.data.selected_permissions.indexOf(permission.name) >
                    -1;
                  return (
                    <div className="flex flex-row my-5 me-3">
                      <AppSwitch
                        key={permission.id}
                        handleChange={(checked) =>
                          handleChange(checked, permission)
                        }
                        checked={checked}
                      />
                      <p className="md:text-base text-clip">
                        {permission.name}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          }
        />
      </div>
    </div>
  );
};

export default RolePermission;
