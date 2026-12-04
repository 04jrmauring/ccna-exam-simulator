// CCNA 200-301 Comprehensive Interactive Study Materials Hub (12 Topic Guides)
// Covers all 6 Official CCNA 200-301 Exam Domains with Definitions, Comparison Tables,
// Copyable Cisco IOS CLI Templates, High-Yield Exam Tips, and Official Reference Links.

window.CCNA_STUDY_TOPICS = [
  {
    id: "routing-protocols",
    icon: "🛣️",
    sectionCode: "3.0",
    sectionName: "3.0 IP Connectivity",
    title: "Routing Protocols & Administrative Distance",
    shortDesc: "Complete guide to Static, RIPv2, OSPF, EIGRP, IS-IS, and BGP — definitions, metrics, Administrative Distance, and path selection.",
    tags: ["OSPF", "EIGRP", "RIPv2", "BGP", "IS-IS", "Static", "AD"],
    overview:
      "Routing protocols enable routers to dynamically learn remote networks, calculate the best loop-free paths, and converge automatically when topology changes occur. Understanding each protocol's category, metric, Administrative Distance (AD), and Cisco IOS commands is essential for Domain 3.0 (25% of the CCNA exam).",
    definitions: [
      {
        term: "Static Routing",
        badge: "AD 1 (Default)",
        summary: "Manually configured routes entered by a network administrator. Zero routing-protocol CPU/bandwidth overhead, ideal for stub networks, default routes, and predictable failover.",
        points: [
          "Default Route (Gateway of Last Resort): ip route 0.0.0.0 0.0.0.0 <next-hop> (IPv6: ::/0).",
          "Floating Static Route: Backup route assigned a higher AD (e.g., AD 5 or 200) so it only enters the routing table if the primary route fails.",
          "Host Route: Most specific match using /32 (255.255.255.255) in IPv4 or /128 in IPv6."
        ]
      },
      {
        term: "OSPF (Open Shortest Path First)",
        badge: "Link-State • IGP • AD 110",
        summary: "Open-standard (RFC 2328 / RFC 5340) Link-State IGP using Dijkstra's Shortest Path First (SPF) algorithm. Primary dynamic routing protocol tested in depth on CCNA 200-301.",
        points: [
          "Metric: Cost = Reference Bandwidth (default 100 Mbps) / Interface Bandwidth.",
          "Multicast Addresses: 224.0.0.5 (AllSPFRouters) and 224.0.0.6 (AllDRouters).",
          "Hierarchy: Uses Areas; Area 0 is the mandatory Backbone Area.",
          "DR/BDR Election on broadcast segments: Highest interface priority (0 = never DR/BDR, default 1), tie-broken by highest Router-ID."
        ]
      },
      {
        term: "EIGRP (Enhanced Interior Gateway Routing Protocol)",
        badge: "Advanced Distance Vector • IGP • AD 90 / 170",
        summary: "Cisco-developed (later RFC 7868) Advanced Distance Vector (Hybrid) protocol using the DUAL (Diffusing Update Algorithm) for ultra-fast, loop-free convergence.",
        points: [
          "Metric: Composite metric based on Bandwidth and Delay by default (K1=1, K3=1).",
          "Administrative Distance: 90 for Internal EIGRP, 170 for External EIGRP, 5 for Summary routes.",
          "Multicast Address: 224.0.0.10 (IPv6: FF02::A), IP Protocol 88.",
          "Feasible Successor: Pre-calculated loop-free backup path kept in the topology table for instant failover."
        ]
      },
      {
        term: "RIP / RIPv2 (Routing Information Protocol)",
        badge: "Distance Vector • IGP • AD 120",
        summary: "Legacy Distance Vector IGP using the Bellman-Ford algorithm. Simple to configure for tiny labs, but slow to converge and limited by hop count.",
        points: [
          "Metric: Hop Count only (maximum 15 hops; 16 hops = unreachable / infinity).",
          "RIPv1 is classful (no subnet masks, broadcast 255.255.255.255). RIPv2 is classless (supports VLSM, multicast 224.0.0.9, UDP port 520).",
          "Sends periodic full routing table updates every 30 seconds."
        ]
      },
      {
        term: "IS-IS (Intermediate System to Intermediate System)",
        badge: "Link-State • IGP • AD 115",
        summary: "Open-standard Link-State IGP (RFC 1142 / ISO 10589) widely deployed in large Service Provider backbones. Also uses Dijkstra's SPF algorithm.",
        points: [
          "Metric: Default interface cost (commonly 10 per link; supports wide metrics).",
          "Runs directly over Layer 2 (CLNS) rather than IP, making it highly scalable for dual-stack IPv4/IPv6 ISP cores.",
          "Uses Level 1 (intra-area) and Level 2 (backbone) router hierarchy."
        ]
      },
      {
        term: "BGP (Border Gateway Protocol)",
        badge: "Path Vector • EGP • AD 20 / 200",
        summary: "The Exterior Gateway Protocol (EGP) that powers the global Internet, routing traffic between Autonomous Systems (AS) using rich policy attributes.",
        points: [
          "Uses TCP port 179 for reliable neighbor peering (neighbors must be explicitly configured).",
          "eBGP (External BGP between different ASes) has AD 20; iBGP (Internal BGP within the same AS) has AD 200.",
          "Metric / Path Selection: Policy-based attributes (Weight, Local Preference, AS-Path length, Origin, MED)."
        ]
      }
    ],
    tables: [
      {
        title: "Dynamic Routing Protocols Side-by-Side Comparison",
        headers: ["Protocol", "Type", "Algorithm", "Metric", "Default AD", "Transport / Multicast"],
        rows: [
          ["RIPv2", "Distance Vector (IGP)", "Bellman-Ford", "Hop Count (max 15)", "120", "UDP 520 / 224.0.0.9"],
          ["OSPFv2", "Link-State (IGP)", "Dijkstra (SPF)", "Cost (Ref BW / BW)", "110", "IP Proto 89 / 224.0.0.5 & .6"],
          ["EIGRP", "Adv. Distance Vector (IGP)", "DUAL", "Bandwidth + Delay", "90 (Int) / 170 (Ext)", "IP Proto 88 / 224.0.0.10"],
          ["IS-IS", "Link-State (IGP)", "Dijkstra (SPF)", "Cost (default 10)", "115", "Layer 2 (CLNS)"],
          ["eBGP / iBGP", "Path Vector (EGP)", "Best-Path Policy", "Path Attributes (AS-Path, etc.)", "20 (eBGP) / 200 (iBGP)", "TCP Port 179 (Unicast)"]
        ]
      },
      {
        title: "Cisco Default Administrative Distances (AD)",
        headers: ["Route Source", "Default AD", "Exam Priority Note"],
        rows: [
          ["Directly Connected Interface", "0", "Most trusted — always preferred"],
          ["Static Route", "1", "Lower AD than any dynamic protocol"],
          ["EIGRP Summary Route", "5", "Auto/manual summary"],
          ["External BGP (eBGP)", "20", "Between different Autonomous Systems"],
          ["Internal EIGRP", "90", "Beats OSPF (110) and RIP (120)"],
          ["OSPF", "110", "Standard CCNA dynamic routing protocol"],
          ["IS-IS", "115", "Common in ISP cores"],
          ["RIP (v1 / v2)", "120", "Legacy hop-count routing"],
          ["External EIGRP", "170", "Redistributed routes into EIGRP"],
          ["Internal BGP (iBGP)", "200", "Inside the same Autonomous System"],
          ["Unknown / Unbelievable", "255", "Never installed in routing table"]
        ]
      },
      {
        title: "OSPF Neighbor States (In Order)",
        headers: ["State", "What Happens"],
        rows: [
          ["1. Down", "No Hellos received yet; router sends multicast Hello packets."],
          ["2. Init", "Hello received from neighbor, but local Router-ID is not listed yet."],
          ["3. 2-Way", "Bidirectional communication established; DR/BDR election occurs here on broadcast networks."],
          ["4. ExStart", "Master/Slave roles and initial DBD sequence numbers negotiated (MTU mismatch stalls here!)."],
          ["5. Exchange", "Routers exchange Database Description (DBD) packets summarizing their LSDBs."],
          ["6. Loading", "Routers send LSR (Link-State Request) and receive LSU (Link-State Update) for missing LSAs."],
          ["7. Full", "LSDBs are 100% synchronized and OSPF adjacency is completely formed."]
        ]
      }
    ],
    cliBlocks: [
      {
        title: "Single-Area OSPFv2 & Static / Floating Route Templates",
        code: `! Single-Area OSPFv2 (Process 1, Area 0)
router ospf 1
 router-id 1.1.1.1
 auto-cost reference-bandwidth 10000
 passive-interface gigabitethernet 0/1
 default-information originate
 network 10.0.0.0 0.0.255.255 area 0

! Interface-Level OSPF Activation & DR Priority
interface gigabitethernet 0/0
 ip ospf 1 area 0
 ip ospf priority 200
 ip ospf network point-to-point

! Static, Floating Backup & Host Routes (IPv4 & IPv6)
ipv6 unicast-routing
ip route 0.0.0.0 0.0.0.0 203.0.113.2
ip route 0.0.0.0 0.0.0.0 198.51.100.2 5
ip route 172.16.99.10 255.255.255.255 10.1.1.2
ipv6 route ::/0 2001:db8:1::2
ipv6 route ::/0 2001:db8:2::2 5

! Verification Commands
show ip route
show ip ospf neighbor
show ip ospf interface brief
show ip protocols`
      }
    ],
    examTips: [
      "Route Selection Order: 1) Longest Prefix Match ALWAYS wins first (a /26 beats a /24 regardless of AD!). 2) Lowest Administrative Distance wins if prefixes are identical across different protocols. 3) Lowest Metric wins within the same protocol.",
      "OSPF Adjacency Must-Match Checklist: Area ID, Subnet/Mask, Hello & Dead Timers (10s/40s broadcast), Authentication, Stub flags, and IP MTU (MTU mismatch gets stuck in EXSTART). Router-IDs must be UNIQUE!",
      "OSPF Router-ID Selection Order: 1) Manual 'router-id' command -> 2) Highest active Loopback IP -> 3) Highest active physical interface IP."
    ],
    externalLinks: [
      { label: "Cisco OSPF Configuration Guide", url: "https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/7039-1.html" },
      { label: "Cisco Administrative Distance Reference", url: "https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/15986-admin-distance.html" }
    ]
  },

  {
    id: "osi-ports-cabling",
    icon: "🌐",
    sectionCode: "1.0",
    sectionName: "1.0 Network Fundamentals",
    title: "OSI Model, TCP/UDP & Well-Known Ports",
    shortDesc: "All 7 OSI layers, encapsulation PDUs, TCP vs. UDP reliability, essential CCNA port numbers, and copper/fiber cabling specs.",
    tags: ["OSI", "TCP", "UDP", "Ports", "Ethernet", "Fiber", "PoE"],
    overview:
      "Network Fundamentals accounts for 20% of the CCNA 200-301 exam. Knowing exactly which layer each protocol operates on, the difference between TCP and UDP, every exam-tested port number, and copper vs. fiber cabling limits gives you fast, guaranteed exam points.",
    definitions: [
      {
        term: "TCP (Transmission Control Protocol)",
        badge: "Layer 4 • Connection-Oriented",
        summary: "Reliable transport protocol using a 3-way handshake (SYN → SYN-ACK → ACK), sequence/acknowledgment numbers, windowing (flow control), and retransmission of lost segments.",
        points: [
          "Used when accuracy matters more than tiny latency: HTTP/HTTPS, SSH, Telnet, FTP, SMTP, BGP.",
          "Graceful teardown uses a 4-way FIN/ACK handshake."
        ]
      },
      {
        term: "UDP (User Datagram Protocol)",
        badge: "Layer 4 • Connectionless",
        summary: "Lightweight, best-effort transport with an 8-byte header (vs. 20-byte TCP header). Zero handshake, no retransmissions, and minimal latency.",
        points: [
          "Used for real-time audio/video and fast request-reply protocols: DNS queries, DHCP, TFTP, SNMP, NTP, Syslog, VoIP (RTP), CAPWAP."
        ]
      },
      {
        term: "Single-Mode (SMF) vs. Multimode Fiber (MMF)",
        badge: "Layer 1 • Optical Cabling",
        summary: "Fiber-optic cables transmit light pulses immune to EMI and support much longer distances than copper UTP (100m max).",
        points: [
          "SMF (Single-Mode): Tiny ~9 µm core, laser light source, yellow jacket, supports kilometers (e.g., 10GBASE-LR up to 10 km).",
          "MMF (Multimode): Wider 50/62.5 µm core, LED/VCSEL light, orange/aqua jacket, shorter campus distances (e.g., 10GBASE-SR up to 300–400m)."
        ]
      },
      {
        term: "PoE Standards (Power over Ethernet)",
        badge: "Layer 1 • Switch Power",
        summary: "Delivers electrical power and Ethernet data over a single Cat5e/Cat6 cable to IP phones, Wireless APs, and IP cameras.",
        points: [
          "802.3af (PoE): Up to 15.4 W per port (12.95 W at PD).",
          "802.3at (PoE+): Up to 30 W per port (25.5 W at PD).",
          "802.3bt (4PPoE / UPOE): Type 3 up to 60 W; Type 4 up to 90–100 W."
        ]
      }
    ],
    tables: [
      {
        title: "The 7-Layer OSI Reference Model",
        headers: ["Layer", "Name", "PDU", "Key Devices & Protocols"],
        rows: [
          ["7", "Application", "Data", "HTTP, HTTPS, SSH, DNS, DHCP, SNMP, FTP, TFTP, NTP"],
          ["6", "Presentation", "Data", "Encryption (TLS/SSL), Compression, Formatting (JSON, JPEG)"],
          ["5", "Session", "Data", "Session setup, maintenance, teardown (APIs, RPC, NetBIOS)"],
          ["4", "Transport", "Segment / Datagram", "TCP, UDP, Port Numbers, Windowing, Flow Control"],
          ["3", "Network", "Packet", "Routers, L3 Switches, IPv4, IPv6, ICMP, OSPF, EIGRP, IPsec"],
          ["2", "Data Link", "Frame", "Switches, Bridges, MAC Addresses, Ethernet (802.3), 802.1Q, STP, ARP, CDP/LLDP"],
          ["1", "Physical", "Bits", "Hubs, Repeaters, Cables (UTP/Fiber), Connectors (RJ-45/SFP), Radio Waves"]
        ]
      },
      {
        title: "Must-Know CCNA TCP & UDP Port Numbers",
        headers: ["Port", "Transport", "Protocol", "Purpose"],
        rows: [
          ["20 / 21", "TCP", "FTP", "File Transfer (20 = Data, 21 = Control)"],
          ["22", "TCP", "SSH / SFTP", "Encrypted remote CLI management"],
          ["23", "TCP", "Telnet", "Unencrypted remote CLI (insecure)"],
          ["25", "TCP", "SMTP", "Sending email between servers"],
          ["53", "UDP & TCP", "DNS", "Domain name resolution (UDP queries, TCP zone transfers)"],
          ["67 / 68", "UDP", "DHCPv4", "Dynamic IP assignment (67 = Server, 68 = Client)"],
          ["69", "UDP", "TFTP", "Trivial File Transfer (IOS images, configs)"],
          ["80 / 443", "TCP", "HTTP / HTTPS", "Web traffic (443 encrypted via TLS/SSL)"],
          ["123", "UDP", "NTP", "Network clock synchronization"],
          ["161 / 162", "UDP", "SNMP", "Network monitoring (161 = Poll/Get/Set, 162 = Traps/Informs)"],
          ["179", "TCP", "BGP", "Inter-AS Internet routing"],
          ["514", "UDP", "Syslog", "Centralized event logging"],
          ["5246 / 5247", "UDP", "CAPWAP", "Cisco WLC to Lightweight AP Control (5246) & Data (5247)"]
        ]
      }
    ],
    cliBlocks: [
      {
        title: "Interface Speed, Duplex & Err-Disable Recovery Commands",
        code: `! Fix Duplex / Speed Mismatch (CRC Errors & Late Collisions)
interface fastethernet 0/1
 speed 100
 duplex full
 no shutdown

! Enable Automatic Err-Disable Recovery
errdisable recovery cause all
errdisable recovery interval 300

! Verify Layer 1/2 Errors & Counters
show interfaces status
show interfaces gigabitethernet 0/1`
      }
    ],
    examTips: [
      "A duplex mismatch (one side Half-Duplex, other side Full-Duplex) causes Late Collisions on the half-duplex side and CRC/FCS errors on the full-duplex side.",
      "Straight-Through cables connect UNLIKE devices (PC-to-Switch, Switch-to-Router). Crossover cables connect LIKE devices (Switch-to-Switch, Router-to-Router) unless Auto-MDIX is active.",
      "Switches break up Collision Domains (1 per port) while Routers/VLANs break up Broadcast Domains."
    ],
    externalLinks: [
      { label: "Cisco Interface Troubleshooting Guide", url: "https://www.cisco.com/c/en/us/support/docs/interfaces-modules/port-adapters/12768-eth-collisions.html" }
    ]
  },

  {
    id: "subnetting-ipv6",
    icon: "🧮",
    sectionCode: "1.0",
    sectionName: "1.0 Network Fundamentals",
    title: "IPv4 Subnetting, VLSM & IPv6 Addressing",
    shortDesc: "CIDR subnet mask table, wildcard masks, RFC 1918 private ranges, VLSM steps, and IPv6 address types & compression rules.",
    tags: ["CIDR", "VLSM", "IPv4", "IPv6", "EUI-64", "Link-Local"],
    overview:
      "Fast, accurate IPv4 subnetting and IPv6 address recognition are foundational across all 6 CCNA domains. Memorizing the /24–/30 block sizes and IPv6 prefix ranges lets you solve subnetting questions in under 20 seconds.",
    definitions: [
      {
        term: "VLSM (Variable Length Subnet Mask)",
        badge: "IPv4 Efficiency",
        summary: "Subnetting a network into different-sized subnets matched to each department's host count to eliminate wasted IP addresses.",
        points: [
          "Rule: Always allocate the LARGEST host requirement first, then work downward to the smallest (e.g., 60 hosts → /26, 28 hosts → /27, 12 hosts → /28, 2 WAN hosts → /30)."
        ]
      },
      {
        term: "IPv6 Global Unicast (GUA)",
        badge: "2000::/3",
        summary: "Globally unique, Internet-routable IPv6 addresses equivalent to public IPv4 addresses (typically begin with 2 or 3, e.g., 2001:db8::/32 for documentation).",
        points: [
          "Standard LAN subnet size is always /64 (48-bit Global Routing Prefix + 16-bit Subnet ID + 64-bit Interface ID)."
        ]
      },
      {
        term: "IPv6 Link-Local Unicast (LLA)",
        badge: "FE80::/10",
        summary: "Mandatory on every IPv6-enabled interface, valid ONLY on the local link (routers never forward Link-Local packets).",
        points: [
          "Used automatically for Neighbor Discovery (NDP), SLAAC default gateway advertisements, and OSPFv3/EIGRPv6 next-hops."
        ]
      },
      {
        term: "IPv6 Unique Local (ULA) & Multicast",
        badge: "FC00::/7 & FF00::/8",
        summary: "ULA (FC00::/7, typically FD00::/8) is the IPv6 equivalent of RFC 1918 private IPv4 space. Multicast (FF00::/8) completely replaces IPv4 broadcast.",
        points: [
          "FF02::1 = All IPv6 nodes on link; FF02::2 = All IPv6 routers on link; FF02::5 = All OSPFv3 routers.",
          "Loopback = ::1/128; Unspecified / Default Route = ::/0."
        ]
      },
      {
        term: "SLAAC & Modified EUI-64",
        badge: "Auto-Configuration",
        summary: "Stateless Address Autoconfiguration lets IPv6 hosts learn their /64 prefix from Router Advertisements (RA) and build their own 64-bit Interface ID.",
        points: [
          "EUI-64 Formula: Split the 48-bit MAC address in half, insert FFFE in the middle, and invert (flip) the 7th bit (Universal/Local bit) of the first byte."
        ]
      }
    ],
    tables: [
      {
        title: "IPv4 CIDR Subnet Quick Reference (/24 to /32)",
        headers: ["Prefix", "Subnet Mask", "Wildcard Mask", "Block Size", "Usable Hosts"],
        rows: [
          ["/24", "255.255.255.0", "0.0.0.255", "256", "254"],
          ["/25", "255.255.255.128", "0.0.0.127", "128", "126"],
          ["/26", "255.255.255.192", "0.0.0.63", "64", "62"],
          ["/27", "255.255.255.224", "0.0.0.31", "32", "30"],
          ["/28", "255.255.255.240", "0.0.0.15", "16", "14"],
          ["/29", "255.255.255.248", "0.0.0.7", "8", "6"],
          ["/30", "255.255.255.252", "0.0.0.3", "4", "2 (WAN Links)"],
          ["/31", "255.255.255.254", "0.0.0.1", "2", "2 (RFC 3021 P2P)"],
          ["/32", "255.255.255.255", "0.0.0.0", "1", "1 (Host / Loopback)"]
        ]
      },
      {
        title: "IPv6 CIDR Quick Reference (/120 to /128 — First & Last Usable)",
        headers: ["Prefix", "Host Bits", "Block Size (Hex)", "Example Subnet", "First Usable", "Last Usable", "Usable Hosts"],
        rows: [
          ["/120", "8 bits", "256 (0x100)", "2001:db8:1::/120", "::1", "::ff", "255 (No Broadcast)"],
          ["/121", "7 bits", "128 (0x80)", "2001:db8:1::/121", "::1", "::7f", "127 (2nd: ::81–::ff)"],
          ["/122", "6 bits", "64 (0x40)", "2001:db8:1::40/122", "::41", "::7f", "63"],
          ["/123", "5 bits", "32 (0x20)", "2001:db8:1::20/123", "::21", "::3f", "31"],
          ["/124", "4 bits", "16 (0x10)", "2001:db8:1::30/124", "::31", "::3f", "15 (1 Hex Nibble)"],
          ["/125", "3 bits", "8 (0x8)", "2001:db8:1::8/125", "::9", "::f", "7"],
          ["/126", "2 bits", "4 (0x4)", "2001:db8:1::4/126", "::5", "::7", "3 (All-1s Usable!)"],
          ["/127", "1 bit", "2 (0x2)", "2001:db8:1::a/127", "::a", "::b", "2 (RFC 6164 P2P)"],
          ["/128", "0 bits", "1 (0x1)", "2001:db8:1::10/128", "::10", "::10", "1 (Host / Loopback)"]
        ]
      },
      {
        title: "RFC 1918 Private IPv4 & Special Ranges",
        headers: ["Range", "CIDR", "Purpose"],
        rows: [
          ["10.0.0.0 – 10.255.255.255", "10.0.0.0/8", "Class A Private (Enterprise LANs)"],
          ["172.16.0.0 – 172.31.255.255", "172.16.0.0/12", "Class B Private (16 contiguous /16s)"],
          ["192.168.0.0 – 192.168.255.255", "192.168.0.0/16", "Class C Private (Small Office / Home)"],
          ["127.0.0.0 – 127.255.255.255", "127.0.0.0/8", "IPv4 Loopback Testing (127.0.0.1)"],
          ["169.254.0.0 – 169.254.255.255", "169.254.0.0/16", "APIPA (DHCP failed self-assigned IP)"]
        ]
      }
    ],
    cliBlocks: [
      {
        title: "Dual-Stack IPv4 + IPv6 Interface Configuration",
        code: `! Always enable IPv6 routing globally on Cisco routers!
ipv6 unicast-routing

interface gigabitethernet 0/0
 ip address 192.168.10.1 255.255.255.192
 ipv6 address 2001:db8:acad::1/64
 ipv6 address fe80::1 link-local
 no shutdown

! Verification
show ip interface brief
show ipv6 interface brief
show ipv6 route`
      }
    ],
    examTips: [
      "IPv6 Compression Rules: 1) Omit leading zeros in each 16-bit hextet (0042 → 42). 2) Replace ONE contiguous run of all-zero hextets with '::' (NEVER use '::' twice in the same address!).",
      "Wildcard Mask Shortcut: Subtract every octet of the Subnet Mask from 255 (e.g., 255.255.255.224 → 0.0.0.31).",
      "IPv6 /120–/128 Rule: IPv6 has NO broadcast address, so the all-1s address (e.g. ::ff, ::7f, ::3f, ::f, ::7) IS the last usable address! Only ::0 (Subnet-Router Anycast) is reserved on /120–/126, while /127 (RFC 6164 P2P) uses BOTH addresses and /128 is a single exact host/loopback.",
      "Forgetting 'ipv6 unicast-routing' on a router prevents it from forwarding IPv6 packets or sending IPv6 Router Advertisements!"
    ],
    externalLinks: [
      { label: "Cisco IP Addressing & Subnetting Guide", url: "https://www.cisco.com/c/en/us/support/docs/ip/routing-information-protocol-rip/13788-3.html" }
    ]
  },

  {
    id: "vlans-trunks-intervlan",
    icon: "🔀",
    sectionCode: "2.0",
    sectionName: "2.0 Network Access",
    title: "VLANs, 802.1Q Trunks, DTP & Inter-VLAN Routing",
    shortDesc: "Access & Voice VLANs, 802.1Q Native VLAN rules, DTP negotiation matrix, Router-on-a-Stick (ROAS), and Layer 3 Switch SVIs.",
    tags: ["VLAN", "802.1Q", "Native VLAN", "DTP", "ROAS", "SVI"],
    overview:
      "VLANs logically segment a physical switch into isolated Layer 2 broadcast domains for security, scalability, and cleaner traffic management. Inter-VLAN routing restores controlled Layer 3 communication between VLANs.",
    definitions: [
      {
        term: "Access Port & Voice VLAN",
        badge: "Layer 2 • End-Host Port",
        summary: "An access port carries untagged traffic for a single Data VLAN, plus an optional tagged Voice VLAN for Cisco IP Phones connected inline with a PC.",
        points: [
          "Data VLAN frames arrive untagged; Voice VLAN frames are 802.1Q-tagged by the IP phone (discovered via CDP/LLDP)."
        ]
      },
      {
        term: "802.1Q Trunk & Native VLAN",
        badge: "IEEE 802.1Q • Multi-VLAN Link",
        summary: "A trunk carries traffic for multiple VLANs across switch-to-switch or switch-to-router links by inserting a 4-byte 802.1Q tag (12-bit VLAN ID).",
        points: [
          "Native VLAN (default VLAN 1) frames are transmitted UNTAGGED across an 802.1Q trunk.",
          "Security Best Practice: Change Native VLAN to an unused VLAN (e.g., VLAN 99) and ensure BOTH ends match to avoid CDP mismatch alerts and VLAN hopping."
        ]
      },
      {
        term: "DTP (Dynamic Trunking Protocol)",
        badge: "Cisco Proprietary",
        summary: "Automatically negotiates whether a switch link becomes an access port or a trunk. Best practice is to statically configure trunks and disable DTP with 'switchport nonegotiate'.",
        points: [
          "Dynamic Auto + Dynamic Auto = Access (neither initiates!).",
          "Dynamic Desirable + Auto/Desirable/Trunk = Trunk."
        ]
      },
      {
        term: "Router-on-a-Stick (ROAS) vs. Layer 3 SVI",
        badge: "Inter-VLAN Routing",
        summary: "ROAS uses 802.1Q router subinterfaces (Gi0/0.10, Gi0/0.20) over a single trunk link. Layer 3 Switches route at wire speed internally using Switch Virtual Interfaces (interface Vlan X) with 'ip routing' enabled.",
        points: [
          "SVI Requirements to be UP/UP: VLAN must exist in VLAN database, at least one active access/trunk port carrying that VLAN must be UP, and the SVI must be 'no shutdown'."
        ]
      }
    ],
    tables: [
      {
        title: "DTP Switchport Mode Negotiation Matrix",
        headers: ["Local Port \\ Remote Port", "Dynamic Auto", "Dynamic Desirable", "Static Trunk", "Static Access"],
        rows: [
          ["Dynamic Auto", "Access", "Trunk", "Trunk", "Access"],
          ["Dynamic Desirable", "Trunk", "Trunk", "Trunk", "Access"],
          ["Static Trunk", "Trunk", "Trunk", "Trunk", "Limited / Broken"],
          ["Static Access", "Access", "Access", "Limited / Broken", "Access"]
        ]
      }
    ],
    cliBlocks: [
      {
        title: "VLAN, Trunk, Voice VLAN, ROAS & Layer 3 SVI Commands",
        code: `! Switch: VLANs, Access/Voice Port & 802.1Q Trunk
vlan 10
 name SALES
vlan 20
 name VOICE
interface fastethernet 0/5
 switchport mode access
 switchport access vlan 10
 switchport voice vlan 20
interface gigabitethernet 0/1
 switchport mode trunk
 switchport trunk native vlan 99
 switchport trunk allowed vlan 10,20
 switchport nonegotiate

! Router-on-a-Stick (ROAS)
interface gigabitethernet 0/0
 no shutdown
interface gigabitethernet 0/0.10
 encapsulation dot1q 10
 ip address 192.168.10.1 255.255.255.0

! Layer 3 Switch SVI & Routed Port
ip routing
interface vlan 10
 ip address 192.168.10.1 255.255.255.0
 no shutdown
interface gigabitethernet 0/1
 no switchport
 ip address 10.0.0.2 255.255.255.252`
      }
    ],
    examTips: [
      "Always 'no shutdown' the PHYSICAL parent interface (Gi0/0) when configuring Router-on-a-Stick subinterfaces — subinterfaces inherit its physical state.",
      "Be careful with 'switchport trunk allowed vlan 30' vs 'switchport trunk allowed vlan add 30': omitting 'add' OVERWRITES the entire allowed list and drops existing VLANs!"
    ],
    externalLinks: [
      { label: "Cisco Catalyst VLAN & Trunking Guide", url: "https://www.cisco.com/c/en/us/support/docs/lan-switching/8021q/17056-741-4.html" }
    ]
  },

  {
    id: "stp-etherchannel",
    icon: "🌳",
    sectionCode: "2.0",
    sectionName: "2.0 Network Access",
    title: "Spanning Tree (STP / RSTP) & EtherChannel",
    shortDesc: "Root Bridge election, port roles & states, PortFast & BPDU Guard, plus LACP vs. PAgP EtherChannel bundling matrices.",
    tags: ["STP", "Rapid PVST+", "PortFast", "BPDU Guard", "LACP", "PAgP"],
    overview:
      "Spanning Tree prevents catastrophic Layer 2 broadcast storms in redundant switch topologies, while EtherChannel bundles up to 8 physical links into a single logical high-bandwidth trunk that STP treats as one link.",
    definitions: [
      {
        term: "Root Bridge Election",
        badge: "Lowest Bridge ID Wins",
        summary: "Every broadcast domain elects ONE Root Bridge with the lowest Bridge ID (BID = 16-bit Priority + Extended System ID [VLAN ID] + 48-bit Base MAC).",
        points: [
          "Default Priority = 32768 (must be configured in multiples of 4096).",
          "Lower priority wins; if tied, the switch with the lowest base MAC address wins."
        ]
      },
      {
        term: "STP Port Roles",
        badge: "Root • Designated • Alternate",
        summary: "Once the Root Bridge is elected, switches assign roles to block redundant loops while keeping one active path.",
        points: [
          "Root Port (RP): One per non-root switch — the single best/lowest-cost path toward the Root Bridge.",
          "Designated Port (DP): One per network segment (ALL ports on the Root Bridge are Designated Ports).",
          "Alternate / Blocking Port: Discards traffic to prevent Layer 2 loops."
        ]
      },
      {
        term: "Rapid PVST+ (802.1w) vs. Legacy STP (802.1D)",
        badge: "Sub-Second Convergence",
        summary: "RSTP replaces the slow 30–50 second Blocking/Listening/Learning states with 3 fast states: Discarding, Learning, and Forwarding.",
        points: [
          "PortFast: Immediately transitions host access ports to Forwarding (skips 30s delay).",
          "BPDU Guard: Immediately err-disables a PortFast port if an unauthorized switch sends a BPDU."
        ]
      },
      {
        term: "EtherChannel (LACP vs. PAgP)",
        badge: "Link Aggregation",
        summary: "Combines 2–8 identical physical links into one logical Port-Channel interface for load balancing and link-level fault tolerance without STP blocking.",
        points: [
          "LACP (IEEE 802.3ad open standard): Active (initiates) and Passive (responds).",
          "PAgP (Cisco proprietary): Desirable (initiates) and Auto (responds).",
          "All member ports MUST match: Speed, Duplex, Access/Trunk mode, Native VLAN, and Allowed VLANs."
        ]
      }
    ],
    tables: [
      {
        title: "EtherChannel Negotiation Compatibility Matrix",
        headers: ["Protocol", "Side A", "Side B", "Result"],
        rows: [
          ["LACP (802.3ad)", "Active", "Active or Passive", "Forms EtherChannel ✓"],
          ["LACP (802.3ad)", "Passive", "Passive", "Does NOT form ✕"],
          ["PAgP (Cisco)", "Desirable", "Desirable or Auto", "Forms EtherChannel ✓"],
          ["PAgP (Cisco)", "Auto", "Auto", "Does NOT form ✕"],
          ["Static", "On", "On", "Forms Static EtherChannel ✓ (No negotiation)"]
        ]
      },
      {
        title: "STP Port Cost Values (IEEE 802.1D vs 802.1w)",
        headers: ["Link Speed", "Short (Legacy) Cost", "Long (32-bit) Cost"],
        rows: [
          ["10 Mbps", "100", "2,000,000"],
          ["100 Mbps (FastEthernet)", "19", "200,000"],
          ["1 Gbps (GigabitEthernet)", "4", "20,000"],
          ["10 Gbps (TenGigabitEthernet)", "2", "2,000"]
        ]
      }
    ],
    cliBlocks: [
      {
        title: "Rapid PVST+, PortFast/BPDU Guard & LACP/PAgP EtherChannel",
        code: `! Rapid PVST+ Root Bridge & Edge Hardening
spanning-tree mode rapid-pvst
spanning-tree vlan 10 root primary
! (or explicit: spanning-tree vlan 10 priority 4096)
interface range fastethernet 0/1 - 4
 switchport mode access
 spanning-tree portfast
 spanning-tree bpduguard enable

! LACP EtherChannel Trunk (Po1)
interface range gigabitethernet 0/1 - 2
 channel-group 1 mode active
interface port-channel 1
 switchport mode trunk
 switchport trunk allowed vlan 10,20

! Verify STP & EtherChannel
show spanning-tree vlan 10
show etherchannel summary`
      }
    ],
    examTips: [
      "In 'show etherchannel summary', look for '(SU)' on Port-Channel (Layer 2 + In Use) and '(P)' on member ports (Bundled in port-channel). '(I)' = standalone, '(s)' = suspended (mismatch!).",
      "Never mix LACP (active/passive) on one side with PAgP (desirable/auto) or 'on' on the other side — they will NOT form an EtherChannel!"
    ],
    externalLinks: [
      { label: "Cisco Understanding Rapid Spanning Tree (802.1w)", url: "https://www.cisco.com/c/en/us/support/docs/lan-switching/spanning-tree-protocol/24062-146.html" }
    ]
  },

  {
    id: "wireless-wlc",
    icon: "📶",
    sectionCode: "2.0",
    sectionName: "2.0 Network Access",
    title: "Wireless LANs (Wi-Fi, RF, CAPWAP & Security)",
    hasWlcGui: true,
    shortDesc: "Complete wireless fundamentals — RF channels, BSS/ESS/Mesh, Autonomous vs. Lightweight AP modes, CAPWAP tunnels, WPA2/WPA3, plus Interactive Cisco WLC GUI.",
    tags: ["Wi-Fi", "WLC GUI", "CAPWAP", "RF Channels", "AP Modes", "WPA2/WPA3"],
    overview:
      "Enterprise wireless networking is a major part of CCNA 200-301 Domain 2.0. Master RF fundamentals (2.4 GHz vs 5 GHz, RSSI, SNR), wireless topologies (BSS, ESS, IBSS), Lightweight AP operational modes, CAPWAP control/data tunnels, WPA2/WPA3 encryption, and hands-on Cisco WLC GUI configuration.",
    definitions: [
      {
        term: "CAPWAP (Control & Provisioning of Wireless APs)",
        badge: "Split-MAC • UDP 5246 & 5247",
        summary: "Splits wireless functions between Lightweight APs (real-time RF/beacons/encryption) and a Wireless LAN Controller (roaming, RRM, authentication, VLAN mapping) over IP tunnels.",
        points: [
          "UDP 5246 = Control Tunnel (encrypted with DTLS by default — carries AP join, config, RRM).",
          "UDP 5247 = Data Tunnel (carries encapsulated wireless client frames; unencrypted by default).",
          "WLC Discovery Order: Broadcast on local subnet → Previously known WLCs → DHCP Option 43 → DNS (CISCO-CAPWAP-CONTROLLER)."
        ]
      },
      {
        term: "Wireless Topologies (IBSS, BSS, ESS & Mesh)",
        badge: "802.11 Architecture",
        summary: "Defines how wireless clients associate with one or more Access Points across a floor or campus.",
        points: [
          "IBSS (Ad-Hoc): Peer-to-peer Wi-Fi directly between two devices with no AP.",
          "BSS (Basic Service Set): Single AP serving clients within one Basic Service Area (BSA), identified by its BSSID (AP radio MAC address).",
          "ESS (Extended Service Set): Two or more APs sharing the SAME SSID with 10–15% cell overlap on non-overlapping channels for seamless roaming."
        ]
      },
      {
        term: "WLC Deployment Architectures",
        badge: "Centralized • FlexConnect • Cloud",
        summary: "Determines where the WLC resides and whether client traffic is tunnelled centrally or switched locally.",
        points: [
          "Centralized (Local Mode): Campus WLC at HQ. AP connects to an ACCESS switchport (CAPWAP carries all SSIDs); WLC connects to a TRUNK switchport.",
          "FlexConnect (Remote Branch): AP tunnels control over WAN to HQ WLC, but locally switches branch client VLAN traffic (survives WAN outage! Requires TRUNK port to AP).",
          "Autonomous AP: Standalone AP with no WLC; configured individually and connected to a TRUNK switchport.",
          "Cloud-Managed (Cisco Meraki): APs managed over HTTPS by cloud dashboard; user data stays local."
        ]
      },
      {
        term: "Lightweight AP Operational Modes",
        badge: "Local • FlexConnect • Monitor • Sniffer",
        summary: "Cisco Lightweight APs can operate in specialized modes configured directly inside the WLC GUI under Wireless → Access Points.",
        points: [
          "Local (Default): Serves wireless clients on assigned channels and briefly scans off-channel for rogues/RRM.",
          "FlexConnect: Enables local switching & local authentication at remote branch sites over WAN.",
          "Monitor: Does NOT serve clients — dedicated 100% to IDS/IPS rogue detection and location tracking.",
          "Rogue Detector: Plugged into a trunk port (radio OFF) to correlate rogue MACs on the wired network.",
          "Sniffer: Captures 802.11 wireless packets and streams them to Wireshark/Omnipeek.",
          "SE-Connect: Dedicated spectrum analysis (Cisco CleanAir) for non-Wi-Fi RF interference."
        ]
      },
      {
        term: "WPA2 vs. WPA3 Wireless Security",
        badge: "802.11i Encryption & Auth",
        summary: "Protects Wi-Fi frames using AES encryption combined with either a Pre-Shared Key or 802.1X RADIUS identity authentication.",
        points: [
          "WPA2-Personal (PSK): Shared passphrase + AES-CCMP encryption (home/small office/IoT).",
          "WPA2-Enterprise: Per-user login verified by a RADIUS server (e.g., Cisco ISE) via 802.1X/EAP + AES-CCMP.",
          "WPA3-Personal: Uses SAE (Simultaneous Authentication of Equals / Dragonfly) to stop offline brute-force attacks + Forward Secrecy + mandatory PMF.",
          "WPA3-Enterprise: Upgrades cipher suite to 192-bit CNSA cryptography + mandatory PMF."
        ]
      },
      {
        term: "RF Fundamentals (2.4 GHz vs. 5 GHz, RSSI & SNR)",
        badge: "Physical Layer RF",
        summary: "Radio frequency behavior governs Wi-Fi range, throughput, and interference mitigation.",
        points: [
          "2.4 GHz: Longer range, penetrates walls better, ONLY 3 non-overlapping 20 MHz channels (1, 6, 11) — prone to microwave/Bluetooth interference.",
          "5 GHz: Higher speeds, 24+ non-overlapping 20 MHz channels (UNII-1/2/2e/3), shorter range.",
          "RSSI (Received Signal Strength Indicator): Measured in negative dBm (e.g., -55 dBm is strong; -85 dBm is weak). Target ≥ -67 dBm for Voice.",
          "SNR (Signal-to-Noise Ratio): Difference between signal and background noise floor (target ≥ 20–25 dB)."
        ]
      }
    ],
    tables: [
      {
        title: "Wi-Fi Standards (802.11) Quick Reference",
        headers: ["Standard", "Wi-Fi Gen", "Frequency Band", "Key Features"],
        rows: [
          ["802.11a", "—", "5 GHz", "Up to 54 Mbps; OFDM; non-overlapping channels"],
          ["802.11b / g", "—", "2.4 GHz", "11 Mbps (b) / 54 Mbps (g); only channels 1, 6, 11 non-overlapping"],
          ["802.11n", "Wi-Fi 4", "2.4 & 5 GHz", "Introduced MIMO and 40 MHz channel bonding"],
          ["802.11ac", "Wi-Fi 5", "5 GHz only", "Downlink MU-MIMO, 80/160 MHz wide channels, beamforming"],
          ["802.11ax", "Wi-Fi 6 / 6E", "2.4, 5 & 6 GHz", "OFDMA, bidirectional MU-MIMO, Target Wake Time (TWT)"]
        ]
      },
      {
        title: "Switchport Mode Required by Wireless Device Type",
        headers: ["Device", "Switchport Mode", "Why?"],
        rows: [
          ["Lightweight AP (Local Mode)", "Access Port", "Only needs 1 VLAN (AP Management); CAPWAP tunnels all SSIDs to WLC"],
          ["Lightweight AP (FlexConnect)", "Trunk Port", "AP switches client VLANs locally onto the branch switch"],
          ["Wireless LAN Controller (WLC)", "Trunk Port", "Carries Management VLAN + all Dynamic Interface Client VLANs"],
          ["Autonomous AP", "Trunk Port", "Maps each SSID directly to a tagged 802.1Q VLAN"]
        ]
      }
    ],
    cliBlocks: [
      {
        title: "Switch Trunk for WLC, Access Port for Lightweight AP & DHCP Option 43",
        code: `! Switchport Connected to WLC (802.1Q Trunk carrying AP Mgmt + Client VLANs)
interface gigabitethernet 0/1
 switchport mode trunk
 switchport trunk native vlan 10
 switchport trunk allowed vlan 10,30,40,50

! Switchport Connected to Lightweight AP in Local Mode (Access Port!)
interface fastethernet 0/10
 switchport mode access
 switchport access vlan 10
 spanning-tree portfast

! DHCP Pool with Option 43 Pointing Lightweight APs to WLC (10.10.10.5)
ip dhcp pool AP_MGMT
 network 10.10.10.0 255.255.255.0
 default-router 10.10.10.1
 option 43 hex f1040a0a0a05`
      }
    ],
    examTips: [
      "Top CCNA Exam Question: A Lightweight AP in Centralized/Local mode connects to a switchport in ACCESS mode. The WLC itself connects to a TRUNK port!",
      "2.4 GHz non-overlapping channels are strictly 1, 6, and 11. Never place adjacent APs on channels 2, 3, or 4.",
      "Every new WLAN created in the Cisco WLC GUI is DISABLED by default — always verify the 'Status: Enabled' checkbox under WLAN > General!"
    ],
    externalLinks: [
      { label: "Cisco Wireless LAN Controller (WLC) Design Guide", url: "https://www.cisco.com/c/en/us/td/docs/wireless/controller/8-5/Enterprise-Mobility-8-5-Design-Guide/Enterprise_Mobility_8-5_Deployment_Guide.html" }
    ]
  },

  {
    id: "wlc-gui-simulator",
    icon: "🖥️",
    sectionCode: "2.0",
    sectionName: "2.0 Network Access",
    title: "Cisco WLC Web GUI Simulator & Wireless Config Lab",
    hasWlcGui: true,
    guiFirst: true,
    shortDesc: "Hands-on interactive Cisco WLC Web GUI — configure WLAN SSIDs, Dynamic VLAN Interfaces, WPA2/WPA3 Security, RADIUS AAA, QoS profiles, and AP Modes.",
    tags: ["Interactive GUI", "WLC", "WLANs", "VLAN Mapping", "RADIUS", "QoS", "FlexConnect"],
    overview:
      "The CCNA 200-301 exam frequently displays screenshots from the Cisco Wireless LAN Controller (WLC) Web GUI and asks where to configure SSIDs, dynamic VLAN interfaces, WPA2-Enterprise 802.1X RADIUS servers, Guest Web Auth, QoS profiles, and FlexConnect. Use the live Interactive Cisco WLC GUI below to practice every menu hands-on!",
    definitions: [
      {
        term: "Step 1: Controller → Interfaces (Dynamic VLAN Mapping)",
        badge: "WLC GUI Menu",
        summary: "Before creating a corporate or guest WLAN, create a Dynamic Interface tied to the target VLAN ID, IP/mask, default gateway, and DHCP server.",
        points: [
          "Management Interface: Used for WLC admin GUI/SSH, RADIUS communication, and CAPWAP AP termination.",
          "Virtual Interface (192.0.2.1): Used for DHCP relay, mobility management, and Guest Web Authentication redirects."
        ]
      },
      {
        term: "Step 2: Security → AAA → RADIUS Authentication",
        badge: "Required for WPA2/WPA3-Enterprise",
        summary: "Registers your external RADIUS server (e.g., Cisco ISE at 10.99.0.50 on UDP 1812) with a matching Shared Secret so WLANs can authenticate users via 802.1X.",
        points: [
          "After adding the RADIUS server under Security, select it inside each Enterprise WLAN under WLAN > Security > AAA Servers."
        ]
      },
      {
        term: "Step 3: WLANs → General, Security, QoS & Advanced",
        badge: "Core CCNA Exam Screen",
        summary: "Creates the broadcast SSID, maps it to a Dynamic VLAN Interface, enforces Layer 2/3 security, and assigns QoS priority.",
        points: [
          "General Tab: Profile Name, SSID, Status (MUST check Enabled!), Radio Policy, Interface/VLAN dropdown.",
          "Security > Layer 2: Choose WPA+WPA2 or WPA2/WPA3, AES encryption, and 802.1X (Enterprise) or PSK (Personal).",
          "Security > Layer 3: Enable Web Policy for Guest Captive Portal splash pages.",
          "QoS Tab: Platinum = Voice (DSCP EF), Gold = Video (AF41), Silver = Best Effort (default), Bronze = Background."
        ]
      },
      {
        term: "Step 4: Wireless → Access Points (AP Modes & RF)",
        badge: "AP Management",
        summary: "Monitors joined Lightweight APs, switches an AP between Local and FlexConnect mode, and verifies 2.4 GHz (1/6/11) and 5 GHz channel assignments.",
        points: [
          "Changing an AP's mode in a real WLC reboots the AP to apply the new mode."
        ]
      }
    ],
    tables: [
      {
        title: "Cisco WLC QoS Profiles (Know All 4 for CCNA!)",
        headers: ["WLC QoS Profile", "Traffic Type", "802.1p / WMM Priority", "Typical WLAN Use"],
        rows: [
          ["Platinum", "Voice (VoIP)", "Highest (Voice)", "Wireless IP Phones / VoWLAN"],
          ["Gold", "Video", "High (Video)", "Conference Rooms / Streaming"],
          ["Silver (Default)", "Best Effort", "Normal", "Standard Corporate Data Wi-Fi"],
          ["Bronze", "Background", "Lowest", "Guest Wi-Fi / Low-Priority IoT"]
        ]
      }
    ],
    cliBlocks: [
      {
        title: "Equivalent Cisco WLC CLI Verification Commands",
        code: `show wlan summary
show interface summary
show ap summary
show radius auth summary
show client summary`
      }
    ],
    examTips: [
      "CCNA GUI Trap #1: Under WLAN > General, Profile Name is internal to the WLC while SSID is what users see on their laptops/phones.",
      "CCNA GUI Trap #2: For Guest Wi-Fi QoS, select Bronze (Background) to prevent guests from starving corporate traffic; for Voice Wi-Fi, select Platinum (Voice).",
      "CCNA GUI Trap #3: To allow a branch AP to keep switching local traffic when the WAN to HQ fails, enable FlexConnect mode on the AP AND enable 'FlexConnect Local Switching' under WLAN > Advanced."
    ],
    externalLinks: [
      { label: "Cisco WLC Configuration Guide (WLANs & Security)", url: "https://www.cisco.com/c/en/us/td/docs/wireless/controller/8-10/config-guide/b_cg810/wireless_lans.html" }
    ]
  },

  {
    id: "fhrp-hsrp",
    icon: "🛡️",
    sectionCode: "3.0",
    sectionName: "3.0 IP Connectivity",
    title: "First-Hop Redundancy (HSRP, VRRP & GLBP)",
    shortDesc: "Eliminate single points of default-gateway failure using HSRP v1/v2, VRRP, and GLBP — virtual MACs, preemption, and interface tracking.",
    tags: ["HSRP", "VRRP", "GLBP", "Virtual IP", "Preempt", "Tracking"],
    overview:
      "First-Hop Redundancy Protocols (FHRPs) allow two or more routers to share a single Virtual IP and Virtual MAC address as the LAN's default gateway so end hosts stay online seamlessly if the active router fails.",
    definitions: [
      {
        term: "HSRP (Hot Standby Router Protocol)",
        badge: "Cisco Proprietary • Active / Standby",
        summary: "Elects ONE Active router to forward LAN traffic and ONE Standby router ready to take over immediately if Hello timers expire.",
        points: [
          "Default Priority = 100 (highest wins; tie-breaker = highest interface IP). Hello = 3s, Hold = 10s.",
          "Preemption is DISABLED by default — you MUST configure 'standby <grp> preempt' for a higher-priority router to reclaim Active status.",
          "HSRPv1: Groups 0–255, multicast 224.0.0.2, virtual MAC 0000.0c07.acXX.",
          "HSRPv2: Groups 0–4095, multicast 224.0.0.102, virtual MAC 0000.0c9f.fXXX, supports IPv6."
        ]
      },
      {
        term: "VRRP (Virtual Router Redundancy Protocol)",
        badge: "Open Standard (RFC 5798) • Master / Backup",
        summary: "Vendor-neutral equivalent of HSRP using Master and Backup router roles.",
        points: [
          "Default Priority = 100, Preemption is ENABLED by default, Hello = 1s.",
          "Multicast 224.0.0.18 (IP Protocol 112), Virtual MAC 0000.5e00.01XX."
        ]
      },
      {
        term: "GLBP (Gateway Load Balancing Protocol)",
        badge: "Cisco Proprietary • Active/Active",
        summary: "Provides both gateway redundancy AND simultaneous active-active load balancing across up to 4 routers in a single subnet.",
        points: [
          "AVG (Active Virtual Gateway): Assigns up to 4 different Virtual MACs to AVFs (Active Virtual Forwarders) and answers host ARP requests in round-robin fashion.",
          "Virtual MAC format: 0007.b400.XXYY."
        ]
      }
    ],
    tables: [
      {
        title: "FHRP Protocol Comparison Table",
        headers: ["Feature", "HSRPv2", "VRRP", "GLBP"],
        rows: [
          ["Standard", "Cisco Proprietary", "IETF Open Standard", "Cisco Proprietary"],
          ["Router Roles", "Active / Standby", "Master / Backup", "AVG / AVF (up to 4 active)"],
          ["Default Priority", "100 (highest wins)", "100 (highest wins)", "100 (highest wins)"],
          ["Preemption Default", "Disabled (must enable)", "Enabled by default", "Disabled (AVG)"],
          ["Multicast Address", "224.0.0.102 (v1: .2)", "224.0.0.18", "224.0.0.102"],
          ["Virtual MAC", "0000.0c9f.fXXX", "0000.5e00.01XX", "0007.b400.XXYY"]
        ]
      }
    ],
    cliBlocks: [
      {
        title: "HSRPv2 Active & Standby Router with Uplink Tracking",
        code: `! R1 (Active Gateway — Priority 150, Preempt, Decrement 60 on WAN loss)
interface gigabitethernet 0/0
 standby version 2
 standby 10 ip 10.10.10.1
 standby 10 priority 150
 standby 10 preempt
 standby 10 track 1 decrement 60

! R2 (Standby Gateway — Priority 100)
interface gigabitethernet 0/0
 standby version 2
 standby 10 ip 10.10.10.1
 standby 10 priority 100
 standby 10 preempt

! Verify HSRP State
show standby brief`
      }
    ],
    examTips: [
      "Remember the Virtual MAC prefixes — Cisco loves asking you to identify the protocol from a MAC address: 0000.0c07.ac = HSRPv1, 0000.0c9f.f = HSRPv2, 0000.5e00.01 = VRRP, 0007.b400 = GLBP.",
      "With tracking ('standby 10 track 1 decrement 60'), ensure (Active Priority - Decrement) drops BELOW Standby Priority so the Standby router cleanly preempts!"
    ],
    externalLinks: [
      { label: "Cisco HSRP Configuration Guide", url: "https://www.cisco.com/c/en/us/support/docs/ip/hot-standby-router-protocol-hsrp/9234-hsrpguidetoc.html" }
    ]
  },

  {
    id: "nat-dhcp-ntp",
    icon: "⚙️",
    sectionCode: "4.0",
    sectionName: "4.0 IP Services",
    title: "NAT / PAT, DHCPv4, DNS & NTP",
    shortDesc: "Static NAT, Dynamic NAT, PAT Overload, Inside/Outside Local & Global terms, DHCP DORA & Relay, and NTP Stratum hierarchy.",
    tags: ["NAT", "PAT", "DHCP", "Relay", "DNS", "NTP"],
    overview:
      "IP Services (Domain 4.0) tests essential infrastructure services that keep enterprise LANs reachable, synchronized, and connected to the public Internet.",
    definitions: [
      {
        term: "NAT Address Terminology",
        badge: "High-Yield Exam Favorite",
        summary: "Cisco defines 4 NAT viewpoints depending on whether the host is inside or outside your network and whether the IP is before or after translation.",
        points: [
          "Inside Local: Private IP assigned to an internal host (e.g., 192.168.10.15).",
          "Inside Global: Public IP representing that internal host to the Internet (e.g., 203.0.113.5).",
          "Outside Global: Real public IP of an external destination server (e.g., 8.8.8.8).",
          "Outside Local: IP address of an external host as it appears to the inside network (usually same as Outside Global)."
        ]
      },
      {
        term: "Static NAT, Dynamic NAT & PAT (Overload)",
        badge: "IPv4 Conservation",
        summary: "Translates private RFC 1918 addresses to public routable IPs at the Internet edge router.",
        points: [
          "Static NAT: Permanent 1-to-1 mapping (used for publishing DMZ web/mail servers).",
          "Dynamic NAT: Many-to-many mapping from a pool of public IPs (first-come, first-served).",
          "PAT (NAT Overload): Many-to-one mapping using unique TCP/UDP source port numbers — allows thousands of internal users to share ONE public IP!"
        ]
      },
      {
        term: "DHCPv4 (DORA) & DHCP Relay",
        badge: "UDP 67 / 68",
        summary: "Automatically leases IP address, subnet mask, default gateway, and DNS servers to hosts using the 4-step DORA broadcast sequence: Discover → Offer → Request → Acknowledge.",
        points: [
          "Because routers block Layer 3 broadcasts, a branch router needs 'ip helper-address <DHCP-server-IP>' on its LAN interface to convert DHCP Discover broadcasts into unicast packets sent to a central DHCP server."
        ]
      },
      {
        term: "NTP (Network Time Protocol)",
        badge: "UDP 123 • Stratum 0–15",
        summary: "Synchronizes clocks across routers, switches, and servers so Syslog timestamps and security certificates align accurately.",
        points: [
          "Stratum 0 = Atomic/GPS reference clock. Stratum 1 = Server directly attached to Stratum 0. Lower stratum = more authoritative.",
          "Stratum 16 = Unsynchronized (clock cannot be trusted)."
        ]
      }
    ],
    tables: [
      {
        title: "DHCPv4 DORA Message Flow",
        headers: ["Step", "Message", "Direction", "Destination IP"],
        rows: [
          ["1", "Discover", "Client → Server", "255.255.255.255 (Broadcast)"],
          ["2", "Offer", "Server → Client", "Broadcast or Unicast"],
          ["3", "Request", "Client → Server", "255.255.255.255 (Broadcast)"],
          ["4", "Acknowledge (ACK)", "Server → Client", "Broadcast or Unicast"]
        ]
      }
    ],
    cliBlocks: [
      {
        title: "PAT Overload, Static NAT, DHCP Server/Relay & Authenticated NTP",
        code: `! PAT Overload + Static NAT
interface gigabitethernet 0/0
 ip nat inside
interface gigabitethernet 0/1
 ip nat outside
access-list 1 permit 192.168.50.0 0.0.0.255
ip nat inside source list 1 interface gigabitethernet 0/1 overload
ip nat inside source static 192.168.100.10 203.0.113.5

! DHCPv4 Server Pool + Branch Relay
ip dhcp excluded-address 192.168.30.1 192.168.30.10
ip dhcp pool BRANCH_LAN
 network 192.168.30.0 255.255.255.0
 default-router 192.168.30.1
 dns-server 8.8.8.8
! On Branch Router LAN interface:
interface gigabitethernet 0/0
 ip helper-address 10.0.0.1

! NTP Client & Master
ntp master 2
ntp server 10.0.0.1

! Verification
show ip nat translations
show ip dhcp binding
show ntp associations`
      }
    ],
    examTips: [
      "Always verify 'ip nat inside' and 'ip nat outside' are applied to the correct interfaces — forgetting either is the #1 NAT lab mistake!",
      "Always configure 'ip dhcp excluded-address' BEFORE or alongside creating a DHCP pool so the router never leases out its own gateway IP or server IPs."
    ],
    externalLinks: [
      { label: "Cisco NAT Configuration Guide", url: "https://www.cisco.com/c/en/us/support/docs/ip/network-address-translation-nat/13772-12.html" }
    ]
  },

  {
    id: "syslog-snmp-qos-cdp",
    icon: "📊",
    sectionCode: "4.0",
    sectionName: "4.0 IP Services",
    title: "Syslog, SNMP, QoS & CDP / LLDP",
    shortDesc: "Syslog severity levels 0–7, SNMPv2c vs. SNMPv3 authPriv, QoS PHB/DSCP markings, and CDP vs. LLDP neighbor discovery.",
    tags: ["Syslog", "SNMPv3", "QoS", "DSCP", "CDP", "LLDP"],
    overview:
      "Visibility, monitoring, traffic prioritization, and neighbor discovery are core day-to-day network operations topics tested directly in Domain 4.0 and Domain 2.0.",
    definitions: [
      {
        term: "Syslog (UDP 514)",
        badge: "Levels 0–7 (Lower = More Severe)",
        summary: "Centralized event logging protocol. Configuring a severity level (e.g., 'logging trap warnings' = level 4) sends that level AND all lower-numbered (more severe) levels (0, 1, 2, 3, 4).",
        points: [
          "Mnemonic for 0–7: Every Awesome Cisco Engineer Will Need Icecream Daily (Emergencies, Alerts, Critical, Errors, Warnings, Notifications, Informational, Debugging)."
        ]
      },
      {
        term: "SNMP (Simple Network Management Protocol)",
        badge: "UDP 161 / 162 • MIB & OIDs",
        summary: "Monitors and manages network devices via an NMS (Manager), SNMP Agents, and MIB variables identified by OIDs.",
        points: [
          "SNMPv1 / v2c: Uses clear-text community strings (RO = Read-Only, RW = Read-Write) — insecure.",
          "SNMPv3: Adds username-based authentication (MD5/SHA) and encryption (DES/3DES/AES) with 3 security levels: noAuthNoPriv, authNoPriv, and authPriv (most secure!).",
          "Traps (unconfirmed) vs. Informs (confirmed with ACK) are sent from Agent to Manager on UDP 162."
        ]
      },
      {
        term: "QoS (Quality of Service)",
        badge: "DSCP (L3) • CoS (L2)",
        summary: "Prioritizes delay-sensitive traffic like Voice (target <150ms latency, <30ms jitter, <1% packet loss) and Video over bulk data transfers during congestion.",
        points: [
          "Classification & Marking: Trust boundaries are set as close to the source as possible (IP phone / access switch). Voice uses DSCP EF (46) and CoS 5.",
          "Policing: Immediately drops (or re-marks) excess traffic above a rate limit.",
          "Shaping: Buffers/delays excess traffic in a queue to smooth bursts (better for WAN links)."
        ]
      },
      {
        term: "CDP vs. LLDP",
        badge: "Layer 2 Discovery Protocols",
        summary: "Discover directly connected neighboring devices (hostname, local/remote interfaces, platform, management IP, native VLAN).",
        points: [
          "CDP (Cisco Discovery Protocol): Cisco proprietary, enabled by default, 60s timer / 180s holdtime.",
          "LLDP (IEEE 802.1AB): Vendor-neutral open standard, disabled by default on Cisco IOS, 30s timer / 120s holdtime.",
          "Security Best Practice: Disable CDP/LLDP on untrusted Internet/WAN and external user ports."
        ]
      }
    ],
    tables: [
      {
        title: "Syslog Severity Levels (0–7)",
        headers: ["Level", "Keyword", "Meaning", "Included When Trap = 4?"],
        rows: [
          ["0", "Emergencies", "System is unusable", "Yes ✓"],
          ["1", "Alerts", "Immediate action needed", "Yes ✓"],
          ["2", "Critical", "Critical conditions", "Yes ✓"],
          ["3", "Errors", "Error conditions", "Yes ✓"],
          ["4", "Warnings", "Warning conditions", "Yes ✓"],
          ["5", "Notifications", "Normal but significant condition", "No"],
          ["6", "Informational", "Informational messages", "No"],
          ["7", "Debugging", "Debug-level messages", "No"]
        ]
      },
      {
        title: "SNMPv3 Security Levels",
        headers: ["Security Level", "Authentication", "Encryption (Privacy)", "Security Rating"],
        rows: [
          ["noAuthNoPriv", "Username only", "None", "Low"],
          ["authNoPriv", "MD5 or SHA", "None", "Medium"],
          ["authPriv", "MD5 or SHA", "DES, 3DES, or AES", "Highest (Recommended)"]
        ]
      }
    ],
    cliBlocks: [
      {
        title: "Syslog, SNMPv3, QoS Trust & CDP/LLDP Configuration",
        code: `! Syslog Server & Severity Trap
logging host 10.1.1.60
logging trap informational
service timestamps log datetime msec

! SNMPv3 authPriv (SHA + AES 128)
snmp-server group NOC v3 priv
snmp-server user netmon NOC v3 auth sha AuthPass123 priv aes 128 PrivPass123

! QoS Trust DSCP on Uplink
mls qos
interface gigabitethernet 0/1
 mls qos trust dscp

! CDP & LLDP Control
no cdp run
lldp run
interface gigabitethernet 0/2
 lldp transmit
 lldp receive

! Verification
show cdp neighbors detail
show lldp neighbors detail`
      }
    ],
    examTips: [
      "Remember the key Policing vs. Shaping difference: Policing DROPS excess packets immediately (causes TCP retransmissions), whereas Shaping QUEUES/BUFFERS excess packets to smooth traffic.",
      "In Syslog, 'logging trap warnings' (4) logs levels 0, 1, 2, 3, and 4 — NEVER 5, 6, or 7!"
    ],
    externalLinks: [
      { label: "Cisco SNMPv3 Configuration Guide", url: "https://www.cisco.com/c/en/us/support/docs/ip/simple-network-management-protocol-snmp/20370-snmpsecurity-20370.html" }
    ]
  },

  {
    id: "acls-ssh-aaa",
    icon: "🔐",
    sectionCode: "5.0",
    sectionName: "5.0 Security Fundamentals",
    title: "Access Control Lists (ACLs), SSHv2 & AAA",
    shortDesc: "Standard vs. Extended ACL rules, placement strategy, wildcard masks, full SSHv2 device hardening, and TACACS+ vs. RADIUS.",
    tags: ["ACL", "Wildcard", "SSHv2", "VTY", "AAA", "TACACS+", "RADIUS"],
    overview:
      "Domain 5.0 (Security Fundamentals — 15% of CCNA) heavily tests ACL packet filtering, VTY management lockdown with SSHv2, and centralized AAA authentication.",
    definitions: [
      {
        term: "Standard ACLs (1–99, 1300–1999)",
        badge: "Source IP Only",
        summary: "Filters traffic strictly by Source IPv4 address. Best placed CLOSE TO THE DESTINATION to avoid accidentally blocking legitimate traffic to other subnets.",
        points: [
          "Also used to match traffic for NAT ('ip nat inside source list 1') and VTY remote access ('access-class MGMT_SSH in')."
        ]
      },
      {
        term: "Extended ACLs (100–199, 2000–2699)",
        badge: "Src/Dst IP + Protocol + Ports",
        summary: "Filters traffic granularly by Protocol (IP, TCP, UDP, ICMP), Source IP, Destination IP, and Source/Destination Port numbers. Best placed CLOSE TO THE SOURCE so unwanted traffic is dropped early.",
        points: [
          "Processed top-down sequentially — FIRST MATCH WINS!",
          "Every ACL ends with an invisible IMPLICIT DENY ANY; if you only write deny statements, ALL traffic is dropped unless you add 'permit ip any any'!"
        ]
      },
      {
        term: "SSHv2 Device Hardening",
        badge: "TCP 22 • Encrypted CLI",
        summary: "Replaces insecure clear-text Telnet (TCP 23) for remote router/switch administration.",
        points: [
          "Mandatory Prerequisites: Non-default Hostname, 'ip domain-name', local user ('username ... secret ...'), RSA keypair ('crypto key generate rsa modulus 2048'), 'ip ssh version 2', and VTY 'login local' + 'transport input ssh'."
        ]
      },
      {
        term: "AAA — TACACS+ vs. RADIUS",
        badge: "Authentication • Authorization • Accounting",
        summary: "Centralizes admin and user access control onto an identity server like Cisco ISE.",
        points: [
          "TACACS+ (Cisco, TCP 49): Encrypts the ENTIRE packet body, separates Authentication/Authorization/Accounting, preferred for network device CLI admin (per-command authorization).",
          "RADIUS (Open standard, UDP 1812/1813 or 1645/1646): Encrypts ONLY the password, combines Authentication + Authorization, preferred for 802.1X Wi-Fi and VPN end-user access."
        ]
      }
    ],
    tables: [
      {
        title: "Standard vs. Extended ACL Summary",
        headers: ["Attribute", "Standard ACL", "Extended ACL"],
        rows: [
          ["Number Ranges", "1–99, 1300–1999 (or Named)", "100–199, 2000–2699 (or Named)"],
          ["Matches On", "Source IP only", "Protocol, Src IP, Dst IP, TCP/UDP Ports"],
          ["Best Placement", "Closest to Destination", "Closest to Source"],
          ["Interface Command", "ip access-group <id/name> in|out", "ip access-group <id/name> in|out"],
          ["VTY Command", "access-class <id/name> in", "Standard preferred on VTY"]
        ]
      }
    ],
    cliBlocks: [
      {
        title: "Extended ACL, VTY ACL & Complete SSHv2 Hardening",
        code: `! Extended ACL Blocking HTTP from VLAN 10 to Web Server, Permitting All Else
access-list 100 deny tcp 192.168.10.0 0.0.0.255 host 10.10.50.10 eq 80
access-list 100 permit ip any any
interface gigabitethernet 0/0
 ip access-group 100 in

! Complete SSHv2 Hardening + VTY Standard ACL
hostname R1-EDGE
enable secret CiscoEn123
service password-encryption
ip domain-name corp.local
username admin secret CiscoAdm123
crypto key generate rsa modulus 2048
ip ssh version 2
ip access-list standard MGMT_SSH
 permit 10.99.0.0 0.0.0.255
line vty 0 15
 access-class MGMT_SSH in
 login local
 transport input ssh

! Verification
show access-lists
show ip ssh`
      }
    ],
    examTips: [
      "Watch out for 'host' vs 'any' shortcuts: 'host 10.1.1.5' = '10.1.1.5 0.0.0.0', and 'any' = '0.0.0.0 255.255.255.255'.",
      "Only ONE inbound and ONE outbound IPv4 ACL can be applied per interface at a time.",
      "Always place MORE SPECIFIC rules (e.g., 'deny host 192.168.10.5') ABOVE broader rules ('permit 192.168.10.0 0.0.0.255') because the first match stops evaluation!"
    ],
    externalLinks: [
      { label: "Cisco IP Access List Configuration Guide", url: "https://www.cisco.com/c/en/us/support/docs/security/ios-firewall/23602-confaccesslists.html" }
    ]
  },

  {
    id: "l2-security-vpns",
    icon: "🧱",
    sectionCode: "5.0",
    sectionName: "5.0 Security Fundamentals",
    title: "Layer 2 Security & VPNs (Port Security, Snooping, DAI)",
    shortDesc: "Port Security violation modes (Protect/Restrict/Shutdown), DHCP Snooping, Dynamic ARP Inspection, common attacks, and Site-to-Site IPsec VPNs.",
    tags: ["Port Security", "DHCP Snooping", "DAI", "IPsec", "VPN", "Attacks"],
    overview:
      "Hardening switch access ports stops local Layer 2 attacks like MAC flooding, rogue DHCP servers, and ARP spoofing man-in-the-middle attacks before they compromise the network.",
    definitions: [
      {
        term: "Port Security",
        badge: "Stops MAC Flooding & Unauthorized Devices",
        summary: "Limits the maximum number of MAC addresses allowed on an access port (default max = 1, default violation = Shutdown). Requires static access mode ('switchport mode access').",
        points: [
          "Sticky MAC learning ('switchport port-security mac-address sticky') dynamically learns connected MACs and writes them into the running-config."
        ]
      },
      {
        term: "DHCP Snooping",
        badge: "Stops Rogue DHCP Servers",
        summary: "Classifies switchports as Trusted (uplinks toward legitimate DHCP servers) or Untrusted (all ports by default, facing users). Drops DHCP Offer/ACK messages arriving on untrusted ports.",
        points: [
          "Builds the DHCP Snooping Binding Database (MAC + IP + VLAN + Interface) which DAI relies on!",
          "Tip: Disable Option 82 insertion ('no ip dhcp snooping information option') on standalone L2 switches if the DHCP server rejects it."
        ]
      },
      {
        term: "DAI (Dynamic ARP Inspection)",
        badge: "Stops ARP Spoofing / MITM",
        summary: "Intercepts and validates every ARP packet on untrusted ports against the DHCP Snooping Binding Database (or static ARP ACLs), dropping forged ARP replies.",
        points: [
          "Requires DHCP Snooping enabled first! Trust uplinks to routers and other switches ('ip arp inspection trust')."
        ]
      },
      {
        term: "Site-to-Site IPsec vs. Remote-Access SSL VPN",
        badge: "Encrypted WAN Tunnels",
        summary: "VPNs provide confidentiality (AES), integrity (SHA-256), and authentication across untrusted public networks like the Internet.",
        points: [
          "Site-to-Site IPsec: Connects branch offices/HQ permanently (router-to-router / firewall-to-firewall); no client software needed on PCs.",
          "Remote-Access TLS/SSL VPN: Connects individual traveling/home users via client software (e.g., Cisco Secure Client / AnyConnect) over TCP 443."
        ]
      }
    ],
    tables: [
      {
        title: "Port Security Violation Modes Comparison",
        headers: ["Violation Mode", "Drops Unauthorized Frames?", "Sends Syslog / SNMP Trap?", "Increments Violation Counter?", "Disables Port (err-disabled)?"],
        rows: [
          ["Protect", "Yes ✓", "No ✕", "No ✕", "No (stays up)"],
          ["Restrict", "Yes ✓", "Yes ✓", "Yes ✓", "No (stays up)"],
          ["Shutdown (Default)", "Yes ✓", "Yes ✓", "Yes ✓", "Yes (err-disabled — needs shut / no shut)"]
        ]
      }
    ],
    cliBlocks: [
      {
        title: "Defense-in-Depth Layer 2 Security (Port Security + Snooping + DAI)",
        code: `! Port Security on Access Port
interface fastethernet 0/1
 switchport mode access
 switchport access vlan 10
 switchport port-security
 switchport port-security maximum 2
 switchport port-security mac-address sticky
 switchport port-security violation restrict

! DHCP Snooping + Dynamic ARP Inspection (VLAN 10)
ip dhcp snooping
ip dhcp snooping vlan 10
ip arp inspection vlan 10
ip arp inspection validate src-mac dst-mac

! Trust Uplink to Distribution Switch / Router / DHCP Server
interface gigabitethernet 0/1
 ip dhcp snooping trust
 ip arp inspection trust

! Rate-limit Untrusted User Port
interface fastethernet 0/2
 ip dhcp snooping limit rate 15

! Verification
show port-security interface fa0/1
show ip dhcp snooping binding
show ip arp inspection interfaces`
      }
    ],
    examTips: [
      "Memorize the Port Security table! Protect = silent drop (no log, no counter). Restrict = drop + log + counter (port stays UP). Shutdown = err-disabled (default mode).",
      "DHCP Snooping & DAI BOTH default every port to UNTRUSTED — always remember to configure 'trust' on trunks and uplinks toward the legitimate DHCP server and gateway!"
    ],
    externalLinks: [
      { label: "Cisco Catalyst Port Security & DAI Guide", url: "https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9200/software/release/17-9/configuration_guide/sec/b_179_sec_9200_cg.html" }
    ]
  },

  {
    id: "automation-sdn-apis",
    icon: "🤖",
    sectionCode: "6.0",
    sectionName: "6.0 Automation & Programmability",
    title: "Network Automation, SDN, REST APIs & JSON",
    shortDesc: "Controller-based SDN (Underlay/Overlay/Fabric), Cisco Catalyst Center, REST CRUD & HTTP codes, JSON/YAML syntax, and Ansible vs. Puppet vs. Chef.",
    tags: ["SDN", "Catalyst Center", "REST API", "JSON", "Ansible", "Puppet", "Chef"],
    overview:
      "Automation and Programmability accounts for 10% of the CCNA 200-301 exam — and is one of the easiest sections to score 100% on once you master SDN planes, REST HTTP methods, JSON syntax, and the Ansible/Puppet/Chef differences.",
    definitions: [
      {
        term: "SDN Planes & Northbound / Southbound APIs",
        badge: "Controller-Based Networking",
        summary: "Centralizes the Control Plane inside a software controller (like Cisco Catalyst Center / DNA Center) instead of configuring devices one-by-one via CLI.",
        points: [
          "Control Plane = Brains (routing protocols, STP, decision-making).",
          "Data Plane = Forwarding (moving packets/frames via CEF/ASICs).",
          "Management Plane = Admin access (SSH, SNMP, Syslog, RESTCONF).",
          "Northbound APIs (NBIs): Connect applications to the controller (usually REST APIs with JSON).",
          "Southbound APIs (SBIs): Connect the controller down to network devices (NETCONF, RESTCONF, OpenFlow, SSH)."
        ]
      },
      {
        term: "SD-Access: Underlay, Overlay & Fabric",
        badge: "Cisco Catalyst Center",
        summary: "Cisco's intent-based campus architecture decouples physical connectivity from logical user policies.",
        points: [
          "Underlay: Physical routers/switches providing IP reachability (typically routed via IS-IS or OSPF).",
          "Overlay: Virtual tunnels built on top of the underlay using VXLAN (Data Plane), LISP (Control Plane), and Cisco TrustSec SGTs (Policy Plane)."
        ]
      },
      {
        term: "REST APIs & JSON Data Format",
        badge: "HTTP / HTTPS • Stateless",
        summary: "Representational State Transfer APIs use standard HTTP verbs (CRUD) and lightweight JSON key-value payloads.",
        points: [
          "JSON Rules: Keys and strings MUST use double quotes (\"key\": \"value\"); Objects use { }, Arrays/Lists use [ ], Booleans (true/false) and numbers have NO quotes.",
          "Common Headers: Content-Type: application/yang-data+json (RESTCONF) or application/json."
        ]
      },
      {
        term: "Configuration Management: Ansible, Puppet & Chef",
        badge: "Infrastructure as Code",
        summary: "Automate consistent configuration across hundreds of routers and switches from declarative templates.",
        points: [
          "Ansible: AGENTLESS (connects over SSH/NETCONF), Push model, written in Python, uses human-readable YAML Playbooks — the #1 network automation tool!",
          "Puppet: Agent-based (or proxy), Pull model (TCP 8140), written in Ruby, uses Manifests.",
          "Chef: Agent-based, Pull model (TCP 10002), written in Ruby, uses Recipes & Cookbooks."
        ]
      }
    ],
    tables: [
      {
        title: "Ansible vs. Puppet vs. Chef Comparison",
        headers: ["Tool", "Architecture", "Model", "Language", "Config Files", "Protocol"],
        rows: [
          ["Ansible", "Agentless ✓", "Push", "Python", "Playbooks (YAML) + Inventory", "SSH / NETCONF / REST"],
          ["Puppet", "Agent-based", "Pull", "Ruby (DSL)", "Manifests", "HTTP/REST (TCP 8140)"],
          ["Chef", "Agent-based", "Pull", "Ruby (DSL)", "Recipes & Cookbooks", "HTTP/REST (TCP 10002)"]
        ]
      },
      {
        title: "REST API CRUD Methods & HTTP Status Codes",
        headers: ["HTTP Method", "CRUD Action", "Key HTTP Status Codes"],
        rows: [
          ["GET", "Read / Retrieve resource", "200 OK (Success)"],
          ["POST", "Create new resource", "201 Created (Resource created)"],
          ["PUT", "Replace / Update entire resource", "204 No Content (Deleted/Updated)"],
          ["PATCH", "Partially modify resource", "400 Bad Request • 401 Unauthorized • 403 Forbidden"],
          ["DELETE", "Remove resource", "404 Not Found • 500 Internal Server Error"]
        ]
      }
    ],
    cliBlocks: [
      {
        title: "Enable RESTCONF & NETCONF-YANG on Cisco IOS-XE",
        code: `! Prepare IOS-XE Router for Catalyst Center / RESTCONF APIs
ip domain-name sdn.local
username apiadmin privilege 15 secret ApiPass123
ip http secure-server
restconf
netconf-yang

! Verify API Daemons
show platform software yang-management process`
      }
    ],
    examTips: [
      "Instant Exam Winner: If a question asks which configuration management tool is AGENTLESS, uses SSH, and uses YAML playbooks → the answer is ALWAYS Ansible!",
      "Valid JSON check: Watch for trailing commas (INVALID!), single quotes (INVALID!), or unquoted keys (INVALID!).",
      "REST Status Codes: 2xx = Success, 3xx = Redirect, 4xx = Client Error (401 = not logged in, 403 = logged in but no permission, 404 = wrong URL), 5xx = Server Error."
    ],
    externalLinks: [
      { label: "Cisco DevNet — Networking Automation Docs", url: "https://developer.cisco.com/networking/" }
    ]
  },

  {
    id: "ios-cli-master-cheatsheet",
    icon: "💻",
    sectionCode: "1.0",
    sectionName: "All CCNA Domains",
    title: "Master Cisco IOS CLI & Show Commands Cheat Sheet",
    shortDesc: "Essential navigation modes, shortcuts, copy-paste lab templates, and every high-yield Cisco IOS 'show' troubleshooting command.",
    tags: ["IOS CLI", "Shortcuts", "Show Commands", "Save Config", "Labs"],
    overview:
      "Master every Cisco IOS prompt mode, command abbreviation, save command, and verification 'show' command needed to crush all 6 Packet Tracer labs in both Mock Exams and Proctored Mode.",
    definitions: [
      {
        term: "Cisco IOS Command Modes",
        badge: "Prompt Navigation",
        summary: "IOS organizes commands into hierarchical security and configuration modes indicated by the CLI prompt.",
        points: [
          "Router> — User EXEC (basic monitoring: ping, traceroute, enable).",
          "Router# — Privileged EXEC (full show, debug, copy run start / wr, configure terminal).",
          "Router(config)# — Global Configuration (hostname, vlan, ip route, access-list, router ospf).",
          "Router(config-if)# — Interface Configuration (ip address, no shutdown, switchport, ip ospf).",
          "Use 'exit' to go up one level, 'end' (or Ctrl+Z) to jump straight back to Privileged EXEC (#), and 'do <cmd>' to run show/wr from config mode!"
        ]
      },
      {
        term: "Mandatory Config Save Commands",
        badge: "Never Forget on Exam Labs!",
        summary: "Changes you type only modify the volatile Running-Config (RAM). Always save to NVRAM Startup-Config before leaving any lab device!",
        points: [
          "Privileged EXEC (#): copy running-config startup-config (short: copy run start) or write memory (short: wr).",
          "From any Config mode: do wr or do copy run start."
        ]
      }
    ],
    tables: [
      {
        title: "Top 15 High-Yield Cisco IOS Troubleshooting 'show' Commands",
        headers: ["Command", "Short Form", "What It Verifies"],
        rows: [
          ["show running-config", "sh run", "Current active configuration in RAM"],
          ["show ip interface brief", "sh ip int br", "IPv4 addresses and Layer 1/Layer 2 (up/up) status"],
          ["show ipv6 interface brief", "sh ipv6 int br", "IPv6 Global & Link-Local addresses and status"],
          ["show ip route", "sh ip ro", "IPv4 routing table (C, L, S, O, D, R, B codes)"],
          ["show ip ospf neighbor", "sh ip os ne", "OSPF neighbor adjacencies (FULL/DR, BDR, DROTHER)"],
          ["show vlan brief", "sh vl br", "VLAN IDs, names, and assigned access ports"],
          ["show interfaces trunk", "sh int tr", "Active 802.1Q trunks, Native VLAN, Allowed VLANs"],
          ["show etherchannel summary", "sh eth sum", "Port-Channel status (SU) and member ports (P/I/s)"],
          ["show spanning-tree", "sh sp", "Root Bridge ID, local BID, and Root/Designated/Blocking roles"],
          ["show access-lists", "sh ac", "Configured ACL entries and hit-count matches"],
          ["show ip nat translations", "sh ip nat tr", "Active Static/Dynamic NAT and PAT port mappings"],
          ["show ip dhcp binding", "sh ip dh bi", "Leased client IP-to-MAC DHCP bindings"],
          ["show standby brief", "sh st br", "HSRP Group, Priority, Active/Standby state, Virtual IP"],
          ["show port-security", "sh po", "Max MACs, current count, violation counts & mode"],
          ["show cdp neighbors detail", "sh cd ne de", "Directly connected Cisco neighbor IPs, platforms & ports"]
        ]
      }
    ],
    cliBlocks: [
      {
        title: "Fastest Exam IOS Shorthands (All Supported in This Simulator!)",
        code: `en                          ! enable
conf t                      ! configure terminal
int g0/0                    ! interface gigabitethernet 0/0
int ra g0/1 - 2             ! interface range gigabitethernet 0/1 - 2
no sh                       ! no shutdown
sw mo ac                    ! switchport mode access
sw ac vl 10                 ! switchport access vlan 10
sw mo tr                    ! switchport mode trunk
sw tr na vl 99              ! switchport trunk native vlan 99
sw tr al vl 10,20           ! switchport trunk allowed vlan 10,20
ch 1 mo active              ! channel-group 1 mode active
ex                          ! exit
do sh run                   ! inspect config without leaving config mode
do wr                       ! save config from any config mode!`
      }
    ],
    examTips: [
      "Use '?' at ANY point in the CLI (e.g., 'ip ?', 'sw tr ?', 'show ip ?') to inspect valid next keywords — context-sensitive help works on the real CCNA exam too!",
      "Use 'do wr' right before switching devices so you never lose points for an unsaved running-config."
    ],
    externalLinks: [
      { label: "Cisco IOS Command Lookup Reference", url: "https://www.cisco.com/c/en/us/support/ios-nx-os-software/ios-15-5m-t/products-command-reference-list.html" }
    ]
  }
];
