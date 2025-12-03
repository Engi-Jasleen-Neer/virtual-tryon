import { FC, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

const TryOn: FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const location = useLocation();

  // product image from query param
  const productImg = new URLSearchParams(location.search).get("img");

  // product size state
  const [size, setSize] = useState(160); // default 160px width
  const [widthScale, setWidthScale] = useState(1); // 1 = normal width

  useEffect(() => {
    const startCamera = async () => {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
    };

    startCamera();
  }, []);

  return (
    <>

      <div className="w-full flex flex-col items-center min-h-[75vh] p-4 gap-4">

        {/* Size Control Buttons */}
        <div className="flex gap-4 mb-2">
          <button
            onClick={() => setSize((s) => Math.max(60, s - 20))}
            className="bg-red-500 text-white px-4 py-2 rounded"
          >
            –
          </button>

          <button
            onClick={() => setSize((s) => Math.min(400, s + 20))}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            +
          </button>
        </div>

        <div className="flex gap-4 mt-2">
        <button
            onClick={() => setWidthScale((w) => Math.max(0.5, w - 0.1))}
            className="bg-purple-500 text-white px-4 py-2 rounded"
        >
            Slim –
        </button>

        <button
            onClick={() => setWidthScale((w) => Math.min(2, w + 0.1))}
            className="bg-purple-700 text-white px-4 py-2 rounded"
        >
            Wide +
        </button>
        </div>


        {/* CAMERA BOX (vertical rectangle) */}
        <div className="relative w-[320px] h-[520px] bg-black rounded-lg overflow-hidden shadow-lg">

          {/* Live Camera */}
          <video ref={videoRef} className="w-full h-full object-cover" />

            {/* PRODUCT IMAGE CENTER (size adjustable) */}
            {productImg && (
            <img
                src={productImg}
                alt="product"
                style={{
                width: size,
                transform: `translate(-50%, -50%) scaleX(${widthScale})`
                }}
                className="absolute top-1/2 left-1/2 object-contain pointer-events-none"
            />
            )}


        </div>
      </div>

    </>
  );
};

export default TryOn;
