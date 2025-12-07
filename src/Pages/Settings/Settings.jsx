import { useNavigate } from "react-router-dom";

function Settings() {
    const navigate = useNavigate();

    function handleLogout() {
        localStorage.removeItem("user");
        navigate("/login");
    }

    return (
        <div className="w-full min-h-[60vh] flex justify-center items-center bg-gradient-to-br from-[#fff5f5] to-[#ffeef7]">
            <button
                onClick={handleLogout}
                className="px-6 py-2 bg-[#ff6b9d] text-black font-semibold rounded-md 
                           hover:bg-[#e91e63] transition-all duration-200 shadow-md 
                           border border-[#ff6b9d] active:scale-95"
            >
                Logout
            </button>
        </div>
    );
}

export default Settings;
