import React from 'react';
import { useQRStore } from '../../store/qrStore';
import { Info } from 'lucide-react';

export default function DynamicForm({ activeType }) {
  const {
    selectedCategory,
    formData,
    setFormData,
    aiPrompt,
    setAIPrompt,
    isGenerating,
    generateAIStyle,
    imageQrMessage,
    generateImageQR,
    clearImageQrMessage,
  } = useQRStore();

  const handleInputChange = (key, val) => {
    setFormData(key, val);
  };

  const infoLabel = (
    <div className="flex items-center gap-1.5 text-slate-500 mt-2">
      <Info size={14} className="text-slate-500 fill-slate-200" />
      <span className="text-xs">Your QR will automatically update as you type</span>
    </div>
  );

  const renderCategoryForm = () => {
    switch (selectedCategory) {
      case 'url':
        return (
          <div className="space-y-2">
            <label className="block text-base font-bold text-slate-800 mb-2">Website URL</label>
            <input
              type="url"
              value={formData.url}
              onChange={(e) => handleInputChange('url', e.target.value)}
              className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-[#e85c41] outline-none text-slate-800 transition-all text-sm"
              placeholder="https://www.google.com/"
            />
            {infoLabel}
          </div>
        );

      case 'event':
        return (
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-800">Event Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Event Title</label>
                <input
                  type="text"
                  value={formData.eventTitle || ''}
                  onChange={(e) => handleInputChange('eventTitle', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#e85c41] outline-none text-slate-800 text-sm"
                  placeholder="Product Launch 2026"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Redemption/Event URL</label>
                <input
                  type="url"
                  value={formData.eventUrl || ''}
                  onChange={(e) => handleInputChange('eventUrl', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#e85c41] outline-none text-slate-800 text-sm"
                  placeholder="https://example.com/event"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Date & Time</label>
                <input
                  type="datetime-local"
                  value={formData.eventDate || ''}
                  onChange={(e) => handleInputChange('eventDate', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#e85c41] outline-none text-slate-800 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Location</label>
                <input
                  type="text"
                  value={formData.eventLocation || ''}
                  onChange={(e) => handleInputChange('eventLocation', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#e85c41] outline-none text-slate-800 text-sm"
                  placeholder="San Francisco, CA"
                />
              </div>
            </div>
            {infoLabel}
          </div>
        );

      case 'vcard':
        return (
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-800">Contact Information (vCard)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">First Name</label>
                <input
                  type="text"
                  value={formData.vcardFirstName || ''}
                  onChange={(e) => handleInputChange('vcardFirstName', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#e85c41] outline-none text-slate-800 text-sm"
                  placeholder="Jane"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Last Name</label>
                <input
                  type="text"
                  value={formData.vcardLastName || ''}
                  onChange={(e) => handleInputChange('vcardLastName', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#e85c41] outline-none text-slate-800 text-sm"
                  placeholder="Smith"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Organization</label>
                <input
                  type="text"
                  value={formData.vcardOrg || ''}
                  onChange={(e) => handleInputChange('vcardOrg', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#e85c41] outline-none text-slate-800 text-sm"
                  placeholder="SaaS Corp"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Title</label>
                <input
                  type="text"
                  value={formData.vcardTitle || ''}
                  onChange={(e) => handleInputChange('vcardTitle', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#e85c41] outline-none text-slate-800 text-sm"
                  placeholder="Product Manager"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Phone Number</label>
                <input
                  type="tel"
                  value={formData.vcardPhone || ''}
                  onChange={(e) => handleInputChange('vcardPhone', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#e85c41] outline-none text-slate-800 text-sm"
                  placeholder="+1 (555) 123-4567"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Email Address</label>
                <input
                  type="email"
                  value={formData.vcardEmail || ''}
                  onChange={(e) => handleInputChange('vcardEmail', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#e85c41] outline-none text-slate-800 text-sm"
                  placeholder="jane.smith@saascorp.com"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Website</label>
                <input
                  type="url"
                  value={formData.vcardWebsite || ''}
                  onChange={(e) => handleInputChange('vcardWebsite', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#e85c41] outline-none text-slate-800 text-sm"
                  placeholder="https://saascorp.com"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Address</label>
                <input
                  type="text"
                  value={formData.vcardAddress || ''}
                  onChange={(e) => handleInputChange('vcardAddress', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#e85c41] outline-none text-slate-800 text-sm"
                  placeholder="123 Tech Lane, SF, CA"
                />
              </div>
            </div>
            {infoLabel}
          </div>
        );

      case 'coupon':
        return (
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-800">Coupon Code Options</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Coupon Title</label>
                <input
                  type="text"
                  value={formData.couponTitle || ''}
                  onChange={(e) => handleInputChange('couponTitle', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#e85c41] outline-none text-slate-800 text-sm"
                  placeholder="50% Off Summer Sale"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Coupon Code</label>
                <input
                  type="text"
                  value={formData.couponCode || ''}
                  onChange={(e) => handleInputChange('couponCode', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#e85c41] outline-none text-slate-800 text-sm"
                  placeholder="SUMMER50"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Redemption Website URL</label>
                <input
                  type="url"
                  value={formData.couponUrl || ''}
                  onChange={(e) => handleInputChange('couponUrl', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#e85c41] outline-none text-slate-800 text-sm"
                  placeholder="https://example.com/redeem"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Expiry Date</label>
                <input
                  type="date"
                  value={formData.couponExpiry || ''}
                  onChange={(e) => handleInputChange('couponExpiry', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#e85c41] outline-none text-slate-800 text-sm"
                />
              </div>
            </div>
            {infoLabel}
          </div>
        );

      case 'business':
        return (
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-800">Business Page Settings</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Business Name</label>
                <input
                  type="text"
                  value={formData.businessName || ''}
                  onChange={(e) => handleInputChange('businessName', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#e85c41] outline-none text-slate-800 text-sm"
                  placeholder="Apex Consultants Ltd"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Business Landing URL</label>
                <input
                  type="url"
                  value={formData.businessUrl || ''}
                  onChange={(e) => handleInputChange('businessUrl', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#e85c41] outline-none text-slate-800 text-sm"
                  placeholder="https://apexconsulting.com/welcome"
                />
              </div>
            </div>
            {infoLabel}
          </div>
        );

      default:
        return (
          <div className="text-slate-500 text-sm">
            Please select a category above.
          </div>
        );
    }
  };

  if (activeType === 'image') {
    const handleGenerateClick = () => {
      generateImageQR();
      window.setTimeout(() => clearImageQrMessage(), 2500);
    };

    return (
      <div className="space-y-4">
        {renderCategoryForm()}
        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={handleGenerateClick}
            className="w-full rounded-full bg-gradient-to-r from-purple-600 to-pink-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-200/50 transition-all hover:opacity-90"
          >
            Generate QR
          </button>
          {imageQrMessage && (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
              {imageQrMessage}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (activeType === 'ai') {
    return (
      <div className="space-y-4">
        {renderCategoryForm()}
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">Enter AI Prompt</label>
          <div className="relative">
            <textarea
              value={aiPrompt}
              onChange={(e) => setAIPrompt(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none text-slate-800 h-28 resize-none text-sm"
              placeholder="Describe the artistic vibe... e.g., Ethereal bioluminescent forest..."
            />
            <div className="absolute bottom-3 right-3">
              <button
                onClick={generateAIStyle}
                disabled={isGenerating || !aiPrompt}
                className="bg-[#4a3424] text-white px-4 py-1.5 rounded-full text-sm font-medium disabled:opacity-70 flex items-center gap-2 transition-all hover:bg-[#38261a]"
              >
                {isGenerating ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Thinking...
                  </>
                ) : (
                  'Generate'
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return <div className="space-y-4">{renderCategoryForm()}</div>;
}
