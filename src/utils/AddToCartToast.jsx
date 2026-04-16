import { toast } from "react-toastify";

export const AddToCartToast = ({title}) => {
  toast.success(
    <div className="flex items-center gap-3">
      
      <div className="bg-green-100 text-green-600 rounded-full p-2 text-lg">
        🛒
      </div>

      <div>
        <p className="text-sm font-semibold">Added to Cart</p>
        <p className="text-xs text-gray-500">{title}</p>
      </div>

    </div>,
    {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: true,
      closeButton: false,
      pauseOnHover: true,
      draggable: true,
      theme: "light",
    }
  );
};
