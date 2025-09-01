import { useState } from "react"

const Tooltip = ({ children, content, position = "right" }) => {
    const [isVisible, setIsVisible] = useState(false)

    const positionClasses = {
        right: "left-full ml-2 top-1/2 transform -translate-y-1/2",
        left: "right-full mr-2 top-1/2 transform -translate-y-1/2",
        top: "bottom-full mb-2 left-1/2 transform -translate-x-1/2",
        bottom: "top-full mt-2 left-1/2 transform -translate-x-1/2",
    }

    return (
        <div className="relative" onMouseEnter={() => setIsVisible(true)} onMouseLeave={() => setIsVisible(false)}>
            {children}
            {isVisible && (
                <div
                    className={`absolute z-[999] px-3 py-2 bg-gray-900 text-white text-sm rounded-lg shadow-lg whitespace-nowrap border border-gray-700 ${positionClasses[position]}`}
                >
                    {content}
                    {/* Arrow */}
                    <div
                        className={`absolute w-2 h-2 bg-gray-900 border-gray-700 transform rotate-45 ${position === "right"
                            ? "left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 border-l border-b"
                            : position === "left"
                                ? "right-0 top-1/2 -translate-y-1/2 translate-x-1/2 border-r border-t"
                                : position === "top"
                                    ? "top-full left-1/2 -translate-x-1/2 -translate-y-1/2 border-b border-r"
                                    : "bottom-full left-1/2 -translate-x-1/2 translate-y-1/2 border-t border-l"
                            }`}
                    ></div>
                </div>
            )}
        </div>
    )
}

export default Tooltip
