
import { useState } from "react"
import { X, Eye, EyeOff } from "lucide-react"

const AuthModal = ({ isOpen, onClose, initialMode }) => {
    const [mode, setMode] = useState(initialMode) // 'login' or 'signup'
    const [showPassword, setShowPassword] = useState(false)
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        confirmPassword: "",
    })

    console.log("data in mode", mode)

    if (!isOpen) return null

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        // Handle form submission
        console.log("Form submitted:", formData)
    }

    const socialLogins = [
        { name: "Google", icon: "🌐", color: "bg-blue-600" },
        { name: "Twitter", icon: "𝕏", color: "bg-black" },
        { name: "Telegram", icon: "✈️", color: "bg-blue-500" },
        { name: "Email", icon: "✉️", color: "bg-gray-600" },
        { name: "WiFi", icon: "📶", color: "bg-green-600" },
        { name: "WhatsApp", icon: "💬", color: "bg-green-500" },
        { name: "Discord", icon: "🎮", color: "bg-indigo-600" },
        { name: "Steam", icon: "🎯", color: "bg-gray-700" },
    ]

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-secondary rounded-2xl p-8 w-full max-w-md mx-4 relative max-h-[90vh] overflow-y-auto">
                {/* Close Button */}
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors">
                    <X className="w-6 h-6" />
                </button>

                {/* Header */}
                <div className="mb-8">
                    <h2 className="text-white text-2xl font-bold mb-2">{mode === "login" ? "Sign In" : "Sign Up"}</h2>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Email/Phone Input */}
                    <div>
                        <input
                            type="text"
                            name="email"
                            placeholder="Email / Phone Number"
                            value={formData.email}
                            onChange={handleInputChange}
                            className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-green-500 focus:outline-none placeholder-gray-400"
                            required
                        />
                    </div>

                    {/* Password Input */}
                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            placeholder="Password"
                            value={formData.password}
                            onChange={handleInputChange}
                            className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-green-500 focus:outline-none placeholder-gray-400 pr-12"
                            required
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                        >
                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                    </div>

                    {/* Confirm Password for Signup */}
                    {mode === "signup" && (
                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                name="confirmPassword"
                                placeholder="Confirm Password"
                                value={formData.confirmPassword}
                                onChange={handleInputChange}
                                className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-green-500 focus:outline-none placeholder-gray-400"
                                required
                            />
                        </div>
                    )}

                    {/* Forgot Password Link (Login only) */}
                    {mode === "login" && (
                        <div className="text-right">
                            <button type="button" className="text-gray-400 hover:text-white text-sm transition-colors">
                                Forgot your password?
                            </button>
                        </div>
                    )}

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-lg transition-colors"
                    >
                        {mode === "login" ? "Sign In" : "Sign Up"}
                    </button>
                </form>

                {/* Switch Mode */}
                <div className="mt-6 text-center">
                    <span className="text-gray-400">
                        {mode === "login" ? "New to Bestplan? " : "Already have an account? "}
                    </span>
                    <button
                        onClick={() => setMode(mode === "login" ? "signup" : "login")}
                        className="text-green-500 hover:text-green-400 transition-colors"
                    >
                        {mode === "login" ? "Create account" : "Sign In"}
                    </button>
                </div>



                {/* Social Login Icons */}

            </div>
        </div>
    )
}

export default AuthModal
