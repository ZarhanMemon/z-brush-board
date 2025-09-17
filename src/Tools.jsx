import React, { useState } from 'react';
import { FaPen, FaEraser, FaRegSquare } from "react-icons/fa";
import { MdTextFields, MdOutlineRectangle } from "react-icons/md";
import { TbLine } from "react-icons/tb";
import { IoEllipseOutline } from "react-icons/io5";
import { GiLaserburn } from "react-icons/gi";
import { GrSelect } from "react-icons/gr";
import { RxViewNone } from "react-icons/rx";



function Tools({ setToolType, setBrushSize }) {
  
  // State to track the selected tool
  const [activeTool, setActiveTool] = useState(null); // track selected tool


  // Define available tools with their icons and types
  const tools = [
    { name: 'Pen', tool: FaPen, type: 1 },
    { name: 'Text', tool: MdTextFields, type: 2 },
    { name: 'Line', tool: TbLine, type: 4 },
    { name: 'Rectangle', tool: MdOutlineRectangle, type: 8 },
    { name: 'Ellipse', tool: IoEllipseOutline, type: 16 },
    { name: 'Select', tool: GrSelect, type: 32 },
    { name: 'Eraser', tool: FaEraser, type: 64 },
    { name: 'Laser', tool: GiLaserburn, type: 128 },
    { name: 'None', tool: RxViewNone, type: 0 },
  ];


  // Handle tool button click
  const handleToolClick = (type) => {
    if (setToolType) {
      setToolType(type);
      setActiveTool(type); // update active tool state
    }
  };


  // Handle brush size change
  const handleBrushSizeChange = (e) => {
    const size = parseInt(e.target.value, 10);
    if (setBrushSize) {
      setBrushSize(size);
    }
  };

  return (
    <div className="flex md:flex-col flex-row items-center gap-2 w-full md:items-center overflow-x-auto md:overflow-visible px-2">
     
   {/* Logo-hide when mobile */}
      <div className="mb-2 md:block hidden">
        <img src="/paintLogo.svg" alt="Logo" className="w-10 h-10" />
      </div>


      {/* Tool Buttons */}
      {tools.map(({ name, tool: Icon, type }) => (
        <button
          key={name}
          title={name}
          onClick={() => handleToolClick(type)}
          className={`p-2 rounded shadow-sm w-9 h-9 flex items-center justify-center transition-all duration-200 
            ${activeTool === type
              ? 'bg-blue-600 border-2 border-white'
              : 'bg-gray-700 hover:bg-blue-500'} 
            text-white`}
        >
          <Icon size={16} />
        </button>
      ))}


      {/* Brush Size Input */}
      <div className="text-center mt-0 md:mt-2">
        <label className="block mb-1 font-semibold text-xs text-blue-300">Pen-Size</label>
        <input
          type="number"
          min="1"
          max="100"
          defaultValue="5"
          onChange={handleBrushSizeChange}
          className="w-full md:w-[50px] text-center bg-white text-black rounded px-1 py-0.5 text-xs border border-blue-200 focus:border-blue-400 outline-none"
        />
      </div>
    </div>
  );
}

export default Tools;
