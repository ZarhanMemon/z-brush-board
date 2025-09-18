import { useEffect, useState } from 'react';

import Tools from './Tools'; // Import the Tools component
import Loader from './Loader'; // Import spinner

import { ZegoSuperBoardManager } from 'zego-superboard-web';
import { ZegoExpressEngine } from 'zego-express-engine-webrtc';

function App() {

  //Loading state
  const [loading, setLoading] = useState(true);

  // ZegoCloud configuration
  const server = "wss://webliveroom1140786289-api.zego.im/ws"; // Zego server URL
  const appId = 1140786289; // Zego app ID

  const userid = "zarhan"; // User ID
  const token = `04AAAAAGjNTzQADNc41a1CACICED3qNgCwqn5jTgzAhbO6i9d5e4xS90+EjBxUIshTWZFEcHhiM7N4Qb01m3WAHWH/yY1xthDbhng0h3xitEqkyPwubOWrxgeYsX+NxpQMP6V/cTpfGgWhd17lWtTmjpNL2MsBpMmvKontl6fr481siEI7sbisC+Qlg3hNtmruTcWkJ0Po2VVOTnnU1pPWYeLPCAihM7MikjkZudqrKQHYN2amjY/6asQfjeYAOsMuBtQb+aTISqkB`; // Auth token
  const roomID = "5642"; // Room ID
  const userName = "zarhan"; // User name


  // Create Zego SDK and SuperBoard instances
  const zg = new ZegoExpressEngine(appId, server);
  const zegoSuperBoard = ZegoSuperBoardManager.getInstance();


  // Function to set the tool type in ZegoCloud
  const setToolType = (type) => {
    if (zegoSuperBoard) {
      zegoSuperBoard.setToolType(type); // Call ZegoCloud API to change tool
    }
  };


  // Function to set the brush size in ZegoCloud
  const setBrushSize = (size) => {
    if (zegoSuperBoard && typeof size === 'number') {
      zegoSuperBoard.setBrushSize(size); // Call ZegoCloud API to change brush size
    }
  };


  useEffect(() => {

    // Initialize Zego and SuperBoard on mount
    const initZBoard = async () => {

      try {

        // Init SuperBoard
        await zegoSuperBoard.init(zg, {
          parentDomID: 'parentDomID', // DOM element for whiteboard
          appID: appId,      // App ID (case sensitive)
          userID: userid,    // User ID (case sensitive)
          token,             // Auth token
        });

        // Login to Zego room
        await zg.loginRoom(roomID, token, { userID: userid, userName: userName }, { userUpdate: true });

        // Create a whiteboard
        await zegoSuperBoard.createWhiteboardView({
          name: 'Z Board', // Whiteboard name
          perPageWidth: 1600, // Page width
          perPageHeight: 900, // Page height
          pageCount: 1,      // Number of pages
        });

        console.log("SuperBoard init success");
        setLoading(false); // Stop loading on success

      } catch (error) {
        console.error('Zego initialization error:', error.msg);
        setLoading(false); // Stop loading on error
      }
    };

    initZBoard();
  }, []);

  return (
    <div className="h-screen w-full flex flex-col-reverse md:flex-row bg-gray-900 text-white">



      {/* Toolbar */}
      <div className="bg-gray-800 p-3 shadow-lg flex md:flex-col flex-row items-center justify-center gap-4 md:w-[80px] w-full overflow-x-auto md:overflow-x-hidden">
        <Tools setToolType={setToolType} setBrushSize={setBrushSize} />
      </div>

      {/* Main Whiteboard Area */}
      <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-gray-950 to-gray-900 p-2 md:p-8">
        <div
          id="parentDomID"
          className="w-full max-w-[1200px] aspect-video rounded-lg shadow-2xl  "
        >

          {1 && (
            <div className="absolute inset-0 bg-white bg-opacity-80 flex items-center justify-center z-50">
              <div className="flex flex-col items-center gap-2">
                <Loader />
              </div>
            </div>
          )}


        </div>

      </div>
    </div>

  );

}

export default App;
