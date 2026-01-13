import { Card } from "../../../employer/components/Card";
import InfoTitle from "../../../employer/pages/Candidate/components/BasicInfoTitle";
import InfoData from "../../../employer/pages/Candidate/components//BasicInfoData";
import { Building2, Mail, CalendarDays } from "lucide-react";
import type { User } from "../../../../type/admin/user-profile-info";

const EmployerProfileView = ({ user }: { user: User }) => {

    const handleEmailClick = async (email: string) => {
     const mailtoLink = `mailto:${encodeURIComponent(email)}`;
     window.location.href = mailtoLink;
   };

  return (
    <div className="flex justify-center items-center">
      <Card className="md:w-[35vw] flex flex-col items-center">
        <div className="rounded-full w-20 h-20 bg-red-800 flex items-center justify-center m-5 text-4xl text-white">
          {user.name.slice(0, 1)}
        </div>

        <h1 className="font-bold text-2xl">{user.name}</h1>
        <InfoData className="mt-2" data={user.email} email={true}
            handleFunction={() => handleEmailClick(user.email)}/>

        <Card className="w-full mt-4">
          <h1 className="text-xl font-bold text-red-800">
            Company Information :
          </h1>

          <div className="flex">
            <InfoTitle title="Company Name :" icon={<Building2 className="text-red-800 me-2"/>} />
            <InfoData data={user?.name ?? "-"} />
          </div>

          <div className="flex">
            <InfoTitle title="Email :" icon={<Mail className="text-red-800 me-2"/>} />
            <InfoData data={user.email} />
          </div>

          <div className="flex">
            <InfoTitle title="Created At :" icon={<CalendarDays className="text-red-800 me-2"/>} />
            <InfoData data={user.created_at.split("T")[0]} />
          </div>
        </Card>
      </Card>
    </div>
  );
};

export default EmployerProfileView;
