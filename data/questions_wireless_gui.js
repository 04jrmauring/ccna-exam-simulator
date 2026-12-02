// CCNA 200-301 Wireless WLC GUI Exhibit Questions (25) + Cross-Domain Combined Curriculum Questions (15)
// Total Added: 40 High-Yield Questions (Appended directly to window.CCNA_QUESTION_POOL)
// Covers authentic Cisco 3504/5520/9800 WLC Web GUI screens and combined 2-section exam scenarios.

(function () {
  window.CCNA_QUESTION_POOL = window.CCNA_QUESTION_POOL || [];

  const WIRELESS_GUI_AND_COMBINED = [
    // =========================================================================
    // PART A: 25 WIRELESS CISCO WLC WEB GUI EXHIBIT QUESTIONS (WGUI-01 to WGUI-25)
    // =========================================================================
    {
      id: "WGUI-01",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "WLC GUI — WLAN General",
      wlcGuiQuestion: true,
      stem: "Refer to the Cisco WLC GUI exhibit. An administrator created a new corporate WLAN named CORP-WIFI, but wireless users report that the SSID never appears in their Wi-Fi list even though APs are joined and online. What must the administrator change on this screen?",
      exhibit: {
        title: "Cisco WLC Web GUI — WLANs > Edit 'CORP-WIFI'",
        wlcGui: {
          activeTab: "WLANs",
          breadcrumb: "WLANs > Edit 'CORP-WIFI' > General",
          subtabs: ["General", "Security", "QoS", "Policy-Mapping", "Advanced"],
          activeSubtab: "General",
          fields: [
            { label: "Profile Name", value: "CORP-WIFI", type: "text" },
            { label: "Type", value: "WLAN", type: "text" },
            { label: "SSID", value: "CORP-WIFI", type: "text" },
            { label: "Status", value: "Enabled", type: "checkbox", checked: false, highlight: true },
            { label: "Radio Policy", value: "All", type: "select" },
            { label: "Interface / Interface Group (G)", value: "vlan30-corp", type: "select" },
            { label: "Broadcast SSID", value: "Enabled", type: "checkbox", checked: true }
          ]
        }
      },
      options: [
        { key: "A", text: "Check the Status 'Enabled' checkbox and click Apply." },
        { key: "B", text: "Change the Interface from vlan30-corp to management." },
        { key: "C", text: "Change the Radio Policy from All to 802.11a only." },
        { key: "D", text: "Uncheck Broadcast SSID so clients probe automatically." }
      ],
      correct: "A",
      explanation: "On a Cisco WLC, every newly created WLAN has its Admin Status DISABLED by default. Checking the Status 'Enabled' box under WLANs > Edit > General and clicking Apply activates the WLAN on joined APs."
    },
    {
      id: "WGUI-02",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "WLC GUI — WLAN VLAN Mapping",
      wlcGuiQuestion: true,
      stem: "Refer to the Cisco WLC GUI exhibit. Users connecting to the GUEST-WIFI SSID are receiving IP addresses from the WLC management subnet (10.10.10.0/24) instead of the isolated Guest VLAN 40 subnet (10.10.40.0/24). Which setting on this WLC GUI screen must be corrected?",
      exhibit: {
        title: "Cisco WLC Web GUI — WLANs > Edit 'GUEST-WIFI'",
        wlcGui: {
          activeTab: "WLANs",
          breadcrumb: "WLANs > Edit 'GUEST-WIFI' > General",
          subtabs: ["General", "Security", "QoS", "Advanced"],
          activeSubtab: "General",
          fields: [
            { label: "Profile Name", value: "GUEST-WIFI", type: "text" },
            { label: "SSID", value: "GUEST-WIFI", type: "text" },
            { label: "Status", value: "Enabled", type: "checkbox", checked: true },
            { label: "Radio Policy", value: "All", type: "select" },
            { label: "Interface / Interface Group (G)", value: "management", type: "select", highlight: true },
            { label: "Broadcast SSID", value: "Enabled", type: "checkbox", checked: true }
          ]
        }
      },
      options: [
        { key: "A", text: "Change Interface / Interface Group from management to the dynamic interface mapped to VLAN 40." },
        { key: "B", text: "Change the Profile Name from GUEST-WIFI to VLAN40." },
        { key: "C", text: "Disable Broadcast SSID so DHCP uses the Guest pool." },
        { key: "D", text: "Change Radio Policy to 802.11g only." }
      ],
      correct: "A",
      explanation: "A newly created WLAN maps to the 'management' interface by default. To place wireless clients into VLAN 40, the WLAN's Interface / Interface Group dropdown must be mapped to the Dynamic Interface configured for VLAN 40."
    },
    {
      id: "WGUI-03",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "WLC GUI — Radio Policy",
      wlcGuiQuestion: true,
      stem: "Refer to the Cisco WLC GUI exhibit. Legacy 2.4 GHz barcode scanners in the warehouse cannot connect to WAREHOUSE-WIFI, while modern 5 GHz laptops connect normally. What is causing this issue?",
      exhibit: {
        title: "Cisco WLC Web GUI — WLANs > Edit 'WAREHOUSE-WIFI'",
        wlcGui: {
          activeTab: "WLANs",
          breadcrumb: "WLANs > Edit 'WAREHOUSE-WIFI' > General",
          subtabs: ["General", "Security", "QoS", "Advanced"],
          activeSubtab: "General",
          fields: [
            { label: "Profile Name", value: "WAREHOUSE-WIFI", type: "text" },
            { label: "SSID", value: "WAREHOUSE-WIFI", type: "text" },
            { label: "Status", value: "Enabled", type: "checkbox", checked: true },
            { label: "Radio Policy", value: "802.11a only", type: "select", highlight: true },
            { label: "Interface / Interface Group (G)", value: "vlan25-warehouse", type: "select" },
            { label: "Broadcast SSID", value: "Enabled", type: "checkbox", checked: true }
          ]
        }
      },
      options: [
        { key: "A", text: "Radio Policy is set to '802.11a only' (5 GHz only), which prevents the SSID from broadcasting on 2.4 GHz radios." },
        { key: "B", text: "The Profile Name and SSID are identical, causing a radio conflict." },
        { key: "C", text: "Broadcast SSID blocks legacy 802.11b/g clients." },
        { key: "D", text: "Dynamic interface vlan25-warehouse only supports 5 GHz frames." }
      ],
      correct: "A",
      explanation: "Setting Radio Policy to '802.11a only' restricts the WLAN exclusively to the 5 GHz band. Changing Radio Policy to 'All' (or '802.11g only' / '802.11b/g') allows 2.4 GHz scanners to connect."
    },
    {
      id: "WGUI-04",
      sectionCode: "5.0",
      section: "5.0 Security Fundamentals",
      subtopic: "WLC GUI — WPA2-Enterprise 802.1X",
      wlcGuiQuestion: true,
      stem: "Refer to the Cisco WLC GUI exhibit. An engineer is configuring the STAFF-CORP WLAN to authenticate individual domain users against a Cisco ISE RADIUS server using WPA2-Enterprise. Which Authentication Key Management (AKM) option must be enabled?",
      exhibit: {
        title: "Cisco WLC Web GUI — WLANs > Edit 'STAFF-CORP' > Security > Layer 2",
        wlcGui: {
          activeTab: "WLANs",
          breadcrumb: "WLANs > Edit 'STAFF-CORP' > Security > Layer 2",
          subtabs: ["Layer 2", "Layer 3", "AAA Servers", "Policy Manager"],
          activeSubtab: "Layer 2",
          fields: [
            { label: "Layer 2 Security", value: "WPA+WPA2", type: "select" },
            { label: "WPA2 Policy", value: "Enabled", type: "checkbox", checked: true },
            { label: "WPA2 Encryption", value: "AES", type: "checkbox", checked: true },
            { label: "Auth Key Mgmt: 802.1X", value: "802.1X", type: "checkbox", checked: false, highlight: true },
            { label: "Auth Key Mgmt: PSK", value: "PSK", type: "checkbox", checked: true, highlight: true },
            { label: "Auth Key Mgmt: CCKM", value: "CCKM", type: "checkbox", checked: false }
          ]
        }
      },
      options: [
        { key: "A", text: "Enable 802.1X and disable PSK, then select the RADIUS server under the AAA Servers sub-tab." },
        { key: "B", text: "Keep PSK enabled and change WPA2 Encryption from AES to TKIP." },
        { key: "C", text: "Change Layer 2 Security to None and enable Web Policy under Layer 3." },
        { key: "D", text: "Enable CCKM only without configuring a RADIUS server." }
      ],
      correct: "A",
      explanation: "WPA2-Enterprise requires Layer 2 Security = WPA+WPA2 (or WPA2) with AES encryption, Auth Key Management = 802.1X (NOT PSK), and a RADIUS server chosen under Security > AAA Servers."
    },
    {
      id: "WGUI-05",
      sectionCode: "5.0",
      section: "5.0 Security Fundamentals",
      subtopic: "WLC GUI — WPA2-Personal PSK",
      wlcGuiQuestion: true,
      stem: "Refer to the Cisco WLC GUI exhibit. What type of wireless security is currently configured on the IOT-SENSORS WLAN?",
      exhibit: {
        title: "Cisco WLC Web GUI — WLANs > Edit 'IOT-SENSORS' > Security > Layer 2",
        wlcGui: {
          activeTab: "WLANs",
          breadcrumb: "WLANs > Edit 'IOT-SENSORS' > Security > Layer 2",
          subtabs: ["Layer 2", "Layer 3", "AAA Servers"],
          activeSubtab: "Layer 2",
          fields: [
            { label: "Layer 2 Security", value: "WPA+WPA2", type: "select" },
            { label: "WPA Policy", value: "Disabled", type: "checkbox", checked: false },
            { label: "WPA2 Policy", value: "Enabled", type: "checkbox", checked: true },
            { label: "WPA2 Encryption", value: "AES", type: "checkbox", checked: true },
            { label: "Auth Key Mgmt: PSK", value: "Enabled", type: "checkbox", checked: true },
            { label: "PSK Format", value: "ASCII (••••••••••)", type: "text" }
          ]
        }
      },
      options: [
        { key: "A", text: "WPA2-Personal (PSK) using AES-CCMP encryption" },
        { key: "B", text: "WPA2-Enterprise using 802.1X/RADIUS authentication" },
        { key: "C", text: "WPA-TKIP legacy encryption" },
        { key: "D", text: "Open authentication with Layer 3 Web Portal" }
      ],
      correct: "A",
      explanation: "WPA2 Policy = Checked, Encryption = AES, and Authentication Key Management = PSK with an ASCII passphrase defines WPA2-Personal (PSK) with AES-CCMP encryption."
    },
    {
      id: "WGUI-06",
      sectionCode: "5.0",
      section: "5.0 Security Fundamentals",
      subtopic: "WLC GUI — Guest Captive Portal (Layer 3)",
      wlcGuiQuestion: true,
      stem: "Refer to the Cisco WLC GUI exhibit. A company wants visitors to connect to an open Wi-Fi SSID without entering a pre-shared key, and then authenticate on a browser splash page before accessing the Internet. Which two tabs/settings on the WLC GUI accomplish this? (Choose two.)",
      type: "multi",
      chooseCount: 2,
      exhibit: {
        title: "Cisco WLC Web GUI — WLANs > Edit 'VISITOR-GUEST' > Security > Layer 3",
        wlcGui: {
          activeTab: "WLANs",
          breadcrumb: "WLANs > Edit 'VISITOR-GUEST' > Security > Layer 3",
          subtabs: ["Layer 2", "Layer 3", "AAA Servers", "Policy Manager"],
          activeSubtab: "Layer 3",
          fields: [
            { label: "Layer 3 Security", value: "Web Policy", type: "select", highlight: true },
            { label: "Web Policy Action", value: "Authentication (Captive Portal)", type: "select", highlight: true },
            { label: "Preauthentication ACL", value: "GUEST-PREAUTH-ACL", type: "select" },
            { label: "Over-ride Global Config", value: "Disabled", type: "checkbox", checked: false }
          ]
        }
      },
      options: [
        { key: "A", text: "Set Security > Layer 2 Security to None." },
        { key: "B", text: "Enable Security > Layer 3 > Web Policy set to Authentication." },
        { key: "C", text: "Enable 802.1X and TKIP under Security > Layer 2." },
        { key: "D", text: "Disable the WLC Virtual Interface (192.0.2.1)." },
        { key: "E", text: "Set QoS to Platinum (Voice) under the QoS tab." }
      ],
      correct: ["A", "B"],
      explanation: "A classic Guest Web Authentication portal sets Layer 2 Security = None (open association) and Layer 3 Security = Web Policy (Authentication), which uses the WLC Virtual Interface (192.0.2.1) to redirect browsers to the login splash page."
    },
    {
      id: "WGUI-07",
      sectionCode: "5.0",
      section: "5.0 Security Fundamentals",
      subtopic: "WLC GUI — RADIUS AAA Configuration",
      wlcGuiQuestion: true,
      stem: "Refer to the Cisco WLC GUI exhibit. Corporate laptops fail 802.1X authentication on the EXEC-WIFI WLAN even though Cisco ISE (10.99.0.50) is reachable and added under Security > AAA > RADIUS. What is missing on this WLAN screen?",
      exhibit: {
        title: "Cisco WLC Web GUI — WLANs > Edit 'EXEC-WIFI' > Security > AAA Servers",
        wlcGui: {
          activeTab: "WLANs",
          breadcrumb: "WLANs > Edit 'EXEC-WIFI' > Security > AAA Servers",
          subtabs: ["Layer 2", "Layer 3", "AAA Servers", "Policy Manager"],
          activeSubtab: "AAA Servers",
          fields: [
            { label: "Authentication Servers — Enabled", value: "Enabled", type: "checkbox", checked: true },
            { label: "Server 1", value: "None", type: "select", highlight: true },
            { label: "Server 2", value: "None", type: "select" },
            { label: "Accounting Servers — Enabled", value: "Disabled", type: "checkbox", checked: false }
          ]
        }
      },
      options: [
        { key: "A", text: "Select the configured RADIUS server (10.99.0.50) in the Server 1 dropdown and click Apply." },
        { key: "B", text: "Enable Accounting Servers only; Authentication Server 1 is auto-discovered." },
        { key: "C", text: "Uncheck Authentication Servers so the WLC falls back to local PSK." },
        { key: "D", text: "Configure TACACS+ on TCP port 49 under Server 1." }
      ],
      correct: "A",
      explanation: "After adding a RADIUS server globally under Security > AAA > RADIUS > Authentication, you MUST explicitly bind it to the Enterprise WLAN under WLANs > Security > AAA Servers > Server 1."
    },
    {
      id: "WGUI-08",
      sectionCode: "5.0",
      section: "5.0 Security Fundamentals",
      subtopic: "WLC GUI — Global RADIUS Server",
      wlcGuiQuestion: true,
      stem: "Refer to the Cisco WLC GUI exhibit. Where on the Cisco WLC Web GUI do you register a new external Cisco ISE RADIUS server IP address, UDP port 1812, and Shared Secret for 802.1X wireless authentication?",
      exhibit: {
        title: "Cisco WLC Web GUI — Security > AAA > RADIUS > Authentication > New",
        wlcGui: {
          activeTab: "SECURITY",
          breadcrumb: "Security > AAA > RADIUS > Authentication > New",
          fields: [
            { label: "Server Index (Priority)", value: "1", type: "text" },
            { label: "Server IP Address", value: "10.99.0.50", type: "text", highlight: true },
            { label: "Shared Secret", value: "CiscoISE2026", type: "text" },
            { label: "Port Number", value: "1812", type: "text", highlight: true },
            { label: "Server Status", value: "Enabled", type: "select" },
            { label: "Network User", value: "Enabled", type: "checkbox", checked: true }
          ]
        }
      },
      options: [
        { key: "A", text: "Security > AAA > RADIUS > Authentication" },
        { key: "B", text: "Controller > Interfaces > Dynamic" },
        { key: "C", text: "Wireless > Access Points > Global Configuration" },
        { key: "D", text: "Monitor > Clients > Security" }
      ],
      correct: "A",
      explanation: "External RADIUS authentication servers (IP, Shared Secret, UDP port 1812, Network User enabled) are defined globally under Security > AAA > RADIUS > Authentication."
    },
    {
      id: "WGUI-09",
      sectionCode: "4.0",
      section: "4.0 IP Services",
      subtopic: "WLC GUI — QoS Profiles",
      wlcGuiQuestion: true,
      stem: "Refer to the Cisco WLC GUI exhibit. An administrator is deploying a dedicated WLAN for wireless Cisco IP Phones (VoWLAN) that requires the highest DSCP EF / WMM voice prioritization. Which Quality of Service (QoS) profile should be selected?",
      exhibit: {
        title: "Cisco WLC Web GUI — WLANs > Edit 'VOICE-WLAN' > QoS",
        wlcGui: {
          activeTab: "WLANs",
          breadcrumb: "WLANs > Edit 'VOICE-WLAN' > QoS",
          subtabs: ["General", "Security", "QoS", "Advanced"],
          activeSubtab: "QoS",
          fields: [
            { label: "Quality of Service (QoS)", value: "Silver (best effort)", type: "select", highlight: true },
            { label: "WMM Policy", value: "Required", type: "select" },
            { label: "Per-User Bandwidth Contract", value: "0 (Unlimited)", type: "text" }
          ]
        }
      },
      options: [
        { key: "A", text: "Platinum (voice)" },
        { key: "B", text: "Gold (video)" },
        { key: "C", text: "Silver (best effort)" },
        { key: "D", text: "Bronze (background)" }
      ],
      correct: "A",
      explanation: "Cisco WLC QoS profiles map as follows: Platinum = Voice (highest priority, DSCP EF), Gold = Video (AF41), Silver = Best Effort (default corporate data), Bronze = Background (Guest Wi-Fi)."
    },
    {
      id: "WGUI-10",
      sectionCode: "4.0",
      section: "4.0 IP Services",
      subtopic: "WLC GUI — Guest QoS Throttling",
      wlcGuiQuestion: true,
      stem: "Refer to the Cisco WLC GUI exhibit. To ensure visitor traffic on the GUEST-WIFI SSID receives the lowest wireless priority so it never degrades corporate voice or data performance, which QoS profile should be configured?",
      exhibit: {
        title: "Cisco WLC Web GUI — WLANs > Edit 'GUEST-WIFI' > QoS",
        wlcGui: {
          activeTab: "WLANs",
          breadcrumb: "WLANs > Edit 'GUEST-WIFI' > QoS",
          subtabs: ["General", "Security", "QoS", "Advanced"],
          activeSubtab: "QoS",
          fields: [
            { label: "Quality of Service (QoS)", value: "Platinum (voice)", type: "select", highlight: true },
            { label: "WMM Policy", value: "Allowed", type: "select" }
          ]
        }
      },
      options: [
        { key: "A", text: "Bronze (background)" },
        { key: "B", text: "Platinum (voice)" },
        { key: "C", text: "Gold (video)" },
        { key: "D", text: "Silver (best effort)" }
      ],
      correct: "A",
      explanation: "Bronze (background) is the lowest-priority Cisco WLC QoS profile and is Cisco's recommended best practice for Guest Wi-Fi SSIDs."
    },
    {
      id: "WGUI-11",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "WLC GUI — FlexConnect Local Switching",
      wlcGuiQuestion: true,
      stem: "Refer to the Cisco WLC GUI exhibit. Remote branch APs are configured in FlexConnect mode so branch users can still access local printers and branch servers if the WAN link to the HQ WLC goes down. Which two settings under WLANs > Advanced must be enabled? (Choose two.)",
      type: "multi",
      chooseCount: 2,
      exhibit: {
        title: "Cisco WLC Web GUI — WLANs > Edit 'BRANCH-CORP' > Advanced",
        wlcGui: {
          activeTab: "WLANs",
          breadcrumb: "WLANs > Edit 'BRANCH-CORP' > Advanced",
          subtabs: ["General", "Security", "QoS", "Advanced"],
          activeSubtab: "Advanced",
          fields: [
            { label: "Allow AAA Override", value: "Disabled", type: "checkbox", checked: false },
            { label: "Coverage Hole Detection", value: "Enabled", type: "checkbox", checked: true },
            { label: "Session Timeout (sec)", value: "1800", type: "text" },
            { label: "FlexConnect Local Switching", value: "Disabled", type: "checkbox", checked: false, highlight: true },
            { label: "FlexConnect Local Auth", value: "Disabled", type: "checkbox", checked: false, highlight: true },
            { label: "P2P Blocking Action", value: "Disabled", type: "select" }
          ]
        }
      },
      options: [
        { key: "A", text: "FlexConnect Local Switching" },
        { key: "B", text: "FlexConnect Local Auth" },
        { key: "C", text: "Allow AAA Override" },
        { key: "D", text: "P2P Blocking Action" },
        { key: "E", text: "Disable Coverage Hole Detection" }
      ],
      correct: ["A", "B"],
      explanation: "In a remote branch FlexConnect deployment, enabling 'FlexConnect Local Switching' lets the AP switch client VLAN data locally without tunnelling to HQ, and 'FlexConnect Local Auth' allows clients to keep authenticating locally if the WAN connection to the HQ WLC fails."
    },
    {
      id: "WGUI-12",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "WLC GUI — Dynamic Interfaces",
      wlcGuiQuestion: true,
      stem: "Refer to the Cisco WLC GUI exhibit. An administrator is adding a new Dynamic Interface named vlan30-corp on the WLC for Corporate Wi-Fi clients, but users connecting to that WLAN fail to receive IP addresses from the central DHCP server at 10.99.0.20. What must be configured on this screen?",
      exhibit: {
        title: "Cisco WLC Web GUI — Controller > Interfaces > Edit 'vlan30-corp'",
        wlcGui: {
          activeTab: "CONTROLLER",
          breadcrumb: "Controller > Interfaces > Edit 'vlan30-corp'",
          fields: [
            { label: "Interface Name", value: "vlan30-corp", type: "text" },
            { label: "Port Number", value: "1", type: "text" },
            { label: "VLAN Identifier", value: "30", type: "text" },
            { label: "IP Address", value: "10.10.30.5", type: "text" },
            { label: "Netmask", value: "255.255.255.0", type: "text" },
            { label: "Gateway", value: "10.10.30.1", type: "text" },
            { label: "Primary DHCP Server", value: "0.0.0.0", type: "text", highlight: true }
          ]
        }
      },
      options: [
        { key: "A", text: "Enter 10.99.0.20 in the Primary DHCP Server field and click Apply." },
        { key: "B", text: "Change VLAN Identifier from 30 to 0 (untagged)." },
        { key: "C", text: "Change the IP Address to 192.0.2.1 (virtual interface)." },
        { key: "D", text: "Set Gateway to 0.0.0.0 so clients use ARP proxy." }
      ],
      correct: "A",
      explanation: "On a Cisco WLC Dynamic Interface, the Primary DHCP Server field tells the WLC where to proxy/relay client DHCP Discover requests. Leaving it at 0.0.0.0 prevents clients on that WLAN from obtaining DHCP leases."
    },
    {
      id: "WGUI-13",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "WLC GUI — Controller Interfaces Table",
      wlcGuiQuestion: true,
      stem: "Refer to the Cisco WLC GUI exhibit showing Controller > Interfaces. Which interface is used by the WLC for CAPWAP AP management tunnels, RADIUS communication, and administrator HTTPS/SSH access?",
      exhibit: {
        title: "Cisco WLC Web GUI — Controller > Interfaces",
        wlcGui: {
          activeTab: "CONTROLLER",
          breadcrumb: "Controller > Interfaces",
          table: {
            headers: ["Interface Name", "VLAN Identifier", "IP Address", "Interface Type"],
            rows: [
              ["management", "10", "10.10.10.5", "Static"],
              ["vlan30-corp", "30", "10.10.30.5", "Dynamic"],
              ["vlan40-guest", "40", "10.10.40.5", "Dynamic"],
              ["virtual", "N/A", "192.0.2.1", "Virtual"]
            ]
          }
        }
      },
      options: [
        { key: "A", text: "management (10.10.10.5)" },
        { key: "B", text: "virtual (192.0.2.1)" },
        { key: "C", text: "vlan30-corp (10.10.30.5)" },
        { key: "D", text: "vlan40-guest (10.10.40.5)" }
      ],
      correct: "A",
      explanation: "The WLC Management Interface (10.10.10.5, VLAN 10) handles AP CAPWAP termination, WLC GUI/SSH management, SNMP/Syslog, and RADIUS/TACACS+ traffic. The Virtual Interface (192.0.2.1) is used for DHCP relay, mobility, and Web Auth redirects."
    },
    {
      id: "WGUI-14",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "WLC GUI — AP Operational Modes",
      wlcGuiQuestion: true,
      stem: "Refer to the Cisco WLC GUI exhibit. A security engineer wants AP-SEC-01 to stop serving wireless clients and instead dedicate 100% of its radios to scanning all channels for rogue APs and wireless intrusion detection (wIDS). Which AP Mode should be selected?",
      exhibit: {
        title: "Cisco WLC Web GUI — Wireless > All APs > Details for 'AP-SEC-01'",
        wlcGui: {
          activeTab: "WIRELESS",
          breadcrumb: "Wireless > Access Points > All APs > AP-SEC-01 > General",
          fields: [
            { label: "AP Name", value: "AP-SEC-01", type: "text" },
            { label: "Admin Status", value: "Enable", type: "select" },
            { label: "AP Mode", value: "Local", type: "select", highlight: true },
            { label: "IP Address", value: "10.10.10.29", type: "text" },
            { label: "Primary Controller", value: "WLC1 (10.10.10.5)", type: "text" }
          ]
        }
      },
      options: [
        { key: "A", text: "Monitor" },
        { key: "B", text: "FlexConnect" },
        { key: "C", text: "Local" },
        { key: "D", text: "Bridge" }
      ],
      correct: "A",
      explanation: "Monitor Mode disables client serving and dedicates the AP's radios exclusively to scanning all channels for Rogue AP detection, wIDS/wIPS, and location tracking."
    },
    {
      id: "WGUI-15",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "WLC GUI — AP Mode Sniffer vs SE-Connect",
      wlcGuiQuestion: true,
      stem: "Refer to the Cisco WLC GUI exhibit. A network analyst needs AP-LAB-01 to capture raw 802.11 over-the-air wireless frames on a specific channel and stream them directly to Wireshark on a troubleshooting laptop. Which AP Mode should be chosen?",
      exhibit: {
        title: "Cisco WLC Web GUI — Wireless > All APs > Details for 'AP-LAB-01'",
        wlcGui: {
          activeTab: "WIRELESS",
          breadcrumb: "Wireless > Access Points > All APs > AP-LAB-01 > General",
          fields: [
            { label: "AP Name", value: "AP-LAB-01", type: "text" },
            { label: "AP Mode", value: "Local", type: "select", highlight: true },
            { label: "Admin Status", value: "Enable", type: "select" }
          ]
        }
      },
      options: [
        { key: "A", text: "Sniffer" },
        { key: "B", text: "SE-Connect" },
        { key: "C", text: "Rogue Detector" },
        { key: "D", text: "FlexConnect" }
      ],
      correct: "A",
      explanation: "Sniffer Mode configures the Lightweight AP to capture 802.11 wireless packets on a chosen channel and forward them to a remote packet analyzer such as Wireshark or Omnipeek. (SE-Connect is for CleanAir non-Wi-Fi RF spectrum analysis.)"
    },
    {
      id: "WGUI-16",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "WLC GUI — 2.4 GHz RF Channels",
      wlcGuiQuestion: true,
      stem: "Refer to the Cisco WLC GUI exhibit showing Wireless > Access Points > 2.4 GHz Radios. Users near AP-FL2-02 report severe wireless interference and packet drops. Which AP has an overlapping 2.4 GHz channel assignment that should be fixed?",
      exhibit: {
        title: "Cisco WLC Web GUI — Wireless > 802.11b/g/n > Radios",
        wlcGui: {
          activeTab: "WIRELESS",
          breadcrumb: "Wireless > Access Points > Radios > 802.11b/g/n (2.4 GHz)",
          table: {
            headers: ["AP Name", "Admin Status", "Oper Status", "Channel", "Tx Power"],
            rows: [
              ["AP-FL2-01", "Enabled", "UP", "1", "1 (17 dBm)"],
              ["AP-FL2-02", "Enabled", "UP", "3", "1 (17 dBm)"],
              ["AP-FL2-03", "Enabled", "UP", "6", "2 (14 dBm)"],
              ["AP-FL2-04", "Enabled", "UP", "11", "2 (14 dBm)"]
            ]
          }
        }
      },
      options: [
        { key: "A", text: "AP-FL2-02 — Channel 3 overlaps with both Channel 1 and Channel 6 (use only 1, 6, or 11)." },
        { key: "B", text: "AP-FL2-01 — Channel 1 is reserved for Bluetooth." },
        { key: "C", text: "AP-FL2-04 — Channel 11 is a 5 GHz UNII channel." },
        { key: "D", text: "AP-FL2-03 — Channel 6 cannot operate at Tx Power level 2." }
      ],
      correct: "A",
      explanation: "In the 2.4 GHz band, only Channels 1, 6, and 11 are non-overlapping 20 MHz channels. Assigning Channel 3 causes adjacent-channel interference with both Channel 1 (AP-FL2-01) and Channel 6 (AP-FL2-03)."
    },
    {
      id: "WGUI-17",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "WLC GUI — AP High Availability",
      wlcGuiQuestion: true,
      stem: "Refer to the Cisco WLC GUI exhibit. If WLC-HQ-01 (10.10.10.5) goes offline, which controller will AP-HQ-01 attempt to join next?",
      exhibit: {
        title: "Cisco WLC Web GUI — Wireless > All APs > AP-HQ-01 > High Availability",
        wlcGui: {
          activeTab: "WIRELESS",
          breadcrumb: "Wireless > All APs > AP-HQ-01 > High Availability",
          subtabs: ["General", "Credentials", "High Availability", "Inventory"],
          activeSubtab: "High Availability",
          fields: [
            { label: "Primary Controller Name / IP", value: "WLC-HQ-01 (10.10.10.5)", type: "text" },
            { label: "Secondary Controller Name / IP", value: "WLC-HQ-02 (10.10.10.6)", type: "text", highlight: true },
            { label: "Tertiary Controller Name / IP", value: "WLC-DR-01 (10.99.10.5)", type: "text" },
            { label: "AP Failover Priority", value: "High (3)", type: "select" }
          ]
        }
      },
      options: [
        { key: "A", text: "WLC-HQ-02 (10.10.10.6)" },
        { key: "B", text: "WLC-DR-01 (10.99.10.5)" },
        { key: "C", text: "The AP switches automatically to Autonomous mode." },
        { key: "D", text: "The AP broadcasts DHCP Option 43 before trying Secondary." }
      ],
      correct: "A",
      explanation: "Lightweight APs follow the configured High Availability priority order: Primary → Secondary (WLC-HQ-02 at 10.10.10.6) → Tertiary (WLC-DR-01)."
    },
    {
      id: "WGUI-18",
      sectionCode: "5.0",
      section: "5.0 Security Fundamentals",
      subtopic: "WLC GUI — Management Hardening",
      wlcGuiQuestion: true,
      stem: "Refer to the Cisco WLC GUI exhibit under Management > HTTP-HTTPS. A security audit flags unencrypted web administration on the WLC. Which action resolves the finding without locking administrators out of the WLC Web GUI?",
      exhibit: {
        title: "Cisco WLC Web GUI — Management > HTTP-HTTPS",
        wlcGui: {
          activeTab: "MANAGEMENT",
          breadcrumb: "Management > HTTP-HTTPS",
          fields: [
            { label: "HTTP Access", value: "Enabled", type: "select", highlight: true },
            { label: "HTTPS Access", value: "Enabled", type: "select" },
            { label: "HTTPS Redirection", value: "Disabled", type: "select" },
            { label: "Web Auth Secure Web", value: "Enabled", type: "select" }
          ]
        }
      },
      options: [
        { key: "A", text: "Disable HTTP Access while keeping HTTPS Access enabled." },
        { key: "B", text: "Disable both HTTP Access and HTTPS Access." },
        { key: "C", text: "Disable HTTPS Access and enable Telnet under Telnet-SSH." },
        { key: "D", text: "Disable Web Auth Secure Web only." }
      ],
      correct: "A",
      explanation: "Disabling clear-text HTTP Access (TCP 80) while keeping HTTPS Access (TCP 443) enabled secures WLC web administration with TLS encryption without losing GUI access."
    },
    {
      id: "WGUI-19",
      sectionCode: "5.0",
      section: "5.0 Security Fundamentals",
      subtopic: "WLC GUI — P2P Blocking (Guest Isolation)",
      wlcGuiQuestion: true,
      stem: "Refer to the Cisco WLC GUI exhibit. To prevent guest laptops connected to the same GUEST-WIFI SSID from communicating directly with or attacking each other over Wi-Fi, how should P2P Blocking Action be configured?",
      exhibit: {
        title: "Cisco WLC Web GUI — WLANs > Edit 'GUEST-WIFI' > Advanced",
        wlcGui: {
          activeTab: "WLANs",
          breadcrumb: "WLANs > Edit 'GUEST-WIFI' > Advanced",
          subtabs: ["General", "Security", "QoS", "Advanced"],
          activeSubtab: "Advanced",
          fields: [
            { label: "P2P Blocking Action", value: "Disabled", type: "select", highlight: true },
            { label: "Client Exclusion", value: "Enabled (60 sec)", type: "checkbox", checked: true },
            { label: "Band Select", value: "Enabled", type: "checkbox", checked: true }
          ]
        }
      },
      options: [
        { key: "A", text: "Set P2P Blocking Action to Drop." },
        { key: "B", text: "Disable Client Exclusion." },
        { key: "C", text: "Disable Band Select." },
        { key: "D", text: "Enable FlexConnect Local Auth." }
      ],
      correct: "A",
      explanation: "Setting Peer-to-Peer (P2P) Blocking Action to 'Drop' under WLANs > Advanced instructs the WLC to discard direct client-to-client traffic on the Guest WLAN, isolating visitors from one another."
    },
    {
      id: "WGUI-20",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "WLC GUI — Band Select",
      wlcGuiQuestion: true,
      stem: "Refer to the Cisco WLC GUI exhibit. What is the effect of enabling 'Band Select' on a dual-band corporate WLAN?",
      exhibit: {
        title: "Cisco WLC Web GUI — WLANs > Edit 'CORP-WIFI' > Advanced",
        wlcGui: {
          activeTab: "WLANs",
          breadcrumb: "WLANs > Edit 'CORP-WIFI' > Advanced",
          subtabs: ["General", "Security", "QoS", "Advanced"],
          activeSubtab: "Advanced",
          fields: [
            { label: "Band Select", value: "Enabled", type: "checkbox", checked: true, highlight: true },
            { label: "Load Balancing", value: "Enabled", type: "checkbox", checked: true },
            { label: "Coverage Hole Detection", value: "Enabled", type: "checkbox", checked: true }
          ]
        }
      },
      options: [
        { key: "A", text: "Encourages dual-band clients to connect to the less congested 5 GHz band instead of 2.4 GHz." },
        { key: "B", text: "Disables 2.4 GHz radios completely so 2.4 GHz-only devices are blocked." },
        { key: "C", text: "Forces all wireless frames to use 160 MHz channel widths." },
        { key: "D", text: "Redirects clients to a secondary WLC controller." }
      ],
      correct: "A",
      explanation: "Band Select delays 2.4 GHz probe responses slightly so dual-band capable clients choose the cleaner, faster 5 GHz band, while still allowing 2.4 GHz-only devices to connect normally."
    },
    {
      id: "WGUI-21",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "WLC GUI — Monitor Summary",
      wlcGuiQuestion: true,
      stem: "Refer to the Cisco WLC Monitor Summary exhibit. How many Lightweight APs have successfully established a CAPWAP Control tunnel to this WLC, and what is the WLC's CAPWAP Management IP?",
      exhibit: {
        title: "Cisco WLC Web GUI — Monitor > Summary",
        wlcGui: {
          activeTab: "MONITOR",
          breadcrumb: "Monitor > Controller Summary",
          fields: [
            { label: "Controller Model", value: "Cisco 3504 WLC", type: "text" },
            { label: "Management IP Address", value: "10.10.10.5", type: "text", highlight: true },
            { label: "Software Version", value: "8.10.185.0", type: "text" },
            { label: "Active WLANs", value: "4", type: "text" },
            { label: "Access Points Joined", value: "18 / 20", type: "text", highlight: true },
            { label: "Active Clients", value: "214", type: "text" }
          ]
        }
      },
      options: [
        { key: "A", text: "18 APs joined; Management IP is 10.10.10.5." },
        { key: "B", text: "20 APs joined; Management IP is 192.0.2.1." },
        { key: "C", text: "4 APs joined; Management IP is 10.10.10.5." },
        { key: "D", text: "214 APs joined; Management IP is 8.10.185.0." }
      ],
      correct: "A",
      explanation: "The Monitor > Summary screen shows 18 of 20 APs currently joined via CAPWAP to the WLC Management IP 10.10.10.5 (with 2 APs offline/unjoined)."
    },
    {
      id: "WGUI-22",
      sectionCode: "5.0",
      section: "5.0 Security Fundamentals",
      subtopic: "WLC GUI — WPA3-Personal SAE",
      wlcGuiQuestion: true,
      stem: "Refer to the Cisco WLC GUI exhibit. An organization upgrades its personal wireless network from WPA2-PSK to WPA3-Personal to eliminate offline dictionary attacks against the 4-way handshake. Which Authentication Key Management (AKM) and management frame protection are used by WPA3-Personal?",
      exhibit: {
        title: "Cisco WLC Web GUI — WLANs > Edit 'OFFICE-WPA3' > Security > Layer 2",
        wlcGui: {
          activeTab: "WLANs",
          breadcrumb: "WLANs > Edit 'OFFICE-WPA3' > Security > Layer 2",
          subtabs: ["Layer 2", "Layer 3", "AAA Servers"],
          activeSubtab: "Layer 2",
          fields: [
            { label: "Layer 2 Security", value: "WPA3", type: "select", highlight: true },
            { label: "WPA3 Policy", value: "Enabled", type: "checkbox", checked: true },
            { label: "WPA3 Encryption", value: "AES", type: "checkbox", checked: true },
            { label: "Auth Key Mgmt: SAE", value: "Enabled", type: "checkbox", checked: true, highlight: true },
            { label: "PMF (802.11w)", value: "Required", type: "select", highlight: true }
          ]
        }
      },
      options: [
        { key: "A", text: "SAE (Simultaneous Authentication of Equals) with mandatory PMF (Protected Management Frames)." },
        { key: "B", text: "TKIP with optional WEP shared keys." },
        { key: "C", text: "Open authentication with Captive Portal Web Auth." },
        { key: "D", text: "LEAP with MD5 challenge-response." }
      ],
      correct: "A",
      explanation: "WPA3-Personal replaces the vulnerable PSK 4-way handshake with SAE (Simultaneous Authentication of Equals / Dragonfly) providing Forward Secrecy and requires PMF (802.11w) to protect management frames against deauthentication attacks."
    },
    {
      id: "WGUI-23",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "WLC GUI — Save Configuration",
      wlcGuiQuestion: true,
      stem: "Refer to the Cisco WLC GUI exhibit. An administrator clicked 'Apply' after creating two new WLANs on the WLC, but after an unexpected power outage both WLANs disappeared. Which button in the WLC Web GUI did the administrator forget to click?",
      exhibit: {
        title: "Cisco WLC Web GUI — Top Navigation Header",
        wlcGui: {
          activeTab: "WLANs",
          breadcrumb: "WLC Header Actions",
          fields: [
            { label: "WLAN Edit Action Clicked", value: "Apply (Updates Running Config in RAM)", type: "text" },
            { label: "Header Action Required", value: "Save Configuration (Writes to Flash/NVRAM)", type: "text", highlight: true },
            { label: "System Status", value: "Unsaved Changes Pending", type: "text", highlight: true }
          ]
        }
      },
      options: [
        { key: "A", text: "Save Configuration (top-right of the WLC GUI header)" },
        { key: "B", text: "Logout (automatically saves running-config)" },
        { key: "C", text: "Refresh on the Monitor Summary tab" },
        { key: "D", text: "Ping under Commands" }
      ],
      correct: "A",
      explanation: "Just like Cisco IOS CLI ('copy running-config startup-config'), clicking 'Apply' in the WLC GUI only applies changes to volatile RAM. You MUST click 'Save Configuration' in the top-right header to persist changes across reboots."
    },
    {
      id: "WGUI-24",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "WLC GUI — Client Exclusion",
      wlcGuiQuestion: true,
      stem: "Refer to the Cisco WLC GUI exhibit. A user mistypes their Wi-Fi password 3 consecutive times and is temporarily blocked from re-associating for 60 seconds. Which WLC feature caused this behavior?",
      exhibit: {
        title: "Cisco WLC Web GUI — Security > Wireless Protection Policies > Client Exclusion Policies",
        wlcGui: {
          activeTab: "SECURITY",
          breadcrumb: "Security > Wireless Protection Policies > Client Exclusion Policies",
          fields: [
            { label: "Excessive 802.11 Association Failures", value: "Enabled", type: "checkbox", checked: true },
            { label: "Excessive 802.11 Authentication Failures", value: "Enabled", type: "checkbox", checked: true, highlight: true },
            { label: "Excessive 802.1X Authentication Failures", value: "Enabled", type: "checkbox", checked: true },
            { label: "IP Theft or IP Reuse", value: "Enabled", type: "checkbox", checked: true },
            { label: "Exclusion Timeout (seconds)", value: "60", type: "text", highlight: true }
          ]
        }
      },
      options: [
        { key: "A", text: "Client Exclusion Policy (60-second temporary blacklist after repeated auth failures)" },
        { key: "B", text: "Dynamic ARP Inspection on the access switch" },
        { key: "C", text: "Band Select steering to 5 GHz" },
        { key: "D", text: "Coverage Hole Detection" }
      ],
      correct: "A",
      explanation: "WLC Client Exclusion automatically blocks a client MAC for the configured timeout (default 60 seconds) after repeated authentication, 802.1X, or web-auth failures to mitigate brute-force attacks."
    },
    {
      id: "WGUI-25",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "WLC GUI — FlexConnect & Switchport",
      wlcGuiQuestion: true,
      stem: "Refer to the Cisco WLC GUI exhibit. An administrator changes AP-BRANCH-01 from Local mode to FlexConnect mode so it can switch VLAN 30 (Corp) and VLAN 40 (Guest) locally at the branch office. How must the branch switchport connected to AP-BRANCH-01 be configured?",
      exhibit: {
        title: "Cisco WLC Web GUI — Wireless > All APs > AP-BRANCH-01 > General",
        wlcGui: {
          activeTab: "WIRELESS",
          breadcrumb: "Wireless > All APs > AP-BRANCH-01 > General",
          fields: [
            { label: "AP Name", value: "AP-BRANCH-01", type: "text" },
            { label: "AP Mode", value: "FlexConnect", type: "select", highlight: true },
            { label: "Native VLAN (AP Mgmt)", value: "VLAN 10", type: "text" },
            { label: "Locally Switched Client VLANs", value: "VLAN 30, VLAN 40", type: "text", highlight: true }
          ]
        }
      },
      options: [
        { key: "A", text: "As an 802.1Q trunk with Native VLAN 10 and allowed VLANs 10, 30, and 40." },
        { key: "B", text: "As a static access port in VLAN 10 only." },
        { key: "C", text: "As a Layer 3 routed port with 'no switchport'." },
        { key: "D", text: "As a static access port in VLAN 30 with Voice VLAN 40." }
      ],
      correct: "A",
      explanation: "While a Local-mode Lightweight AP uses an ACCESS switchport (CAPWAP tunnels all SSIDs), a FlexConnect AP switching multiple client VLANs locally requires an 802.1Q TRUNK port with the AP Management VLAN as the Native VLAN and all locally switched client VLANs allowed!"
    },

    // =========================================================================
    // PART B: 15 COMBINED 2-SECTION CURRICULUM QUESTIONS (COMB-01 to COMB-15)
    // Integrates 2 Official CCNA 200-301 Domains per Realistic Scenario Question
    // =========================================================================
    {
      id: "COMB-01",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      crossSection: "Combined: 2.0 Network Access + 4.0 IP Services",
      subtopic: "Combined (2.0 + 4.0): WLC Trunk + DHCP Option 43",
      combinedSections: true,
      stem: "A newly installed Lightweight AP in VLAN 10 (10.10.10.0/24) receives an IP address from router R1's DHCP pool, but it cannot discover the WLC located on a different subnet (10.99.10.5). Which two configurations are required across the access switch (Domain 2.0) and DHCP router R1 (Domain 4.0)? (Choose two.)",
      type: "multi",
      chooseCount: 2,
      options: [
        { key: "A", text: "Configure the switchport facing the Local-mode Lightweight AP as an access port in VLAN 10." },
        { key: "B", text: "Configure DHCP Option 43 inside R1's AP_MGMT DHCP pool pointing to WLC IP 10.99.10.5." },
        { key: "C", text: "Configure 'ip nat inside' on the Lightweight AP switchport." },
        { key: "D", text: "Disable CAPWAP UDP ports 5246 and 5247 on R1." },
        { key: "E", text: "Configure the WLC switchport as an access port in VLAN 1." }
      ],
      correct: ["A", "B"],
      explanation: "Combines Domain 2.0 (Local-mode Lightweight AP connects to an access port in AP Mgmt VLAN 10) + Domain 4.0 (DHCP Option 43 tells the AP the WLC's IP address across Layer 3 subnets when local broadcast discovery cannot reach the WLC)."
    },
    {
      id: "COMB-02",
      sectionCode: "3.0",
      section: "3.0 IP Connectivity",
      crossSection: "Combined: 2.0 Network Access + 3.0 IP Connectivity",
      subtopic: "Combined (2.0 + 3.0): Trunk Native VLAN + ROAS",
      combinedSections: true,
      stem: "Refer to the exhibit. PC-SALES in VLAN 10 (192.168.10.15/24) cannot ping its default gateway on R1 (192.168.10.1). Based on both SW1's trunk output and R1's subinterface config, what is the root cause?",
      exhibit: {
        title: "SW1 Trunk Status & R1 Subinterface Configuration",
        code: `SW1# show interfaces gi0/1 switchport
Name: Gi0/1
Administrative Mode: trunk
Trunking Native Mode VLAN: 10 (SALES)
Trunking VLANs Enabled: 10,20

R1# show running-config interface gi0/0.10
interface GigabitEthernet0/0.10
 encapsulation dot1Q 10
 ip address 192.168.10.1 255.255.255.0`
      },
      options: [
        { key: "A", text: "SW1 sends VLAN 10 untagged (Native VLAN 10), while R1 Gi0/0.10 expects 802.1Q-tagged VLAN 10 frames (missing 'native' keyword or mismatched native VLAN)." },
        { key: "B", text: "R1 Gi0/0.10 has an invalid subnet mask for 192.168.10.15." },
        { key: "C", text: "SW1 Gi0/1 must be configured as an access port instead of a trunk." },
        { key: "D", text: "VLAN 20 must be deleted before VLAN 10 can route." }
      ],
      correct: "A",
      explanation: "Combines Domain 2.0 (802.1Q Native VLAN frames are sent UNTAGGED) + Domain 3.0 (Router-on-a-Stick subinterface 'encapsulation dot1Q 10' without 'native' expects TAGGED frames). Either change SW1's native VLAN to 99 or add 'native' on R1."
    },
    {
      id: "COMB-03",
      sectionCode: "3.0",
      section: "3.0 IP Connectivity",
      crossSection: "Combined: 3.0 IP Connectivity + 5.0 Security Fundamentals",
      subtopic: "Combined (3.0 + 5.0): Extended ACL Breaking OSPF",
      combinedSections: true,
      stem: "Refer to the exhibit. Immediately after an engineer applied Extended ACL 120 inbound on R1 Gi0/0 (connected to OSPF neighbor R2), the OSPF adjacency between R1 and R2 dropped to DOWN. Why did OSPF fail?",
      exhibit: {
        title: "R1 Extended ACL 120 Applied on OSPF Link Gi0/0",
        code: `access-list 120 permit tcp any any eq 22
access-list 120 permit tcp any any eq 443
access-list 120 permit icmp any any
interface GigabitEthernet0/0
 ip address 10.0.12.1 255.255.255.252
 ip ospf 1 area 0
 ip access-group 120 in`
      },
      options: [
        { key: "A", text: "The implicit 'deny ip any any' at the end of ACL 120 drops OSPF protocol 89 Hello packets (224.0.0.5)." },
        { key: "B", text: "OSPF requires TCP port 179 to be explicitly permitted in ACL 120." },
        { key: "C", text: "Extended ACLs cannot be applied inbound on GigabitEthernet interfaces." },
        { key: "D", text: "Permitting ICMP conflicts with OSPF Dead timers." }
      ],
      correct: "A",
      explanation: "Combines Domain 5.0 (Every ACL ends with an implicit 'deny ip any any') + Domain 3.0 (OSPF uses IP Protocol 89 and multicast 224.0.0.5/224.0.0.6). Adding 'permit ospf any any' restores the adjacency."
    },
    {
      id: "COMB-04",
      sectionCode: "4.0",
      section: "4.0 IP Services",
      crossSection: "Combined: 3.0 IP Connectivity + 4.0 IP Services",
      subtopic: "Combined (3.0 + 4.0): Static Routing + NAT Overload",
      combinedSections: true,
      stem: "Internal LAN hosts (192.168.50.0/24) behind Branch Router R2 cannot reach the Internet through Edge Router R1 (192.168.50.1). R1 has PAT overload properly configured for ACL 1 (permitting 192.168.50.0/24) and has a default route to the ISP. What is missing on R2?",
      options: [
        { key: "A", text: "A default static route ('ip route 0.0.0.0 0.0.0.0 192.168.50.1') pointing internal traffic toward Edge Router R1." },
        { key: "B", text: "A second PAT overload pool on R2 pointing to 127.0.0.1." },
        { key: "C", text: "Enabling DHCP Snooping on R2's WAN link." },
        { key: "D", text: "Changing ACL 1 on R1 to deny 192.168.50.0/24." }
      ],
      correct: "A",
      explanation: "Combines Domain 4.0 (PAT Overload on the Internet edge router R1) + Domain 3.0 (Internal router R2 must have a default route to R1 so Internet-bound packets actually reach the NAT router)."
    },
    {
      id: "COMB-05",
      sectionCode: "5.0",
      section: "5.0 Security Fundamentals",
      crossSection: "Combined: 4.0 IP Services + 5.0 Security Fundamentals",
      subtopic: "Combined (4.0 + 5.0): DHCP Relay + DHCP Snooping",
      combinedSections: true,
      stem: "After an administrator enables DHCP Snooping globally and on VLAN 10 on Access Switch SW1, VLAN 10 clients can no longer receive IP leases from a central DHCP server reached via Router R1 ('ip helper-address 10.99.0.20'). What must be configured on SW1?",
      options: [
        { key: "A", text: "Configure 'ip dhcp snooping trust' on SW1's uplink interface connected to Router R1." },
        { key: "B", text: "Remove 'ip helper-address 10.99.0.20' from R1." },
        { key: "C", text: "Configure 'ip dhcp snooping trust' on all user access ports." },
        { key: "D", text: "Enable Port Security violation shutdown on the uplink to R1." }
      ],
      correct: "A",
      explanation: "Combines Domain 4.0 (DHCP Relay via 'ip helper-address' on R1) + Domain 5.0 (DHCP Snooping defaults ALL switchports to UNTRUSTED, dropping DHCP Offers returning from R1 until the uplink to R1 is marked 'ip dhcp snooping trust')."
    },
    {
      id: "COMB-06",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      crossSection: "Combined: 1.0 Network Fundamentals + 2.0 Network Access",
      subtopic: "Combined (1.0 + 2.0): VLSM Sizing + Wireless VLAN",
      combinedSections: true,
      stem: "A branch office is deploying a Guest Wi-Fi WLAN (VLAN 40) that must support up to 55 concurrent wireless guests using a single subnet carved from 172.16.40.0/24, and requires a PoE+ switch to power three 25W Wi-Fi 6 Access Points. Which subnet mask and PoE standard meet both requirements?",
      options: [
        { key: "A", text: "/26 (255.255.255.192 — 62 usable hosts) and IEEE 802.3at (PoE+, up to 30W per port)." },
        { key: "B", text: "/27 (255.255.255.224 — 30 usable hosts) and IEEE 802.3af (PoE, up to 15.4W per port)." },
        { key: "C", text: "/28 (255.255.255.240 — 14 usable hosts) and IEEE 802.3at (PoE+)." },
        { key: "D", text: "/26 (255.255.255.192) and IEEE 802.3af (PoE, up to 15.4W per port)." }
      ],
      correct: "A",
      explanation: "Combines Domain 1.0 (VLSM: 55 hosts needs 2^6 - 2 = 62 usable hosts → /26; AND PoE+: 25W APs exceed 802.3af's 15.4W limit, requiring 802.3at PoE+ at 30W) + Domain 2.0 (Wireless Guest VLAN planning)."
    },
    {
      id: "COMB-07",
      sectionCode: "6.0",
      section: "6.0 Automation & Programmability",
      crossSection: "Combined: 3.0 IP Connectivity + 6.0 Automation",
      subtopic: "Combined (3.0 + 6.0): SD-Access Underlay/Overlay",
      combinedSections: true,
      stem: "In a Cisco Catalyst Center (DNA Center) SD-Access campus fabric, which routing protocol commonly provides IP reachability in the physical Underlay, and which protocols form the Control and Data planes of the virtual Overlay?",
      options: [
        { key: "A", text: "Underlay: IS-IS (or OSPF); Overlay: LISP (Control Plane) and VXLAN (Data Plane)." },
        { key: "B", text: "Underlay: RIPv2; Overlay: STP (Control Plane) and DTP (Data Plane)." },
        { key: "C", text: "Underlay: VXLAN; Overlay: OSPF (Control Plane) and ARP (Data Plane)." },
        { key: "D", text: "Underlay: CDP; Overlay: HSRP (Control Plane) and LLDP (Data Plane)." }
      ],
      correct: "A",
      explanation: "Combines Domain 3.0 (Dynamic IGP routing — IS-IS/OSPF for Underlay reachability) + Domain 6.0 (Cisco SD-Access Overlay architecture using LISP for Control Plane, VXLAN for Data Plane, and Cisco TrustSec SGTs for Policy)."
    },
    {
      id: "COMB-08",
      sectionCode: "6.0",
      section: "6.0 Automation & Programmability",
      crossSection: "Combined: 5.0 Security + 6.0 Automation",
      subtopic: "Combined (5.0 + 6.0): SSHv2 + Ansible Automation",
      combinedSections: true,
      stem: "An engineer is onboarding 40 Catalyst switches for agentless Ansible YAML playbook automation (Domain 6.0) while meeting strict SSHv2 hardening standards (Domain 5.0). Which two configurations are mandatory on every switch? (Choose two.)",
      type: "multi",
      chooseCount: 2,
      options: [
        { key: "A", text: "Configure RSA crypto keys, 'ip ssh version 2', local privilege-15 user, and 'transport input ssh' on VTY lines." },
        { key: "B", text: "Ensure the Ansible control node has SSH (TCP 22) reachability to each switch's management IP (no agent needed on switches)." },
        { key: "C", text: "Install a Ruby Puppet agent daemon inside Cisco IOS flash memory." },
        { key: "D", text: "Enable Telnet ('transport input telnet') because Ansible cannot use SSH." },
        { key: "E", text: "Disable 'ip domain-name' so RSA keys use the switch MAC address." }
      ],
      correct: ["A", "B"],
      explanation: "Combines Domain 5.0 (SSHv2 requires domain-name, RSA keys, local user, 'ip ssh version 2', and VTY 'transport input ssh') + Domain 6.0 (Ansible is agentless and pushes YAML playbooks over standard SSH TCP 22)."
    },
    {
      id: "COMB-09",
      sectionCode: "3.0",
      section: "3.0 IP Connectivity",
      crossSection: "Combined: 2.0 Network Access + 3.0 IP Connectivity",
      subtopic: "Combined (2.0 + 3.0): L3 SVI + STP Root Alignment",
      combinedSections: true,
      stem: "In a campus with two Distribution Layer 3 switches (DSW1 and DSW2) running HSRPv2 and Rapid PVST+ for VLAN 10, why should DSW1 be configured as BOTH the HSRP Active Router (Domain 3.0) and the STP Root Bridge (Domain 2.0) for VLAN 10?",
      options: [
        { key: "A", text: "So Layer 2 STP forwarding paths lead directly to the Active Layer 3 gateway, preventing suboptimal traffic hair-pinning across the distribution link." },
        { key: "B", text: "Because HSRPv2 refuses to elect an Active router unless STP Priority is 32768." },
        { key: "C", text: "Because Rapid PVST+ blocks HSRP multicast 224.0.0.102 on non-root switches." },
        { key: "D", text: "Because SVI interfaces automatically shut down on non-root switches." }
      ],
      correct: "A",
      explanation: "Combines Domain 2.0 (STP Root Bridge determines Layer 2 forwarding paths) + Domain 3.0 (HSRP Active Router serves as Layer 3 default gateway). Aligning them on the same distribution switch ensures optimal, direct traffic flow."
    },
    {
      id: "COMB-10",
      sectionCode: "5.0",
      section: "5.0 Security Fundamentals",
      crossSection: "Combined: 4.0 IP Services + 5.0 Security Fundamentals",
      subtopic: "Combined (4.0 + 5.0): NTP + Syslog + SNMPv3",
      combinedSections: true,
      stem: "A security operations center (SOC) requires tamper-resistant monitoring with encrypted telemetry, accurate incident timestamps, and alerts for Warning conditions and worse. Which combination of IP Services (Domain 4.0) and Security (Domain 5.0) satisfies all three requirements?",
      options: [
        { key: "A", text: "SNMPv3 authPriv (SHA + AES), authenticated NTP synchronization, and 'logging trap warnings' (levels 0–4)." },
        { key: "B", text: "SNMPv2c with public community string, local manual clock, and 'logging trap debugging' (level 7)." },
        { key: "C", text: "SNMPv3 noAuthNoPriv, CDP timers, and 'logging trap informational' (level 6)." },
        { key: "D", text: "Telnet VTY logging, RIPv2 authentication, and 'logging trap notifications' (level 5)." }
      ],
      correct: "A",
      explanation: "Combines Domain 4.0 (NTP clock sync + Syslog severity levels 0–4 via 'warnings' + SNMP monitoring) + Domain 5.0 (SNMPv3 authPriv encrypts & authenticates SNMP traffic with SHA + AES)."
    },
    {
      id: "COMB-11",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      crossSection: "Combined: 2.0 Network Access + 5.0 Security Fundamentals",
      subtopic: "Combined (2.0 + 5.0): PortFast + BPDU Guard + Port Security",
      combinedSections: true,
      stem: "An access switchport Fa0/1 connects to a finance workstation in VLAN 10. The company wants the port to skip the 30-second STP delay, shut down immediately if an unauthorized switch is plugged in, and restrict the port to 1 sticky MAC address (violation restrict). Which command set combines both Domain 2.0 and Domain 5.0 requirements?",
      options: [
        { key: "A", text: "switchport mode access, switchport access vlan 10, spanning-tree portfast, spanning-tree bpduguard enable, switchport port-security (max 1, sticky, violation restrict)." },
        { key: "B", text: "switchport mode trunk, spanning-tree root primary, ip dhcp snooping trust." },
        { key: "C", text: "channel-group 1 mode active, spanning-tree portfast, ip arp inspection trust." },
        { key: "D", text: "switchport mode dynamic auto, switchport port-security, no cdp enable." }
      ],
      correct: "A",
      explanation: "Combines Domain 2.0 (Static access mode + VLAN 10 + STP PortFast + BPDU Guard) + Domain 5.0 (Port Security requires static access mode, max 1 sticky MAC, violation restrict)."
    },
    {
      id: "COMB-12",
      sectionCode: "3.0",
      section: "3.0 IP Connectivity",
      crossSection: "Combined: 1.0 Network Fundamentals + 3.0 IP Connectivity",
      subtopic: "Combined (1.0 + 3.0): Longest Prefix Match + AD",
      combinedSections: true,
      stem: "Refer to the exhibit. Router R1 receives a packet destined for IPv4 address 10.20.30.55. Which route will R1 use to forward the packet?",
      exhibit: {
        title: "R1# show ip route",
        code: `O    10.20.30.0/24 [110/20] via 172.16.1.2, GigabitEthernet0/0
D    10.20.30.0/26 [90/28160] via 172.16.2.2, GigabitEthernet0/1
S    10.20.30.32/27 [1/0] via 172.16.3.2, GigabitEthernet0/2
R    10.20.30.48/28 [120/2] via 172.16.4.2, GigabitEthernet0/3`
      },
      options: [
        { key: "A", text: "RIP route 10.20.30.48/28 via 172.16.4.2 (longest matching prefix /28 covers 10.20.30.48–63)." },
        { key: "B", text: "Static route 10.20.30.32/27 via 172.16.3.2 because Static has the lowest AD (1)." },
        { key: "C", text: "EIGRP route 10.20.30.0/26 via 172.16.2.2 because EIGRP AD (90) beats OSPF and RIP." },
        { key: "D", text: "OSPF route 10.20.30.0/24 via 172.16.1.2 because it has the lowest metric (20)." }
      ],
      correct: "A",
      explanation: "Combines Domain 1.0 (Subnet math: 10.20.30.55 falls inside 10.20.30.48/28 [.48–.63], .32/27 [.32–.63], .0/26 [.0–.63], and .0/24) + Domain 3.0 (Longest Prefix Match ALWAYS beats Administrative Distance — /28 wins even though RIP has AD 120!)."
    },
    {
      id: "COMB-13",
      sectionCode: "4.0",
      section: "4.0 IP Services",
      crossSection: "Combined: 3.0 IP Connectivity + 4.0 IP Services",
      subtopic: "Combined (3.0 + 4.0): IPv6 Routing + HSRP / SLAAC",
      combinedSections: true,
      stem: "An enterprise migrates VLAN 10 to dual-stack IPv4/IPv6 with two redundant gateway routers (R1 and R2). Hosts receive global IPv6 addresses automatically via SLAAC from R1/R2, and need resilient IPv4 gateway failover. Which two actions are required? (Choose two.)",
      type: "multi",
      chooseCount: 2,
      options: [
        { key: "A", text: "Enable 'ipv6 unicast-routing' on both R1 and R2 so they send IPv6 Router Advertisements (RAs) for SLAAC." },
        { key: "B", text: "Configure HSRPv2 ('standby version 2') with a shared Virtual IP and preemption on R1 and R2." },
        { key: "C", text: "Configure NAT Overload for IPv6 Global Unicast addresses." },
        { key: "D", text: "Disable Link-Local (FE80::/10) addresses on R1 and R2." },
        { key: "E", text: "Configure 'ip helper-address' for SLAAC Router Advertisements." }
      ],
      correct: ["A", "B"],
      explanation: "Combines Domain 3.0 (IPv6 routing & HSRPv2 gateway redundancy) + Domain 4.0 (SLAAC auto-configuration requires Router Advertisements, which Cisco routers only transmit once 'ipv6 unicast-routing' is enabled)."
    },
    {
      id: "COMB-14",
      sectionCode: "5.0",
      section: "5.0 Security Fundamentals",
      crossSection: "Combined: 2.0 Network Access + 5.0 Security Fundamentals",
      subtopic: "Combined (2.0 + 5.0): WLC Security + TACACS+ vs RADIUS",
      combinedSections: true,
      stem: "An organization wants Cisco ISE to authenticate wireless employees joining the WPA2-Enterprise SSID on a Cisco WLC (Domain 2.0) AND also authorize every CLI command typed by network admins SSHing into Catalyst switches (Domain 5.0). Which AAA protocol should be used for each?",
      options: [
        { key: "A", text: "RADIUS (UDP 1812) for WLC 802.1X wireless users, and TACACS+ (TCP 49) for switch CLI admin command authorization." },
        { key: "B", text: "TACACS+ (TCP 49) for WLC 802.1X wireless users, and RADIUS (UDP 1812) for per-command CLI authorization." },
        { key: "C", text: "RADIUS (TCP 1812) for both, because TACACS+ cannot run over SSH." },
        { key: "D", text: "SNMPv3 for wireless 802.1X users, and Syslog for CLI authorization." }
      ],
      correct: "A",
      explanation: "Combines Domain 2.0 (802.1X wireless authentication on WLC strictly uses RADIUS on UDP 1812) + Domain 5.0 (TACACS+ on TCP 49 encrypts the entire payload and supports granular per-command CLI authorization for network administrators)."
    },
    {
      id: "COMB-15",
      sectionCode: "6.0",
      section: "6.0 Automation & Programmability",
      crossSection: "Combined: 1.0 Network Fundamentals + 6.0 Automation",
      subtopic: "Combined (1.0 + 6.0): RESTCONF JSON Interface Payload",
      combinedSections: true,
      stem: "Refer to the RESTCONF API request exhibit sent to a Cisco IOS-XE router. Which HTTP method and JSON configuration are being applied to GigabitEthernet 0/1?",
      exhibit: {
        title: "RESTCONF HTTPS Request (Content-Type: application/yang-data+json)",
        code: `PUT https://10.200.1.1/restconf/data/ietf-interfaces:interfaces/interface=GigabitEthernet0%2F1
{
  "ietf-interfaces:interface": {
    "name": "GigabitEthernet0/1",
    "enabled": true,
    "ietf-ip:ipv4": {
      "address": [
        { "ip": "192.168.50.1", "netmask": "255.255.255.192" }
      ]
    }
  }
}`
      },
      options: [
        { key: "A", text: "Creates/replaces GigabitEthernet0/1 configuration with IP 192.168.50.1/26 and brings the interface administratively UP ('no shutdown')." },
        { key: "B", text: "Deletes GigabitEthernet0/1 and shuts down the port." },
        { key: "C", text: "Reads the current interface status without modifying any settings (GET)." },
        { key: "D", text: "Configures a /24 subnet mask (255.255.255.0) and disables IPv4." }
      ],
      correct: "A",
      explanation: "Combines Domain 6.0 (RESTCONF PUT replaces/updates a resource using JSON with 'enabled': true) + Domain 1.0 (Subnet mask 255.255.255.192 equals /26, assigning 192.168.50.1/26 and bringing Gi0/1 up)."
    }
  ];

  // Append cleanly without duplicating IDs
  const existingIds = new Set(window.CCNA_QUESTION_POOL.map((q) => q.id));
  WIRELESS_GUI_AND_COMBINED.forEach((q) => {
    if (!existingIds.has(q.id)) {
      window.CCNA_QUESTION_POOL.push(q);
      existingIds.add(q.id);
    }
  });
})();
