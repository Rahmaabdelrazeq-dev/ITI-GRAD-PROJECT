import { Card } from "../../../../common/components/Card";
import InfoData from "../../../../employer/pages/Candidate/components/BasicInfoData";
import InfoTitle from "../../../../employer/pages/Candidate/components/BasicInfoTitle";
import { Briefcase, CalendarDays, GraduationCap, IdCard } from "lucide-react";
import type { SkillDetails } from "../../../../../type/candidateProfile";
import type { CandidateDetailsProps } from "../../../../../type/community";

const CandidateDetails = ({
  name,
  education,
  experience,
  jobTitle,
  date_of_birth,
  skills_details,
}: CandidateDetailsProps) => {
  return (
    <div className=" m-auto flex flex-col items-center justify-center">
      <div className="rounded-full w-20 h-20 bg-red-800 flex items-center justify-center m-5 text-4xl">
        <h1 className=" text-white">{name.slice(0, 1)}</h1>
      </div>
      <h1 className="font-bold test-center text-2xl">{name}</h1>
      <Card className="w-full mt-3">
        <h1 className="text-xl font-bold text-red-800">Basic Information :</h1>
        <div className="grid grid-cols-1">
          <div className="flex">
            <InfoTitle
              title="Education :"
              icon={<GraduationCap className="text-red-800 me-2" />}
            />
            <InfoData data={education} />
          </div>
          <div className="flex">
            <InfoTitle
              title="Experience :"
              icon={<Briefcase className="text-red-800 me-2" />}
            />
            <InfoData data={experience} />
          </div>
          <div className="flex">
            <InfoTitle
              title="Job Title :"
              icon={<IdCard className="text-red-800 me-2" />}
            />
            <InfoData data={jobTitle} />
          </div>
          <div className="flex">
            <InfoTitle
              title="Date of Birth :"
              icon={<CalendarDays className="text-red-800 me-2" />}
            />
            <InfoData data={date_of_birth} />
          </div>
        </div>
      </Card>
      <Card className="mt-4">
        <h1 className="text-xl font-bold text-red-800">Skills:</h1>
        <div className="flex flex-row flex-wrap items-center justify-center">
          {skills_details.map((item: SkillDetails) => (
            <p className="bg-gray-200 px-4 py-0.5 rounded-4xl text-base me-3 my-2">
              {item.name}
            </p>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default CandidateDetails;
