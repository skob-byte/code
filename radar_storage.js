// radar_storage.js
const RADAR_STORAGE = {
    name: "Storage Radar",
    scan: () => {
        let results = {};
        // البحث في LocalStorage
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key.includes('token') || key.includes('user') || key.includes('auth')) {
                results[`LS_${key}`] = localStorage.getItem(key);
            }
        }
        // البحث في SessionStorage
        for (let i = 0; i < sessionStorage.length; i++) {
            const key = sessionStorage.key(i);
            if (key.includes('token') || key.includes('session')) {
                results[`SS_${key}`] = sessionStorage.getItem(key);
            }
        }
        return results;
    }
};
