import { create } from 'zustand';

export const useQRStore = create((set) => ({
  // Category state
  selectedCategory: 'url',
  setCategory: (category) => set({ selectedCategory: category }),

  // Form Data based on category
  formData: {
    url: 'https://google.com',
    eventTitle: '',
    eventUrl: '',
    eventDate: '',
    eventLocation: '',
    vcardFirstName: '',
    vcardLastName: '',
    vcardOrg: '',
    vcardTitle: '',
    vcardPhone: '',
    vcardEmail: '',
    vcardWebsite: '',
    vcardAddress: '',
    couponTitle: '',
    couponUrl: '',
    couponCode: '',
    couponExpiry: '',
    businessName: '',
    businessUrl: '',
  },
  setFormData: (key, value) => set((state) => ({
    formData: { ...state.formData, [key]: value }
  })),

  // QR Customizations
  qrOptions: {
    width: 300,
    height: 300,
    type: 'svg',
    data: 'https://google.com',
    image: '',
    margin: 10,
    qrOptions: {
      typeNumber: 0,
      mode: 'Byte',
      errorCorrectionLevel: 'H',
    },
    imageOptions: {
      hideBackgroundDots: true,
      imageSize: 0.4,
      margin: 5,
      crossOrigin: 'anonymous',
    },
    dotsOptions: {
      color: '#000000',
      type: 'rounded',
      gradient: null,
    },
    backgroundOptions: {
      color: '#ffffff',
      gradient: null,
    },
    cornersSquareOptions: {
      color: '#000000',
      type: 'extra-rounded',
    },
    cornersDotOptions: {
      color: '#000000',
      type: 'dot',
    },
  },
  
  frameOptions: {
    style: 'none',
    text: 'SCAN ME',
    color: '#09090b', // classy default dark color
    textColor: '#ffffff'
  },
  setFrameStyle: (style) => set((state) => ({
    frameOptions: { ...state.frameOptions, style }
  })),
  updateFrameOptions: (key, value) => set((state) => ({
    frameOptions: { ...state.frameOptions, [key]: value }
  })),

  // Customization controls state
  activeTab: 'templates',
  setActiveTab: (tab) => set({ activeTab: tab }),
  imageActiveTab: 'background',
  setImageActiveTab: (tab) => set({ imageActiveTab: tab }),

  activeType: 'custom',
  setActiveType: (type) => set({ activeType: type, scannabilityScore: 100 }),

  activeTemplateId: null,

  updateQROptions: (section, key, value) => set((state) => {
    if (section) {
      return {
        activeTemplateId: null,
        qrOptions: {
          ...state.qrOptions,
          [section]: {
            ...state.qrOptions[section],
            [key]: value
          }
        }
      };
    }
    return {
      activeTemplateId: null,
      qrOptions: {
        ...state.qrOptions,
        [key]: value
      }
    };
  }),

  regenerateQR: () => {
    const state = useQRStore.getState();
    const newData = state.getQRData();
    set({
      qrOptions: {
        ...state.qrOptions,
        data: newData
      }
    });
  },

  // Logo upload
  setLogo: (dataUrl) => set((state) => ({
    activeTemplateId: null,
    qrOptions: {
      ...state.qrOptions,
      image: dataUrl
    }
  })),
  removeLogo: () => set((state) => ({
    activeTemplateId: null,
    qrOptions: {
      ...state.qrOptions,
      image: ''
    }
  })),

  // Generate QR Value based on active category
  getQRData: () => {
    const state = useQRStore.getState();
    const { selectedCategory, formData } = state;
    
    switch (selectedCategory) {
      case 'url':
        return formData.url || 'https://google.com';
      case 'vcard':
        // Generate properly formatted, scannable vCard text
        const firstName = formData.vcardFirstName || '';
        const lastName = formData.vcardLastName || '';
        const org = formData.vcardOrg || '';
        const title = formData.vcardTitle || '';
        const phone = formData.vcardPhone || '';
        const email = formData.vcardEmail || '';
        const website = formData.vcardWebsite || '';
        const address = formData.vcardAddress || '';
        
        return `BEGIN:VCARD
VERSION:3.0
N:${lastName};${firstName};;;
FN:${firstName} ${lastName}
ORG:${org}
TITLE:${title}
TEL;TYPE=CELL:${phone}
EMAIL;TYPE=PREF,INTERNET:${email}
URL:${website}
ADR;TYPE=WORK:;;${address}
END:VCARD`;

      case 'event':
        // Generate scannable event/calendar text
        const eventTitle = formData.eventTitle || 'Event';
        const eventLoc = formData.eventLocation || '';
        const eventUrl = formData.eventUrl || '';
        const eventDateRaw = formData.eventDate || '';
        let formattedDate = '';
        if (eventDateRaw) {
          try {
            formattedDate = new Date(eventDateRaw).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
          } catch(e) {}
        }
        
        return `BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
SUMMARY:${eventTitle}
LOCATION:${eventLoc}
URL:${eventUrl}
DTSTART:${formattedDate}
END:VEVENT
END:VCALENDAR`;

      case 'coupon':
        // Generate coupon URL with standard parameters so scanning immediately opens it
        const cUrl = formData.couponUrl || 'https://google.com';
        const cCode = formData.couponCode || '';
        if (cCode) {
          // If URL already has ?, append with &
          const separator = cUrl.includes('?') ? '&' : '?';
          return `${cUrl}${separator}coupon_code=${encodeURIComponent(cCode)}`;
        }
        return cUrl;

      case 'business':
        // Return standard landing page URL
        return formData.businessUrl || 'https://google.com';

      default:
        return formData.url || 'https://google.com';
    }
  },

  // Templates implementation
  applyTemplate: (templateId, template) => set((state) => ({
    activeTemplateId: templateId,
    qrOptions: {
      ...state.qrOptions,
      ...template
    }
  })),

  // AI State
  aiPrompt: '',
  setAIPrompt: (prompt) => set({ aiPrompt: prompt }),
  isGenerating: false,
  
  generateAIStyle: async () => {
    const state = useQRStore.getState();
    const { aiPrompt, formData } = state;
    
    if (!aiPrompt) return;

    set({ isGenerating: true });
    
    try {
      const response = await fetch('/api/generate-style', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt: aiPrompt, url: formData.url }),
      });
      
      const data = await response.json();
      
      if (data && !data.error) {
        // Map data to qrOptions
        set((prevState) => {
          const newQrOptions = { ...prevState.qrOptions };
          
          if (data.primaryColor || data.backgroundColor) {
             newQrOptions.dotsOptions = {
               ...newQrOptions.dotsOptions,
               color: data.primaryColor || '#000000',
               type: data.dotsStyle || 'rounded',
             };
             newQrOptions.backgroundOptions = {
               ...newQrOptions.backgroundOptions,
               color: data.backgroundColor || '#ffffff',
             };
             newQrOptions.cornersSquareOptions = {
               ...newQrOptions.cornersSquareOptions,
               color: data.primaryColor || '#000000',
               type: data.cornerStyle === 'dot' || data.cornerStyle === 'square' || data.cornerStyle === 'extra-rounded' ? data.cornerStyle : 'extra-rounded',
             };
             newQrOptions.cornersDotOptions = {
               ...newQrOptions.cornersDotOptions,
               color: data.secondaryColor || data.primaryColor || '#000000',
               type: data.cornerStyle === 'dot' || data.cornerStyle === 'square' ? data.cornerStyle : 'dot',
             };
             
             if (data.gradient) {
                newQrOptions.dotsOptions.gradient = {
                  type: 'linear',
                  rotation: Math.PI / 4,
                  colorStops: [
                    { offset: 0, color: data.primaryColor || '#000000' },
                    { offset: 1, color: data.secondaryColor || '#000000' }
                  ]
                };
             } else {
                newQrOptions.dotsOptions.gradient = null;
             }
          }
          
          return { qrOptions: newQrOptions };
        });
      }
    } catch (error) {
      console.error('Failed to generate AI style', error);
    } finally {
      set({ isGenerating: false });
    }
  },

  // Image QR Specific State
  imageQrBgUrl: '',
  setImageQrBgUrl: (url) => set({ imageQrBgUrl: url }),
  userMessage: '',
  imageQrMessage: '',
  imageQrGeneratedAt: 0,
  generateImageQR: () => set((state) => ({
    imageQrMessage: 'Updated successfully',
    imageQrGeneratedAt: Date.now()
  })),
  clearImageMessages: () => set({ userMessage: '', imageQrMessage: '' }),
  generateQR: () => set((state) => {
    const newData = state.getQRData();
    const updates = {
      qrOptions: {
        ...state.qrOptions,
        data: newData
      },
      userMessage: 'Updated successfully'
    };

    if (state.activeType === 'image') {
      updates.imageQrMessage = 'Updated successfully';
      updates.imageQrGeneratedAt = Date.now();
    }

    return updates;
  }),
  
  imageQrOptions: {
    frame: {
      width: 5,
      radius: 25,
      color: '#000000',
      padding: 15,
      style: 'default',
    },
    logo: '',
    logoSize: 0.2,
    text: '',
    textColor: '#000000',
    bodyShape: 'rounded',
    markerShape: 'rounded',
    background: {
      transparent: false,
      blur: 0,
    }
  },
  
  updateImageQrOptions: (section, key, value) => set((state) => {
    if (section) {
      return {
        imageQrOptions: {
          ...state.imageQrOptions,
          [section]: {
            ...state.imageQrOptions[section],
            [key]: value
          }
        }
      };
    }
    return {
      imageQrOptions: {
        ...state.imageQrOptions,
        [key]: value
      }
    };
  }),

  scannabilityScore: 100,
  setScannabilityScore: (score) => set({ scannabilityScore: score })
}));
