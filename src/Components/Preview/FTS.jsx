import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CloudArrowUpIcon, SparklesIcon } from "@heroicons/react/24/outline";

function FTS() {
  const [file, setFile] = useState(null);
  const navigate = useNavigate();

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      console.log("File selected:", selectedFile);
    }
  };
  const handleNavigate = () => {
    if (localStorage.getItem("email") && localStorage.getItem("email") != "") {
      navigate("/dashboard");
    } else {
      navigate("/login");
    }
  };

  return (
    <div className="shadow p-4 rounded flex flex-col gap-3">
      {/* Input */}
      <label
        htmlFor="dropzone-file"
        className="flex flex-col items-center justify-center w-full h-48 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100"
      >
        <div className="flex flex-col items-center justify-center pt-5 pb-6">
          <CloudArrowUpIcon className="size-8 text-gray-500" />
          <p className="mb-2 text-sm text-gray-500 ">
            <span className="font-semibold">Click to upload</span> or drag and
            drop
          </p>
          <p className="text-xs text-gray-500 ">TXT or Docs (MAX. 800x400px)</p>
        </div>
        <input
          id="dropzone-file"
          type="file"
          accept=".txt, .docx"
          className="hidden"
          onChange={handleFileChange}
        />
      </label>

      {/* Display Uploaded File */}
      {file && (
        <div className="text-sm text-gray-700 mt-2">
          <p>
            Uploaded File: <span className="font-semibold">{file.name}</span>
          </p>
        </div>
      )}

      {/* Model Selection */}
      <select className="border border-stone-400 rounded-lg p-2 w-max">
        <option>Male</option>
        <option>Female</option>
      </select>

      {/* Generate Button */}
      <button
        onClick={handleNavigate}
        className="w-full flex items-center gap-2 justify-center text-white p-2 rounded-lg"
        style={{
          background:
            "linear-gradient(90deg, hsla(347, 89%, 61%, 1) 0%, hsla(242, 42%, 40%, 1) 100%)",
        }}
      >
        <SparklesIcon className="size-5" />
        <span className="font-semibold">Generate</span>
      </button>
    </div>
  );
}

export default FTS;
