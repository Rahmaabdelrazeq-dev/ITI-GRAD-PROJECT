export const Footer = () => {
    return (
        <div className="mt-auto w-full flex justify-between items-center p-5 bg-gray-700 text-white">
            <div className="flex gap-4">
                <span className="hover:text-red-800 cursor-pointer">Browse Jobs</span>
                <span className="hover:text-red-800 cursor-pointer">Browse Companies</span>
                <span className="hover:text-red-800 cursor-pointer">Countries</span>
                <span className="hover:text-red-800 cursor-pointer">About</span>
            </div>

            <span>&copy; ITI Hive 2025</span>
        </div>
    );
};
