
import React from 'react';

function Program() {
  return (
    <div className="py-8">
      <h2 className="text-2xl text-center font-semibold">Program Kegiatan</h2>
      <div className="flex justify-center mt-6">
        <div className="bg-yellow-200 p-4 rounded-lg w-1/3 text-center">
          <h3 className="text-xl">Program 1</h3>
          <p>Details of program 1.</p>
        </div>
        <div className="bg-green-200 p-4 rounded-lg w-1/3 text-center">
          <h3 className="text-xl">Program 2</h3>
          <p>Details of program 2.</p>
        </div>
        <div className="bg-pink-200 p-4 rounded-lg w-1/3 text-center">
          <h3 className="text-xl">Program 3</h3>
          <p>Details of program 3.</p>
        </div>
      </div>
    </div>
  );
}

export default Program;
