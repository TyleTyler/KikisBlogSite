import { Link } from "react-router"


function App() {

  return (
    <>
      <div className="w-screen h-screen flex bg-black flex-col items-center justify-start bg-">
        <img
            src="/bloodCeiling.gif"
            alt="Blood Ceiling"
            className="absolute -top-2.25 left-0 w-screen h-fit object-contain"
        />
        <div className="w-full h-3/4 flex items-end justify-center"> 
            <img
                src="/candle.gif"
                alt="Candle Gift"
                className="w-1/5 h-1/4  object-contain"
            />
            <Link to="/home">
                <img
                    src="entrance.gif"
                    alt="Entrance"
                    className="size-80 object-contain"
                />
            </Link>
            <img
                src="/candle.gif"
                alt="Candle Gift"
                className="w-1/5 h-1/4 object-contain"
            />
        </div>
            <img
                src="/enter.gif"
                alt="Enter Gif"
                className="w-1/2 h-1/2 object-contain"
            />
        
      </div>
    </>
  )
}

export default App
