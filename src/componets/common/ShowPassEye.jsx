import { Eye } from "lucide-react"

const ShowPassEye = () => {
    return (
        <span className='absolute top-2 right-2 text-gray-700 cursor-pointer'
            onClick={() => {
                if (showPassword === "password") {
                    setShowPassword("")
                } else {
                    setShowPassword("password")
                }

            }}
        >
            <Eye />
        </span>
    )
}

export default ShowPassEye