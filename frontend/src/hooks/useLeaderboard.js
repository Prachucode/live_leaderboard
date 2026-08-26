// create hook for connecting react frontend activites with webscoket server

import { useEffect , useState} from "react";

function useLeaderboardSocket(){
    const [data, setData] = useState(null)

    useEffect(() => {
        // connect with the ws server
        const socket = new WebSocket('ws://localhost:3000')
        socket.onopen = () => {
            console.log('Connected')
        }

        socket.onmessage = (event) => {
      const data = JSON.parse(event.data);

      setData(data);
    };

    socket.onerror = (error) => {
      console.error("WebSocket error:", error);
    };

    socket.onclose = () => {
      console.log("WebSocket disconnected");
    };

    return () => {
      socket.close();
    };
  }, []);

  return data;
}

export default useLeaderboardSocket;