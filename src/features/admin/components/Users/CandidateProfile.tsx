import { Card } from "../../../employer/components/Card";
import InfoTitle from "../../../employer/pages/Candidate/components/BasicInfoTitle";
import InfoData from "../../../employer/pages/Candidate/components//BasicInfoData";
import { GraduationCap, Briefcase, IdCard } from "lucide-react";
import type { User } from "../../../../type/admin/user-profile-info";

const CandidateProfileView = ({ user }: { user: User }) => {
  const candidate = user.candidate_info;

  const handleEmailClick = async (email: string) => {
    const mailtoLink = `mailto:${encodeURIComponent(email)}`;
    window.location.href = mailtoLink;
  };

  if (!candidate) {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <p className="text-gray-500">
        Candidate profile data is not completed yet
      </p>
    </div>
  );
}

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
            Basic Information :
          </h1>

          <div className="flex">
            <InfoTitle title="Education :" icon={<GraduationCap className="text-red-800 me-2"/>} />
            <InfoData data={candidate.education} />
          </div>

          <div className="flex">
            <InfoTitle title="Experience :" icon={<Briefcase className="text-red-800 me-2"/>} />
            <InfoData data={candidate.experience} />
          </div>

          <div className="flex">
            <InfoTitle title="Job Title :" icon={<IdCard className="text-red-800 me-2"/>} />
            <InfoData data={candidate.job_title} />
          </div>

        </Card>
      </Card>
    </div>
  );
};

export default CandidateProfileView;
