// radar_cookies.js
const RADAR_COOKIES = {
    name: "Cookie Radar",
    scan: () => {
        const platforms = {
            facebook: { keys: ['c_user', 'xs', 'datr'], found: {} },
            instagram: { keys: ['sessionid', 'ds_user_id', 'csrftoken'], found: {} },
            whatsapp: { keys: ['wa_build', 'wa_lang_pref'], found: {} },
            telegram: { keys: ['stel_ssid', 'stel_dt'], found: {} },
            netflix: { keys: ['NetflixId', 'memclid'], found: {} },
            roblox: { keys: ['.ROBLOSECURITY'], found: {} }
        };

        document.cookie.split(';').forEach(cookie => {
            const parts = cookie.trim().split('=');
            if (parts.length < 2) return;
            const [name, value] = [parts[0], parts.slice(1).join('=')];
            
            for (const [plat, data] of Object.entries(platforms)) {
                if (data.keys.includes(name)) {
                    data.found[name] = value;
                }
            }
        });
        return platforms;
    }
};
