import { FireIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Profile() {
  const [user, setUser] = useState({
    fullName: "Melika Abbasi",
    email: "MelikaAbbasi@gmail.com",
    profileImage: "./99.png",
  });
  const navigate = useNavigate();
  const handleLogOut = () => {
    localStorage.removeItem("email");
    navigate("/");
  };

  useEffect(() => {
    const email = localStorage.getItem("email");
    const fullName = email.split("@")[0];
    if (email && fullName) {
      setUser((prev) => ({
        ...prev,
        email: email,
        fullName: fullName,
      }));
    }
  }, []);

  return (
    <section className="h-full w-full flex flex-col gap-5 px-7 pt-5 pb-12 tracking-tight text-stone-800 ">
      {/* Title */}
      <h2 className="text-2xl font-bold">Profile</h2>

      {/* Profile Card */}
      <div className="flex items-start md:items-center bg-white shadow-md rounded-lg p-5 md:flex-row flex-col">
        {user.profileImage ? (
          <img
            src={user.profileImage}
            className="w-24 h-24 rounded-full mr-4"
            alt={`${user.fullName}'s profile`}
          />
        ) : null}
        <div>
          <h3 className="text-xl font-semibold">{user.fullName}</h3>
          <p className="text-gray-600">{user.email}</p>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-4 w-full items-center  flex-row-reverse">
        <Link
          to="/pricing"
          className=" text-white font-semibold py-2 px-4 rounded shadow-lg flex items-center gap-2"
          style={{
            background:
              "linear-gradient(90deg, hsla(347, 89%, 61%, 1) 0%, hsla(242, 42%, 40%, 1) 100%)",
          }}
        >
          <FireIcon className="size-5" />
          <span>Upgrade Plan</span>
        </Link>
        <button
          className="text-red-500 font-semibold py-2 px-4 rounded hover:bg-red-600 hover:text-white transition"
          onClick={handleLogOut}
        >
          Logout
        </button>
      </div>
    </section>
  );
}

export default Profile;
