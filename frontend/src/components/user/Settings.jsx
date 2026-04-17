import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import axiosInstance from "../../utils/axiosInstance";

function Settings() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [image, setImage] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const [showLogout, setShowLogout] = useState(false);

  // ✅ Fetch Profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axiosInstance.get("/user/profile");

        setName(res.data.name);
        setEmail(res.data.email);
        setImage(res.data.profilePic);
      } catch (err) {
        console.log(err);
      }
    };

    fetchProfile();
  }, []);

  // ✅ Image Preview
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setSelectedImage(file);
      setImage(URL.createObjectURL(file));
    }
  };

  // ✅ Update Profile
  const handleUpdate = async () => {
    const formData = new FormData();

    if (selectedImage) {
      formData.append("image", selectedImage);
    }

    try {
      const res = await axiosInstance.put("/user/profile", formData);

      toast.success(res.data.message);

      setImage(res.data.user.profilePic + "?t=" + new Date().getTime());
      setSelectedImage(null);

    } catch (err) {
      console.log(err);
      toast.error("Profile Not Updated !");
    }
  };

  // ✅ Logout
  const handleLogout = () => {
    localStorage.removeItem("role");
    localStorage.removeItem("token");

    toast.success("Logged out successfully");
    navigate("/");
  };

  // ✅ Image fallback
  const getImageSrc = () => {
    if (!image || image === "null" || image === "undefined") {
      return "https://cdn-icons-png.flaticon.com/512/3135/3135715.png";
    }
    return image;
  };

  return (
    <div className="min-h-screen flex items-start justify-center pt-16 bg-gradient-to-br from-gray-100 to-cyan-300">

      <div className="bg-white/90 rounded-2xl shadow-xl pt-6 p-10 w-[400px] text-center">

        {/* Heading */}
        <h2 className="text-3xl font-bold mb-8">PROFILE</h2>

        <div className="w-full h-[1px] bg-gray-500 -mt-4 mb-6 px-2"></div>

        {/* Avatar */}
        <div className="relative inline-block mb-4">
          <img
            key={image}
            src={getImageSrc()}
            alt="Profile"
            onError={(e) => {
              e.target.src =
                "https://cdn-icons-png.flaticon.com/512/3135/3135715.png";
            }}
            className="w-28 h-28 rounded-full object-cover border-4 border-blue-400"
          />

          {/* Upload Icon */}
          <label className="absolute bottom-0 right-0 bg-blue-500 text-white p-2 rounded-full cursor-pointer hover:bg-blue-600">
            📷
            <input type="file" hidden onChange={handleImageChange} />
          </label>
        </div>

        {/* Name & Email */}
        <h3 className="text-lg font-semibold">{name}</h3>
        <p className="text-gray-500 mb-6">{email}</p>

        {/* Update Button */}
        <button
          onClick={handleUpdate}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg mb-5"
        >
          Update Profile Image
        </button>

        {/* 🔥 Logout Button */}
        <button
          onClick={() => setShowLogout(true)}
          className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg"
        >
          Logout
        </button>

      </div>
      {showLogout && (
        <div className="fixed top-0 left-0 w-full h-full bg-black/60 flex justify-center items-center">

          <div className="bg-white p-8 rounded-xl text-center w-80">

            <div className="text-4xl">⚠️</div>

            <h2 className="text-xl font-bold mt-2">Confirm Logout?</h2>
            <p className="text-gray-600">Are you sure you want to logout?</p>

            <div className="mt-5 flex justify-center gap-4">

              {/* Cancel */}
              <button
                onClick={() => setShowLogout(false)}
                className="px-4 py-2 rounded border border-gray-300 bg-gray-100 hover:bg-gray-200"
              >
                Cancel
              </button>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded bg-red-500 text-white hover:bg-red-600"
              >
                Logout
              </button>

            </div>

          </div>
        </div>
      )}
    </div>
  );
}

export default Settings;