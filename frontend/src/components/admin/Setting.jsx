import { useEffect, useState } from "react";
import { Link } from "react-router";
import { toast } from "react-toastify";
import axiosInstance from "../../utils/axiosInstance";

function Setting() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [image, setImage] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);

  // ✅ Fetch Profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axiosInstance.get("/admin/profile");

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
      setImage(URL.createObjectURL(file)); // preview
    }
  };

  // ✅ Update Profile
  const handleUpdate = async () => {
    const formData = new FormData();
    formData.append("name", name);

    if (selectedImage) {
      formData.append("image", selectedImage);
    }

    try {
      const res = await axiosInstance.put("/admin/update", formData, {
        headers: {  
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success(res.data.message);

      // ✅ Update state with Cloudinary URL
      setName(res.data.user.name);
      setImage(res.data.user.profilePic);

      // ✅ Clear preview state
      setSelectedImage(null);

    } catch (err) {
      console.log(err);
      toast.error("Profile Not Updated !");
    }
  };

  // ✅ Correct Image Source (Cloudinary or default)
  const getImageSrc = () => {
    if (!image || image === "null" || image === "undefined") {
      return "https://cdn-icons-png.flaticon.com/512/3135/3135715.png";
    }

    return image; // ✅ Cloudinary URL or blob preview
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-grey-100 to-cyan-300 relative">

      {/* BACK BUTTON */}
      <div className="absolute top-17 left-20">
        <Link
          to="/admin"
          className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
        >
          ← Back
        </Link>
      </div>

      <div className="bg-white/90 rounded-2xl shadow-xl pt-6 pb-12 p-12 w-[450px] text-center">

        {/* Heading */}
        <h2 className="text-3xl font-bold mb-8">PROFILE</h2>

        <div className="w-full h-[1px] bg-gray-500 -mt-4 mb-6"></div>

        {/* Avatar */}
        <div className="relative inline-block mb-4">

          <img
            key={image} // ✅ force re-render when image changes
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

        {/* User Info */}
        <h3 className="text-lg font-semibold">{name}</h3>
        <p className="text-gray-500 mb-6">{email}</p>

        {/* Update Button */}
        <button
          onClick={handleUpdate}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg"
        >
          Update Profile Image
        </button>

      </div>
    </div>
  );
}

export default Setting;