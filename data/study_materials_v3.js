// CCNA 200-301 v1.1 Complete Official Curriculum Pack (v3)
// Maps official Cisco blueprint objective codes (1.1-6.7) onto all guides
// and adds 8 dedicated curriculum guides -> 24 total guides covering 100% of CCNA 200-301 v1.1.
(function () {
  if (!Array.isArray(window.CCNA_STUDY_TOPICS)) return;

  // Map official CCNA 200-301 v1.1 blueprint objective codes to the existing 16 guides
  const EXISTING_BLUEPRINT_MAP = {
    "routing-protocols": "3.1, 3.2, 3.4",
    "osi-ports-cabling": "1.1, 1.4, 1.5",
    "subnetting-ipv6": "1.6, 1.7, 1.8, 1.9",
    "vlans-trunks-intervlan": "2.1, 2.2, 3.1",
    "stp-etherchannel": "2.4, 2.5",
    "wireless-wlc": "1.10, 2.6, 2.7, 2.8",
    "wlc-gui-simulator": "2.9",
    "fhrp-hsrp": "3.5",
    "nat-dhcp-ntp": "4.1, 4.2, 4.3, 4.6",
    "syslog-snmp-qos-cdp": "2.3, 4.4, 4.5, 4.7",
    "acls-ssh-aaa": "4.8, 5.2, 5.5, 5.6",
    "l2-security-vpns": "5.4, 5.7, 5.8",
    "automation-sdn-apis": "6.1, 6.2, 6.5, 6.6, 6.7",
    "ios-cli-master-cheatsheet": "1.1–6.7 CLI",
    "ccna-exam-traps-forensics": "1.1–6.7 Forensics",
    "end-to-end-packet-walk": "1.5, 2.1, 3.1, 4.1",
  };

  window.CCNA_STUDY_TOPICS.forEach((t) => {
    if (EXISTING_BLUEPRINT_MAP[t.id]) {
      t.blueprintCodes = EXISTING_BLUEPRINT_MAP[t.id];
    }
  });

  // 8 New Official CCNA 200-301 v1.1 Curriculum Guides (Guides 17–24)
  const NEW_CURRICULUM_GUIDES = [
    {
      id: "architectures-virtualization-cloud",
      icon: "🏛️",
      sectionCode: "1.0",
      sectionName: "1.0 Network Fundamentals",
      blueprintCodes: "1.1, 1.2, 1.11, 1.13",
      diagramType: "automation",
      title: "Enterprise Architectures, Virtualization & Cloud (1.2 / 1.11)",
      shortDesc: "2-Tier Collapsed Core, 3-Tier Campus, Spine-and-Leaf Clos Data Center, WAN, SOHO, On-Prem vs Cloud, Type 1/2 Hypervisors, Containers, NFV, and IaaS/PaaS/SaaS.",
      tags: ["3-Tier", "Collapsed Core", "Spine-Leaf", "NFV", "Hypervisors", "Containers", "IaaS/PaaS/SaaS"],
      overview:
        "CCNA Objective 1.2 and 1.11 test how modern campus, branch, and data center networks are architected and how server virtualization, containers, NFV, and cloud service models interact with physical Layer 2/3 switching.",
      definitions: [
        {
          term: "3-Tier vs 2-Tier (Collapsed Core) Campus Design",
          badge: "Objective 1.2",
          summary: "3-Tier separates Access (PoE, user ports, Port Security), Distribution (L3 routing, ACLs, STP root, FHRP), and Core (ultra-fast L3 switching with zero ACLs). 2-Tier collapses Core + Distribution into one redundant pair for small/medium campuses.",
          points: [
            "Never place complex ACLs or packet filtering in the Core layer — keep Core switching at maximum line rate.",
            "Distribution layer summarizes routes toward the Core and enforces inter-VLAN policy."
          ]
        },
        {
          term: "Spine-and-Leaf (Clos) Data Center Fabric",
          badge: "Objective 1.2",
          summary: "Every Leaf switch connects to every Spine switch via Layer 3 ECMP links — guaranteeing deterministic 2-hop east-west latency (Leaf -> Spine -> Leaf) with zero STP blocked ports.",
          points: [
            "Servers, firewalls, and WAN edge routers attach ONLY to Leaf / Border Leaf switches — NEVER directly to Spine switches.",
            "No Spine-to-Spine or Leaf-to-Leaf links for regular forwarding; scale horizontally by adding more Leafs or Spines."
          ]
        },
        {
          term: "Hypervisors (Type 1 vs Type 2), Containers & NFV",
          badge: "Objective 1.11",
          summary: "Type 1 bare-metal hypervisors (ESXi, KVM, Hyper-V) run directly on server hardware; Type 2 (VirtualBox, VMware Workstation) run on a host OS. Containers (Docker) share the host OS kernel for lightweight speed. NFV runs routers/firewalls/WLCs as software VMs.",
          points: [
            "Hypervisor vSwitches connect VMs at Layer 2 and require 802.1Q TRUNK links to physical Top-of-Rack switches when hosting multi-VLAN VMs."
          ]
        },
        {
          term: "Cloud Models (IaaS, PaaS, SaaS, Hybrid)",
          badge: "Objective 1.2 / 1.11",
          summary: "IaaS provides virtual machines/VPCs/storage (you manage OS & apps); PaaS provides managed runtimes/DBs (you deploy code); SaaS delivers finished software (Webex, M365). Hybrid Cloud links on-prem private infrastructure with public cloud via VPN/dedicated WAN.",
          points: [
            "NIST cloud traits: On-Demand Self-Service, Broad Network Access, Resource Pooling, Rapid Elasticity, Measured Service."
          ]
        }
      ],
      tables: [
        {
          title: "Enterprise Topology Comparison",
          headers: ["Architecture", "Primary Use Case", "Key Design Rule"],
          rows: [
            ["3-Tier Campus", "Large multi-building campuses", "Fast Core (no ACLs), Policy in Distribution, PoE/Access at Edge"],
            ["2-Tier (Collapsed Core)", "Small-to-medium campuses", "Combines Core + Distribution to save cost while keeping redundancy"],
            ["Spine-and-Leaf", "Modern Data Centers (East-West)", "Every Leaf to every Spine; L3 ECMP; endpoints on Leaf only"],
            ["SOHO / Branch", "Small Office / Home Office", "Integrated router/switch/AP/firewall + broadband/LTE WAN"]
          ]
        }
      ],
      examTraps: [
        {
          trap: "Connecting a Server Directly to a Spine Switch or Adding Leaf-to-Leaf Links",
          why: "Breaks deterministic 2-hop east-west latency and violates Clos fabric scaling.",
          fix: "Endpoints ALWAYS connect to Leaf switches; Border Leafs handle WAN/firewall handoff."
        },
        {
          trap: "Connecting an ESXi Host to an Access Port Instead of an 802.1Q Trunk",
          why: "A hypervisor hosts VMs in multiple VLANs tagged by the vSwitch — an access port drops tagged frames.",
          fix: "Configure physical ToR switch ports facing ESXi hosts as 802.1Q trunks with 'spanning-tree portfast trunk'."
        }
      ],
      flashcards: [
        { front: "In a Spine-and-Leaf fabric, where do servers and firewalls physically attach?", back: "ONLY to Leaf (or Border Leaf) switches — never directly to Spine switches." },
        { front: "How do Containers differ from VMs?", back: "Containers share the host OS kernel and package only app code/libraries (MBs, ms boot); VMs run a full guest OS on a hypervisor." },
        { front: "Why does a 3-Tier Core layer avoid ACLs and complex filtering?", back: "To maximize high-speed, low-latency packet switching; ACLs and policy belong in the Distribution layer." }
      ]
    },
    {
      id: "physical-cabling-poe-counters",
      icon: "🔌",
      sectionCode: "1.0",
      sectionName: "1.0 Network Fundamentals",
      blueprintCodes: "1.3, 1.12",
      diagramType: "packet-walk",
      title: "Physical Layer Cabling, Fiber, PoE & Interface Forensics (1.3)",
      shortDesc: "Single-Mode vs Multimode Fiber, SFP/QSFP transceivers, Cat5e/6/6A copper, PoE/PoE+/PoE++ budgets, and diagnosing CRC, runts, giants, duplex mismatches, and output drops.",
      tags: ["SMF/MMF", "10GBASE-SR/LR", "Cat6A", "PoE 802.3bt", "Duplex Mismatch", "CRC", "Runts/Giants"],
      overview:
        "Objective 1.3 tests physical interface and cabling selection (copper vs fiber, SMF vs MMF, PoE power budgets) AND troubleshooting real Cisco 'show interfaces' error counters.",
      definitions: [
        {
          term: "Single-Mode (SMF) vs Multimode Fiber (MMF)",
          badge: "Objective 1.3",
          summary: "SMF (~9 µm core, yellow jacket, 1310/1550 nm laser) eliminates modal dispersion for 10+ km WAN/campus links (1000BASE-LX, 10GBASE-LR). MMF (50/62.5 µm core, orange/aqua jacket, 850 nm VCSEL/LED) serves short <550m in-building runs (1000BASE-SX, 10GBASE-SR).",
          points: [
            "Both ends of a fiber link MUST match optical standard/wavelength (SX <-> SX, LR <-> LR).",
            "Fiber is completely immune to EMI/RFI — ideal for factory floors and electrical risers."
          ]
        },
        {
          term: "PoE Standards & Switch Power Budgets",
          badge: "802.3af / at / bt",
          summary: "802.3af (PoE) = 15.4W PSE (12.95W PD); 802.3at (PoE+) = 30W PSE (25.5W PD); 802.3bt (PoE++/UPoE) = 60W Type 3 / 90–100W Type 4.",
          points: [
            "Use 'show power inline' to check remaining watts; if remaining watts < Class 4 (30W), new PoE+ APs will not power on.",
            "Non-Cisco PoE+ devices negotiate power >15.4W via LLDP-MED ('lldp run') rather than Cisco-proprietary CDP."
          ]
        },
        {
          term: "Cisco 'show interfaces' Counter Forensics",
          badge: "Objective 1.3",
          summary: "Each error counter isolates a distinct Layer 1/2 fault.",
          points: [
            "Full-duplex side: rising CRC + frame + runt input errors (0 late collisions) -> Duplex mismatch (peer is Half-Duplex).",
            "Half-duplex side: rising late collisions -> Duplex mismatch (or cable > 100m).",
            "Giants (>1518/1522 bytes): Jumbo-frame MTU mismatch.",
            "Output drops with 0 CRC errors: Egress bandwidth congestion (queue tail-drop, NOT a bad cable)."
          ]
        }
      ],
      tables: [
        {
          title: "Ethernet Media & PoE Quick Reference",
          headers: ["Standard", "Media", "Max Distance", "Key Spec"],
          rows: [
            ["1000BASE-T", "Cat5e / Cat6 UTP (4 pairs)", "100 m", "1 Gbps copper, Auto-MDIX"],
            ["10GBASE-T", "Cat6A UTP (Cat6 <= 55m)", "100 m", "10 Gbps copper at 500 MHz"],
            ["1000BASE-SX / 10GBASE-SR", "OM3/OM4 MMF (Aqua)", "300–550 m", "850 nm VCSEL laser, LC SFP/SFP+"],
            ["1000BASE-LX / 10GBASE-LR", "OS1/OS2 SMF (Yellow)", "5–10 km", "1310 nm laser, LC SFP/SFP+"],
            ["802.3af / 802.3at / 802.3bt", "UTP PoE", "100 m", "15.4W / 30W / 60–100W PSE"]
          ]
        }
      ],
      cliBlocks: [
        {
          title: "Interface & PoE Verification Commands",
          code:
`show interfaces GigabitEthernet0/12
show interfaces status err-disabled
show power inline
show controllers ethernet-controller Gi1/0/1`
        }
      ],
      examTraps: [
        {
          trap: "Hardcoding 100/Full on One Side While Leaving the Other Side Auto",
          why: "IEEE 802.3 parallel detection senses 100 Mbps speed but defaults duplex to HALF -> instant duplex mismatch.",
          fix: "Leave both sides on 'speed auto' / 'duplex auto' (or hardcode BOTH ends identically)."
        },
        {
          trap: "Blaming a Bad Cable for High 'Total output drops'",
          why: "Physical/duplex faults cause CRC/input errors; 'output drops' with 0 CRC means egress congestion.",
          fix: "Apply QoS (LLQ/shaping) or upgrade link speed / add EtherChannel links."
        }
      ],
      flashcards: [
        { front: "SW1 Gi0/12 (100/Full) has 8,000 CRC errors, 1,900 runts, 0 late collisions. Cause?", back: "Duplex mismatch — attached device is 100/Half (late collisions appear on the Half-Duplex side)." },
        { front: "Difference between 10GBASE-SR and 10GBASE-LR?", back: "SR = Short Range (850nm, MMF up to 300/400m); LR = Long Range (1310nm, SMF up to 10 km)." },
        { front: "How do non-Cisco PoE+ IP phones request 25.5W from a Catalyst switch?", back: "Enable 'lldp run' so LLDP-MED TLVs negotiate power beyond 15.4W." }
      ]
    },
    {
      id: "wireless-rf-ap-modes",
      icon: "📡",
      sectionCode: "2.0",
      sectionName: "2.0 Network Access",
      blueprintCodes: "1.10, 2.6, 2.7, 2.8",
      diagramType: "wireless",
      title: "Wireless RF, Channels, DFS, Roaming & AP Modes (2.6–2.8)",
      shortDesc: "2.4 GHz (1/6/11) vs 5 GHz UNII/DFS, channel bonding trade-offs, RSSI/SNR dBm math, 802.11ax (OFDMA/TWT), Split-MAC CAPWAP discovery, and AP Modes (Local, FlexConnect, Monitor, Sniffer).",
      tags: ["2.4/5 GHz", "DFS", "SNR", "802.11ax", "FlexConnect", "Monitor Mode", "Option 43"],
      overview:
        "Objectives 2.6–2.8 cover wireless RF engineering, non-overlapping channel design, AP operational modes, Split-MAC CAPWAP tunnels, and branch survivability.",
      definitions: [
        {
          term: "2.4 GHz vs 5 GHz, Channel Bonding & DFS",
          badge: "Objective 2.6",
          summary: "2.4 GHz has ONLY 3 non-overlapping 20 MHz channels (1, 6, 11). 5 GHz provides 20+ non-overlapping channels and wider bonding (40/80 MHz), but UNII-2/2e DFS channels must vacate immediately upon detecting radar.",
          points: [
            "Using 160 MHz in dense offices leaves too few non-overlapping channels and raises the noise floor by ~9 dB; use 20/40 MHz.",
            "Target 15–20% cell overlap and >= 25 dB SNR (SNR = RSSI - Noise Floor) for seamless VoWLAN roaming."
          ]
        },
        {
          term: "Cisco Lightweight AP Operational Modes",
          badge: "Objective 2.7",
          summary: "Lightweight APs run specialized modes configured from the WLC.",
          points: [
            "Local Mode: Default client-serving mode (central switching via CAPWAP to WLC).",
            "FlexConnect Mode: Switches local SSIDs directly onto branch VLANs (via 802.1Q trunk) and survives WAN outages to HQ WLC.",
            "Monitor Mode: Dedicated 100% off-channel scanning for rogue APs & wIPS (serves NO clients).",
            "Sniffer Mode: Captures raw 802.11 frames and streams them to Wireshark/capture server."
          ]
        },
        {
          term: "CAPWAP Discovery & Join Process",
          badge: "Objective 2.7 / 2.8",
          summary: "APs discover remote WLCs via (1) Broadcast (same subnet), (2) Primed/stored WLC IP, (3) DHCP Option 43, or (4) DNS lookup of CISCO-CAPWAP-CONTROLLER.<domain>.",
          points: [
            "CAPWAP Control = UDP 5246 (always DTLS-encrypted); Data = UDP 5247 (plaintext by default).",
            "Wrong WLC NTP clock fails AP Manufacturer Installed Certificate (MIC) validation and blocks AP join!"
          ]
        }
      ],
      tables: [
        {
          title: "Wi-Fi Standards & Key Features",
          headers: ["Amendment", "Marketing Name", "Bands", "Standout Exam Feature"],
          rows: [
            ["802.11n", "Wi-Fi 4", "2.4 & 5 GHz", "First MIMO + 40 MHz channel bonding"],
            ["802.11ac", "Wi-Fi 5", "5 GHz ONLY", "Downlink MU-MIMO, 80/160 MHz"],
            ["802.11ax", "Wi-Fi 6 / 6E", "2.4, 5 (& 6 GHz)", "OFDMA Resource Units, UL/DL MU-MIMO, TWT, BSS Coloring"]
          ]
        }
      ],
      examTraps: [
        {
          trap: "Using Channels 1, 3, 6, 8, 11 on 2.4 GHz or Max TX Power",
          why: "Channels 3 and 8 create destructive adjacent-channel interference; max AP power causes sticky clients.",
          fix: "Restrict 2.4 GHz strictly to 1, 6, 11 and tune AP TX power to match client devices."
        },
        {
          trap: "AP Certificate Join Failure After Discovery Succeeds",
          why: "DTLS validates the AP's X.509 MIC against the WLC's system clock.",
          fix: "Sync WLC time via NTP before joining new APs."
        }
      ],
      flashcards: [
        { front: "Client RSSI = -64 dBm, Noise Floor = -92 dBm. What is SNR?", back: "+28 dB (SNR = RSSI - Noise = -64 - (-92) = 28 dB; exceeds Cisco's 25 dB VoWLAN target)." },
        { front: "Two ways a branch AP discovers a WLC across Layer 3?", back: "1) DHCP Option 43; 2) DNS A record for CISCO-CAPWAP-CONTROLLER.<domain>." },
        { front: "Why does a 5 GHz AP suddenly drop clients on channel 100 near an airport?", back: "DFS (Dynamic Frequency Selection) detected radar and must legally vacate the channel immediately." }
      ]
    },
    {
      id: "static-routing-lpm-cef",
      icon: "🧭",
      sectionCode: "3.0",
      sectionName: "3.0 IP Connectivity",
      blueprintCodes: "3.1, 3.2, 3.3",
      diagramType: "routing",
      title: "IPv4/IPv6 Static Routing, LPM, Floating Statics & CEF (3.1–3.3)",
      shortDesc: "Deep dive into routing table anatomy (C, L, S, S*, O), Longest Prefix Match, recursive lookups, IPv6 link-local static routes, floating static failover, and CEF RIB vs FIB.",
      tags: ["Static Routes", "Floating Static", "LPM", "Recursive Lookup", "IPv6 Link-Local", "CEF FIB"],
      overview:
        "Objectives 3.1–3.3 make up a massive chunk of Domain 3.0 (25% of CCNA). You must master reading 'show ip route' and 'show ipv6 route' with 100% precision.",
      definitions: [
        {
          term: "Routing Table Codes (C, L, S, S*)",
          badge: "Objective 3.1",
          summary: "C = Connected subnet (/24 etc.); L = Local interface host route (/32 IPv4, /128 IPv6 — punts router-destined packets to CPU); S = Static route (AD 1); S* = Candidate Default Route (0.0.0.0/0).",
          points: [
            "Decision order: (1) Longest Prefix Match -> (2) Lowest AD (same prefix/mask only) -> (3) Lowest Metric."
          ]
        },
        {
          term: "Recursive, Directly Attached & Fully Specified Static Routes",
          badge: "Objective 3.3",
          summary: "Next-hop-only static routes perform recursive RIB lookup. Exit-interface-only routes on Ethernet trigger Proxy ARP for every destination IP (avoid!). Fully specified (interface + next-hop) is best on Ethernet and MANDATORY for IPv6 link-local next-hops.",
          points: [
            "IPv6 link-local static syntax: 'ipv6 route ::/0 GigabitEthernet0/0 fe80::2' (interface BEFORE fe80::2!).",
            "Floating static backup for OSPF (AD 110) must use AD > 110 (e.g., 115 or 120)."
          ]
        },
        {
          term: "CEF: Control Plane (RIB) vs Data Plane (FIB)",
          badge: "Objective 3.1",
          summary: "The RIB ('show ip route') is built in the Control Plane. Cisco Express Forwarding mirrors it into the hardware-optimized FIB ('show ip cef') + Adjacency Table ('show adjacency') for line-rate Data Plane forwarding.",
          points: [
            "Static routes are automatically withdrawn from the RIB/FIB if their egress interface or recursive next-hop goes down."
          ]
        }
      ],
      tables: [
        {
          title: "Static Route Syntax Cheat Sheet (IPv4 & IPv6)",
          headers: ["Goal", "Exact Cisco IOS Command"],
          rows: [
            ["IPv4 Default Route", "ip route 0.0.0.0 0.0.0.0 10.1.1.254"],
            ["IPv4 Floating Static (Backup for OSPF)", "ip route 10.50.0.0 255.255.255.0 192.168.5.2 115"],
            ["IPv4 Host Route (/32)", "ip route 172.16.1.10 255.255.255.255 10.0.12.2"],
            ["IPv6 Default via Link-Local", "ipv6 route ::/0 GigabitEthernet0/0 fe80::2"],
            ["IPv6 Floating Static (Backup for OSPFv3)", "ipv6 route 2001:db8:50::/48 2001:db8:ffff::2 120"]
          ]
        }
      ],
      cliBlocks: [
        {
          title: "Static Routing & CEF Verification",
          code:
`show ip route
show ip route static
show ipv6 route
show ip cef 10.50.0.10 detail`
        }
      ],
      examTraps: [
        {
          trap: "Using AD 105 for a Floating Static Backup to OSPF (AD 110)",
          why: "105 < 110 means the 'backup' static route immediately overrides OSPF while the primary link is UP!",
          fix: "Always set floating static AD HIGHER than the primary protocol (e.g., 115–200 for OSPF)."
        },
        {
          trap: "Omitting Egress Interface on an IPv6 Link-Local Static Route",
          why: "FE80::/10 exists on every interface, so 'ipv6 route ::/0 fe80::2' is rejected by IOS.",
          fix: "Always include the outgoing interface first: 'ipv6 route ::/0 Gi0/0 fe80::2'."
        }
      ],
      flashcards: [
        { front: "Why is 'ip route 10.50.0.0 255.255.255.0 Gi0/0' bad on Ethernet?", back: "It forces R1 to ARP for every individual destination IP in 10.50.0.0/24 and breaks if Proxy ARP is disabled." },
        { front: "What happens to a static route in the RIB when its egress interface goes down/down?", back: "IOS automatically withdraws it from the active RIB so a floating static or dynamic backup takes over." },
        { front: "What does the 'L' (/32 or /128) route code mean in 'show ip route'?", back: "Local host route for the router's own interface IP, ensuring packets addressed to the router punt to CPU." }
      ]
    },
    {
      id: "ospfv2-single-area-deep-dive",
      icon: "🌐",
      sectionCode: "3.0",
      sectionName: "3.0 IP Connectivity",
      blueprintCodes: "3.4",
      diagramType: "routing",
      title: "Single-Area OSPFv2 (Area 0) Deep Dive & Troubleshooting (3.4)",
      shortDesc: "Complete mastery of CCNA Objective 3.4: neighbor requirements, Router-ID selection, DR/BDR election, broadcast vs point-to-point network types, cost/reference-bandwidth, passive-interface, and default route injection.",
      tags: ["OSPFv2", "Area 0", "DR/BDR", "Router-ID", "Reference-BW", "Passive-Interface", "P2P"],
      overview:
        "Single-Area OSPFv2 (Area 0) is the #1 dynamic routing protocol on CCNA 200-301 v1.1. Almost every real exam includes multiple OSPF neighbor-state, cost, DR/BDR, and config-exhibit troubleshooting questions.",
      definitions: [
        {
          term: "OSPF Neighbor Adjacency Checklist (Must Match vs Local)",
          badge: "Objective 3.4",
          summary: "To form FULL adjacency, neighbors MUST match: Area ID, Subnet Mask (on broadcast links), Hello & Dead timers, Authentication type/key, Stub flag, and IP MTU (passes 2-Way, stalls in EXSTART if mismatched).",
          points: [
            "Do NOT need to match: OSPF Process ID ('router ospf 1' <-> 'router ospf 20' works!), interface OSPF Cost, and Router-ID (must be UNIQUE!)."
          ]
        },
        {
          term: "Router-ID Selection & DR/BDR Election",
          badge: "Objective 3.4",
          summary: "Router-ID order: (1) manual 'router-id', (2) highest UP/UP Loopback IP, (3) highest UP/UP physical IP. Requires 'clear ip ospf process' to change dynamically. DR/BDR election: highest Priority (default 1, 0 = never DR/BDR), tie-broken by highest Router-ID — NON-PREEMPTIVE.",
          points: [
            "Point-to-point ('ip ospf network point-to-point') skips DR/BDR election completely ('FULL/  -')."
          ]
        },
        {
          term: "Cost Precedence, Loopback /32 & Default Injection",
          badge: "Objective 3.4",
          summary: "Explicit 'ip ospf cost' overrides 'auto-cost reference-bandwidth' (default 100 Mbps; set 10000 on all routers for 10G/1G accuracy). Loopbacks advertise /32 unless set to 'ip ospf network point-to-point'.",
          points: [
            "'passive-interface default' + 'no passive-interface Gi0/0' stops Hellos on user LANs while STILL advertising their subnets.",
            "'default-information originate always' injects O*E2 0.0.0.0/0 even without an existing default route in the RIB."
          ]
        }
      ],
      tables: [
        {
          title: "OSPF Troubleshooting Quick Matrix",
          headers: ["Symptom", "Exact Cause", "Fix"],
          rows: [
            ["Neighbor stuck in EXSTART", "IP MTU mismatch", "Match MTU or 'ip ospf mtu-ignore'"],
            ["Neighbor stuck in 2WAY/DROTHER", "Normal between two DROTHERs!", "No action needed"],
            ["FULL adjacency, but 0 OSPF routes installed", "P2P vs Broadcast network-type mismatch", "Match 'ip ospf network' on both sides"],
            ["No neighbor formed (empty table)", "Area ID, mask, timers, auth, or passive-interface", "Verify with 'show ip ospf interface'"],
            ["Loopback /24 shows as /32 on neighbor", "Default LOOPBACK network type", "Add 'ip ospf network point-to-point' on Lo0"]
          ]
        }
      ],
      cliBlocks: [
        {
          title: "Production Single-Area OSPFv2 Template",
          code:
`router ospf 1
 router-id 1.1.1.1
 auto-cost reference-bandwidth 10000
 passive-interface default
 no passive-interface GigabitEthernet0/0
 default-information originate always
!
interface GigabitEthernet0/0
 ip ospf 1 area 0
 ip ospf network point-to-point`
        }
      ],
      examTraps: [
        {
          trap: "Changing 'ip ospf hello-interval 5' Auto-Updates Dead to 20s, But Changing Dead Alone Does NOT Update Hello",
          why: "IOS keeps Dead = 4x Hello when Hello is changed, so both sides match if both set Hello 5; changing only Dead breaks adjacency.",
          fix: "Check both Hello and Dead in 'show ip ospf interface'."
        },
        {
          trap: "Thinking 'network 10.1.1.1 0.0.0.0 area 0' Advertises a /32 Mask",
          why: "The network wildcard ONLY selects which interface joins OSPF; the advertised prefix comes from the interface's actual subnet mask.",
          fix: "Interface-level 'ip ospf 1 area 0' overrides router-mode 'network' statements."
        }
      ],
      flashcards: [
        { front: "Will 'router ospf 10' on R1 form FULL adjacency with 'router ospf 99' on R2?", back: "YES — OSPF Process ID is locally significant only and does NOT need to match." },
        { front: "R1 has Gi0/0 203.0.113.1 (up), Lo0 10.0.0.1 (up), Lo1 10.0.0.99 (admin down). Router-ID?", back: "10.0.0.1 — highest UP/UP Loopback beats physical interfaces; shutdown Loopbacks are ignored." },
        { front: "How do you increase OSPF ECMP beyond the default 4 equal-cost paths?", back: "'maximum-paths <num>' under 'router ospf <pid>'." }
      ]
    },
    {
      id: "security-concepts-threats-hardening",
      icon: "🛡️",
      sectionCode: "5.0",
      sectionName: "5.0 Security Fundamentals",
      blueprintCodes: "5.1, 5.2, 5.3",
      diagramType: "security",
      title: "Security Concepts, Threats, Password Hardening & Device Access (5.1–5.3)",
      shortDesc: "Threats/vulnerabilities/exploits, CIA Triad, social engineering, phishing, DDoS, reconnaissance, IOS password hash types (7 vs 5 vs 8/9 scrypt), MFA, and VTY/Console hardening.",
      tags: ["CIA Triad", "Threats", "Social Engineering", "Type 9 scrypt", "MFA", "Device Hardening"],
      overview:
        "Objectives 5.1–5.3 cover core cybersecurity concepts, enterprise attack vectors, physical/user awareness programs, strong password policies, and hardening Cisco IOS management planes.",
      definitions: [
        {
          term: "Threats, Vulnerabilities, Exploits & CIA Triad",
          badge: "Objective 5.1",
          summary: "A Vulnerability is a weakness; a Threat is a potential danger; an Exploit is the tool/code that takes advantage of a vulnerability. CIA = Confidentiality (encryption), Integrity (SHA-256/HMAC hashing), Availability (redundancy/DDoS mitigation).",
          points: [
            "Defense in Depth layers controls across perimeter, network L2/L3, endpoint, identity (MFA), and user training.",
            "Principle of Least Privilege grants users/services only the minimum rights required."
          ]
        },
        {
          term: "Common Attack Vectors & Mitigations",
          badge: "Objective 5.1 / 5.2",
          summary: "Reconnaissance (port scans, CDP/LLDP leaks), Social Engineering (phishing, spear phishing, pretexting, tailgating), Malware (ransomware, trojans, worms), Spoofing/MitM (ARP poisoning, rogue DHCP), and DoS/DDoS.",
          points: [
            "Mitigate password attacks with MFA, lockout policies, password complexity, and replacing Telnet/HTTP with SSHv2/HTTPS."
          ]
        },
        {
          term: "Cisco IOS Password Storage (Type 7 vs 5 vs 8/9)",
          badge: "Objective 5.3",
          summary: "Type 7 ('service password-encryption') is trivially reversible weak Vigenere obfuscation. Type 5 (MD5) is legacy one-way hash. Type 8 (PBKDF2-SHA256) and Type 9 (scrypt) are modern Cisco IOS standards.",
          points: [
            "Always use 'username admin algorithm-type scrypt secret <pass>' and 'enable algorithm-type scrypt secret <pass>'.",
            "Disable unused services/ports and lock VTY lines with 'transport input ssh' + 'access-class MGMT in'."
          ]
        }
      ],
      tables: [
        {
          title: "Cisco IOS Password Types Ranked",
          headers: ["Type", "Algorithm", "Command", "Security Verdict"],
          rows: [
            ["Type 0", "Plaintext", "password <pw>", "Insecure — cleartext in config"],
            ["Type 7", "Weak Vigenere", "service password-encryption", "Trivially reversible — obfuscation only"],
            ["Type 5", "MD5 Hash", "enable secret (legacy)", "Legacy — vulnerable to modern GPU cracking"],
            ["Type 8 / 9", "PBKDF2-SHA256 / scrypt", "algorithm-type scrypt secret", "Recommended modern Cisco IOS standard"]
          ]
        }
      ],
      cliBlocks: [
        {
          title: "Cisco IOS Device Hardening Baseline",
          code:
`hostname R1-EDGE
ip domain-name corp.local
username netadmin algorithm-type scrypt secret Cisc0#Strong99
crypto key generate rsa modulus 2048
ip ssh version 2
line vty 0 4
 access-class MGMT_HOSTS in
 transport input ssh
 login local`
        }
      ],
      examTraps: [
        {
          trap: "Assuming 'service password-encryption' (Type 7) Provides Strong Encryption",
          why: "Type 7 uses a fixed key and can be decoded in 1 second with free tools.",
          fix: "Use Type 8 (PBKDF2) or Type 9 (scrypt) 'secret' commands."
        },
        {
          trap: "AAA 'group tacacs+ local' Fallback Behavior",
          why: "AAA falls back to 'local' ONLY when TACACS+ is UNREACHABLE — NEVER when TACACS+ actively rejects a wrong password.",
          fix: "Remember: Unreachable -> fallback; Reject -> login denied immediately."
        }
      ],
      flashcards: [
        { front: "Which CIA Triad pillar is verified by SHA-256 / HMAC hashing?", back: "Integrity (proving data has not been altered in transit or at rest)." },
        { front: "Why does 'crypto key generate rsa modulus 2048' fail on a fresh router?", back: "You must set a non-default 'hostname' AND 'ip domain-name <domain>' first." },
        { front: "Difference between 'transport input ssh' and 'transport input none' on VTY lines?", back: "'ssh' allows SSH and blocks Telnet; 'none' blocks ALL inbound VTY access (both SSH and Telnet!)." }
      ]
    },
    {
      id: "vpns-ipsec-wireless-security",
      icon: "🔐",
      sectionCode: "5.0",
      sectionName: "5.0 Security Fundamentals",
      blueprintCodes: "5.4, 5.9, 5.10",
      diagramType: "security",
      title: "Site-to-Site IPsec VPNs, Remote-Access TLS & Wireless Security (5.4 / 5.9)",
      shortDesc: "IPsec IKEv1/v2 Phase 1 & 2, Tunnel vs Transport mode, ESP vs AH, NAT-T (UDP 4500), Remote-Access TLS VPNs, WPA2 vs WPA3-Personal (SAE Dragonfly), WPA3-Enterprise, 802.1X & PMF.",
      tags: ["IPsec", "ESP/AH", "IKE", "NAT-T", "TLS VPN", "WPA3-SAE", "802.1X", "PMF 802.11w"],
      overview:
        "Objectives 5.4, 5.9, and 5.10 focus on securing WAN tunnels (site-to-site IPsec and remote-access TLS/SSL VPNs) and enterprise wireless authentication/encryption standards.",
      definitions: [
        {
          term: "Site-to-Site IPsec VPNs (Tunnel vs Transport, ESP vs AH)",
          badge: "Objective 5.4",
          summary: "Site-to-site VPNs over the Internet use Tunnel Mode (encrypts entire original private IP packet + adds new outer public IP header) with ESP (IP Protocol 50) for AES encryption + integrity.",
          points: [
            "AH (IP Protocol 51) provides authentication/integrity ONLY — ZERO encryption and breaks across NAT!",
            "IKE Phase 1/2 uses UDP 500; NAT-Traversal (NAT-T) encapsulates ESP inside UDP 4500."
          ]
        },
        {
          term: "Remote-Access TLS/SSL VPN (Cisco Secure Client)",
          badge: "Objective 5.4",
          summary: "Clientless or client-based (Cisco Secure Client / AnyConnect) VPNs run over HTTPS/TLS TCP 443 (and DTLS UDP 443), traversing hotel/airport firewalls seamlessly where IPsec ports may be blocked.",
          points: [
            "Ideal for mobile/WFH users connecting dynamically from untrusted networks with MFA."
          ]
        },
        {
          term: "WPA2 vs WPA3-Personal (SAE) vs WPA3-Enterprise",
          badge: "Objective 5.9 / 5.10",
          summary: "WPA3-Personal replaces vulnerable WPA2-PSK with SAE (Simultaneous Authentication of Equals / Dragonfly) — defeating offline dictionary attacks and adding Forward Secrecy. WPA3 makes 802.11w Protected Management Frames (PMF) MANDATORY.",
          points: [
            "WPA2/WPA3-Enterprise uses 802.1X/EAP + RADIUS (per-user credentials/certificates, dynamic VLANs, easy revocation)."
          ]
        }
      ],
      tables: [
        {
          title: "Wireless Security & VPN Protocols Comparison",
          headers: ["Technology", "Auth / Key Exchange", "Encryption", "Exam Key Point"],
          rows: [
            ["WPA2-Personal", "Pre-Shared Key (4-way handshake)", "AES-CCMP", "Vulnerable to offline dictionary capture"],
            ["WPA3-Personal", "SAE (Dragonfly zero-knowledge)", "AES-CCMP + PMF", "Defeats offline cracking + Forward Secrecy"],
            ["WPA3-Enterprise", "802.1X / EAP + RADIUS", "AES-CCMP / GCMP-256", "Mandatory PMF (802.11w), per-user identity"],
            ["Site-to-Site IPsec", "IKEv1/v2 (UDP 500 / 4500)", "ESP (IP Proto 50, AES)", "Tunnel Mode carries RFC 1918 over Internet"],
            ["Remote-Access TLS", "X.509 / MFA / SAML", "TLS TCP 443 / DTLS", "Traverses restrictive guest firewalls easily"]
          ]
        }
      ],
      examTraps: [
        {
          trap: "Picking IPsec AH (Protocol 51) When Encryption / Confidentiality Is Required",
          why: "AH does NOT encrypt payloads — only ESP (Protocol 50) provides confidentiality.",
          fix: "Always choose Tunnel Mode + ESP for site-to-site private traffic over the Internet."
        },
        {
          trap: "Forgetting 802.11w PMF (Protected Management Frames) on WPA3",
          why: "WPA3 mandates PMF to stop forged deauthentication DoS attacks.",
          fix: "Associate WPA3 with SAE (Personal), 192-bit CNSA option (Enterprise), and mandatory PMF."
        }
      ],
      flashcards: [
        { front: "Firewall ports/protocol required for IPsec VPN with NAT-Traversal?", back: "UDP 500 (IKE), UDP 4500 (IPsec NAT-T), and IP Protocol 50 (ESP)." },
        { front: "Why is WPA3-Personal (SAE) far stronger than WPA2-Personal (PSK)?", back: "SAE (Dragonfly) uses zero-knowledge proofs + Forward Secrecy, stopping offline handshake cracking." },
        { front: "What are the three 802.1X roles?", back: "Endpoint = Supplicant | Switch/AP = Authenticator | RADIUS/ISE = Authentication Server." }
      ]
    },
    {
      id: "catalyst-center-sdaccess-terraform-ai",
      icon: "🤖",
      sectionCode: "6.0",
      sectionName: "6.0 Automation and Programmability",
      blueprintCodes: "6.3, 6.4, 6.5, 6.6, 6.7",
      diagramType: "automation",
      title: "Catalyst Center, SD-Access, Terraform & AI NetOps (v1.1: 6.3–6.7)",
      shortDesc: "Dedicated CCNA 200-301 v1.1 Domain 6.0 guide: Cisco Catalyst Center (DNA Center), SD-Access (LISP/VXLAN/SGT), Terraform vs Ansible, NETCONF/RESTCONF, Model-Driven Telemetry, and Predictive vs Generative AI.",
      tags: ["Catalyst Center", "SD-Access", "Terraform", "Ansible", "RESTCONF", "NETCONF", "Predictive/Gen AI"],
      overview:
        "CCNA 200-301 v1.1 modernized Domain 6.0 by adding Terraform alongside Ansible and introducing Predictive AI, Generative AI, and Machine Learning in network operations. This guide covers every v1.1 objective.",
      definitions: [
        {
          term: "Cisco Catalyst Center (DNA Center) & SD-Access",
          badge: "Objective 6.3 / 6.4",
          summary: "Catalyst Center is Cisco's Intent-Based Networking controller for enterprise campuses, managing SD-Access fabrics via Northbound REST APIs (1-hour JWT X-Auth-Token) and Southbound NETCONF/SSH.",
          points: [
            "SD-Access Planes: Control Plane = LISP | Data Plane = VXLAN | Policy Plane = Cisco TrustSec (SGTs).",
            "Fabric Roles: Edge Node (endpoints/APs), Border Node (external WAN/Internet), Control Plane Node (LISP database)."
          ]
        },
        {
          term: "Terraform vs Ansible (CCNA 200-301 v1.1)",
          badge: "Objective 6.6",
          summary: "Terraform is a declarative Infrastructure-as-Code (IaC) tool using HCL (.tf files) and a state file ('init -> plan -> apply -> destroy') to provision cloud/network infrastructure. Ansible is an agentless configuration management tool using YAML playbooks over SSH/APIs.",
          points: [
            "Cisco IOS Ansible playbooks use 'gather_facts: false' and 'ansible_connection=ansible.netcommon.network_cli'."
          ]
        },
        {
          term: "AI & Machine Learning in NetOps (CCNA 200-301 v1.1)",
          badge: "Objective 6.1 / v1.1",
          summary: "Supervised ML trains on labeled datasets (e.g., DDoS vs benign); Unsupervised ML finds anomalies in unlabeled telemetry; Predictive AI forecasts failures/capacity from baselines; Generative AI creates configs, queries, and troubleshooting summaries.",
          points: [
            "Event-driven Webhooks (HTTP POST) and push-based Model-Driven Telemetry (YANG over gRPC) replace wasteful polling."
          ]
        }
      ],
      tables: [
        {
          title: "CCNA v1.1 Automation Tool & Protocol Matrix",
          headers: ["Tool / Protocol", "Model / Transport", "Format", "Primary Role"],
          rows: [
            ["Terraform", "Declarative IaC + State File", "HCL (.tf)", "Provisioning cloud VPCs, firewalls & fabrics"],
            ["Ansible", "Agentless Push (SSH / API)", "YAML Playbooks", "Idempotent device configuration management"],
            ["Puppet / Chef", "Agent-based Pull (TCP 8140 / 443)", "Ruby DSL / Recipes", "Server & OS-level config management"],
            ["NETCONF", "SSH (TCP 830)", "XML (YANG)", "Transactional configs, candidate datastore, rollback"],
            ["RESTCONF", "HTTPS (TCP 443)", "JSON or XML (YANG)", "RESTful CRUD (GET/POST/PUT/PATCH/DELETE)"]
          ]
        }
      ],
      cliBlocks: [
        {
          title: "Terraform & RESTCONF Quick Commands",
          code:
`# Terraform Lifecycle
terraform init
terraform plan
terraform apply
terraform destroy

# RESTCONF Partial Update (PATCH preserves omitted fields)
PATCH https://10.10.1.1/restconf/data/ietf-interfaces:interfaces/interface=Gi2
Content-Type: application/yang-data+json`
        }
      ],
      examTraps: [
        {
          trap: "Confusing RESTCONF PUT (Full Replace) with PATCH (Partial Update)",
          why: "PUT replaces the entire interface object and can erase omitted IP addresses; PATCH updates only specified keys.",
          fix: "Use PATCH for partial updates; verify HTTP 201 (Created), 204 (No Content on DELETE), 401 (Expired Token), 404 (Not Found)."
        },
        {
          trap: "Confusing Terraform 'plan' with 'apply'",
          why: "'terraform plan' is a read-only dry-run diff against the state file; 'terraform apply' makes live changes.",
          fix: "Always remember: init -> plan (preview) -> apply (provision) -> destroy."
        }
      ],
      flashcards: [
        { front: "SD-Access Control Plane, Data Plane, and Policy Plane?", back: "Control = LISP | Data = VXLAN | Policy = Cisco TrustSec (SGTs)." },
        { front: "Supervised vs Unsupervised Machine Learning (CCNA v1.1)?", back: "Supervised trains on LABELED datasets (classification); Unsupervised finds hidden clusters/anomalies in UNLABELED data." },
        { front: "Why does a Catalyst Center script suddenly get HTTP 401 after 60 minutes?", back: "The JWT X-Auth-Token expired (1-hour TTL) — re-authenticate via POST /dna/system/api/v1/auth/token." }
      ]
    }
  ];

  window.CCNA_STUDY_TOPICS.push(...NEW_CURRICULUM_GUIDES);
})();
