import React from 'react';

const Loader = ({ fullScreen = false }) => {
  const LoadingIcon = () => (
    <div className="relative w-16 h-16 flex items-center justify-center">
      <div className="absolute inset-0 border-4 border-altiora-light rounded-full"></div>
      <div className="absolute inset-0 border-4 border-t-altiora-cobalt rounded-full animate-spin"></div>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-white z-[100] flex items-center justify-center flex-col">
          <LoadingIcon />
          <p className="mt-4 text-altiora-gray font-medium tracking-wide">Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex justify-center p-8">
      <LoadingIcon />
    </div>
  );
};

export default Loader;
