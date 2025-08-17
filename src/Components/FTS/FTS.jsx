import { useState } from "react";
import mammoth from "mammoth";
import {
  CloudArrowUpIcon,
  MicrophoneIcon,
  SparklesIcon,
  UserIcon,
} from "@heroicons/react/24/outline";

function FTS() {
  const [file, setFile] = useState(null);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false); // New loading state

  const handleFileChange = (event) => {
    setFile(null);
    setText("");
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      console.log("File selected:", selectedFile);
    }
  };

  const readTxtFile = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        resolve(e.target.result);
      };
      reader.onerror = (e) => {
        reject(e);
      };
      reader.readAsText(file);
    });
  };

  const readDocxFile = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        mammoth
          .extractRawText({ arrayBuffer: e.target.result })
          .then((result) => {
            resolve(result.value);
          })
          .catch((err) => {
            reject(err);
          });
      };
      reader.onerror = (e) => {
        reject(e);
      };
      reader.readAsArrayBuffer(file);
    });
  };

  const handleConvert = async () => {
    setLoading(true);
    const fileType = file.type;

    try {
      let extractedText;
      if (fileType === "text/plain") {
        // Handle .txt files
        extractedText = await readTxtFile(file);
      } else if (
        fileType ===
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      ) {
        // Handle .docx files
        extractedText = await readDocxFile(file);
      } else {
        alert("Unsupported file type");
        console.log(text);
        setLoading(false);
        return;
      }

      setText(extractedText);
      console.log(extractedText);
    } catch (error) {
      console.error("Error extracting text:", error);
    } finally {
      setLoading(false);
      setFile(null);
    }
  };

  return (
    <section className="h-full w-full flex flex-col gap-3 px-7 pt-5 pb-12 tracking-tight text-stone-800 ">
      {/* Title */}
      <h2 className="text-2xl font-bold">File to Speech</h2>
      <span className="text-stone-600">
        Upload a document and convert its text into speech
      </span>
      {/* Model Selection */}
      <div className="flex items-center gap-2 mt-5">
        <UserIcon className="size-5" />
        <label className="font-medium pr-3">Select Voice</label>
        <select className="border border-stone-400 rounded-lg p-2 w-[150px] ">
          <option>Male</option>
          <option>Female</option>
        </select>
      </div>
      {/* Input */}
      <label
        htmlFor="dropzone-file"
        className="flex flex-col items-center justify-center w-full h-48 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 "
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
          accept=".txt, .docx "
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
      {/* Generate Button */}
      <button
        className="w-full flex items-center gap-2 justify-center text-white p-2 rounded-lg"
        style={{
          background:
            "linear-gradient(90deg, hsla(347, 89%, 61%, 1) 0%, hsla(242, 42%, 40%, 1) 100%)",
        }}
        onClick={handleConvert}
        disabled={loading} // Disable button while loading
      >
        <SparklesIcon className="size-5" />
        <span className="font-semibold">
          {loading ? "Loading..." : "Generate"}
        </span>
      </button>
      {/* Output */}
      <div className="w-full flex flex-col gap-3 pt-3">
        <div className="flex items-center gap-2">
          <MicrophoneIcon className="size-5 pl-1" />
          <label className="font-medium ">Output Voice</label>
        </div>
        <audio controls className="w-full" src=""></audio>
      </div>
    </section>
  );
}

export default FTS;
