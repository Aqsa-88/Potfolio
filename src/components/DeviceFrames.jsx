import React from 'react';

export const MobileMockup = ({ src, alt }) => {
    return (
        <div className="relative mx-auto border-gray-800 bg-gray-800 border-[14px] rounded-[2.5rem] h-[600px] w-[300px] shadow-xl">
            <div className="h-[32px] w-[3px] bg-gray-800 absolute -left-[17px] top-[72px] rounded-l-lg"></div>
            <div className="h-[46px] w-[3px] bg-gray-800 absolute -left-[17px] top-[124px] rounded-l-lg"></div>
            <div className="h-[46px] w-[3px] bg-gray-800 absolute -left-[17px] top-[178px] rounded-l-lg"></div>
            <div className="h-[64px] w-[3px] bg-gray-800 absolute -right-[17px] top-[142px] rounded-r-lg"></div>
            <div className="rounded-[2rem] overflow-hidden h-[572px] w-[272px] bg-white">
                <img src={src} className="w-full h-full object-cover" alt={alt || "Mobile App"} />
            </div>
        </div>
    );
};

export const DesktopMockup = ({ src, alt }) => {
    return (
        <div className="relative mx-auto bg-gray-900 rounded-t-xl overflow-hidden shadow-2xl max-w-4xl w-full">
            <div className="bg-gray-800 py-3 px-4 flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <div className="ml-4 bg-gray-700/50 rounded-md px-3 py-1 text-xs text-gray-400 flex-1 font-mono">
                    https://portfolio-project.com
                </div>
            </div>
            <div className="bg-white/5 relative aspect-video w-full overflow-hidden">
                <img src={src} className="w-full h-full object-cover" alt={alt || "Desktop App"} />
            </div>
        </div>
    );
};
