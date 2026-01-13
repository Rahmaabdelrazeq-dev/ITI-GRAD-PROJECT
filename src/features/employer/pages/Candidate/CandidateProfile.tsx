import { useParams } from "react-router";
import { Card } from "../../components/Card";
import { useCandidateDetails } from "../../hooks/useAcceptedCandidate";
import Skeleton from "react-loading-skeleton";
import InfoTitle from "./components/BasicInfoTitle";
import InfoData from "./components/BasicInfoData";
import { toast } from "react-toastify";
import { GraduationCap, Briefcase, IdCard, CalendarDays } from "lucide-react";
import type { SkillDetails } from "../../../../type/candidateProfile";

const CandidateProfile = () => {
  const { id } = useParams();
  const { data, isLoading, error } = useCandidateDetails(id!);
  console.log(data);
  const handleCopyClick = async (text: string) => {
    try {
      await window.navigator.clipboard.writeText(text);
      toast("Copied to clipboard!");
    } catch (err) {
      console.error("Unable to copy to clipboard.", err);
      alert("Copy to clipboard failed.");
    }
  };

  const handleEmailClick = async (email: string) => {
    const mailtoLink = `mailto:${encodeURIComponent(email)}`;
    window.location.href = mailtoLink;
  };

  if (isLoading)
    return (
      <div className="min-h-[85vh] flex items-center justify-center">
        <div className="w-[25vw]">
          <Skeleton circle={true} className="w-[2vw] h-[25vw]" />
          <Skeleton count={4} />
        </div>
      </div>
    );

  if (error)
    return (
      <div className="min-h-[85vh] flex items-center justify-center">
        <h1>Cann't load user data</h1>
      </div>
    );

  return (
    <div className="flex flex-col md:flex-row justify-center items-center">
      <Card className=" flex flex-row items-center justify-center">
        <div className="md:w-[35vw] flex flex-col items-center justify-center">
          <div className="rounded-full w-20 h-20 bg-red-800 flex items-center justify-center m-5 text-4xl">
            <h1 className=" text-white">{data.data.user.name.slice(0, 1)}</h1>
          </div>
          <h1 className="font-bold test-center text-2xl">
            {data.data.user.name}
          </h1>
          <InfoData
            className="mt-2 text-center"
            data={data.data.user.email}
            email={true}
            handleFunction={() => handleEmailClick(data.data.user.email)}
          />
          <InfoData
            className="my-3 text-center"
            data={data.data.phone}
            copy={true}
            handleFunction={() => handleCopyClick(data.data.phone)}
          />
          <Card className="w-full">
            <h1 className="text-xl font-bold text-red-800">
              Basic Information :
            </h1>
            <div className="grid grid-cols-1">
              <div className="flex">
                <InfoTitle
                  title="Education :"
                  icon={<GraduationCap className="text-red-800 me-2" />}
                />
                <InfoData data={data?.data.education} />
              </div>
              <div className="flex">
                <InfoTitle
                  title="Experience :"
                  icon={<Briefcase className="text-red-800 me-2" />}
                />
                <InfoData data={data?.data.experience} />
              </div>
              <div className="flex">
                <InfoTitle
                  title="Job Title :"
                  icon={<IdCard className="text-red-800 me-2" />}
                />
                <InfoData data={data?.data.job_title} />
              </div>
              <div className="flex">
                <InfoTitle
                  title="Date of Birth :"
                  icon={<CalendarDays className="text-red-800 me-2" />}
                />
                <InfoData data={data?.data.date_of_birth} />
              </div>
            </div>
          </Card>
          <Card className="mt-4">
            <h1 className="text-xl font-bold text-red-800">Skills:</h1>
            <div className="flex flex-row flex-wrap items-center justify-center">
              {data?.data.skills_details.map((item: SkillDetails) => (
                <p className="bg-gray-200 px-4 py-0.5 rounded-4xl text-base me-3 my-2">
                  {item.name}
                </p>
              ))}
            </div>
          </Card>
        </div>
      </Card>
    </div>
  );
};
export default CandidateProfile;
