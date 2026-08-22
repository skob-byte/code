// radar_fingerprint.js
const RADAR_FINGERPRINT = {
    name: "Device Radar",
    scan: () => {
        return {
            userAgent: navigator.userAgent,
            platform: navigator.platform,
            language: navigator.language,
            cores: navigator.hardwareConcurrency || 'N/A',
            memory: navigator.deviceMemory || 'N/A',
            screen: `${screen.width}x${screen.height}`,
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
            ip_check: "Pending external check..." // يمكن ربطه بـ API لاحقاً
        };
    }
};
