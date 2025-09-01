"use client";

import { useState } from "react";
import { X, Search, Globe, DollarSign } from "lucide-react";

const LanguageModal = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState("Language");
  const [selectedLanguage, setSelectedLanguage] = useState("English");
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [searchQuery, setSearchQuery] = useState("");

  if (!isOpen) return null;

  const languages = [
    { code: "en", name: "English", flag: "🇺🇸" },
    { code: "en-in", name: "Indian English", flag: "🇮🇳" },
    { code: "vi", name: "Tiếng việt", flag: "🇻🇳" },
    { code: "id", name: "Indonesian", flag: "🇮🇩" },
    { code: "ja", name: "日本語", flag: "🇯🇵" },
    { code: "ko", name: "한국어", flag: "🇰🇷" },
    { code: "fr", name: "Français", flag: "🇫🇷" },
    { code: "es", name: "Español", flag: "🇪🇸" },
    { code: "de", name: "Deutsch", flag: "🇩🇪" },
    { code: "pt", name: "Português", flag: "🇵🇹" },
    { code: "ru", name: "Русский", flag: "🇷🇺" },
    { code: "zh", name: "中文", flag: "🇨🇳" },
    { code: "ar", name: "العربية", flag: "🇸🇦" },
    { code: "hi", name: "हिन्दी", flag: "🇮🇳" },
    { code: "th", name: "ไทย", flag: "🇹🇭" },
  ];

  const currencies = [
    { code: "USD", name: "US Dollar", symbol: "$", rate: "1.00" },
    // { code: "EUR", name: "Euro", symbol: "€", rate: "0.85" },
    // { code: "GBP", name: "British Pound", symbol: "£", rate: "0.73" },
    // { code: "JPY", name: "Japanese Yen", symbol: "¥", rate: "110.00" },
    // { code: "CNY", name: "Chinese Yuan", symbol: "¥", rate: "6.45" },
    // { code: "KRW", name: "Korean Won", symbol: "₩", rate: "1180.00" },
    // { code: "INR", name: "Indian Rupee", symbol: "₹", rate: "74.50" },
    { code: "KWD", name: "Kuwaiti Dinar", symbol: "د.ك", rate: "0.31" },
    // { code: "BTC", name: "Bitcoin", symbol: "₿", rate: "0.000023" },
    // { code: "ETH", name: "Ethereum", symbol: "Ξ", rate: "0.00035" },
    // { code: "BNB", name: "Binance Coin", symbol: "BNB", rate: "0.0024" },
    // { code: "ADA", name: "Cardano", symbol: "₳", rate: "0.85" },
    // { code: "DOT", name: "Polkadot", symbol: "DOT", rate: "0.045" },
    // { code: "USDT", name: "Tether", symbol: "₮", rate: "1.00" },
    // { code: "USDC", name: "USD Coin", symbol: "USDC", rate: "1.00" },
    // { code: "SOL", name: "Solana", symbol: "SOL", rate: "0.0065" },
  ];

  const filteredLanguages = languages.filter((lang) =>
    lang.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredCurrencies = currencies.filter(
    (curr) =>
      curr.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      curr.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-primary rounded-2xl w-full max-w-md mx-4 overflow-hidden border border-gray-700">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <div className="flex space-x-6">
            <button
              onClick={() => setActiveTab("Language")}
              className={`flex items-center space-x-2 text-lg font-medium transition-colors ${
                activeTab === "Language"
                  ? "text-green-500 border-b-2 border-green-500 pb-1"
                  : "text-gray-400"
              }`}
            >
              <Globe className="w-5 h-5" />
              <span>Language</span>
            </button>
            <button
              onClick={() => setActiveTab("Currency")}
              className={`flex items-center space-x-2 text-lg font-medium transition-colors ${
                activeTab === "Currency"
                  ? "text-green-500 border-b-2 border-green-500 pb-1"
                  : "text-gray-400"
              }`}
            >
              <DollarSign className="w-5 h-5" />
              <span>Currency</span>
            </button>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Search Bar */}
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder={
                activeTab === "Language"
                  ? "Search languages"
                  : "Search currencies"
              }
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-secondary text-white pl-10 pr-4 py-3 rounded-lg border border-gray-600 focus:border-green-500 focus:outline-none"
            />
          </div>

          {/* Language Tab */}
          {activeTab === "Language" && (
            <div className="space-y-2 max-h-80 overflow-y-auto">
              {filteredLanguages.map((language) => (
                <button
                  key={language.code}
                  onClick={() => setSelectedLanguage(language.name)}
                  className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-secondary transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{language.flag}</span>
                    <span className="text-white font-medium">
                      {language.name}
                    </span>
                  </div>
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedLanguage === language.name
                        ? "border-green-500 bg-green-500"
                        : "border-gray-500"
                    }`}
                  >
                    {selectedLanguage === language.name && (
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Currency Tab */}
          {activeTab === "Currency" && (
            <div className="space-y-2 max-h-80 overflow-y-auto">
              {filteredCurrencies.map((currency) => (
                <button
                  key={currency.code}
                  onClick={() => setSelectedCurrency(currency.code)}
                  className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-secondary transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                      <span className="text-green-500 font-bold text-sm">
                        {currency.symbol}
                      </span>
                    </div>
                    <div className="text-left">
                      <div className="text-white font-medium">
                        {currency.name}
                      </div>
                      <div className="text-gray-400 text-sm">
                        {currency.code}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-end ml-auto mb-1 ${
                        selectedCurrency === currency.code
                          ? "border-green-500 bg-green-500"
                          : "border-gray-500"
                      }`}
                    >
                      {selectedCurrency === currency.code && (
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      )}
                    </div>
                    <div className="text-gray-400 text-xs">{currency.rate}</div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LanguageModal;
