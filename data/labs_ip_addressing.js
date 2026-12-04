// CCNA 200-301 IPv4 & IPv6 IP Addressing Hands-On Packet Tracer Labs (LAB-46 through LAB-50)
// Appended directly to window.CCNA_LAB_POOL (bringing Virtual Labs pool to 50 multi-device labs!)

(function () {
  window.CCNA_LAB_POOL = window.CCNA_LAB_POOL || [];

  const IP_ADDRESSING_LABS = [
    {
      id: "LAB-46",
      passerTag: "IP Addressing Lab 01 • IPv4 VLSM First/Last Usable (2 Devices)",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      title: "IPv4 VLSM Subnetting & First/Last Usable Interface Addressing",
      devices: ["R1", "R2"],
      scenario: "Apply VLSM to 192.168.10.0/24 across R1 and R2: On R1, configure Gi0/0 with the FIRST usable IP of LAN A (192.168.10.0/26) and bring it up, and configure WAN Gi0/1 with the FIRST usable IP of 192.168.10.128/30 (up). On R2, configure WAN Gi0/1 with the LAST usable IP of 192.168.10.128/30 (up), and configure LAN B Gi0/0 with the LAST usable IP of 192.168.10.64/27 (up). Verify with 'show ip interface brief' and save both routers.",
      nodes: [
        { id: "N1", type: "pc", label: "LAN-A", sub: "192.168.10.0/26", x: 35, y: 172, status: "green" },
        { id: "N2", type: "router", label: "R1", sub: "First Usable", x: 145, y: 55, status: "blue", configurable: true, selected: true },
        { id: "N3", type: "router", label: "R2", sub: "Last Usable", x: 325, y: 55, status: "blue", configurable: true },
        { id: "N4", type: "pc", label: "LAN-B", sub: "192.168.10.64/27", x: 375, y: 172, status: "green" }
      ],
      links: [
        { x1: 165, y1: 108, x2: 90, y2: 185, label: "Gi0/0 (.1/26)", status: "green" },
        { x1: 215, y1: 84, x2: 335, y2: 84, label: "192.168.10.128/30", status: "blue" },
        { x1: 365, y1: 108, x2: 395, y2: 185, label: "Gi0/0 (.94/27)", status: "green" }
      ],
      objectives: [
        { id: "o1", device: "R1", text: "[R1] Assign first usable of /26 (192.168.10.1 255.255.255.192) on Gi0/0", pattern: /ip\s+address\s+192\.168\.10\.1\s+255\.255\.255\.192/i },
        { id: "o2", device: "R1", text: "[R1] Assign first usable of /30 (192.168.10.129 255.255.255.252) on Gi0/1", pattern: /ip\s+address\s+192\.168\.10\.129\s+255\.255\.255\.252/i },
        { id: "o3", device: "R1", text: "[R1] Bring interfaces up ('no shutdown')", pattern: /no\s+shutdown/i },
        { id: "o4", device: "R2", text: "[R2] Assign last usable of /30 (192.168.10.130 255.255.255.252) on Gi0/1", pattern: /ip\s+address\s+192\.168\.10\.130\s+255\.255\.255\.252/i },
        { id: "o5", device: "R2", text: "[R2] Assign last usable of /27 (192.168.10.94 255.255.255.224) on Gi0/0", pattern: /ip\s+address\s+192\.168\.10\.94\s+255\.255\.255\.224/i },
        { id: "o6", device: "R2", text: "[R2] Bring interfaces up ('no shutdown')", pattern: /no\s+shutdown/i }
      ],
      solutions: {
        R1: [
          "interface gigabitethernet 0/0",
          "ip address 192.168.10.1 255.255.255.192",
          "no shutdown",
          "interface gigabitethernet 0/1",
          "ip address 192.168.10.129 255.255.255.252",
          "no shutdown"
        ],
        R2: [
          "interface gigabitethernet 0/1",
          "ip address 192.168.10.130 255.255.255.252",
          "no shutdown",
          "interface gigabitethernet 0/0",
          "ip address 192.168.10.94 255.255.255.224",
          "no shutdown"
        ]
      },
      verifyOutput: "R1 Gi0/0: 192.168.10.1/26 Up | Gi0/1: 192.168.10.129/30 Up\nR2 Gi0/1: 192.168.10.130/30 Up | Gi0/0: 192.168.10.94/27 Up"
    },
    {
      id: "LAB-47",
      passerTag: "IP Addressing Lab 02 • IPv6 /122, /124, /127 & /128 (2 Devices)",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      title: "IPv6 /120–/128 First & Last Usable Addressing, Link-Local & Loopback",
      devices: ["R1", "R2"],
      scenario: "Enable 'ipv6 unicast-routing' on both R1 and R2 and configure exact IPv6 CIDR first/last usable addresses: On R1, configure Gi0/0 with the FIRST usable of 2001:db8:10::/124 (offset +f) plus link-local fe80::1 (up), configure WAN Gi0/1 with the FIRST usable of 2001:db8:ff::/127 (RFC 6164 P2P, offset +1, up), and assign Loopback0 host address 2001:db8:1::1/128. On R2, configure WAN Gi0/1 with the LAST usable of 2001:db8:ff::/127 (up), and configure LAN Gi0/0 with the LAST usable of 2001:db8:20::/122 (offset +3f) plus link-local fe80::2 (up). Verify with 'show ipv6 interface brief' and save both routers.",
      nodes: [
        { id: "N1", type: "pc", label: "LAN-124", sub: "2001:db8:10::/124", x: 35, y: 172, status: "green" },
        { id: "N2", type: "router", label: "R1", sub: "Lo0 ::1/128", x: 145, y: 55, status: "blue", configurable: true, selected: true },
        { id: "N3", type: "router", label: "R2", sub: "LAN /122 (+3f)", x: 325, y: 55, status: "blue", configurable: true },
        { id: "N4", type: "pc", label: "LAN-122", sub: "2001:db8:20::/122", x: 375, y: 172, status: "green" }
      ],
      links: [
        { x1: 165, y1: 108, x2: 90, y2: 185, label: "Gi0/0 (::1/124)", status: "green" },
        { x1: 215, y1: 84, x2: 335, y2: 84, label: "2001:db8:ff::/127", status: "blue" },
        { x1: 365, y1: 108, x2: 395, y2: 185, label: "Gi0/0 (::3f/122)", status: "green" }
      ],
      objectives: [
        { id: "o1", device: "R1", text: "[R1] Enable IPv6 routing ('ipv6 unicast-routing')", pattern: /^ipv6\s+unicast-routing$/i },
        { id: "o2", device: "R1", text: "[R1] Configure Gi0/0 first usable 2001:db8:10::1/124", pattern: /ipv6\s+address\s+2001:db8:10::1\/124/i },
        { id: "o3", device: "R1", text: "[R1] Configure Gi0/0 link-local fe80::1", pattern: /ipv6\s+address\s+fe80::1\s+link-local/i },
        { id: "o4", device: "R1", text: "[R1] Configure Gi0/1 RFC 6164 first usable 2001:db8:ff::0/127", pattern: /ipv6\s+address\s+2001:db8:ff::0?\/127/i },
        { id: "o5", device: "R1", text: "[R1] Configure Loopback0 host address 2001:db8:1::1/128", pattern: /ipv6\s+address\s+2001:db8:1::1\/128/i },
        { id: "o6", device: "R2", text: "[R2] Enable IPv6 routing ('ipv6 unicast-routing')", pattern: /^ipv6\s+unicast-routing$/i },
        { id: "o7", device: "R2", text: "[R2] Configure Gi0/1 RFC 6164 last usable 2001:db8:ff::1/127", pattern: /ipv6\s+address\s+2001:db8:ff::1\/127/i },
        { id: "o8", device: "R2", text: "[R2] Configure Gi0/0 last usable 2001:db8:20::3f/122", pattern: /ipv6\s+address\s+2001:db8:20::3f\/122/i },
        { id: "o9", device: "R2", text: "[R2] Configure Gi0/0 link-local fe80::2", pattern: /ipv6\s+address\s+fe80::2\s+link-local/i }
      ],
      solutions: {
        R1: [
          "ipv6 unicast-routing",
          "interface gigabitethernet 0/0",
          "ipv6 address 2001:db8:10::1/124",
          "ipv6 address fe80::1 link-local",
          "no shutdown",
          "interface gigabitethernet 0/1",
          "ipv6 address 2001:db8:ff::0/127",
          "no shutdown",
          "interface loopback 0",
          "ipv6 address 2001:db8:1::1/128"
        ],
        R2: [
          "ipv6 unicast-routing",
          "interface gigabitethernet 0/1",
          "ipv6 address 2001:db8:ff::1/127",
          "no shutdown",
          "interface gigabitethernet 0/0",
          "ipv6 address 2001:db8:20::3f/122",
          "ipv6 address fe80::2 link-local",
          "no shutdown"
        ]
      },
      verifyOutput: "R1: Gi0/0 2001:db8:10::1/124 | Gi0/1 2001:db8:ff::0/127 | Lo0 2001:db8:1::1/128\nR2: Gi0/1 2001:db8:ff::1/127 | Gi0/0 2001:db8:20::3f/122 (No Broadcast — ::3f Valid!)"
    },
    {
      id: "LAB-48",
      passerTag: "IP Addressing Lab 03 • Dual-Stack IPv4/IPv6 + Switch SVI (3 Devices)",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      title: "Dual-Stack IPv4 + IPv6 Campus Gateway & L2 Switch SVI Addressing",
      devices: ["R1", "SW1", "R2"],
      scenario: "Deploy dual-stack IPv4 + IPv6 addressing across R1, SW1, and R2: On R1, enable 'ipv6 unicast-routing', configure LAN Gi0/0 with IPv4 10.10.10.1/25 (first usable) + IPv6 2001:db8:10::1/64 + fe80::1 link-local (up), and WAN Gi0/1 with IPv4 172.16.0.1/30 + IPv6 2001:db8:12::1/126 (first usable of /126, up). On SW1, configure Management SVI Vlan 10 with the LAST usable IPv4 of 10.10.10.0/25 (10.10.10.126/25, up) and set 'ip default-gateway 10.10.10.1'. On R2, enable 'ipv6 unicast-routing' and configure WAN Gi0/1 with IPv4 172.16.0.2/30 + IPv6 2001:db8:12::3/126 (LAST usable of /126, up).",
      nodes: [
        { id: "N1", type: "switch", label: "SW1", sub: "SVI .126/25", x: 55, y: 172, status: "green", configurable: true },
        { id: "N2", type: "router", label: "R1", sub: "Dual-Stack GW", x: 145, y: 55, status: "blue", configurable: true, selected: true },
        { id: "N3", type: "router", label: "R2", sub: "Dual-Stack WAN", x: 335, y: 55, status: "blue", configurable: true },
        { id: "N4", type: "server", label: "CORP-NET", sub: "Dual-Stack Core", x: 375, y: 172, status: "green" }
      ],
      links: [
        { x1: 165, y1: 108, x2: 95, y2: 185, label: "10.10.10.0/25 + ::/64", status: "green" },
        { x1: 215, y1: 84, x2: 345, y2: 84, label: ".1-.2/30 & ::1-::3/126", status: "blue" },
        { x1: 365, y1: 108, x2: 395, y2: 185, label: "Core Uplink", status: "green" }
      ],
      objectives: [
        { id: "o1", device: "R1", text: "[R1] Enable 'ipv6 unicast-routing'", pattern: /^ipv6\s+unicast-routing$/i },
        { id: "o2", device: "R1", text: "[R1] Configure Gi0/0 IPv4 10.10.10.1 255.255.255.128", pattern: /ip\s+address\s+10\.10\.10\.1\s+255\.255\.255\.128/i },
        { id: "o3", device: "R1", text: "[R1] Configure Gi0/0 IPv6 2001:db8:10::1/64 and fe80::1 link-local", pattern: /ipv6\s+address\s+2001:db8:10::1\/64/i },
        { id: "o4", device: "R1", text: "[R1] Configure Gi0/1 IPv4 172.16.0.1/30 and IPv6 2001:db8:12::1/126", pattern: /ipv6\s+address\s+2001:db8:12::1\/126/i },
        { id: "o5", device: "SW1", text: "[SW1] Configure Interface Vlan 10 IP 10.10.10.126 255.255.255.128", pattern: /ip\s+address\s+10\.10\.10\.126\s+255\.255\.255\.128/i },
        { id: "o6", device: "SW1", text: "[SW1] Configure 'ip default-gateway 10.10.10.1'", pattern: /ip\s+default-gateway\s+10\.10\.10\.1/i },
        { id: "o7", device: "R2", text: "[R2] Enable 'ipv6 unicast-routing'", pattern: /^ipv6\s+unicast-routing$/i },
        { id: "o8", device: "R2", text: "[R2] Configure Gi0/1 IPv4 172.16.0.2 255.255.255.252", pattern: /ip\s+address\s+172\.16\.0\.2\s+255\.255\.255\.252/i },
        { id: "o9", device: "R2", text: "[R2] Configure Gi0/1 IPv6 last usable 2001:db8:12::3/126", pattern: /ipv6\s+address\s+2001:db8:12::3\/126/i }
      ],
      solutions: {
        R1: [
          "ipv6 unicast-routing",
          "interface gigabitethernet 0/0",
          "ip address 10.10.10.1 255.255.255.128",
          "ipv6 address 2001:db8:10::1/64",
          "ipv6 address fe80::1 link-local",
          "no shutdown",
          "interface gigabitethernet 0/1",
          "ip address 172.16.0.1 255.255.255.252",
          "ipv6 address 2001:db8:12::1/126",
          "no shutdown"
        ],
        SW1: [
          "interface vlan 10",
          "ip address 10.10.10.126 255.255.255.128",
          "no shutdown",
          "exit",
          "ip default-gateway 10.10.10.1"
        ],
        R2: [
          "ipv6 unicast-routing",
          "interface gigabitethernet 0/1",
          "ip address 172.16.0.2 255.255.255.252",
          "ipv6 address 2001:db8:12::3/126",
          "no shutdown"
        ]
      },
      verifyOutput: "Dual-Stack Verified: R1 & R2 IPv4/IPv6 WAN Up (172.16.0.1-.2/30 & 2001:db8:12::1-::3/126)\nSW1 Vlan 10 Management SVI 10.10.10.126/25 -> GW 10.10.10.1 Up"
    },
    {
      id: "LAB-49",
      passerTag: "IP Addressing Lab 04 • IPv6 /121, /125, /127 & /128 Chain (3 Devices)",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      title: "3-Router IPv6 /121, /125, /127 & /128 Multi-Prefix Addressing & Routing",
      devices: ["R1", "R2", "R3"],
      scenario: "Configure a 3-router IPv6 chain using the /120–/128 hex-offset cheat sheet (enable 'ipv6 unicast-routing' on all 3 routers): On R1, assign Gi0/0 the LAST usable of 2001:db8:a::/121 (offset +7f) and Gi0/1 the FIRST usable of 2001:db8:12::/125 (offset +7), both up. On R2, assign Gi0/0 the LAST usable of 2001:db8:12::/125 and Gi0/1 the FIRST usable of 2001:db8:23::/127 (offset +1), both up. On R3, assign Gi0/0 the LAST usable of 2001:db8:23::/127 (up), assign Loopback0 2001:db8:3::3/128, and configure default route 'ipv6 route ::/0 2001:db8:23::0'.",
      nodes: [
        { id: "N1", type: "router", label: "R1", sub: "/121 (+7f) & /125", x: 55, y: 65, status: "blue", configurable: true, selected: true },
        { id: "N2", type: "router", label: "R2", sub: "/125 (+7) & /127", x: 205, y: 65, status: "blue", configurable: true },
        { id: "N3", type: "router", label: "R3", sub: "/127 & Lo0 /128", x: 355, y: 65, status: "green", configurable: true }
      ],
      links: [
        { x1: 115, y1: 88, x2: 225, y2: 88, label: "2001:db8:12::/125", status: "blue" },
        { x1: 265, y1: 88, x2: 375, y2: 88, label: "2001:db8:23::/127", status: "green" }
      ],
      objectives: [
        { id: "o1", device: "R1", text: "[R1] Enable 'ipv6 unicast-routing'", pattern: /^ipv6\s+unicast-routing$/i },
        { id: "o2", device: "R1", text: "[R1] Assign Gi0/0 last usable 2001:db8:a::7f/121", pattern: /ipv6\s+address\s+2001:db8:a::7f\/121/i },
        { id: "o3", device: "R1", text: "[R1] Assign Gi0/1 first usable 2001:db8:12::1/125", pattern: /ipv6\s+address\s+2001:db8:12::1\/125/i },
        { id: "o4", device: "R2", text: "[R2] Enable 'ipv6 unicast-routing'", pattern: /^ipv6\s+unicast-routing$/i },
        { id: "o5", device: "R2", text: "[R2] Assign Gi0/0 last usable 2001:db8:12::7/125", pattern: /ipv6\s+address\s+2001:db8:12::7\/125/i },
        { id: "o6", device: "R2", text: "[R2] Assign Gi0/1 first usable 2001:db8:23::0/127", pattern: /ipv6\s+address\s+2001:db8:23::0?\/127/i },
        { id: "o7", device: "R3", text: "[R3] Enable 'ipv6 unicast-routing'", pattern: /^ipv6\s+unicast-routing$/i },
        { id: "o8", device: "R3", text: "[R3] Assign Gi0/0 last usable 2001:db8:23::1/127", pattern: /ipv6\s+address\s+2001:db8:23::1\/127/i },
        { id: "o9", device: "R3", text: "[R3] Assign Loopback0 2001:db8:3::3/128", pattern: /ipv6\s+address\s+2001:db8:3::3\/128/i },
        { id: "o10", device: "R3", text: "[R3] Add default IPv6 route via 2001:db8:23::0", pattern: /ipv6\s+route\s+::\/0\s+2001:db8:23::0?/i }
      ],
      solutions: {
        R1: [
          "ipv6 unicast-routing",
          "interface gigabitethernet 0/0",
          "ipv6 address 2001:db8:a::7f/121",
          "no shutdown",
          "interface gigabitethernet 0/1",
          "ipv6 address 2001:db8:12::1/125",
          "no shutdown"
        ],
        R2: [
          "ipv6 unicast-routing",
          "interface gigabitethernet 0/0",
          "ipv6 address 2001:db8:12::7/125",
          "no shutdown",
          "interface gigabitethernet 0/1",
          "ipv6 address 2001:db8:23::0/127",
          "no shutdown"
        ],
        R3: [
          "ipv6 unicast-routing",
          "interface gigabitethernet 0/0",
          "ipv6 address 2001:db8:23::1/127",
          "no shutdown",
          "interface loopback 0",
          "ipv6 address 2001:db8:3::3/128",
          "exit",
          "ipv6 route ::/0 2001:db8:23::0"
        ]
      },
      verifyOutput: "3-Router IPv6 Chain Up: R1 (::7f/121, ::1/125) <-> R2 (::7/125, ::0/127) <-> R3 (::1/127, Lo0 ::3/128, ::/0 via ::0)"
    },
    {
      id: "LAB-50",
      passerTag: "IP Addressing Lab 05 • IPv4 /28-/29-/32 + IPv6 EUI-64 & /120 (2 Devices)",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      title: "IPv4 /28, /29, /32 & IPv6 EUI-64 + /120 Addressing Capstone",
      devices: ["R1", "R2"],
      scenario: "Complete a dual-stack addressing capstone on R1 and R2 (enable 'ipv6 unicast-routing' on both): On R1, configure LAN Gi0/0 with the FIRST usable IPv4 of 172.16.50.16/28 (172.16.50.17/28) and IPv6 EUI-64 prefix 2001:db8:50::/64 eui-64 (up); configure WAN Gi0/1 with the FIRST usable IPv4 of 172.16.50.32/29 (172.16.50.33/29) and FIRST usable IPv6 of 2001:db8:50:1::/120 (2001:db8:50:1::1/120, up). On R2, configure WAN Gi0/1 with the LAST usable IPv4 of 172.16.50.32/29 (172.16.50.38/29) and LAST usable IPv6 of 2001:db8:50:1::/120 (2001:db8:50:1::ff/120, up), and configure Loopback0 with IPv4 /32 (10.255.255.2 255.255.255.255) and IPv6 /128 (2001:db8:ff::2/128).",
      nodes: [
        { id: "N1", type: "pc", label: "USERS-EUI64", sub: "172.16.50.16/28", x: 35, y: 172, status: "green" },
        { id: "N2", type: "router", label: "R1", sub: "EUI-64 + /120 ::1", x: 145, y: 55, status: "blue", configurable: true, selected: true },
        { id: "N3", type: "router", label: "R2", sub: "/120 ::ff + Lo0", x: 325, y: 55, status: "blue", configurable: true },
        { id: "N4", type: "server", label: "LOOPBACK0", sub: ".2/32 & ::2/128", x: 375, y: 172, status: "green" }
      ],
      links: [
        { x1: 165, y1: 108, x2: 90, y2: 185, label: ".17/28 + EUI-64", status: "green" },
        { x1: 215, y1: 84, x2: 335, y2: 84, label: ".32/29 & ::/120", status: "blue" },
        { x1: 365, y1: 108, x2: 395, y2: 185, label: "Lo0 /32 & /128", status: "green" }
      ],
      objectives: [
        { id: "o1", device: "R1", text: "[R1] Enable 'ipv6 unicast-routing'", pattern: /^ipv6\s+unicast-routing$/i },
        { id: "o2", device: "R1", text: "[R1] Assign Gi0/0 IPv4 172.16.50.17 255.255.255.240", pattern: /ip\s+address\s+172\.16\.50\.17\s+255\.255\.255\.240/i },
        { id: "o3", device: "R1", text: "[R1] Assign Gi0/0 IPv6 2001:db8:50::/64 eui-64", pattern: /ipv6\s+address\s+2001:db8:50::\/64\s+eui-64/i },
        { id: "o4", device: "R1", text: "[R1] Assign Gi0/1 IPv4 172.16.50.33 255.255.255.248", pattern: /ip\s+address\s+172\.16\.50\.33\s+255\.255\.255\.248/i },
        { id: "o5", device: "R1", text: "[R1] Assign Gi0/1 IPv6 2001:db8:50:1::1/120", pattern: /ipv6\s+address\s+2001:db8:50:1::1\/120/i },
        { id: "o6", device: "R2", text: "[R2] Enable 'ipv6 unicast-routing'", pattern: /^ipv6\s+unicast-routing$/i },
        { id: "o7", device: "R2", text: "[R2] Assign Gi0/1 last usable IPv4 172.16.50.38 255.255.255.248", pattern: /ip\s+address\s+172\.16\.50\.38\s+255\.255\.255\.248/i },
        { id: "o8", device: "R2", text: "[R2] Assign Gi0/1 last usable IPv6 2001:db8:50:1::ff/120", pattern: /ipv6\s+address\s+2001:db8:50:1::ff\/120/i },
        { id: "o9", device: "R2", text: "[R2] Assign Loopback0 IPv4 10.255.255.2/32", pattern: /ip\s+address\s+10\.255\.255\.2\s+255\.255\.255\.255/i },
        { id: "o10", device: "R2", text: "[R2] Assign Loopback0 IPv6 2001:db8:ff::2/128", pattern: /ipv6\s+address\s+2001:db8:ff::2\/128/i }
      ],
      solutions: {
        R1: [
          "ipv6 unicast-routing",
          "interface gigabitethernet 0/0",
          "ip address 172.16.50.17 255.255.255.240",
          "ipv6 address 2001:db8:50::/64 eui-64",
          "no shutdown",
          "interface gigabitethernet 0/1",
          "ip address 172.16.50.33 255.255.255.248",
          "ipv6 address 2001:db8:50:1::1/120",
          "no shutdown"
        ],
        R2: [
          "ipv6 unicast-routing",
          "interface gigabitethernet 0/1",
          "ip address 172.16.50.38 255.255.255.248",
          "ipv6 address 2001:db8:50:1::ff/120",
          "no shutdown",
          "interface loopback 0",
          "ip address 10.255.255.2 255.255.255.255",
          "ipv6 address 2001:db8:ff::2/128"
        ]
      },
      verifyOutput: "Dual-Stack Capstone Verified: R1 Gi0/0 (.17/28 + EUI-64) | WAN (.33-.38/29 & ::1-::ff/120) | R2 Lo0 (10.255.255.2/32 & 2001:db8:ff::2/128)"
    }
  ];

  window.CCNA_LAB_POOL.push(...IP_ADDRESSING_LABS);
})();
