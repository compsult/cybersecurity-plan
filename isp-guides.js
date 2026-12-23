// Interactive visual router admin walkthroughs for Tigo and +Movil gateways
(function () {
  const PROVIDERS = {
    tigo: {
      id: "tigo",
      name: "Tigo",
      subtitle: "HFC Cable & FTTH Fiber gateways",
      supportChannel: "Mi Tigo app chat or Tigo support",
      supportScriptEn:
        "Hello, I bought my own router for better home security. Please place my Tigo modem into Bridge Mode (Modo Puente) and turn off Tigo Wi-Fi on your modem.",
      supportScriptEs:
        "Hola, compré mi propio router para mayor seguridad en casa. Por favor, coloquen mi módem de Tigo en Modo Puente (Bridge Mode) y desactiven el Wi-Fi del equipo de Tigo.",
      models: [
        {
          id: "tigo-arris",
          name: "Arris TG2482A / TG3442",
          badge: "Most common • Cable",
          theme: "arris",
          brandLabel: "ARRIS Touchstone",
          ip: "192.168.0.1",
          loginUser: "admin",
          loginPass: "password (or sticker Pre-Shared Key)",
          ispNote:
            "Tigo pushes updates remotely (TR-069). If Tigo locks Bridge Mode or reverts your settings, message Mi Tigo support using the script below.",
          tabs: ["Status", "Basic", "Wireless", "Firewall", "Utilities", "LAN Setup"],
          screens: {
            login: {
              activeTab: "Utilities",
              breadcrumb: "Browser → http://192.168.0.1 → Utilities → Password",
              rows: [
                { pin: 1, label: "Gateway Address", type: "url", value: "http://192.168.0.1", tone: "info" },
                { pin: 2, label: "Default Login", type: "input", value: "User: admin  •  Pass: sticker key", tone: "info" },
                { pin: 3, label: "New Admin Password", type: "input", value: "••••••••••••••••  (Unique & Strong)", tone: "safe" },
                { pin: 4, label: "Apply Changes", type: "button", value: "Apply", tone: "safe" }
              ],
              legend: [
                "Type 192.168.0.1 into Chrome, Safari, or Edge while connected to your home network.",
                "Sign in using admin and the password or Pre-Shared Key on the bottom sticker.",
                "Open Utilities → Password and replace the default password (never reuse your Wi-Fi password).",
                "Click Apply and save the new Admin Password in your password manager."
              ]
            },
            wifi: {
              activeTab: "Wireless",
              breadcrumb: "Wireless → Basic Setup (2.4 GHz & 5 GHz) & WPS",
              rows: [
                { pin: 1, label: "Network Name (SSID)", type: "input", value: "MyHomeNet-Private", tone: "safe" },
                { pin: 2, label: "Security Mode", type: "select", value: "WPA2-PSK (AES) / WPA3", tone: "safe" },
                { pin: 3, label: "Pre-Shared Key (Wi-Fi Password)", type: "input", value: "correct-horse-92-cedar", tone: "safe" },
                { pin: 4, label: "WPS (Wi-Fi Protected Setup)", type: "toggle-off", value: "OFF (Disabled)", tone: "danger" }
              ],
              legend: [
                "Rename both 2.4 GHz and 5 GHz networks so they don't reveal your router model or family name.",
                "Choose WPA2-PSK (AES) or WPA2/WPA3 — avoid WEP or TKIP.",
                "Set a strong 14+ character Wi-Fi password and click Apply.",
                "Open Wireless → WPS and turn WPS OFF to block PIN brute-force attacks."
              ]
            },
            security: {
              activeTab: "Firewall",
              breadcrumb: "Firewall → Firewall Settings  &  LAN Setup → UPnP",
              rows: [
                { pin: 1, label: "Firewall Protection", type: "select", value: "Medium / High (Enabled)", tone: "safe" },
                { pin: 2, label: "Remote Management (WAN Access)", type: "toggle-off", value: "OFF (Disabled)", tone: "danger" },
                { pin: 3, label: "UPnP (LAN Setup → UPnP)", type: "toggle-off", value: "OFF (Disabled)", tone: "danger" },
                { pin: 4, label: "Save Security Settings", type: "button", value: "Apply", tone: "safe" }
              ],
              legend: [
                "Keep the built-in SPI Firewall enabled (Medium or High).",
                "Under Utilities / Security, turn OFF Remote Management so no one outside can reach your login page.",
                "Under LAN Setup (or Advanced), turn OFF UPnP so infected devices cannot open firewall ports automatically.",
                "Click Apply, then unplug power for 30 seconds once a month to pull security patches."
              ]
            },
            bridge: {
              activeTab: "LAN Setup",
              breadcrumb: "LAN Setup → NAT Mode  &  Wireless → Radio OFF",
              rows: [
                { pin: 1, label: "NAT Mode", type: "select", value: "Bridged (Strict Pass-Through)", tone: "safe" },
                { pin: 2, label: "2.4 GHz & 5 GHz Wireless Radios", type: "toggle-off", value: "OFF (Disabled)", tone: "danger" },
                { pin: 3, label: "Physical Cable Rule", type: "badge", value: "1 Ethernet cable: LAN Port 1 → Your Router WAN", tone: "info" },
                { pin: 4, label: "Save & Reboot", type: "button", value: "Apply & Reboot", tone: "safe" }
              ],
              legend: [
                "In LAN Setup, switch NAT Mode from RoutedWithNAT to Bridged. (If locked by Tigo, ask Mi Tigo support below.)",
                "Turn OFF both 2.4 GHz and 5 GHz Wi-Fi radios so only your own router broadcasts Wi-Fi.",
                "Unplug every other cable so ONLY one Ethernet cable runs from LAN Port 1 to your router's WAN port.",
                "Click Apply, wait 2 minutes for the Arris to reboot, then power on your own router."
              ]
            }
          }
        },
        {
          id: "tigo-technicolor",
          name: "Technicolor CGA4233",
          badge: "DOCSIS 3.1 • Cable",
          theme: "technicolor",
          brandLabel: "Technicolor Gateway",
          ip: "192.168.0.1",
          loginUser: "admin (or user)",
          loginPass: "Unique password on bottom sticker",
          ispNote:
            "Technicolor models on Tigo often restrict regular logins to Basic Access. If Bridge Mode is missing under System / Connection, contact Mi Tigo support.",
          tabs: ["Home", "Connection", "Wireless", "Advanced", "System"],
          screens: {
            login: {
              activeTab: "System",
              breadcrumb: "Browser → http://192.168.0.1 → System → User Password",
              rows: [
                { pin: 1, label: "Gateway Address", type: "url", value: "http://192.168.0.1 (or 192.168.1.1)", tone: "info" },
                { pin: 2, label: "Sticker Credentials", type: "input", value: "User: admin/user  •  Pass: bottom label", tone: "info" },
                { pin: 3, label: "New Admin Password", type: "input", value: "••••••••••••••••  (Unique & Strong)", tone: "safe" },
                { pin: 4, label: "Save Password", type: "button", value: "Save", tone: "safe" }
              ],
              legend: [
                "Open 192.168.0.1 (or 192.168.1.1) in your browser.",
                "Enter the username and unique Access Key / Password printed on the sticker underneath.",
                "Go to System → Password and change it to a strong, unique password.",
                "Click Save and store it in your password manager."
              ]
            },
            wifi: {
              activeTab: "Wireless",
              breadcrumb: "Wireless → 2.4 GHz / 5 GHz  &  WPS",
              rows: [
                { pin: 1, label: "Wi-Fi Network Name (SSID)", type: "input", value: "MyHomeNet-Private", tone: "safe" },
                { pin: 2, label: "Security Encryption", type: "select", value: "WPA2-PSK (AES) / WPA3", tone: "safe" },
                { pin: 3, label: "Wi-Fi Password", type: "input", value: "bright-river-48-pine", tone: "safe" },
                { pin: 4, label: "WPS (Push-Button / PIN)", type: "toggle-off", value: "OFF (Disabled)", tone: "danger" }
              ],
              legend: [
                "Change the default Tigo Wi-Fi name (SSID) on both 2.4 GHz and 5 GHz bands.",
                "Select WPA2-PSK (AES) or WPA2/WPA3 encryption.",
                "Enter a fresh, strong Wi-Fi password and save.",
                "Open Wireless → WPS and switch WPS OFF."
              ]
            },
            security: {
              activeTab: "Advanced",
              breadcrumb: "Advanced → UPnP  &  System → Remote Management",
              rows: [
                { pin: 1, label: "Firewall", type: "select", value: "Enabled (Standard / High)", tone: "safe" },
                { pin: 2, label: "UPnP", type: "toggle-off", value: "OFF (Disabled)", tone: "danger" },
                { pin: 3, label: "Remote Management / WAN HTTP", type: "toggle-off", value: "OFF (Disabled)", tone: "danger" },
                { pin: 4, label: "Save Changes", type: "button", value: "Apply", tone: "safe" }
              ],
              legend: [
                "Confirm the gateway Firewall is enabled.",
                "Under Advanced → UPnP, switch UPnP OFF.",
                "Under System or Security, disable Remote Management from the WAN (internet) side.",
                "Click Apply so changes take effect immediately."
              ]
            },
            bridge: {
              activeTab: "System",
              breadcrumb: "System (or Connection) → Switch Mode → Bridge Mode",
              rows: [
                { pin: 1, label: "Switch Mode / Working Mode", type: "select", value: "Bridge Mode", tone: "safe" },
                { pin: 2, label: "2.4 GHz & 5 GHz Wi-Fi Radios", type: "toggle-off", value: "OFF (Disabled)", tone: "danger" },
                { pin: 3, label: "Ethernet Connection", type: "badge", value: "1 cable: LAN Port 1 → Your Router WAN", tone: "info" },
                { pin: 4, label: "Confirm & Reboot", type: "button", value: "Save & Reboot", tone: "safe" }
              ],
              legend: [
                "Go to System (or Connection → WAN) and switch from Router Mode to Bridge Mode.",
                "Verify all built-in Wi-Fi radios and guest hotspots are turned OFF.",
                "Connect only ONE Ethernet cable from LAN Port 1 into your own router's WAN port.",
                "Save and wait for reboot. If Switch Mode is hidden, use the Mi Tigo support script below."
              ]
            }
          }
        },
        {
          id: "tigo-sagemcom",
          name: "Sagemcom F@st 3896",
          badge: "Wi-Fi 6 • Cable / Fiber",
          theme: "sagemcom",
          brandLabel: "Sagemcom F@st",
          ip: "192.168.0.1",
          loginUser: "admin",
          loginPass: "Sticker Access Key (or Mi Tigo app)",
          ispNote:
            "Newer Sagemcom F@st 3896 units often block local web changes and push settings via the Mi Tigo app. True Bridge Mode almost always requires Tigo support.",
          tabs: ["Dashboard", "Wi-Fi", "Access Control", "Advanced", "System"],
          screens: {
            login: {
              activeTab: "System",
              breadcrumb: "Browser → http://192.168.0.1 (or Mi Tigo App) → System → Password",
              rows: [
                { pin: 1, label: "Local Address (or Mi Tigo App)", type: "url", value: "http://192.168.0.1", tone: "info" },
                { pin: 2, label: "Device Access Key", type: "input", value: "Printed on bottom sticker", tone: "info" },
                { pin: 3, label: "New Admin Password", type: "input", value: "••••••••••••••••  (Unique & Strong)", tone: "safe" },
                { pin: 4, label: "Save Admin Login", type: "button", value: "Save", tone: "safe" }
              ],
              legend: [
                "Try 192.168.0.1 in a browser first. If local login is disabled by Tigo, open the Mi Tigo app.",
                "Sign in with admin and the unique Access Key printed on the bottom label.",
                "Under System → Password, replace the default router login password.",
                "Save the change and secure your Mi Tigo account with a strong password + 2FA too."
              ]
            },
            wifi: {
              activeTab: "Wi-Fi",
              breadcrumb: "Wi-Fi → General Settings & WPS",
              rows: [
                { pin: 1, label: "Wi-Fi Name (SSID)", type: "input", value: "MyHomeNet-Private", tone: "safe" },
                { pin: 2, label: "Security Mode", type: "select", value: "WPA2/WPA3-Personal", tone: "safe" },
                { pin: 3, label: "Wi-Fi Password", type: "input", value: "quiet-harbor-71-oak", tone: "safe" },
                { pin: 4, label: "WPS & Guest Hotspot", type: "toggle-off", value: "OFF (Disabled)", tone: "danger" }
              ],
              legend: [
                "Rename the Wi-Fi network away from the default Tigo name.",
                "Select WPA2/WPA3-Personal encryption.",
                "Set a strong passphrase and apply changes.",
                "Turn OFF WPS and any Guest / Public Wi-Fi toggle."
              ]
            },
            security: {
              activeTab: "Advanced",
              breadcrumb: "Advanced → UPnP  &  Access Control → Remote Access",
              rows: [
                { pin: 1, label: "Firewall Level", type: "select", value: "Standard / High", tone: "safe" },
                { pin: 2, label: "UPnP IGD", type: "toggle-off", value: "OFF (Disabled)", tone: "danger" },
                { pin: 3, label: "Remote Web Access (WAN)", type: "toggle-off", value: "OFF (Disabled)", tone: "danger" },
                { pin: 4, label: "Apply Settings", type: "button", value: "Apply", tone: "safe" }
              ],
              legend: [
                "Keep Firewall set to Standard or High.",
                "In Advanced → UPnP, switch UPnP OFF.",
                "In Access Control / System, confirm Remote Web Access from the internet is OFF.",
                "Click Apply."
              ]
            },
            bridge: {
              activeTab: "Advanced",
              breadcrumb: "ISP-Managed Bridge Request  +  Disable Sagemcom Wi-Fi",
              rows: [
                { pin: 1, label: "Bridge Mode (ISP Provisioned)", type: "badge", value: "Request via Mi Tigo chat (usually locked locally)", tone: "warn" },
                { pin: 2, label: "Sagemcom Wi-Fi Radios", type: "toggle-off", value: "OFF (Disabled)", tone: "danger" },
                { pin: 3, label: "Single Cable to Your Router", type: "badge", value: "1 cable: LAN Port 1 → Your Router WAN", tone: "info" },
                { pin: 4, label: "Power Cycle Sequence", type: "button", value: "Reboot Sagemcom → Wait 2 min → Boot Your Router", tone: "safe" }
              ],
              legend: [
                "Sagemcom F@st 3896 firmware hides Bridge Mode from users — copy the Mi Tigo support script below to have Tigo switch it remotely.",
                "Once bridged (or while waiting), ensure Sagemcom Wi-Fi radios are OFF.",
                "Run only ONE Ethernet cable from LAN Port 1 into your own Ubiquiti/Firewalla router's WAN port.",
                "Restart the Sagemcom first, wait 2 minutes, then power on your own router."
              ]
            }
          }
        },
        {
          id: "tigo-hitron",
          name: "Hitron CGNV / CODA",
          badge: "HFC Cable",
          theme: "hitron",
          brandLabel: "Hitron Gateway",
          ip: "192.168.0.1",
          loginUser: "cusadmin / admin",
          loginPass: "password or bottom sticker",
          ispNote:
            "Hitron gateways are among the easiest cable boxes to switch into Bridge Mode when the Residential Gateway Function toggle is unlocked.",
          tabs: ["Status", "Basic", "Wireless", "Security", "Admin"],
          screens: {
            login: {
              activeTab: "Admin",
              breadcrumb: "Browser → http://192.168.0.1 → Admin → Password",
              rows: [
                { pin: 1, label: "Gateway Address", type: "url", value: "http://192.168.0.1", tone: "info" },
                { pin: 2, label: "Default Login", type: "input", value: "User: cusadmin / admin  •  Pass: sticker", tone: "info" },
                { pin: 3, label: "New Admin Password", type: "input", value: "••••••••••••••••  (Unique & Strong)", tone: "safe" },
                { pin: 4, label: "Save Changes", type: "button", value: "Save Changes", tone: "safe" }
              ],
              legend: [
                "Visit 192.168.0.1 in your browser.",
                "Log in with cusadmin (or admin) and the sticker password.",
                "Open Admin → Password and set a strong, unique password.",
                "Click Save Changes."
              ]
            },
            wifi: {
              activeTab: "Wireless",
              breadcrumb: "Wireless → Basic Settings (2.4G / 5G) & WPS",
              rows: [
                { pin: 1, label: "SSID Name (2.4G & 5G)", type: "input", value: "MyHomeNet-Private", tone: "safe" },
                { pin: 2, label: "Security Mode", type: "select", value: "WPA2-PSK AES / WPA3", tone: "safe" },
                { pin: 3, label: "Passphrase", type: "input", value: "meadow-cloud-63-fern", tone: "safe" },
                { pin: 4, label: "Wireless → WPS", type: "toggle-off", value: "OFF (Disabled)", tone: "danger" }
              ],
              legend: [
                "Update the SSID name on both the 2.4G and 5G tabs.",
                "Choose WPA2-PSK AES (or WPA3 if offered).",
                "Enter a strong Wi-Fi passphrase and save.",
                "Click the Wireless → WPS tab and turn WPS OFF."
              ]
            },
            security: {
              activeTab: "Basic",
              breadcrumb: "Basic → Gateway Function (UPnP)  &  Admin → Remote Access",
              rows: [
                { pin: 1, label: "Firewall", type: "select", value: "Enabled", tone: "safe" },
                { pin: 2, label: "UPnP (Basic → Gateway Function)", type: "toggle-off", value: "OFF (Disabled)", tone: "danger" },
                { pin: 3, label: "Remote Management / WAN Access", type: "toggle-off", value: "OFF (Disabled)", tone: "danger" },
                { pin: 4, label: "Save Changes", type: "button", value: "Save Changes", tone: "safe" }
              ],
              legend: [
                "Keep Firewall enabled under Security.",
                "In Basic → Gateway Function, turn UPnP OFF.",
                "In Admin (or Advanced → Remote Access), turn Remote Management OFF.",
                "Click Save Changes."
              ]
            },
            bridge: {
              activeTab: "Basic",
              breadcrumb: "Basic → Gateway Function → Residential Gateway Function: OFF",
              rows: [
                { pin: 1, label: "Residential Gateway Function", type: "toggle-off", value: "OFF (Enables Bridge Mode)", tone: "safe" },
                { pin: 2, label: "2.4G & 5G Wireless Radios", type: "toggle-off", value: "OFF (Disabled)", tone: "danger" },
                { pin: 3, label: "Single Cable Rule", type: "badge", value: "1 cable: LAN Port 1 → Your Router WAN", tone: "info" },
                { pin: 4, label: "Save & Reboot", type: "button", value: "Save Changes", tone: "safe" }
              ],
              legend: [
                "In Basic → Gateway Function, switch Residential Gateway Function to OFF — this puts the Hitron into pure Bridge Mode.",
                "Confirm Wi-Fi radios are OFF (bridging normally disables them automatically).",
                "Plug only ONE Ethernet cable from LAN Port 1 into your own router's WAN port.",
                "Save Changes and wait 2 minutes for reboot."
              ]
            }
          }
        },
        {
          id: "tigo-huawei",
          name: "Huawei HG8245W5 / EG8145V5",
          badge: "FTTH Fiber",
          theme: "huawei",
          brandLabel: "HUAWEI EchoLife ONT",
          ip: "192.168.100.1",
          loginUser: "root / sticker",
          loginPass: "Unique password on bottom sticker",
          ispNote:
            "On Huawei fiber ONTs, regular sticker logins allow Wi-Fi/password changes, while WAN Bridge Mode is often reserved for ISP support.",
          tabs: ["Status", "WAN", "LAN", "WLAN", "Security", "System Tools"],
          screens: {
            login: {
              activeTab: "System Tools",
              breadcrumb: "Browser → http://192.168.100.1 → System Tools → Modify Login Password",
              rows: [
                { pin: 1, label: "ONT Gateway Address", type: "url", value: "http://192.168.100.1 (or 192.168.1.1)", tone: "info" },
                { pin: 2, label: "Sticker Credentials", type: "input", value: "Account & Password on bottom label", tone: "info" },
                { pin: 3, label: "Modify Login Password", type: "input", value: "••••••••••••••••  (Unique & Strong)", tone: "safe" },
                { pin: 4, label: "Save Password", type: "button", value: "Apply", tone: "safe" }
              ],
              legend: [
                "Open 192.168.100.1 (or 192.168.1.1) in your browser.",
                "Sign in using the Account and Password printed on the sticker underneath the white Huawei box.",
                "Open System Tools → Modify Login Password and replace the default password.",
                "Click Apply."
              ]
            },
            wifi: {
              activeTab: "WLAN",
              breadcrumb: "WLAN → 2.4G / 5G Basic Network Settings & WPS",
              rows: [
                { pin: 1, label: "SSID Name (2.4G & 5G)", type: "input", value: "MyHomeNet-Private", tone: "safe" },
                { pin: 2, label: "Authentication Mode", type: "select", value: "WPA2 PreSharedKey (AES)", tone: "safe" },
                { pin: 3, label: "WPA PreSharedKey", type: "input", value: "silver-compass-39-bay", tone: "safe" },
                { pin: 4, label: "Enable WPS", type: "toggle-off", value: "Unchecked / OFF", tone: "danger" }
              ],
              legend: [
                "Under WLAN → 2.4G Basic and 5G Basic, set your new Wi-Fi name.",
                "Select WPA2 PreSharedKey with AES encryption (never WEP/TKIP).",
                "Enter a strong Wi-Fi password in WPA PreSharedKey.",
                "Uncheck Enable WPS (or turn OFF in WLAN → WPS Configuration) and click Apply."
              ]
            },
            security: {
              activeTab: "Security",
              breadcrumb: "Security → WAN Access Control  &  Network Applications → UPnP",
              rows: [
                { pin: 1, label: "Firewall Level (Security → Firewall)", type: "select", value: "High / Standard", tone: "safe" },
                { pin: 2, label: "WAN Access Control (HTTP / Telnet / SSH)", type: "toggle-off", value: "OFF (All WAN checkboxes unchecked)", tone: "danger" },
                { pin: 3, label: "UPnP (Advanced → Network Applications)", type: "toggle-off", value: "OFF (Unchecked)", tone: "danger" },
                { pin: 4, label: "Save Settings", type: "button", value: "Apply", tone: "safe" }
              ],
              legend: [
                "Under Security → Firewall, keep SPI Firewall protection ON.",
                "Under Security → WAN Access Control, uncheck HTTP, HTTPS, Telnet, and SSH from the WAN side.",
                "Under Network Applications → UPnP Configuration, uncheck Enable UPnP.",
                "Click Apply."
              ]
            },
            bridge: {
              activeTab: "WAN",
              breadcrumb: "WAN → WAN Configuration (Bridge)  &  WLAN → Disable Radios",
              rows: [
                { pin: 1, label: "WAN Mode (Keep existing VLAN ID)", type: "select", value: "Bridge WAN  (Port Binding: LAN1)", tone: "safe" },
                { pin: 2, label: "WLAN 2.4G & 5G Enable", type: "toggle-off", value: "OFF (Unchecked)", tone: "danger" },
                { pin: 3, label: "Physical Cable Rule", type: "badge", value: "1 cable: LAN1 → Your Router WAN", tone: "info" },
                { pin: 4, label: "Apply (or Ask ISP Support)", type: "button", value: "Apply", tone: "safe" }
              ],
              legend: [
                "If WAN Mode is visible, switch Internet WAN to Bridge and bind LAN1 (do NOT erase the VLAN ID). If hidden, ask Tigo support below.",
                "Under WLAN, uncheck Enable WLAN for both 2.4G and 5G.",
                "Connect one Ethernet cable from LAN1 to your own router's WAN port.",
                "Click Apply and reboot both devices in order."
              ]
            }
          }
        }
      ]
    },

    movil: {
      id: "movil",
      name: "+Móvil (C&W)",
      subtitle: "FTTH Fiber ONTs & HFC Cable gateways",
      supportChannel: "+Móvil WhatsApp or Cable & Wireless support",
      supportScriptEn:
        "Hello, I use my own personal router for home network security. Please put my +Móvil modem/ONT into Bridge Mode (Modo Puente) on LAN Port 1 and turn off the +Móvil Wi-Fi.",
      supportScriptEs:
        "Hola, uso mi propio router personal por seguridad en casa. Por favor, coloquen mi módem/ONT de +Móvil en Modo Puente (Bridge Mode) en el puerto LAN 1 y desactiven el Wi-Fi del equipo de +Móvil.",
      models: [
        {
          id: "movil-huawei",
          name: "Huawei HG8245W5 / EG8145V5",
          badge: "Most common • Fiber",
          theme: "huawei",
          brandLabel: "HUAWEI EchoLife ONT",
          ip: "192.168.100.1",
          loginUser: "root / sticker",
          loginPass: "Unique password on bottom sticker",
          ispNote:
            "+Móvil locks advanced WAN Bridge menus on residential Huawei fiber units behind an operator account. You can still lock down Wi-Fi/WPS locally, and ask +Móvil support to enable Bridge Mode on LAN1.",
          tabs: ["Status", "WAN", "LAN", "WLAN", "Security", "System Tools"],
          screens: {
            login: {
              activeTab: "System Tools",
              breadcrumb: "Browser → http://192.168.100.1 → System Tools → Modify Login Password",
              rows: [
                { pin: 1, label: "ONT Gateway Address", type: "url", value: "http://192.168.100.1 (or 192.168.1.1)", tone: "info" },
                { pin: 2, label: "Sticker Credentials", type: "input", value: "User & Password printed under the unit", tone: "info" },
                { pin: 3, label: "Modify Login Password", type: "input", value: "••••••••••••••••  (Unique & Strong)", tone: "safe" },
                { pin: 4, label: "Save Login Password", type: "button", value: "Apply", tone: "safe" }
              ],
              legend: [
                "Open 192.168.100.1 (try 192.168.1.1 if it doesn't load) in your browser.",
                "Sign in with the user account and unique password printed on the sticker underneath.",
                "Go to System Tools → Modify Login Password and replace the default password.",
                "Click Apply and store your new password in your password manager."
              ]
            },
            wifi: {
              activeTab: "WLAN",
              breadcrumb: "WLAN → 2.4G / 5G Basic Network Settings & WPS",
              rows: [
                { pin: 1, label: "SSID Name (2.4G & 5G)", type: "input", value: "MyHomeNet-Private", tone: "safe" },
                { pin: 2, label: "Authentication Mode", type: "select", value: "WPA2 PreSharedKey (AES)", tone: "safe" },
                { pin: 3, label: "WPA PreSharedKey", type: "input", value: "coral-lantern-84-palm", tone: "safe" },
                { pin: 4, label: "Enable WPS", type: "toggle-off", value: "OFF (Unchecked)", tone: "danger" }
              ],
              legend: [
                "Change the default +Móvil SSID on both 2.4G Basic and 5G Basic tabs.",
                "Choose WPA2 PreSharedKey with AES encryption.",
                "Set a strong 14+ character Wi-Fi password.",
                "Uncheck Enable WPS (or turn OFF under WPS Configuration) and click Apply."
              ]
            },
            security: {
              activeTab: "Security",
              breadcrumb: "Security → WAN Access Control  &  Network Applications → UPnP",
              rows: [
                { pin: 1, label: "Firewall Protection", type: "select", value: "Enabled (Standard / High)", tone: "safe" },
                { pin: 2, label: "WAN Access Control (HTTP / SSH / Telnet)", type: "toggle-off", value: "OFF (Unchecked)", tone: "danger" },
                { pin: 3, label: "UPnP Configuration", type: "toggle-off", value: "OFF (Disabled)", tone: "danger" },
                { pin: 4, label: "Apply Security Rules", type: "button", value: "Apply", tone: "safe" }
              ],
              legend: [
                "Verify Security → Firewall is enabled.",
                "Under Security → WAN Access Control, uncheck remote HTTP/SSH/Telnet from the internet.",
                "Under Advanced → Network Applications → UPnP, uncheck Enable UPnP.",
                "Click Apply."
              ]
            },
            bridge: {
              activeTab: "WAN",
              breadcrumb: "WAN → WAN Configuration (Bridge LAN1)  &  WLAN → OFF",
              rows: [
                { pin: 1, label: "WAN Mode (Keep +Móvil VLAN ID)", type: "select", value: "Bridge WAN → Bind LAN1", tone: "safe" },
                { pin: 2, label: "WLAN 2.4G & 5G Radios", type: "toggle-off", value: "OFF (Disabled)", tone: "danger" },
                { pin: 3, label: "Single Cable Rule", type: "badge", value: "1 cable: LAN1 → Your Router WAN", tone: "info" },
                { pin: 4, label: "If Locked by +Móvil", type: "badge", value: "Use +Móvil WhatsApp script below (or disable Wi-Fi)", tone: "warn" }
              ],
              legend: [
                "If WAN settings are editable, change Mode to Bridge and bind LAN1 (never delete the VLAN ID).",
                "Turn OFF both 2.4G and 5G Wi-Fi radios under WLAN so only your router broadcasts Wi-Fi.",
                "Plug only ONE Ethernet cable from LAN1 to your personal router's WAN port.",
                "If +Móvil hides the WAN tab, message +Móvil support using the script below to enable Bridge Mode remotely."
              ]
            }
          }
        },
        {
          id: "movil-zte",
          name: "ZTE ZXHN F670L / F680",
          badge: "FTTH Fiber",
          theme: "zte",
          brandLabel: "ZTE ZXHN Optical Terminal",
          ip: "192.168.1.1",
          loginUser: "user / admin",
          loginPass: "Unique password on bottom sticker",
          ispNote:
            "ZTE fiber units often separate a basic user login from the ISP operator login. Lock down Wi-Fi/WPS/UPnP first, and request Bridge Mode via +Móvil support if the WAN tab is read-only.",
          tabs: ["Home", "Internet", "Local Network", "Application", "Management"],
          screens: {
            login: {
              activeTab: "Management",
              breadcrumb: "Browser → http://192.168.1.1 → Management → Account Management",
              rows: [
                { pin: 1, label: "Gateway Address", type: "url", value: "http://192.168.1.1", tone: "info" },
                { pin: 2, label: "Sticker Credentials", type: "input", value: "Username & Password on bottom sticker", tone: "info" },
                { pin: 3, label: "New Login Password", type: "input", value: "••••••••••••••••  (Unique & Strong)", tone: "safe" },
                { pin: 4, label: "Confirm Change", type: "button", value: "Apply", tone: "safe" }
              ],
              legend: [
                "Type 192.168.1.1 into your browser.",
                "Sign in using the credentials printed on the bottom label of the ZTE box.",
                "Open Management & Diagnosis → Account Management to change the default password.",
                "Click Apply."
              ]
            },
            wifi: {
              activeTab: "Local Network",
              breadcrumb: "Local Network → WLAN → WLAN SSID Configuration & WPS",
              rows: [
                { pin: 1, label: "SSID Name (2.4G & 5G)", type: "input", value: "MyHomeNet-Private", tone: "safe" },
                { pin: 2, label: "Encryption Type", type: "select", value: "WPA2-PSK (AES)", tone: "safe" },
                { pin: 3, label: "WPA Passphrase", type: "input", value: "sunset-ridge-52-mango", tone: "safe" },
                { pin: 4, label: "WLAN → WPS Settings", type: "toggle-off", value: "OFF (Disabled)", tone: "danger" }
              ],
              legend: [
                "Open Local Network → WLAN → WLAN SSID Configuration and rename both bands.",
                "Set Encryption Type to WPA2-PSK (AES).",
                "Enter a strong Wi-Fi passphrase and apply.",
                "Open WLAN → WPS Settings and switch WPS OFF."
              ]
            },
            security: {
              activeTab: "Application",
              breadcrumb: "Application → UPnP  &  Internet → Security → Service Control",
              rows: [
                { pin: 1, label: "Firewall (Internet → Security)", type: "select", value: "Medium / High", tone: "safe" },
                { pin: 2, label: "UPnP (Application → UPnP IGD)", type: "toggle-off", value: "OFF (Disabled)", tone: "danger" },
                { pin: 3, label: "WAN HTTP / SSH / Telnet", type: "toggle-off", value: "OFF (Blocked)", tone: "danger" },
                { pin: 4, label: "Save Configuration", type: "button", value: "Apply", tone: "safe" }
              ],
              legend: [
                "Under Internet → Security → Firewall, keep protection set to Medium or High.",
                "Under Application → UPnP (or UPnP Port Mapping), switch UPnP OFF.",
                "Under Management / Security → Service Control, block WAN HTTP, Telnet, and SSH.",
                "Click Apply."
              ]
            },
            bridge: {
              activeTab: "Internet",
              breadcrumb: "Internet → WAN → WAN Connection (Bridge)  &  WLAN → OFF",
              rows: [
                { pin: 1, label: "Connection Type", type: "select", value: "Bridge Connection (Bind LAN1 / LAN4)", tone: "safe" },
                { pin: 2, label: "WLAN Basic (2.4G & 5G)", type: "toggle-off", value: "OFF (Disabled)", tone: "danger" },
                { pin: 3, label: "Physical Cable Rule", type: "badge", value: "1 cable: Bound LAN port → Your Router WAN", tone: "info" },
                { pin: 4, label: "Save & Reboot", type: "button", value: "Apply", tone: "safe" }
              ],
              legend: [
                "Under Internet → WAN → WAN Connection, switch Route to Bridge and bind your chosen LAN port. (Ask +Móvil support if hidden.)",
                "Under Local Network → WLAN, switch both wireless bands OFF.",
                "Connect only ONE Ethernet cable from the bound LAN port to your own router's WAN port.",
                "Apply and reboot the ZTE box first, then your router."
              ]
            }
          }
        },
        {
          id: "movil-sercomm",
          name: "Sercomm Fiber Gateway",
          badge: "FTTH Fiber",
          theme: "sercomm",
          brandLabel: "Sercomm Fiber Router",
          ip: "192.168.1.1",
          loginUser: "admin (or user)",
          loginPass: "Unique password on bottom sticker",
          ispNote:
            "On +Móvil fiber setups where a separate small ONT feeds a Sercomm router via an RJ45 Ethernet cable, you may be able to replace the Sercomm box completely (check if PPPoE / VLAN 20 credentials are needed).",
          tabs: ["Overview", "Wi-Fi", "Internet", "Security", "Maintenance"],
          screens: {
            login: {
              activeTab: "Maintenance",
              breadcrumb: "Browser → http://192.168.1.1 → Maintenance → Password",
              rows: [
                { pin: 1, label: "Router Address", type: "url", value: "http://192.168.1.1 (or 192.168.0.1)", tone: "info" },
                { pin: 2, label: "Sticker Credentials", type: "input", value: "User & Password on back/bottom label", tone: "info" },
                { pin: 3, label: "New Admin Password", type: "input", value: "••••••••••••••••  (Unique & Strong)", tone: "safe" },
                { pin: 4, label: "Save Changes", type: "button", value: "Apply", tone: "safe" }
              ],
              legend: [
                "Open 192.168.1.1 in your browser.",
                "Log in with the credentials on the sticker on the back or bottom of the Sercomm unit.",
                "Navigate to Maintenance → Password (or Settings → Device Admin) and set a strong password.",
                "Click Apply."
              ]
            },
            wifi: {
              activeTab: "Wi-Fi",
              breadcrumb: "Wi-Fi → General Settings & WPS",
              rows: [
                { pin: 1, label: "Wi-Fi Network Name (SSID)", type: "input", value: "MyHomeNet-Private", tone: "safe" },
                { pin: 2, label: "Security Mode", type: "select", value: "WPA2-PSK (AES) / WPA3", tone: "safe" },
                { pin: 3, label: "Wi-Fi Password", type: "input", value: "breeze-canyon-27-lime", tone: "safe" },
                { pin: 4, label: "WPS", type: "toggle-off", value: "OFF (Disabled)", tone: "danger" }
              ],
              legend: [
                "Change the Wi-Fi network name away from the factory +Móvil name.",
                "Choose WPA2-PSK (AES) or WPA3 security.",
                "Set a strong passphrase.",
                "Turn WPS OFF under Wi-Fi → WPS and save."
              ]
            },
            security: {
              activeTab: "Security",
              breadcrumb: "Internet → UPnP  &  Maintenance → Remote Management",
              rows: [
                { pin: 1, label: "Firewall", type: "select", value: "Enabled", tone: "safe" },
                { pin: 2, label: "UPnP (Internet → UPnP)", type: "toggle-off", value: "OFF (Disabled)", tone: "danger" },
                { pin: 3, label: "Remote Management", type: "toggle-off", value: "OFF (Disabled)", tone: "danger" },
                { pin: 4, label: "Save Security Rules", type: "button", value: "Apply", tone: "safe" }
              ],
              legend: [
                "Confirm the built-in Firewall is turned ON.",
                "Under Internet → UPnP (or Advanced Settings), switch UPnP OFF.",
                "Under Maintenance → Remote Management, turn remote WAN access OFF.",
                "Click Apply."
              ]
            },
            bridge: {
              activeTab: "Internet",
              breadcrumb: "Internet → WAN Setup (Bridge)  OR  Swap Behind Separate ONT",
              rows: [
                { pin: 1, label: "WAN Mode (or Replace Router)", type: "select", value: "Bridge Mode (or direct router behind ONT)", tone: "safe" },
                { pin: 2, label: "Sercomm Wi-Fi Radios", type: "toggle-off", value: "OFF (Disabled)", tone: "danger" },
                { pin: 3, label: "Single Cable Rule", type: "badge", value: "1 cable: LAN Port 1 → Your Router WAN", tone: "info" },
                { pin: 4, label: "Save & Reboot", type: "button", value: "Apply", tone: "safe" }
              ],
              legend: [
                "If Sercomm is a combo box, set WAN Setup to Bridge (or ask +Móvil support below). If a separate small ONT feeds it via RJ45, ask +Móvil if you can connect your own router directly.",
                "Disable Sercomm 2.4 GHz & 5 GHz Wi-Fi radios.",
                "Run only ONE Ethernet cable into your own router's WAN port.",
                "Apply and reboot in order."
              ]
            }
          }
        },
        {
          id: "movil-arris",
          name: "Arris TG2482A",
          badge: "HFC Cable",
          theme: "arris",
          brandLabel: "ARRIS Touchstone",
          ip: "192.168.0.1",
          loginUser: "admin",
          loginPass: "password or bottom sticker key",
          ispNote:
            "On +Móvil coaxial cable lines, Arris gateways often require +Móvil support to activate true Bridge Mode from their central provisioning server.",
          tabs: ["Status", "Basic", "Wireless", "Firewall", "Utilities", "LAN Setup"],
          screens: {
            login: {
              activeTab: "Utilities",
              breadcrumb: "Browser → http://192.168.0.1 → Utilities → Password",
              rows: [
                { pin: 1, label: "Gateway Address", type: "url", value: "http://192.168.0.1", tone: "info" },
                { pin: 2, label: "Default Login", type: "input", value: "User: admin  •  Pass: sticker key", tone: "info" },
                { pin: 3, label: "New Admin Password", type: "input", value: "••••••••••••••••  (Unique & Strong)", tone: "safe" },
                { pin: 4, label: "Save Password", type: "button", value: "Apply", tone: "safe" }
              ],
              legend: [
                "Open 192.168.0.1 in your web browser.",
                "Log in using admin and the password on the bottom sticker.",
                "Open Utilities → Password and replace the default password.",
                "Click Apply."
              ]
            },
            wifi: {
              activeTab: "Wireless",
              breadcrumb: "Wireless → Basic Setup & WPS",
              rows: [
                { pin: 1, label: "Network Name (SSID)", type: "input", value: "MyHomeNet-Private", tone: "safe" },
                { pin: 2, label: "Security Mode", type: "select", value: "WPA2-PSK (AES)", tone: "safe" },
                { pin: 3, label: "Pre-Shared Key", type: "input", value: "harbor-pebble-19-star", tone: "safe" },
                { pin: 4, label: "Wireless → WPS", type: "toggle-off", value: "OFF (Disabled)", tone: "danger" }
              ],
              legend: [
                "Set a private Wi-Fi name for both 2.4 GHz and 5 GHz.",
                "Select WPA2-PSK (AES).",
                "Enter a strong Wi-Fi password and save.",
                "Turn WPS OFF under Wireless → WPS."
              ]
            },
            security: {
              activeTab: "Firewall",
              breadcrumb: "Firewall → Firewall Settings  &  LAN Setup → UPnP",
              rows: [
                { pin: 1, label: "Firewall Protection", type: "select", value: "Medium / High", tone: "safe" },
                { pin: 2, label: "Remote Management", type: "toggle-off", value: "OFF (Disabled)", tone: "danger" },
                { pin: 3, label: "UPnP (LAN Setup)", type: "toggle-off", value: "OFF (Disabled)", tone: "danger" },
                { pin: 4, label: "Apply Settings", type: "button", value: "Apply", tone: "safe" }
              ],
              legend: [
                "Keep Firewall set to Medium or High.",
                "Disable Remote Management so external logins are blocked.",
                "Turn OFF UPnP under LAN Setup.",
                "Click Apply."
              ]
            },
            bridge: {
              activeTab: "LAN Setup",
              breadcrumb: "LAN Setup → NAT Mode → Bridged  &  Wireless → OFF",
              rows: [
                { pin: 1, label: "NAT Mode", type: "select", value: "Bridged", tone: "safe" },
                { pin: 2, label: "2.4 GHz & 5 GHz Wi-Fi Radios", type: "toggle-off", value: "OFF (Disabled)", tone: "danger" },
                { pin: 3, label: "Single Cable Rule", type: "badge", value: "1 cable: LAN Port 1 → Your Router WAN", tone: "info" },
                { pin: 4, label: "Apply & Reboot", type: "button", value: "Apply", tone: "safe" }
              ],
              legend: [
                "Set NAT Mode to Bridged (if locked on +Móvil cable, copy the +Móvil WhatsApp script below).",
                "Turn OFF both built-in Wi-Fi radios.",
                "Connect only ONE Ethernet cable from LAN Port 1 to your own router's WAN port.",
                "Apply and reboot in order."
              ]
            }
          }
        },
        {
          id: "movil-hitron-sagemcom",
          name: "Hitron / Sagemcom Cable Gateway",
          badge: "HFC Cable",
          theme: "hitron",
          brandLabel: "Cable Gateway Admin",
          ip: "192.168.0.1",
          loginUser: "cusadmin or admin",
          loginPass: "Unique Access Key on bottom sticker",
          ispNote:
            "On Hitron units, look for Basic → Gateway Function → Residential Gateway Function (OFF). On Sagemcom units, ask +Móvil support to activate Bridge Mode remotely.",
          tabs: ["Status", "Basic", "Wireless", "Security", "Admin"],
          screens: {
            login: {
              activeTab: "Admin",
              breadcrumb: "Browser → http://192.168.0.1 → Admin → Password",
              rows: [
                { pin: 1, label: "Gateway Address", type: "url", value: "http://192.168.0.1", tone: "info" },
                { pin: 2, label: "Sticker Credentials", type: "input", value: "cusadmin / admin + sticker key", tone: "info" },
                { pin: 3, label: "New Admin Password", type: "input", value: "••••••••••••••••  (Unique & Strong)", tone: "safe" },
                { pin: 4, label: "Save Password", type: "button", value: "Save Changes", tone: "safe" }
              ],
              legend: [
                "Open 192.168.0.1 in your browser.",
                "Sign in with cusadmin or admin and the sticker password.",
                "Change the Admin Password under Admin → Password.",
                "Click Save Changes."
              ]
            },
            wifi: {
              activeTab: "Wireless",
              breadcrumb: "Wireless → Basic Settings & WPS",
              rows: [
                { pin: 1, label: "Wi-Fi Name (SSID)", type: "input", value: "MyHomeNet-Private", tone: "safe" },
                { pin: 2, label: "Encryption", type: "select", value: "WPA2-PSK AES / WPA3", tone: "safe" },
                { pin: 3, label: "Wi-Fi Passphrase", type: "input", value: "cobalt-breeze-64-wave", tone: "safe" },
                { pin: 4, label: "WPS", type: "toggle-off", value: "OFF (Disabled)", tone: "danger" }
              ],
              legend: [
                "Rename both 2.4 GHz and 5 GHz Wi-Fi networks.",
                "Choose WPA2-PSK AES or WPA3.",
                "Set a strong Wi-Fi passphrase.",
                "Disable WPS under Wireless → WPS and save."
              ]
            },
            security: {
              activeTab: "Security",
              breadcrumb: "Basic → UPnP  &  Admin → Remote Access",
              rows: [
                { pin: 1, label: "Firewall", type: "select", value: "Enabled", tone: "safe" },
                { pin: 2, label: "UPnP", type: "toggle-off", value: "OFF (Disabled)", tone: "danger" },
                { pin: 3, label: "Remote Management / WAN Admin", type: "toggle-off", value: "OFF (Disabled)", tone: "danger" },
                { pin: 4, label: "Save Changes", type: "button", value: "Save Changes", tone: "safe" }
              ],
              legend: [
                "Verify Firewall is enabled.",
                "Disable UPnP under Basic → Gateway Function (or Advanced).",
                "Turn OFF Remote Management under Admin / Security.",
                "Click Save Changes."
              ]
            },
            bridge: {
              activeTab: "Basic",
              breadcrumb: "Basic → Gateway Function → Bridge Mode  &  Wi-Fi OFF",
              rows: [
                { pin: 1, label: "Residential Gateway Function", type: "toggle-off", value: "OFF (Pure Bridge Mode)", tone: "safe" },
                { pin: 2, label: "Built-in Wi-Fi Radios", type: "toggle-off", value: "OFF (Disabled)", tone: "danger" },
                { pin: 3, label: "Single Cable Rule", type: "badge", value: "1 cable: LAN Port 1 → Your Router WAN", tone: "info" },
                { pin: 4, label: "Save & Reboot", type: "button", value: "Save Changes", tone: "safe" }
              ],
              legend: [
                "Switch Residential Gateway Function to OFF (Hitron), or ask +Móvil support to bridge your Sagemcom box.",
                "Confirm all built-in Wi-Fi signals are OFF.",
                "Plug only ONE Ethernet cable from LAN Port 1 into your own router's WAN port.",
                "Reboot the ISP box, wait 2 minutes, then power on your router."
              ]
            }
          }
        }
      ]
    },

    starlink: {
      id: "starlink",
      name: "Starlink",
      subtitle: "Satellite Wi-Fi routers (Starlink App)",
      supportChannel: "Starlink App (Self-Service — no support chat needed)",
      supportScriptEn:
        "Starlink Bypass Mode quick reminder: Open Starlink App → Settings → Bypass Mode → Toggle ON (router light turns violet and Starlink Wi-Fi shuts off immediately). Plug 1 Ethernet cable into your own Ubiquiti UniFi or Firewalla WAN port. To undo Bypass Mode later, factory-reset the Starlink router.",
      supportScriptEs:
        "Recordatorio rápido de Modo Bypass en Starlink: Abre la App Starlink → Ajustes (Settings) → Modo Bypass → Activar (la luz cambia a violeta y el Wi-Fi de Starlink se apaga de inmediato). Conecta 1 cable Ethernet al puerto WAN de tu propio router Ubiquiti UniFi o Firewalla. Para desactivarlo después, haz un reinicio de fábrica al router Starlink.",
      models: [
        {
          id: "starlink-gen3",
          name: "Starlink Gen 3 Router (Wi-Fi 6)",
          badge: "Most common • 2 LAN ports",
          theme: "starlink",
          brandLabel: "STARLINK App & Gen 3 Router",
          ip: "192.168.1.1",
          loginUser: "Starlink App + 2FA",
          loginPass: "Your Starlink account login (enable 2FA)",
          ispNote:
            "Starlink Gen 3 gets automatic SpaceX security updates and has no WPS or UPnP mess, making it safer than typical ISP boxes for Basic use. However, it is still cloud-managed via your Starlink account — enable 2FA on your Starlink login, or flip Bypass Mode ON behind your own UniFi/Firewalla router.",
          tabs: ["Account", "Wi-Fi", "DNS & Security", "Bypass Mode"],
          screens: {
            login: {
              activeTab: "Account",
              breadcrumb: "starlink.com / Starlink App → Account Security (2FA) & Auto-Updates",
              rows: [
                { pin: 1, label: "Starlink Account Password", type: "input", value: "Unique password (saved in Password Manager)", tone: "safe" },
                { pin: 2, label: "Two-Step Verification (2FA)", type: "toggle-on", value: "ON (Enabled on Starlink Account)", tone: "safe" },
                { pin: 3, label: "Dish & Router Firmware", type: "badge", value: "Automatic SpaceX Updates (Built-in)", tone: "info" },
                { pin: 4, label: "Local Admin Web Login", type: "badge", value: "Managed via Starlink App (no admin/admin)", tone: "info" }
              ],
              legend: [
                "Because your Starlink router is controlled through your Starlink cloud account, give that login a strong, unique password in your password manager.",
                "Turn ON 2-Step Verification (2FA) on your Starlink account so nobody can hijack your Wi-Fi remotely.",
                "Leave the router powered on — SpaceX automatically pushes firmware security patches to both the dish and Gen 3 router.",
                "Note: Starlink has no vulnerable default admin/admin web page; all settings are managed right inside the Starlink mobile app."
              ],
              legendEs: [
                "Como tu router Starlink se controla desde tu cuenta en la nube, ponle una contraseña fuerte y única guardada en tu gestor de contraseñas.",
                "Enciende la Verificación en 2 Pasos (2FA) en tu cuenta de Starlink para que nadie pueda controlar tu Wi-Fi a distancia.",
                "Déjalo encendido normalmente: SpaceX envía actualizaciones automáticas de seguridad tanto a la antena como al router Gen 3.",
                "Nota: Starlink no usa una página web vulnerable con admin/admin; todos los ajustes se manejan desde la app móvil de Starlink."
              ]
            },
            wifi: {
              activeTab: "Wi-Fi",
              breadcrumb: "Starlink App → Settings → Wi-Fi & Guest Network",
              rows: [
                { pin: 1, label: "Primary Wi-Fi Name (SSID)", type: "input", value: "MyHomeNet-Private", tone: "safe" },
                { pin: 2, label: "Wi-Fi Security", type: "select", value: "WPA2/WPA3 (App Default)", tone: "safe" },
                { pin: 3, label: "Strong Wi-Fi Password", type: "input", value: "highland-coffee-84-cloud", tone: "safe" },
                { pin: 4, label: "Guest Network (Visitors & Smart Devices)", type: "toggle-on", value: "ON (Isolated from main devices)", tone: "safe" }
              ],
              legend: [
                "Open the Starlink App → Settings → Wi-Fi and set a private network name (avoid using your family name).",
                "Keep WPA2/WPA3 encryption enabled for modern devices.",
                "Use a strong 14+ character passphrase and tap Save.",
                "Tap Add Network → Guest Network so visitors, smart TVs, and cameras stay separated from your personal phones and computers."
              ],
              legendEs: [
                "Abre la App Starlink → Ajustes → Wi-Fi y pon un nombre privado de red (evita usar tu apellido).",
                "Mantén activo el cifrado WPA2/WPA3 para equipos modernos.",
                "Usa una contraseña fuerte de 14+ caracteres y toca Guardar.",
                "Toca Agregar Red → Red de Invitados (Guest Network) para separar visitas, televisores inteligentes y cámaras de tus equipos personales."
              ]
            },
            security: {
              activeTab: "DNS & Security",
              breadcrumb: "Starlink App → Settings → Router → Custom DNS",
              rows: [
                { pin: 1, label: "Custom DNS (Malware Blocking)", type: "toggle-on", value: "ON (Custom DNS Enabled)", tone: "safe" },
                { pin: 2, label: "Primary / Secondary DNS", type: "input", value: "9.9.9.9  (Quad9)  or  1.1.1.2  (Cloudflare)", tone: "safe" },
                { pin: 3, label: "WPS & UPnP Exposure", type: "toggle-off", value: "Not Present (Safe by Default)", tone: "safe" },
                { pin: 4, label: "Inbound Traffic (CGNAT)", type: "badge", value: "Unsolicited IPv4 inbound blocked by CGNAT", tone: "info" }
              ],
              legend: [
                "In the Starlink App, go to Settings → Router → Custom DNS and switch Custom DNS ON.",
                "Enter Quad9 (9.9.9.9 / 149.112.112.112) or Cloudflare Security (1.1.1.2 / 1.0.0.2) to block known phishing and malware sites automatically.",
                "Good news: Starlink routers don't include risky WPS buttons or UPnP toggles.",
                "Starlink residential plans use CGNAT by default, which naturally blocks unsolicited inbound IPv4 scans — though it still lacks intrusion alerts or device quarantine like UniFi/Firewalla."
              ],
              legendEs: [
                "En la App Starlink, entra a Ajustes → Router → DNS Personalizado (Custom DNS) y actívalo.",
                "Escribe Quad9 (9.9.9.9 / 149.112.112.112) o Cloudflare Security (1.1.1.2 / 1.0.0.2) para bloquear sitios de phishing y virus automáticamente.",
                "Buena noticia: los routers Starlink no traen botones WPS riesgosos ni funciones UPnP abiertas.",
                "Los planes residenciales de Starlink usan CGNAT por defecto, lo que bloquea conexiones entrantes IPv4 no solicitadas — aunque sigue sin alertas de intrusos ni cuarentena de equipos como UniFi o Firewalla."
              ]
            },
            bridge: {
              activeTab: "Bypass Mode",
              breadcrumb: "Starlink App → Settings → Bypass Mode  +  Gen 3 LAN Port",
              rows: [
                { pin: 1, label: "Bypass Mode (Bridge Mode)", type: "toggle-on", value: "ON (Self-Service in Starlink App)", tone: "safe" },
                { pin: 2, label: "Starlink Built-in Wi-Fi", type: "toggle-off", value: "OFF (Shuts down automatically)", tone: "danger" },
                { pin: 3, label: "Single Cable Rule (Gen 3 LAN)", type: "badge", value: "1 cable: Gen 3 LAN port → Your Router WAN", tone: "info" },
                { pin: 4, label: "Undo / Recovery Note", type: "badge", value: "Requires physical factory reset to revert", tone: "warn" }
              ],
              legend: [
                "Open Starlink App → Settings → Bypass Mode and toggle it ON. (No support call needed — the front LED turns violet.)",
                "Starlink's built-in Wi-Fi and routing turn OFF immediately; keep the Gen 3 unit plugged in because it still powers your dish.",
                "Pop off the rubber cover on the back of the Gen 3 router and run ONE Ethernet cable from a LAN port into your Ubiquiti UniFi or Firewalla WAN port.",
                "Heads-up: You cannot switch Bypass Mode back off from the app — if you ever want Starlink Wi-Fi back, press the recessed factory reset button on the Gen 3 router."
              ],
              legendEs: [
                "Abre la App Starlink → Ajustes → Modo Bypass (Bypass Mode) y actívalo. (No necesitas llamar a soporte — la luz frontal cambia a violeta.)",
                "El Wi-Fi y el enrutamiento de Starlink se apagan al instante; deja la caja Gen 3 conectada porque sigue alimentando de corriente a la antena.",
                "Quita la tapa de goma detrás del router Gen 3 y conecta UN SOLO cable Ethernet desde un puerto LAN al puerto WAN de tu router Ubiquiti UniFi o Firewalla.",
                "Ojo: No puedes apagar el Modo Bypass desde la app — si algún día quieres volver al Wi-Fi de Starlink, debes presionar el botón físico de reinicio de fábrica en el router Gen 3."
              ]
            }
          }
        },
        {
          id: "starlink-gen2-mini",
          name: "Starlink Gen 2 / Mini",
          badge: "Adapter or Mini built-in LAN",
          theme: "starlink",
          brandLabel: "STARLINK App (Gen 2 / Mini)",
          ip: "192.168.1.1",
          loginUser: "Starlink App + 2FA",
          loginPass: "Your Starlink account login (enable 2FA)",
          ispNote:
            "Gen 2 has no built-in Ethernet port — you need the official Starlink Ethernet Adapter to connect your own UniFi/Firewalla router in Bypass Mode. Starlink Mini has its router built into the dish with a weatherproof Ethernet port underneath.",
          tabs: ["Account", "Wi-Fi", "DNS & Security", "Bypass Mode"],
          screens: {
            login: {
              activeTab: "Account",
              breadcrumb: "starlink.com / Starlink App → Account Security (2FA) & Auto-Updates",
              rows: [
                { pin: 1, label: "Starlink Account Password", type: "input", value: "Unique password (saved in Password Manager)", tone: "safe" },
                { pin: 2, label: "Two-Step Verification (2FA)", type: "toggle-on", value: "ON (Enabled on Starlink Account)", tone: "safe" },
                { pin: 3, label: "Automatic Updates", type: "badge", value: "SpaceX OTA updates active automatically", tone: "info" },
                { pin: 4, label: "Hardware Note", type: "badge", value: "Gen 2: Router indoors • Mini: Router inside dish", tone: "info" }
              ],
              legend: [
                "Give your Starlink account a strong unique password in your password manager.",
                "Enable 2-Step Verification (2FA) on your Starlink account.",
                "SpaceX delivers automatic firmware security updates in the background.",
                "Both Gen 2 and Mini are managed inside the Starlink mobile app (no default admin/admin web portal)."
              ],
              legendEs: [
                "Ponle a tu cuenta de Starlink una contraseña fuerte y única en tu gestor de contraseñas.",
                "Activa la Verificación en 2 Pasos (2FA) en tu cuenta de Starlink.",
                "SpaceX envía actualizaciones automáticas de seguridad en segundo plano.",
                "Tanto Gen 2 como Mini se administran desde la app móvil de Starlink (sin portal web vulnerable admin/admin)."
              ]
            },
            wifi: {
              activeTab: "Wi-Fi",
              breadcrumb: "Starlink App → Settings → Wi-Fi & Guest Network",
              rows: [
                { pin: 1, label: "Wi-Fi Name (SSID)", type: "input", value: "MyHomeNet-Private", tone: "safe" },
                { pin: 2, label: "Security Encryption", type: "select", value: "WPA2/WPA3", tone: "safe" },
                { pin: 3, label: "Strong Wi-Fi Password", type: "input", value: "volcan-breeze-62-mist", tone: "safe" },
                { pin: 4, label: "Guest Network", type: "toggle-on", value: "ON (For visitors & smart devices)", tone: "safe" }
              ],
              legend: [
                "Rename the Wi-Fi network in Starlink App → Settings → Wi-Fi.",
                "Keep WPA2/WPA3 security active.",
                "Set a strong 14+ character Wi-Fi password and save.",
                "Enable a Guest Network for visitors and smart-home devices (cameras, smart TVs, plugs)."
              ],
              legendEs: [
                "Cambia el nombre de la red Wi-Fi en App Starlink → Ajustes → Wi-Fi.",
                "Mantén activa la seguridad WPA2/WPA3.",
                "Crea una contraseña de Wi-Fi fuerte de 14+ caracteres y guarda.",
                "Activa una Red de Invitados (Guest Network) para visitas y dispositivos inteligentes (cámaras, TVs, enchufes)."
              ]
            },
            security: {
              activeTab: "DNS & Security",
              breadcrumb: "Starlink App → Settings → Router → Custom DNS",
              rows: [
                { pin: 1, label: "Custom DNS (Malware Blocking)", type: "toggle-on", value: "ON (Custom DNS Enabled)", tone: "safe" },
                { pin: 2, label: "DNS Servers", type: "input", value: "9.9.9.9  (Quad9)  or  1.1.1.2  (Cloudflare)", tone: "safe" },
                { pin: 3, label: "WPS & UPnP", type: "toggle-off", value: "Not Present (Safe by Default)", tone: "safe" },
                { pin: 4, label: "CGNAT Protection", type: "badge", value: "Blocks unsolicited inbound IPv4 traffic", tone: "info" }
              ],
              legend: [
                "In Starlink App → Settings → Router → Custom DNS, switch Custom DNS ON.",
                "Enter Quad9 (9.9.9.9) or Cloudflare Security (1.1.1.2) to filter phishing and malware domains.",
                "WPS and UPnP are not present on Starlink routers.",
                "For full intrusion blocking, new-device alerts, and IoT VLANs, use Bypass Mode with UniFi or Firewalla."
              ],
              legendEs: [
                "En App Starlink → Ajustes → Router → DNS Personalizado, activa Custom DNS.",
                "Ingresa Quad9 (9.9.9.9) o Cloudflare Security (1.1.1.2) para filtrar sitios de estafas y malware.",
                "Los routers Starlink no incluyen WPS ni UPnP.",
                "Para bloqueo de intrusos, alertas de equipos nuevos y redes IoT separadas, usa Modo Bypass con UniFi o Firewalla."
              ]
            },
            bridge: {
              activeTab: "Bypass Mode",
              breadcrumb: "Starlink App → Settings → Bypass Mode  +  Ethernet Adapter / Mini Port",
              rows: [
                { pin: 1, label: "Bypass Mode", type: "toggle-on", value: "ON (Self-Service in Starlink App)", tone: "safe" },
                { pin: 2, label: "Required Ethernet Connection", type: "badge", value: "Gen 2: Starlink Ethernet Adapter • Mini: Dish LAN port", tone: "info" },
                { pin: 3, label: "Starlink Wi-Fi Radio", type: "toggle-off", value: "OFF (Disabled automatically)", tone: "danger" },
                { pin: 4, label: "Undo / Recovery Note", type: "badge", value: "Power-cycle 6× (Gen 2) or reset button (Mini)", tone: "warn" }
              ],
              legend: [
                "First connect the Ethernet cable (via the official Starlink Ethernet Adapter on Gen 2, or the dish's RJ45 port on Starlink Mini) to your own UniFi or Firewalla WAN port.",
                "Open Starlink App → Settings → Bypass Mode and toggle it ON.",
                "Starlink's Wi-Fi shuts off immediately while the Starlink unit continues powering the dish.",
                "To undo Bypass Mode later: power-cycle Gen 2 six times quickly, or hold the recessed reset icon on the back of Starlink Mini."
              ],
              legendEs: [
                "Primero conecta el cable Ethernet (usando el Adaptador Ethernet oficial en Gen 2, o el puerto RJ45 de la antena en Starlink Mini) al puerto WAN de tu propio router UniFi o Firewalla.",
                "Abre la App Starlink → Ajustes → Modo Bypass (Bypass Mode) y actívalo.",
                "El Wi-Fi de Starlink se apaga al instante mientras la unidad sigue alimentando de corriente a la antena.",
                "Para desactivar Modo Bypass después: desconecta y reconecta la corriente 6 veces seguidas en Gen 2, o mantén presionado el botón de reinicio detrás de Starlink Mini."
              ]
            }
          }
        }
      ]
    }
  };

  const SCREEN_TABS = [
    { id: "login", label: "1. Login & Password", labelEs: "1. Acceso y Contraseña", labelDe: "1. Login & Passwort", minLevel: "basic" },
    { id: "wifi", label: "2. Wi-Fi & WPS Off", labelEs: "2. Wi-Fi y Apagar WPS", labelDe: "2. WLAN & WPS Aus", minLevel: "basic" },
    { id: "security", label: "3. UPnP & Remote Off", labelEs: "3. Apagar UPnP y Remoto", labelDe: "3. UPnP & Fernzugriff Aus", minLevel: "basic" },
    { id: "bridge", label: "4. Bridge Mode", labelEs: "4. Modo Puente (Bridge)", labelDe: "4. Bridge-Modus", minLevel: "intermediate" }
  ];

  const ES_TEXT_MAP = {
    "HFC Cable & FTTH Fiber gateways": "Módems de Cable HFC y Fibra FTTH",
    "FTTH Fiber ONTs & HFC Cable gateways": "ONTs de Fibra FTTH y módems de Cable HFC",
    "Satellite Wi-Fi routers (Starlink App)": "Routers satelitales (App Starlink)",
    "Mi Tigo app chat or Tigo support": "chat de la app Mi Tigo o soporte de Tigo",
    "+Móvil WhatsApp or Cable & Wireless support": "WhatsApp oficial de +Móvil o soporte C&W",
    "Starlink App (Self-Service — no support chat needed)": "App Starlink (autoservicio — sin llamar a soporte)",
    "Most common • Cable": "Más común • Cable",
    "Most common • Fiber": "Más común • Fibra",
    "Most common • 2 LAN ports": "Más común • 2 puertos LAN",
    "Adapter or Mini built-in LAN": "Adaptador o puerto LAN en Mini",
    "Starlink Account Password": "Contraseña de Cuenta Starlink",
    "Two-Step Verification (2FA)": "Verificación en 2 Pasos (2FA)",
    "Dish & Router Firmware": "Firmware de Antena y Router",
    "Local Admin Web Login": "Acceso Web Local",
    "Primary Wi-Fi Name (SSID)": "Nombre de Wi-Fi Principal (SSID)",
    "Wi-Fi Security": "Seguridad Wi-Fi",
    "Strong Wi-Fi Password": "Contraseña Wi-Fi Fuerte",
    "Guest Network (Visitors & Smart Devices)": "Red de Invitados (Visitas y Smart-Home)",
    "Guest Network": "Red de Invitados",
    "Custom DNS (Malware Blocking)": "DNS Personalizado (Bloquea Malware)",
    "Primary / Secondary DNS": "DNS Primario / Secundario",
    "DNS Servers": "Servidores DNS",
    "WPS & UPnP Exposure": "Exposición WPS y UPnP",
    "Inbound Traffic (CGNAT)": "Tráfico Entrante (CGNAT)",
    "CGNAT Protection": "Protección CGNAT",
    "Bypass Mode (Bridge Mode)": "Modo Bypass (Modo Puente)",
    "Bypass Mode": "Modo Bypass",
    "Starlink Built-in Wi-Fi": "Wi-Fi Integrado de Starlink",
    "Starlink Wi-Fi Radio": "Señal Wi-Fi de Starlink",
    "Single Cable Rule (Gen 3 LAN)": "Regla de Un Solo Cable (LAN Gen 3)",
    "Required Ethernet Connection": "Conexión Ethernet Requerida",
    "Undo / Recovery Note": "Nota para Revertir",
    "Hardware Note": "Nota de Hardware",
    "Automatic Updates": "Actualizaciones Automáticas",
    "ON (Enabled on Starlink Account)": "ACTIVADO (En cuenta Starlink)",
    "ON (Isolated from main devices)": "ACTIVADO (Separado de tus equipos)",
    "ON (For visitors & smart devices)": "ACTIVADO (Para visitas y smart-home)",
    "ON (Custom DNS Enabled)": "ACTIVADO (DNS Personalizado)",
    "ON (Self-Service in Starlink App)": "ACTIVADO (Directo en App Starlink)",
    "Not Present (Safe by Default)": "No existe (Seguro por defecto)",
    "OFF (Shuts down automatically)": "APAGADO (Se desactiva solo)",
    "OFF (Disabled automatically)": "APAGADO (Se desactiva solo)",
    "Unique password (saved in Password Manager)": "Clave única (en tu Gestor de Contraseñas)",
    "Automatic SpaceX Updates (Built-in)": "Actualizaciones automáticas de SpaceX",
    "SpaceX OTA updates active automatically": "Actualizaciones automáticas activas",
    "Managed via Starlink App (no admin/admin)": "Desde la App Starlink (sin admin/admin)",
    "Unsolicited IPv4 inbound blocked by CGNAT": "CGNAT bloquea tráfico IPv4 entrante",
    "Blocks unsolicited inbound IPv4 traffic": "Bloquea tráfico IPv4 entrante",
    "1 cable: Gen 3 LAN port → Your Router WAN": "1 cable: Puerto LAN Gen 3 → WAN de tu router",
    "Requires physical factory reset to revert": "Requiere reinicio físico de fábrica para revertir",
    "Power-cycle 6× (Gen 2) or reset button (Mini)": "Reiniciar corriente 6× (Gen 2) o botón reset (Mini)",
    "Gen 2: Starlink Ethernet Adapter • Mini: Dish LAN port": "Gen 2: Adaptador Ethernet • Mini: Puerto LAN en antena",
    "Gen 2: Router indoors • Mini: Router inside dish": "Gen 2: Router interior • Mini: Router en la antena",
    "DOCSIS 3.1 • Cable": "DOCSIS 3.1 • Cable",
    "Wi-Fi 6 • Cable / Fiber": "Wi-Fi 6 • Cable / Fibra",
    "HFC Cable": "Cable HFC",
    "FTTH Fiber": "Fibra FTTH",
    "OFF (Disabled)": "APAGADO (Desactivado)",
    "OFF (Unchecked)": "APAGADO (Sin marcar)",
    "Unchecked / OFF": "Sin marcar / APAGADO",
    "OFF (Blocked)": "APAGADO (Bloqueado)",
    "OFF (All WAN checkboxes unchecked)": "APAGADO (Desmarcar todo en WAN)",
    "OFF (Enables Bridge Mode)": "APAGADO (Activa Modo Puente)",
    "OFF (Pure Bridge Mode)": "APAGADO (Modo Puente puro)",
    "Apply": "Aplicar",
    "Save": "Guardar",
    "Save Changes": "Guardar Cambios",
    "Apply & Reboot": "Aplicar y Reiniciar",
    "Save & Reboot": "Guardar y Reiniciar",
    "Gateway Address": "Dirección del Router",
    "ONT Gateway Address": "Dirección del ONT",
    "Router Address": "Dirección del Router",
    "Default Login": "Acceso de Fábrica",
    "Sticker Credentials": "Datos de la Etiqueta",
    "New Admin Password": "Nueva Contraseña de Admin",
    "Modify Login Password": "Cambiar Contraseña de Acceso",
    "New Login Password": "Nueva Contraseña de Acceso",
    "Apply Changes": "Aplicar Cambios",
    "Save Password": "Guardar Contraseña",
    "Save Admin Login": "Guardar Acceso Admin",
    "Save Login Password": "Guardar Contraseña",
    "Confirm Change": "Confirmar Cambio",
    "Network Name (SSID)": "Nombre de Red Wi-Fi (SSID)",
    "Wi-Fi Network Name (SSID)": "Nombre de Red Wi-Fi (SSID)",
    "Wi-Fi Name (SSID)": "Nombre de Wi-Fi (SSID)",
    "SSID Name (2.4G & 5G)": "Nombre SSID (2.4G y 5G)",
    "Security Mode": "Modo de Seguridad",
    "Security Encryption": "Cifrado de Seguridad",
    "Authentication Mode": "Modo de Autenticación",
    "Encryption Type": "Tipo de Cifrado",
    "Encryption": "Cifrado",
    "Pre-Shared Key (Wi-Fi Password)": "Clave Wi-Fi (Pre-Shared Key)",
    "Wi-Fi Password": "Contraseña de Wi-Fi",
    "Passphrase": "Clave de Wi-Fi",
    "Wi-Fi Passphrase": "Clave de Wi-Fi",
    "Firewall Protection": "Protección de Firewall",
    "Firewall Level": "Nivel de Firewall",
    "Remote Management (WAN Access)": "Administración Remota (WAN)",
    "Remote Management / WAN HTTP": "Administración Remota / WAN HTTP",
    "Remote Management / WAN Access": "Administración Remota / Acceso WAN",
    "Remote Management / WAN Admin": "Administración Remota / WAN Admin",
    "Remote Management": "Administración Remota",
    "Remote Web Access (WAN)": "Acceso Web Remoto (WAN)",
    "Save Security Settings": "Guardar Ajustes de Seguridad",
    "Save Security Rules": "Guardar Reglas de Seguridad",
    "Apply Security Rules": "Aplicar Reglas de Seguridad",
    "Save Configuration": "Guardar Configuración",
    "Apply Settings": "Aplicar Ajustes",
    "Save Settings": "Guardar Ajustes",
    "2.4 GHz & 5 GHz Wireless Radios": "Señales Wi-Fi 2.4 GHz y 5 GHz",
    "2.4 GHz & 5 GHz Wi-Fi Radios": "Señales Wi-Fi 2.4 GHz y 5 GHz",
    "2.4G & 5G Wireless Radios": "Señales Wi-Fi 2.4G y 5G",
    "Built-in Wi-Fi Radios": "Señales Wi-Fi Integradas",
    "Physical Cable Rule": "Regla de Un Solo Cable",
    "Single Cable Rule": "Regla de Un Solo Cable",
    "Single Cable to Your Router": "Un Solo Cable a tu Router",
    "Ethernet Connection": "Conexión por Cable Ethernet",
    "Confirm & Reboot": "Confirmar y Reiniciar",
    "Power Cycle Sequence": "Orden de Reinicio",
    "If Locked by +Móvil": "Si +Móvil lo Bloquea"
  };

  const DE_TEXT_MAP = {
    "HFC Cable & FTTH Fiber gateways": "HFC-Kabel- & FTTH-Glasfaser-Router",
    "FTTH Fiber ONTs & HFC Cable gateways": "FTTH-Glasfaser-ONTs & HFC-Kabel-Router",
    "Satellite Wi-Fi routers (Starlink App)": "Satelliten-WLAN-Router (Starlink-App)",
    "Mi Tigo app chat or Tigo support": "Mi-Tigo-App-Chat oder Tigo-Support",
    "+Móvil WhatsApp or Cable & Wireless support": "+Móvil WhatsApp oder C&W-Support",
    "Starlink App (Self-Service — no support chat needed)": "Starlink-App (Selbstbedienung — kein Support nötig)",
    "Most common • Cable": "Am häufigsten • Kabel",
    "Most common • Fiber": "Am häufigsten • Glasfaser",
    "Most common • 2 LAN ports": "Am häufigsten • 2 LAN-Ports",
    "Adapter or Mini built-in LAN": "Adapter oder Mini-LAN-Port",
    "Starlink Account Password": "Starlink-Konto-Passwort",
    "Two-Step Verification (2FA)": "2-Faktor-Bestätigung (2FA)",
    "Dish & Router Firmware": "Antennen- & Router-Firmware",
    "Local Admin Web Login": "Lokales Web-Admin-Login",
    "Primary Wi-Fi Name (SSID)": "Haupt-WLAN-Name (SSID)",
    "Wi-Fi Security": "WLAN-Sicherheit",
    "Strong Wi-Fi Password": "Starkes WLAN-Passwort",
    "Guest Network (Visitors & Smart Devices)": "Gäste-WLAN (Besucher & Smart-Home)",
    "Guest Network": "Gäste-WLAN",
    "Custom DNS (Malware Blocking)": "Benutzerdefiniertes DNS (Malware-Schutz)",
    "Primary / Secondary DNS": "Primärer / Sekundärer DNS",
    "DNS Servers": "DNS-Server",
    "WPS & UPnP Exposure": "WPS- & UPnP-Risiko",
    "Inbound Traffic (CGNAT)": "Eingehender Verkehr (CGNAT)",
    "CGNAT Protection": "CGNAT-Schutz",
    "Bypass Mode (Bridge Mode)": "Bypass-Modus (Bridge-Modus)",
    "Bypass Mode": "Bypass-Modus",
    "Starlink Built-in Wi-Fi": "Eingebautes Starlink-WLAN",
    "Starlink Wi-Fi Radio": "Starlink-WLAN-Funk",
    "Single Cable Rule (Gen 3 LAN)": "Ein-Kabel-Regel (Gen 3 LAN)",
    "Required Ethernet Connection": "Benötigte Ethernet-Verbindung",
    "Undo / Recovery Note": "Hinweis zum Rückgängigmachen",
    "Hardware Note": "Hardware-Hinweis",
    "Automatic Updates": "Automatische Updates",
    "ON (Enabled on Starlink Account)": "EIN (Im Starlink-Konto aktiv)",
    "ON (Isolated from main devices)": "EIN (Von Hauptgeräten getrennt)",
    "ON (For visitors & smart devices)": "EIN (Für Besucher & Smart-Home)",
    "ON (Custom DNS Enabled)": "EIN (Schutz-DNS aktiv)",
    "ON (Self-Service in Starlink App)": "EIN (Direkt in der Starlink-App)",
    "Not Present (Safe by Default)": "Nicht vorhanden (Standardmäßig sicher)",
    "OFF (Shuts down automatically)": "AUS (Schaltet automatisch ab)",
    "OFF (Disabled automatically)": "AUS (Automatisch deaktiviert)",
    "Unique password (saved in Password Manager)": "Einzigartiges Passwort (im Passwort-Manager)",
    "Automatic SpaceX Updates (Built-in)": "Automatische SpaceX-Updates (integriert)",
    "SpaceX OTA updates active automatically": "Automatische SpaceX-Updates aktiv",
    "Managed via Starlink App (no admin/admin)": "Über Starlink-App verwaltet (kein admin/admin)",
    "Unsolicited IPv4 inbound blocked by CGNAT": "CGNAT blockiert unerwünschte IPv4-Zugriffe",
    "Blocks unsolicited inbound IPv4 traffic": "Blockiert unerwünschte IPv4-Zugriffe",
    "1 cable: Gen 3 LAN port → Your Router WAN": "1 Kabel: Gen 3 LAN-Port → Ihr Router-WAN",
    "Requires physical factory reset to revert": "Erfordert Werksreset zum Rückgängigmachen",
    "Power-cycle 6× (Gen 2) or reset button (Mini)": "6× Strom trennen (Gen 2) oder Reset-Taste (Mini)",
    "Gen 2: Starlink Ethernet Adapter • Mini: Dish LAN port": "Gen 2: Starlink Ethernet-Adapter • Mini: Antennen-LAN",
    "Gen 2: Router indoors • Mini: Router inside dish": "Gen 2: Router innen • Mini: Router in der Antenne",
    "DOCSIS 3.1 • Cable": "DOCSIS 3.1 • Kabel",
    "Wi-Fi 6 • Cable / Fiber": "Wi-Fi 6 • Kabel / Glasfaser",
    "HFC Cable": "HFC-Kabel",
    "FTTH Fiber": "FTTH-Glasfaser",
    "OFF (Disabled)": "AUS (Deaktiviert)",
    "OFF (Unchecked)": "AUS (Nicht angehakt)",
    "Unchecked / OFF": "Nicht angehakt / AUS",
    "OFF (Blocked)": "AUS (Blockiert)",
    "OFF (All WAN checkboxes unchecked)": "AUS (Alle WAN-Häkchen entfernen)",
    "OFF (Enables Bridge Mode)": "AUS (Aktiviert Bridge-Modus)",
    "OFF (Pure Bridge Mode)": "AUS (Reiner Bridge-Modus)",
    "Apply": "Übernehmen",
    "Save": "Speichern",
    "Save Changes": "Änderungen speichern",
    "Apply & Reboot": "Übernehmen & Neu starten",
    "Save & Reboot": "Speichern & Neu starten",
    "Gateway Address": "Router-Adresse",
    "ONT Gateway Address": "ONT-Adresse",
    "Router Address": "Router-Adresse",
    "Default Login": "Werks-Login",
    "Sticker Credentials": "Aufkleber-Zugangsdaten",
    "New Admin Password": "Neues Admin-Passwort",
    "Modify Login Password": "Anmelde-Passwort ändern",
    "New Login Password": "Neues Anmelde-Passwort",
    "Apply Changes": "Änderungen übernehmen",
    "Save Password": "Passwort speichern",
    "Save Admin Login": "Admin-Login speichern",
    "Save Login Password": "Passwort speichern",
    "Confirm Change": "Änderung bestätigen",
    "Network Name (SSID)": "WLAN-Name (SSID)",
    "Wi-Fi Network Name (SSID)": "WLAN-Name (SSID)",
    "Wi-Fi Name (SSID)": "WLAN-Name (SSID)",
    "SSID Name (2.4G & 5G)": "SSID-Name (2,4G & 5G)",
    "Security Mode": "Sicherheitsmodus",
    "Security Encryption": "Verschlüsselung",
    "Authentication Mode": "Authentifizierung",
    "Encryption Type": "Verschlüsselungstyp",
    "Encryption": "Verschlüsselung",
    "Pre-Shared Key (Wi-Fi Password)": "WLAN-Passwort (Pre-Shared Key)",
    "Wi-Fi Password": "WLAN-Passwort",
    "Passphrase": "WLAN-Passwort",
    "Wi-Fi Passphrase": "WLAN-Passwort",
    "Firewall Protection": "Firewall-Schutz",
    "Firewall Level": "Firewall-Stufe",
    "Remote Management (WAN Access)": "Fernverwaltung (WAN-Zugriff)",
    "Remote Management / WAN HTTP": "Fernverwaltung / WAN HTTP",
    "Remote Management / WAN Access": "Fernverwaltung / WAN-Zugriff",
    "Remote Management / WAN Admin": "Fernverwaltung / WAN Admin",
    "Remote Management": "Fernverwaltung",
    "Remote Web Access (WAN)": "Web-Fernzugriff (WAN)",
    "Save Security Settings": "Sicherheit speichern",
    "Save Security Rules": "Sicherheitsregeln speichern",
    "Apply Security Rules": "Regeln übernehmen",
    "Save Configuration": "Konfiguration speichern",
    "Apply Settings": "Einstellungen übernehmen",
    "Save Settings": "Einstellungen speichern",
    "2.4 GHz & 5 GHz Wireless Radios": "2,4-GHz- & 5-GHz-WLAN-Funk",
    "2.4 GHz & 5 GHz Wi-Fi Radios": "2,4-GHz- & 5-GHz-WLAN-Funk",
    "2.4G & 5G Wireless Radios": "2,4G- & 5G-WLAN-Funk",
    "Built-in Wi-Fi Radios": "Eingebautes WLAN",
    "Physical Cable Rule": "Ein-Kabel-Regel",
    "Single Cable Rule": "Ein-Kabel-Regel",
    "Single Cable to Your Router": "Ein Kabel zu Ihrem Router",
    "Ethernet Connection": "Ethernet-Kabelverbindung",
    "Confirm & Reboot": "Bestätigen & Neu starten",
    "Power Cycle Sequence": "Neustart-Reihenfolge",
    "If Locked by +Móvil": "Falls von +Móvil gesperrt"
  };

  function getLang() {
    return (window.CyberI18n && typeof window.CyberI18n.getLang === "function")
      ? window.CyberI18n.getLang()
      : "en";
  }

  function t3(en, es, de) {
    const l = getLang();
    if (l === "es") return es;
    if (l === "de") return de;
    return en;
  }

  function tx(str) {
    const l = getLang();
    if (l === "es") return ES_TEXT_MAP[str] || str;
    if (l === "de") return DE_TEXT_MAP[str] || str;
    return str;
  }

  const DE_SCREEN_LEGENDS = {
    login: [
      "Geben Sie die IP-Adresse oben in Chrome, Safari oder Edge ein, während Sie mit Ihrem Heim-WLAN verbunden sind.",
      "Melden Sie sich mit Benutzername und Passwort vom Aufkleber unter oder hinter dem Gerät an.",
      "Öffnen Sie den Bereich für das Admin-Passwort und vergeben Sie ein starkes, einzigartiges Passwort (niemals dasselbe wie für WLAN).",
      "Speichern / Übernehmen Sie die Änderung und notieren Sie das neue Admin-Passwort in Ihrem Passwort-Manager."
    ],
    wifi: [
      "Benennen Sie das 2,4-GHz- und 5-GHz-WLAN um, damit weder das Router-Modell noch Ihr Familienname sichtbar ist.",
      "Wählen Sie WPA2-PSK (AES) oder WPA2/WPA3 — vermeiden Sie WEP oder TKIP.",
      "Vergeben Sie ein starkes WLAN-Passwort mit 14+ Zeichen und speichern Sie die Änderungen.",
      "Öffnen Sie das WPS-Menü und schalten Sie WPS auf AUS, um PIN-Angriffe zu blockieren."
    ],
    security: [
      "Lassen Sie die eingebaute Firewall auf EIN (Stufe Standard, Mittel oder Hoch).",
      "Schalten Sie Fernverwaltung / WAN-Zugriff auf AUS, damit niemand von außerhalb auf Ihr Router-Menü zugreifen kann.",
      "Schalten Sie UPnP auf AUS, damit kein infiziertes Gerät heimlich Ports öffnen kann.",
      "Speichern Sie und trennen Sie den Router am 1. jeden Monats für 30 Sekunden vom Strom, um Updates zu laden."
    ],
    bridge: [
      "Schalten Sie auf Bridge-Modus um (falls vom Anbieter gesperrt, nutzen Sie die kopierbare Support-Nachricht unten).",
      "Schalten Sie die 2,4-GHz- und 5-GHz-WLAN-Signale der Anbieter-Box aus, damit nur Ihr eigener Router funkt.",
      "Lassen Sie GENAU EIN Ethernet-Kabel von LAN-Port 1 des Modems zum WAN-Port Ihres eigenen Routers angeschlossen.",
      "Speichern, erst die Anbieter-Box neu starten, 2 Minuten warten und dann Ihren eigenen Router einschalten."
    ]
  };

  const DE_STARLINK_LEGENDS = {
    login: [
      "Starlink nutzt keine lokale admin/admin-Seite — alles läuft über Ihr Starlink-Konto in der App.",
      "Vergeben Sie ein einzigartiges Passwort für Ihr Starlink-Konto in Ihrem Passwort-Manager.",
      "Schalten Sie die 2-Faktor-Bestätigung (2FA) in den Sicherheits-Einstellungen Ihres Starlink-Kontos EIN.",
      "Updates für Antenne und Router installiert SpaceX automatisch — kein manuelles Firmware-Suchen nötig."
    ],
    wifi: [
      "Öffnen Sie die Starlink-App → Einstellungen → WLAN und vergeben Sie einen neuen neutralen Namen (SSID) samt starkem Passwort.",
      "Lassen Sie WPA2/WPA3 aktiv für moderne Verschlüsselung.",
      "Schalten Sie das Gäste-Netzwerk EIN und verbinden Sie Besucher sowie Smart-TVs/Kameras getrennt von Ihren privaten Geräten.",
      "Speichern Sie und verbinden Sie Handy und Computer neu mit dem aktualisierten WLAN."
    ],
    security: [
      "Öffnen Sie die Starlink-App → Einstellungen → Benutzerdefiniertes DNS und tragen Sie Quad9 (9.9.9.9) oder Cloudflare (1.1.1.2) als Malware-Schutz ein.",
      "Starlink-Router enthalten weder WPS noch UPnP — zwei häufige Schwachstellen entfallen von Haus aus.",
      "Eingehender IPv4-Datenverkehr ist standardmäßig über CGNAT geschützt.",
      "Sobald Sie mehr Kontrolle oder eine Firewall möchten, wechseln Sie zu Tab 4 (Bypass-Modus)."
    ],
    bridge: [
      "Schließen Sie 1 Ethernet-Kabel vom LAN-Port Ihres Starlink-Routers (bei Gen 2 über den Starlink Ethernet-Adapter; bei Mini am Antennen-Port) an den WAN-Port Ihres eigenen UniFi- oder Firewalla-Routers an.",
      "Öffnen Sie die Starlink-App → Einstellungen → Bypass-Modus und schalten Sie ihn EIN.",
      "Das Starlink-WLAN schaltet sich sofort ab, während Starlink die Antenne weiter mit Strom versorgt.",
      "Zum Rückgängigmachen: Gen 3 / Mini über die Reset-Taste zurücksetzen, oder bei Gen 2 den Strom 6× kurz hintereinander trennen und wieder anstecken."
    ]
  };

  const DE_REALITY_NOTES = {
    tigo: "Tigo verwaltet seine Geräte aus der Ferne (TR-069). Wenn Tigo den Bridge-Modus sperrt oder Einstellungen zurücksetzt, schreiben Sie dem Mi-Tigo-Chat mit der kopierbaren Nachricht unten.",
    movil: "+Móvil sperrt das erweiterte Bridge-Menü häufig hinter einem Techniker-Login. Sie können WLAN und WPS trotzdem hier absichern und per +Móvil-WhatsApp um Bridge-Modus an LAN-Port 1 bitten.",
    starlink: "Starlink Gen 3 erhält automatische SpaceX-Updates und hat weder WPS noch UPnP — damit ist er für die Basis-Stufe sicherer als typische Anbieter-Router. Aktivieren Sie 2FA im Starlink-Konto oder schalten Sie den Bypass-Modus hinter Ihrem eigenen UniFi- oder Firewalla-Router ein."
  };

  const PASSWORD_ADVISORIES = {
    "tigo-arris": {
      en: "<strong>Arris TG2482A / TG3442 Password Rules:</strong> 8–32 characters (upper + lower + number + symbol). Some ISP builds reject <code>#</code>, <code>$</code>, or <code>!</code> and silently truncate very long passwords — safest pick: <strong>14–16 characters</strong> using letters, numbers, and <code>@</code>, <code>-</code>, or <code>_</code>.",
      es: "<strong>Reglas de Contraseña Arris TG2482A / TG3442:</strong> 8–32 caracteres (mayúscula + minúscula + número + símbolo). Algunas versiones rechazan <code>#</code>, <code>$</code> o <code>!</code> y recortan claves muy largas — opción más segura: <strong>14–16 caracteres</strong> con letras, números y <code>@</code>, <code>-</code> o <code>_</code>.",
      de: "<strong>Arris TG2482A / TG3442 Passwort-Regeln:</strong> 8–32 Zeichen (Groß-/Kleinbuchstaben + Zahl + Symbol). Manche Versionen lehnen <code>#</code>, <code>$</code> oder <code>!</code> ab oder kürzen sehr lange Passwörter — sicherste Wahl: <strong>14–16 Zeichen</strong> mit Buchstaben, Zahlen und <code>@</code>, <code>-</code> oder <code>_</code>."
    },
    "movil-arris": {
      en: "<strong>Arris TG2482A Password Rules:</strong> 8–32 characters (upper + lower + number + symbol). Some ISP builds reject <code>#</code>, <code>$</code>, or <code>!</code> and silently truncate very long passwords — safest pick: <strong>14–16 characters</strong> using letters, numbers, and <code>@</code>, <code>-</code>, or <code>_</code>.",
      es: "<strong>Reglas de Contraseña Arris TG2482A:</strong> 8–32 caracteres (mayúscula + minúscula + número + símbolo). Algunas versiones rechazan <code>#</code>, <code>$</code> o <code>!</code> y recortan claves muy largas — opción más segura: <strong>14–16 caracteres</strong> con letras, números y <code>@</code>, <code>-</code> o <code>_</code>.",
      de: "<strong>Arris TG2482A Passwort-Regeln:</strong> 8–32 Zeichen (Groß-/Kleinbuchstaben + Zahl + Symbol). Manche Versionen lehnen <code>#</code>, <code>$</code> oder <code>!</code> ab oder kürzen sehr lange Passwörter — sicherste Wahl: <strong>14–16 Zeichen</strong> mit Buchstaben, Zahlen und <code>@</code>, <code>-</code> oder <code>_</code>."
    },
    "tigo-technicolor": {
      en: "<strong>Technicolor CGA4233 Password Rules:</strong> 8–32 characters (some ISP builds cap at 16–32 and reject quotes <code>'</code> <code>&quot;</code>, <code>\\</code>, <code>;</code>, or spaces). Safest pick: <strong>14–16 characters</strong> with letters, numbers, and <code>-</code>, <code>_</code>, <code>@</code>, or <code>!</code>.",
      es: "<strong>Reglas de Contraseña Technicolor CGA4233:</strong> 8–32 caracteres (algunas versiones limitan a 16–32 y rechazan comillas <code>'</code> <code>&quot;</code>, <code>\\</code>, <code>;</code> o espacios). Opción más segura: <strong>14–16 caracteres</strong> con letras, números y <code>-</code>, <code>_</code>, <code>@</code> o <code>!</code>.",
      de: "<strong>Technicolor CGA4233 Passwort-Regeln:</strong> 8–32 Zeichen (manche Builds begrenzen auf 16–32 und lehnen <code>'</code> <code>&quot;</code>, <code>\\</code>, <code>;</code> oder Leerzeichen ab). Sicherste Wahl: <strong>14–16 Zeichen</strong> mit Buchstaben, Zahlen und <code>-</code>, <code>_</code>, <code>@</code> oder <code>!</code>."
    },
    "tigo-sagemcom": {
      en: "<strong>Sagemcom F@st 3896 Password Rules:</strong> Often managed through the <strong>Mi Tigo app</strong> instead of a local web login. Where local changes are allowed, stick to <strong>14–16 characters</strong> with letters, numbers, and <code>-</code>, <code>_</code>, or <code>@</code> (avoid quotes, <code>\\</code>, and spaces).",
      es: "<strong>Reglas de Contraseña Sagemcom F@st 3896:</strong> Suele administrarse desde la <strong>app Mi Tigo</strong> en vez de web local. Donde se permite cambio local, usa <strong>14–16 caracteres</strong> con letras, números y <code>-</code>, <code>_</code> o <code>@</code> (sin comillas, <code>\\</code> ni espacios).",
      de: "<strong>Sagemcom F@st 3896 Passwort-Regeln:</strong> Oft über die <strong>Mi-Tigo-App</strong> statt lokal verwaltet. Wo lokale Änderungen möglich sind, nutzen Sie <strong>14–16 Zeichen</strong> mit Buchstaben, Zahlen und <code>-</code>, <code>_</code> oder <code>@</code> (ohne Anführungszeichen, <code>\\</code> oder Leerzeichen)."
    },
    "tigo-hitron": {
      en: "<strong>Hitron CGNV / CODA Gotcha:</strong> On many firmware builds, <code>cusadmin</code> has <strong>no separate admin password</strong> — it automatically mirrors your <strong>Wi-Fi password</strong> (8–63 chars), or locks admin password edits to the ISP portal. Use a strong 14–20 char password and check whether updating Wi-Fi also updates <code>cusadmin</code>.",
      es: "<strong>Ojo con Hitron CGNV / CODA:</strong> En muchas versiones, <code>cusadmin</code> <strong>no tiene contraseña aparte</strong> — copia automáticamente tu <strong>contraseña de Wi-Fi</strong> (8–63 caracteres), o bloquea el cambio al portal del proveedor. Usa una clave fuerte de 14–20 caracteres y verifica si al cambiar Wi-Fi también cambia <code>cusadmin</code>.",
      de: "<strong>Wichtiger Hitron-Hinweis (CGNV / CODA):</strong> Bei vielen Versionen hat <code>cusadmin</code> <strong>kein eigenes Admin-Passwort</strong> — es übernimmt automatisch Ihr <strong>WLAN-Passwort</strong> (8–63 Zeichen) oder sperrt Änderungen. Nutzen Sie 14–20 starke Zeichen und prüfen Sie, ob das WLAN-Passwort auch für <code>cusadmin</code> gilt."
    },
    "movil-hitron-sagemcom": {
      en: "<strong>Hitron / Sagemcom Password Gotcha:</strong> On many Hitron builds, <code>cusadmin</code> mirrors your <strong>Wi-Fi password</strong> (8–63 chars) instead of having a separate admin password. On Sagemcom units, stick to <strong>14–16 characters</strong> with letters, numbers, and <code>-</code>, <code>_</code>, or <code>@</code> (no quotes or spaces).",
      es: "<strong>Ojo con Hitron / Sagemcom:</strong> En muchos Hitron, <code>cusadmin</code> copia tu <strong>contraseña de Wi-Fi</strong> (8–63 caracteres) en vez de tener clave aparte. En Sagemcom, usa <strong>14–16 caracteres</strong> con letras, números y <code>-</code>, <code>_</code> o <code>@</code> (sin comillas ni espacios).",
      de: "<strong>Hitron- / Sagemcom-Hinweis:</strong> Bei vielen Hitron-Boxen entspricht <code>cusadmin</code> Ihrem <strong>WLAN-Passwort</strong> (8–63 Zeichen). Bei Sagemcom nutzen Sie <strong>14–16 Zeichen</strong> mit Buchstaben, Zahlen und <code>-</code>, <code>_</code> oder <code>@</code> (ohne Anführungszeichen oder Leerzeichen)."
    },
    "tigo-huawei": {
      en: "<strong>Huawei HG8245W5 / EG8145V5 Password Rules:</strong> <strong>8–15 characters</strong> (some builds allow up to 32) and must mix at least <strong>2–3 character types</strong> (upper, lower, numbers, symbols). Avoid spaces and <code>?</code> — safest pick: <strong>14–15 characters</strong> with <code>-</code>, <code>_</code>, <code>@</code>, or <code>!</code>.",
      es: "<strong>Reglas de Contraseña Huawei HG8245W5 / EG8145V5:</strong> <strong>8–15 caracteres</strong> (algunas versiones aceptan hasta 32) y exige mezclar <strong>2–3 tipos</strong> (mayúsculas, minúsculas, números, símbolos). Evita espacios y <code>?</code> — opción más segura: <strong>14–15 caracteres</strong> con <code>-</code>, <code>_</code>, <code>@</code> o <code>!</code>.",
      de: "<strong>Huawei HG8245W5 / EG8145V5 Passwort-Regeln:</strong> <strong>8–15 Zeichen</strong> (manche Builds bis 32) mit mindestens <strong>2–3 Zeichentypen</strong> (Groß-, Kleinbuchstaben, Zahlen, Symbole). Leerzeichen und <code>?</code> meiden — sicherste Wahl: <strong>14–15 Zeichen</strong> mit <code>-</code>, <code>_</code>, <code>@</code> oder <code>!</code>."
    },
    "movil-huawei": {
      en: "<strong>Huawei HG8245W5 / EG8145V5 Password Rules:</strong> <strong>8–15 characters</strong> (some builds allow up to 32) and must mix at least <strong>2–3 character types</strong> (upper, lower, numbers, symbols). Avoid spaces and <code>?</code> — safest pick: <strong>14–15 characters</strong> with <code>-</code>, <code>_</code>, <code>@</code>, or <code>!</code>.",
      es: "<strong>Reglas de Contraseña Huawei HG8245W5 / EG8145V5:</strong> <strong>8–15 caracteres</strong> (algunas versiones aceptan hasta 32) y exige mezclar <strong>2–3 tipos</strong> (mayúsculas, minúsculas, números, símbolos). Evita espacios y <code>?</code> — opción más segura: <strong>14–15 caracteres</strong> con <code>-</code>, <code>_</code>, <code>@</code> o <code>!</code>.",
      de: "<strong>Huawei HG8245W5 / EG8145V5 Passwort-Regeln:</strong> <strong>8–15 Zeichen</strong> (manche Builds bis 32) mit mindestens <strong>2–3 Zeichentypen</strong> (Groß-, Kleinbuchstaben, Zahlen, Symbole). Leerzeichen und <code>?</code> meiden — sicherste Wahl: <strong>14–15 Zeichen</strong> mit <code>-</code>, <code>_</code>, <code>@</code> oder <code>!</code>."
    },
    "movil-zte": {
      en: "<strong>ZTE ZXHN F670L / F680 Password Rules:</strong> <strong>8–32 characters</strong> (newer firmware enforces 10–12+ chars with upper + lower + number + symbol and rejects passwords without a symbol). Safest pick: <strong>14–16 characters</strong> with letters, numbers, and <code>!</code>, <code>@</code>, <code>-</code>, or <code>_</code>.",
      es: "<strong>Reglas de Contraseña ZTE ZXHN F670L / F680:</strong> <strong>8–32 caracteres</strong> (versiones recientes exigen 10–12+ con mayúscula + minúscula + número + símbolo y rechazan claves sin símbolo). Opción más segura: <strong>14–16 caracteres</strong> con letras, números y <code>!</code>, <code>@</code>, <code>-</code> o <code>_</code>.",
      de: "<strong>ZTE ZXHN F670L / F680 Passwort-Regeln:</strong> <strong>8–32 Zeichen</strong> (neuere Firmware verlangt 10–12+ Zeichen mit Groß-, Kleinbuchstaben, Zahl und Symbol). Sicherste Wahl: <strong>14–16 Zeichen</strong> mit Buchstaben, Zahlen und <code>!</code>, <code>@</code>, <code>-</code> oder <code>_</code>."
    },
    "movil-sercomm": {
      en: "<strong>Sercomm Fiber Gateway Password Rules &amp; Gotcha:</strong> Use <strong>14–16 characters</strong> with uppercase + lowercase + number + <strong>1–2 simple symbols</strong> (<code>!</code>, <code>@</code>, <code>-</code>, <code>_</code>) so its meter doesn’t show “Weak” and it stays under firmware length limits. <strong>Two-step warning:</strong> After clicking <strong>Save</strong> inside the password box, also click <strong>Apply</strong> on the main screen — otherwise it reverts to the original password!",
      es: "<strong>Reglas y Aviso Sercomm Fibra:</strong> Usa <strong>14–16 caracteres</strong> con mayúsculas + minúsculas + números + <strong>1–2 símbolos simples</strong> (<code>!</code>, <code>@</code>, <code>-</code>, <code>_</code>) para que no marque “Débil” y no supere el límite del equipo. <strong>Ojo (2 pasos):</strong> Después de tocar <strong>Guardar</strong> en el cuadro de contraseña, toca también <strong>Aplicar</strong> en la pantalla siguiente — si no, vuelve a la clave original.",
      de: "<strong>Sercomm Glasfaser Passwort-Regeln &amp; Hinweis:</strong> Nutzen Sie <strong>14–16 Zeichen</strong> mit Groß-/Kleinbuchstaben, Zahl und <strong>1–2 einfachen Symbolen</strong> (<code>!</code>, <code>@</code>, <code>-</code>, <code>_</code>), damit die Anzeige nicht „Schwach“ meldet und das Zeichenlimit eingehalten wird. <strong>2-Schritt-Hinweis:</strong> Nach <strong>Speichern</strong> im Passwortfeld auch auf der Hauptseite <strong>Übernehmen / Apply</strong> klicken — sonst springt es auf das alte Passwort zurück!"
    },
    "starlink-gen3": {
      en: "<strong>Starlink Gen 3 Password Rules:</strong> There is <strong>no local web admin password</strong> — everything is controlled by your <strong>Starlink app &amp; account</strong> (use a <strong>16–20+ char</strong> password-manager password + <strong>2FA</strong>). Your Starlink Wi-Fi password must be <strong>8–32 characters</strong> (do not exceed 32).",
      es: "<strong>Reglas de Contraseña Starlink Gen 3:</strong> <strong>No hay contraseña web local de administrador</strong> — todo se controla desde tu <strong>cuenta y app Starlink</strong> (usa una clave de <strong>16–20+ caracteres</strong> en tu bóveda + <strong>2FA</strong>). Tu contraseña de Wi-Fi Starlink acepta <strong>8–32 caracteres</strong> (no pases de 32).",
      de: "<strong>Starlink Gen 3 Passwort-Regeln:</strong> Es gibt <strong>kein lokales Web-Admin-Passwort</strong> — alles läuft über Ihr <strong>Starlink-Konto &amp; die App</strong> (nutzen Sie <strong>16–20+ Zeichen</strong> im Passwort-Manager + <strong>2FA</strong>). Das Starlink-WLAN-Passwort darf <strong>8–32 Zeichen</strong> lang sein (nicht über 32)."
    },
    "starlink-gen2-mini": {
      en: "<strong>Starlink Gen 2 / Mini Password Rules:</strong> There is <strong>no local web admin password</strong> — protect your <strong>Starlink account</strong> with a <strong>16–20+ char</strong> vault password + <strong>2FA</strong>. Your Starlink Wi-Fi password must be <strong>8–32 characters</strong> (do not exceed 32).",
      es: "<strong>Reglas de Contraseña Starlink Gen 2 / Mini:</strong> <strong>No hay contraseña web local de administrador</strong> — protege tu <strong>cuenta Starlink</strong> con una clave de <strong>16–20+ caracteres</strong> en tu bóveda + <strong>2FA</strong>. Tu contraseña de Wi-Fi Starlink acepta <strong>8–32 caracteres</strong> (no pases de 32).",
      de: "<strong>Starlink Gen 2 / Mini Passwort-Regeln:</strong> Es gibt <strong>kein lokales Web-Admin-Passwort</strong> — schützen Sie Ihr <strong>Starlink-Konto</strong> mit <strong>16–20+ Zeichen</strong> + <strong>2FA</strong>. Das Starlink-WLAN-Passwort darf <strong>8–32 Zeichen</strong> lang sein (nicht über 32)."
    }
  };

  const ES_SCREEN_LEGENDS = {
    login: [
      "Escribe la dirección IP de arriba en Chrome, Safari o Edge mientras estés conectado a tu red en casa.",
      "Inicia sesión con el usuario y la contraseña únicos impresos en la calcomanía debajo o detrás del equipo.",
      "Entra a la sección de contraseña de administrador y cámbiala por una clave fuerte y única (nunca repitas la de tu Wi-Fi).",
      "Guarda/Aplica el cambio y anota tu nueva clave de administrador en tu gestor de contraseñas."
    ],
    wifi: [
      "Cambia el nombre de tu red Wi-Fi (SSID) en 2.4 GHz y 5 GHz para que no revele el modelo ni el apellido de tu familia.",
      "Elige seguridad WPA2-PSK (AES) o WPA2/WPA3 — evita WEP o TKIP.",
      "Pon una contraseña de Wi-Fi fuerte de 14+ caracteres y guarda los cambios.",
      "Abre el menú de WPS y APÁGALO para bloquear ataques de adivinación por PIN."
    ],
    security: [
      "Mantén encendido el Firewall integrado (en nivel Estándar, Medio o Alto).",
      "Apaga la Administración Remota / Acceso WAN para que nadie desde fuera de casa pueda abrir tu pantalla de inicio.",
      "Apaga UPnP para impedir que un dispositivo infectado abra puertos automáticamente en tu red.",
      "Guarda los cambios y desconecta el router 30 segundos el 1.º de cada mes para recibir actualizaciones."
    ],
    bridge: [
      "Cambia el modo a Bridge / Modo Puente (si el proveedor lo tiene bloqueado, usa el mensaje copiable de soporte abajo).",
      "Apaga las señales Wi-Fi de 2.4 GHz y 5 GHz del equipo del proveedor para que solo tu router emita Wi-Fi.",
      "Deja conectado UN SOLO cable Ethernet desde el Puerto LAN 1 del módem hacia el puerto WAN de tu propio router.",
      "Guarda los cambios, reinicia primero el equipo del proveedor, espera 2 minutos y luego enciende tu router."
    ]
  };

  const ES_REALITY_NOTES = {
    tigo: "Tigo administra sus equipos a distancia (TR-069). Si Tigo bloquea el Modo Puente o revierte tus ajustes, escríbele al chat de Mi Tigo usando el mensaje copiable de abajo.",
    movil: "+Móvil suele bloquear el menú avanzado de Modo Puente detrás de una cuenta de operador. Igual puedes asegurar Wi-Fi y WPS aquí, y pedir por WhatsApp de +Móvil que activen Modo Puente en el Puerto LAN 1.",
    starlink: "Starlink Gen 3 recibe actualizaciones automáticas de SpaceX y no trae WPS ni UPnP, por lo que es más seguro que un router típico para nivel Básico. Aun así sigue administrado desde tu cuenta en la nube: activa 2FA en tu cuenta Starlink, o enciende Modo Bypass detrás de tu propio router UniFi o Firewalla."
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderControl(row) {
    const val = escapeHtml(tx(row.value));
    if (row.type === "toggle-off") {
      return `<span class="mock-toggle mock-toggle-off" aria-label="${val}"><span class="mock-toggle-knob"></span><span class="mock-toggle-text">${val}</span></span>`;
    }
    if (row.type === "toggle-on") {
      return `<span class="mock-toggle mock-toggle-on" aria-label="${val}"><span class="mock-toggle-text">${val}</span><span class="mock-toggle-knob"></span></span>`;
    }
    if (row.type === "select") {
      return `<span class="mock-select tone-${row.tone}">${val} <span aria-hidden="true">&#9662;</span></span>`;
    }
    if (row.type === "button") {
      return `<span class="mock-btn tone-${row.tone}">${val}</span>`;
    }
    if (row.type === "url") {
      return `<span class="mock-code">${val}</span>`;
    }
    if (row.type === "badge") {
      return `<span class="mock-badge tone-${row.tone}">${val}</span>`;
    }
    return `<span class="mock-input tone-${row.tone}">${val}</span>`;
  }

  function initIspGuides() {
    const root = document.getElementById("ispVisualGuide");
    if (!root) return;

    let activeProvider = "tigo";
    let activeModelId = PROVIDERS.tigo.models[0].id;
    let activeScreen = "login";
    let scriptLang = "es";
    let showIpHelp = false;

    function currentModel() {
      const prov = PROVIDERS[activeProvider];
      return prov.models.find(m => m.id === activeModelId) || prov.models[0];
    }

    function render() {
      const lang = getLang();
      const prov = PROVIDERS[activeProvider];
      const model = currentModel();
      const level = (window.CyberSite && window.CyberSite.getSecurityLevel)
        ? window.CyberSite.getSecurityLevel()
        : (document.documentElement.dataset.securityLevel || "basic");

      if (activeScreen === "bridge" && level === "basic") {
        activeScreen = "login";
      }

      const screen = model.screens[activeScreen] || model.screens.login;
      const supportScript = scriptLang === "es" ? prov.supportScriptEs : prov.supportScriptEn;

      const providerBtns = Object.values(PROVIDERS).map(p => {
        const isAct = p.id === activeProvider;
        return `<button type="button" class="isp-provider-btn${isAct ? " active" : ""}" data-provider="${p.id}" aria-pressed="${isAct}">
          <strong>${escapeHtml(p.name)}</strong>
          <span>${escapeHtml(tx(p.subtitle))}</span>
        </button>`;
      }).join("");

      const modelPills = prov.models.map(m => {
        const isAct = m.id === model.id;
        return `<button type="button" class="isp-model-pill${isAct ? " active" : ""}" data-model="${m.id}" aria-pressed="${isAct}">
          <span class="isp-model-name">${escapeHtml(m.name)}</span>
          <span class="isp-model-badge">${escapeHtml(tx(m.badge))}</span>
        </button>`;
      }).join("");

      const screenTabs = SCREEN_TABS.map(t => {
        const isAct = t.id === activeScreen;
        const needsUpgrade = t.id === "bridge" && level === "basic";
        const baseLbl = lang === "es" ? t.labelEs : lang === "de" ? t.labelDe : t.label;
        const displayLbl = needsUpgrade
          ? `${baseLbl} (${t3("Intermediate", "Intermedio", "Fortgeschritten")})`
          : baseLbl;
        return `<button type="button" class="isp-screen-tab${isAct ? " active" : ""}${needsUpgrade ? " is-upgrade-tab" : ""}" data-screen="${t.id}" aria-pressed="${isAct}">${escapeHtml(displayLbl)}</button>`;
      }).join("");

      const mockTabs = model.tabs.map(tab => {
        const isAct = tab === screen.activeTab;
        return `<span class="mock-tab${isAct ? " active" : ""}">${escapeHtml(tab)}</span>`;
      }).join("");

      const mockRows = screen.rows.map(row => `
        <div class="mock-row tone-${row.tone}">
          <div class="mock-row-left">
            <span class="mock-pin" aria-hidden="true">${row.pin}</span>
            <span class="mock-label">${escapeHtml(tx(row.label))}</span>
          </div>
          <div class="mock-row-right">
            ${renderControl(row)}
          </div>
        </div>
      `).join("");

      const legendSource = lang === "es"
        ? (screen.legendEs || ES_SCREEN_LEGENDS[activeScreen] || screen.legend)
        : lang === "de"
          ? ((prov.id === "starlink" ? DE_STARLINK_LEGENDS[activeScreen] : DE_SCREEN_LEGENDS[activeScreen]) || screen.legend)
          : screen.legend;
      const legendItems = legendSource.map((txt, idx) => `
        <li><span class="legend-num">${idx + 1}</span><span>${escapeHtml(txt)}</span></li>
      `).join("");

      const pwdAdvObj = PASSWORD_ADVISORIES[model.id];
      const pwdAdvText = pwdAdvObj ? (pwdAdvObj[lang] || pwdAdvObj.en) : "";
      const pwdAdvisoryHtml = (pwdAdvText && (activeScreen === "login" || activeScreen === "wifi"))
        ? `<div class="isp-pwd-advisory" id="ispPwdAdvisory" role="note"><span class="isp-pwd-icon" aria-hidden="true">&#128273;</span><div>${pwdAdvText}</div></div>`
        : "";

      const realityNote = lang === "es"
        ? (ES_REALITY_NOTES[prov.id] || model.ispNote)
        : lang === "de"
          ? (DE_REALITY_NOTES[prov.id] || model.ispNote)
          : model.ispNote;
      const realityHtml = escapeHtml(realityNote).replace(
        /TR-069/g,
        '<span class="jargon-tip" data-term="tr069">TR-069</span>'
      );
      const ipHelpBtnLabel = t3("What is this number?", "¿Qué es este número?", "Was ist diese Nummer?");
      const ipExplainerHtml = t3(
        `<strong>How to open <code>http://${escapeHtml(model.ip)}</code>:</strong> Think of this number like your router's private house extension &mdash; it only works inside your own home and never goes out to the internet. While connected to your home Wi-Fi, open <strong>Chrome, Safari, or Edge</strong>, tap the top web address bar, type <code>${escapeHtml(model.ip)}</code>, and press Enter.`,
        `<strong>Cómo abrir <code>http://${escapeHtml(model.ip)}</code>:</strong> Piensa en este número como la extensión interna de tu router en casa &mdash; solo funciona dentro de tu hogar y nunca sale a internet. Estando conectado a tu Wi-Fi, abre <strong>Chrome, Safari o Edge</strong>, toca la barra web de arriba, escribe <code>${escapeHtml(model.ip)}</code> y presiona Enter.`,
        `<strong>So öffnen Sie <code>http://${escapeHtml(model.ip)}</code>:</strong> Stellen Sie sich diese Zahl wie die interne Hausdurchwahl Ihres Routers vor &mdash; sie funktioniert nur innerhalb Ihres Hauses und geht nie ins Internet. Öffnen Sie im Heim-WLAN <strong>Chrome, Safari oder Edge</strong>, tippen Sie oben in die Adresszeile <code>${escapeHtml(model.ip)}</code> ein und drücken Sie Enter.`
      );

      root.innerHTML = `
        <div class="isp-guide-header">
          <div>
            <h3>${t3("Visual Router Walkthroughs: Tigo, +M&oacute;vil &amp; Starlink", "Guías Visuales de Routers: Tigo, +Móvil y Starlink", "Bildanleitungen für Router: Tigo, +Móvil &amp; Starlink")}</h3>
            <p class="isp-guide-sub">${t3(
              "Check the sticker on the bottom or back of your ISP box (or pick Starlink), choose your provider and model below, and follow the numbered callouts on each screen.",
              "Mira la calcomanía debajo o detrás de tu equipo (o elige Starlink), escoge tu compañía y modelo abajo, y sigue los círculos numerados en cada pantalla.",
              "Schauen Sie auf den Aufkleber unter oder hinter Ihrer Box (oder wählen Sie Starlink), wählen Sie Anbieter und Modell unten und folgen Sie den nummerierten Kreisen."
            )}</p>
          </div>
          <div class="isp-quick-facts" aria-label="${t3("Selected router quick facts", "Datos rápidos del router seleccionado", "Kurzdaten zum gewählten Router")}">
            <div><span><span class="jargon-tip" data-term="ip">${t3("Admin IP", "IP de Acceso", "Admin-IP")}</span></span><strong>http://${escapeHtml(model.ip)}</strong></div>
            <div><span>${t3("Admin Login", "Acceso", "Admin-Login")}</span><strong>${escapeHtml(model.loginUser)}</strong></div>
          </div>
        </div>

        <div class="isp-picker-label">${t3("1. Choose your Internet Provider", "1. Elige tu Proveedor de Internet", "1. Wählen Sie Ihren Internetanbieter")}</div>
        <div class="isp-provider-row" role="group" aria-label="${t3("Choose ISP provider", "Elegir proveedor de internet", "Internetanbieter wählen")}">
          ${providerBtns}
        </div>

        <div class="isp-picker-label">${t3("2. Pick the model printed on your router's sticker", "2. Elige el modelo impreso en la calcomanía de tu router", "2. Wählen Sie das Modell vom Aufkleber Ihres Routers")}</div>
        <div class="isp-model-grid" role="group" aria-label="${t3("Choose router model", "Elegir modelo de router", "Router-Modell wählen")}">
          ${modelPills}
        </div>

        <div class="isp-picker-label">${t3("3. Click a screen to see exactly what to change", "3. Toca cada pantalla para ver exactamente qué cambiar", "3. Klicken Sie jede Ansicht an, um genau zu sehen, was geändert wird")}</div>
        <div class="isp-screen-tabs" role="group" aria-label="${t3("Choose walkthrough screen", "Elegir pantalla de guía", "Ansicht wählen")}">
          ${screenTabs}
        </div>

        <div class="mock-browser theme-${escapeHtml(model.theme)}" role="region" aria-label="${t3("Illustrated admin screen for", "Pantalla ilustrada de administración para", "Beispiel-Ansicht der Admin-Seite für")} ${escapeHtml(model.name)}">
          <div class="mock-chrome">
            <div class="mock-dots" aria-hidden="true"><span></span><span></span><span></span></div>
            <div class="mock-url-bar">
              <span class="mock-lock" aria-hidden="true">&#127760;</span>
              <span>http://${escapeHtml(model.ip)}</span>
            </div>
            <button type="button" class="mock-ip-help-btn" id="mockIpHelpBtn" aria-expanded="${showIpHelp}" aria-controls="mockIpExplainer">
              <span aria-hidden="true">?</span> ${ipHelpBtnLabel}
            </button>
            <div class="mock-model-tag">${escapeHtml(model.name)}</div>
          </div>

          <div class="mock-ip-explainer" id="mockIpExplainer"${showIpHelp ? "" : " hidden"}>
            ${ipExplainerHtml}
          </div>

          <div class="mock-router-header">
            <div class="mock-brand">${escapeHtml(model.brandLabel)}</div>
            <div class="mock-nav-tabs" aria-hidden="true">${mockTabs}</div>
          </div>

          <div class="mock-breadcrumb">${escapeHtml(screen.breadcrumb)}</div>

          <div class="mock-body">
            ${mockRows}
          </div>
        </div>

        ${pwdAdvisoryHtml}

        <p class="mock-variation-note">${t3(
          "<strong>Heads-up:</strong> Exact colors or wording on your router may look slightly different depending on your ISP's software version &mdash; just look for the same key words (<strong>Wi-Fi / Wireless</strong>, <strong>WPS</strong>, <strong>UPnP</strong>, <strong>Remote Management</strong>).",
          "<strong>Tranquilo si se ve un poco distinto:</strong> Los colores o nombres exactos pueden variar según la versión de software de tu proveedor &mdash; solo busca las mismas palabras clave (<strong>Wi-Fi / Wireless</strong>, <strong>WPS</strong>, <strong>UPnP</strong>, <strong>Administración Remota</strong>).",
          "<strong>Ganz entspannt, falls es etwas anders aussieht:</strong> Farben oder genaue Begriffe können je nach Software-Version leicht abweichen &mdash; suchen Sie einfach nach denselben Stichwörtern (<strong>Wi-Fi / Wireless</strong>, <strong>WPS</strong>, <strong>UPnP</strong>, <strong>Remote Management</strong>)."
        )}</p>

        <ol class="mock-legend">
          ${legendItems}
        </ol>

        <div class="isp-reality-box">
          <div class="isp-reality-note">
            <strong>${escapeHtml(prov.name)} ${t3("Reality Check:", "Nota Real:", "Praxis-Hinweis:")}</strong> ${realityHtml}
          </div>
          <div class="isp-script-card">
            <div class="isp-script-top">
              <span class="isp-script-label">${t3("Copyable message for", "Mensaje copiable para", "Kopierbare Nachricht für")} ${escapeHtml(tx(prov.supportChannel))}</span>
              <div class="isp-script-actions">
                <button type="button" class="isp-lang-btn${scriptLang === "es" ? " active" : ""}" data-lang="es">Espa&ntilde;ol</button>
                <button type="button" class="isp-lang-btn${scriptLang === "en" ? " active" : ""}" data-lang="en">English</button>
                <button type="button" class="isp-copy-btn" id="ispCopyScriptBtn">${t3("Copy message", "Copiar mensaje", "Nachricht kopieren")}</button>
              </div>
            </div>
            <p class="isp-script-text" id="ispScriptText">&ldquo;${escapeHtml(supportScript)}&rdquo;</p>
          </div>
        </div>
      `;

      // Apply global level visibility to newly rendered controls inside the widget
      const levelRank = { basic: 1, intermediate: 2, advanced: 3 };
      const curRank = levelRank[level] || 1;
      root.querySelectorAll("[data-min-level]").forEach(el => {
        const req = levelRank[el.dataset.minLevel] || 1;
        if (curRank >= req) {
          el.removeAttribute("data-level-hidden");
        } else {
          el.setAttribute("data-level-hidden", "true");
        }
      });

      root.querySelectorAll(".isp-provider-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          activeProvider = btn.dataset.provider;
          activeModelId = PROVIDERS[activeProvider].models[0].id;
          render();
        });
      });

      root.querySelectorAll(".isp-model-pill").forEach(btn => {
        btn.addEventListener("click", () => {
          activeModelId = btn.dataset.model;
          render();
        });
      });

      root.querySelectorAll(".isp-screen-tab").forEach(btn => {
        btn.addEventListener("click", () => {
          activeScreen = btn.dataset.screen;
          if (activeScreen === "bridge" && window.CyberSite && window.CyberSite.getSecurityLevel() === "basic") {
            window.CyberSite.setSecurityLevel("intermediate", { pulse: true });
          } else {
            render();
          }
        });
      });

      root.querySelectorAll(".isp-lang-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          scriptLang = btn.dataset.lang;
          render();
        });
      });

      const ipHelpBtn = root.querySelector("#mockIpHelpBtn");
      if (ipHelpBtn) {
        ipHelpBtn.addEventListener("click", () => {
          showIpHelp = !showIpHelp;
          render();
        });
      }

      if (window.CyberSite && typeof window.CyberSite.initGlossaryTips === "function") {
        window.CyberSite.initGlossaryTips();
      }

      const copyBtn = root.querySelector("#ispCopyScriptBtn");
      if (copyBtn) {
        copyBtn.addEventListener("click", () => {
          const text = supportScript;
          const finish = () => {
            copyBtn.textContent = t3("Copied!", "¡Copiado!", "Kopiert!");
            copyBtn.classList.add("copied");
            setTimeout(() => {
              copyBtn.textContent = t3("Copy message", "Copiar mensaje", "Nachricht kopieren");
              copyBtn.classList.remove("copied");
            }, 1800);
          };
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(finish).catch(finish);
          } else {
            finish();
          }
        });
      }
    }

    // Re-sync when user toggles global Basic / Intermediate / Advanced buttons
    const prevRefresh = window._refreshWorksheetUI;
    window._refreshWorksheetUI = function () {
      if (typeof prevRefresh === "function") prevRefresh();
      const level = (window.CyberSite && window.CyberSite.getSecurityLevel)
        ? window.CyberSite.getSecurityLevel()
        : "basic";
      if (activeScreen === "bridge" && level === "basic") {
        activeScreen = "login";
      }
      render();
    };

    window.addEventListener("cyber:langchange", render);
    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initIspGuides);
  } else {
    initIspGuides();
  }
})();
