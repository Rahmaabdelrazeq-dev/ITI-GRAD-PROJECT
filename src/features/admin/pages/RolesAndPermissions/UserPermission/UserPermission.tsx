import { useState } from "react";
import { Card } from "../../../../employer/components/Card";
import {
  useUpdateUserAccess,
  useUserAccess,
} from "../../../hooks/useRolesPermission";
import Skeleton from "react-loading-skeleton";
import type { Permission, Role, User } from "../../../../../type/role";
import AppSwitch from "../../../components/Switch";
import Title from "../../../../common/components/Title";

const UserPermission = () => {
  const [selectedUser, setSelectedUser] = useState<string>("");
  const { data, isLoading } = useUserAccess(selectedUser);
  const { updateUser } = useUpdateUserAccess();

  const handleChange = (checked: boolean, type: string, name: string) => {
    let permissionArr = [...data.data.selected_permissions];
    let rolesArr = [...data.data.selected_roles];
    if (type == "roles") {
      rolesArr = checked
        ? [...data.data.selected_roles, name]
        : [
            data.data.selected_permissions.filter(
              (perm: string) => perm != name
            ),
          ];
    } else {
      permissionArr = checked
        ? [...data.data.selected_permissions, name]
        : [
            data.data.selected_permissions.filter(
              (perm: string) => perm != name
            ),
          ];
    }

    updateUser({
      user_id: selectedUser,
      roles: rolesArr,
      permissions: permissionArr,
    });
  };

  if (isLoading) return <Skeleton className="h-12 my-2" count={5} />;

  return (
    <div className=" bg-gray-50">
      <Title title="UserAccess" />
      <div className="mt-6">
        <Card
          children={
            <div>
              <label className="me-5 font-bold">Select User</label>
              <select
                className="border-2 rounded-sm border-gray-300 bg-white px-1 py-1 md:w-sm focus:outline-none focus:border-red-800"
                onChange={(e) => setSelectedUser(e.target.value)}
                value={selectedUser}
              >
                <option>Select User</option>
                {data?.data.users.map((user: User) => (
                  <option key={user.id} value={user.id}>
                    {user.email}
                  </option>
                ))}
              </select>

              <div className="flex flex-col justify-between">
                <div className="md:pt-8">
                  <h3 className="font-bold text-red-800">Roles</h3>
                  <div className="grid md:grid-cols-3 grid-cols-1">
                    {data.data.roles.map((role: Role) => {
                      const checked =
                        data.data.selected_roles.indexOf(role.name) > -1;
                      return (
                        <div className="flex flex-row my-5 me-3">
                          <AppSwitch
                            key={role.id}
                            handleChange={(checked: boolean) =>
                              handleChange(checked, "role", role.name)
                            }
                            checked={checked}
                          />

                          <p>{role.name}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className=" border-t-2 border-t-gray-200 pt-8">
                  <h3 className="font-bold text-red-800">Permissions</h3>
                  <div className="grid md:grid-cols-3 grid-cols-1">
                    {data.data.permissions.map((permission: Permission) => {
                      const checkedPermission =
                        data.data.selected_permissions.indexOf(
                          permission.name
                        ) > -1;
                      return (
                        <div className="flex flex-row my-5 me-3">
                          <AppSwitch
                            key={permission.id}
                            handleChange={(checked: boolean) =>
                              handleChange(
                                checked,
                                "permission",
                                permission.name
                              )
                            }
                            checked={checkedPermission}
                          />

                          <p>{permission.name}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          }
        />
      </div>
    </div>
  );
};

export default UserPermission;
