// CCNA 200-301 v1.1 Study Materials Enhancement Pack (v2)
// Adds:
//   1) Real CCNA Exam Traps ("How Cisco Tests This") + 3D Isometric Diagram types + 3D Flip Flashcards to all 14 guides
//   2) CCNA 200-301 v1.1 Automation updates (Terraform vs Ansible, Predictive AI vs Generative AI)
//   3) 2 New High-Yield Guides: Exam Traps & Show-Output Forensics + End-to-End Packet Walk (Total: 16 Guides)
(function () {
  if (!Array.isArray(window.CCNA_STUDY_TOPICS)) return;

  const ENHANCEMENTS = {
    "routing-protocols": {
      diagramType: "routing",
      examTraps: [
        {
          trap: "Longest Prefix Match ALWAYS Beats Administrative Distance",
          why: "A RIP /24 route (AD 120) beats a Static /23 route (AD 1) and OSPF /21 route (AD 110) for matching destinations.",
          fix: "Check prefix length FIRST on every 'show ip route' question; only compare AD when two protocols advertise the EXACT SAME prefix and mask."
        },
        {
          trap: "OSPF Stuck in EXSTART/EXCHANGE = MTU Mismatch",
          why: "Hello/Dead, Area ID, and subnet mask mismatches fail before 2-Way; MTU mismatch passes 2-Way and stalls during DBD exchange.",
          fix: "Match IP MTU on both interfaces (default 1500) or configure 'ip ospf mtu-ignore'."
        },
        {
          trap: "OSPF DR/BDR Election Is Non-Preemptive & Process IDs Don't Need to Match",
          why: "Adding a Priority-255 router won't replace an existing DR until the DR fails or 'clear ip ospf process' runs. Local Process IDs (ospf 1 vs ospf 20) still form FULL adjacencies.",
          fix: "Set Priority 0 to permanently exclude a router from DR/BDR; verify Area ID, mask, and timers match."
        }
      ],
      flashcards: [
        { front: "Which wins: Static 10.1.0.0/23 (AD 1) or RIP 10.1.1.0/24 (AD 120) for 10.1.1.50?", back: "RIP 10.1.1.0/24 wins — Longest Prefix Match (/24 > /23) ALWAYS overrides Administrative Distance." },
        { front: "What does '2WAY/DROTHER' mean in 'show ip ospf neighbor'?", back: "Normal & healthy! Two DROTHER routers on a broadcast LAN intentionally stop at 2-Way and only form FULL adjacencies with the DR and BDR." },
        { front: "OSPF cost with 'auto-cost reference-bandwidth 10000' on 1G vs 10G?", back: "10G = 10000/10000 = 1; 1G = 10000/1000 = 10; 100M = 100." },
        { front: "How do you inject a default route into OSPF even when no 0.0.0.0/0 exists in the RIB?", back: "Use 'default-information originate always' under 'router ospf <pid>'." }
      ]
    },
    "osi-ports-cabling": {
      diagramType: "packet-walk",
      examTraps: [
        {
          trap: "Duplex Mismatch Counter Signature on 'show interfaces'",
          why: "When one side is hardcoded 100/Full and the other is auto-negotiate, IEEE 802.3 parallel detection falls back to 100/Half.",
          fix: "Full-duplex side logs CRC + runts + input errors; Half-duplex side logs late collisions. Set both sides to auto (or match hardcoded speed/duplex)."
        },
        {
          trap: "Runts vs Giants in Interface Troubleshooting",
          why: "Runts (< 64 bytes, bad FCS) come from collisions/duplex mismatch/bad NICs; Giants (> 1518/1522 bytes) come from jumbo-frame MTU mismatches.",
          fix: "Match MTU across switches/servers for giants; fix duplex/cabling for runts and CRC errors."
        }
      ],
      flashcards: [
        { front: "SW1 shows rising CRC & input errors with 0 late collisions on a 100/Full port. Cause?", back: "Duplex mismatch — the attached peer is operating at 100/Half (where the late collisions are occurring)." },
        { front: "Which two UDP ports does CAPWAP use, and which is DTLS-encrypted by default?", back: "UDP 5246 = Control (DTLS-encrypted by default); UDP 5247 = Data (plaintext by default)." },
        { front: "TACACS+ vs RADIUS transport protocol and ports?", back: "TACACS+ = TCP 49 (encrypts entire body); RADIUS = UDP 1812/1813 (encrypts password only)." }
      ]
    },
    "subnetting-ipv6": {
      diagramType: "subnetting",
      examTraps: [
        {
          trap: "IPv6 Static Route with Link-Local Next-Hop Fails Without Exit Interface",
          why: "FE80::/10 is link-scoped and identical across every interface, so IOS cannot tell which interface to forward out.",
          fix: "Always specify the egress interface BEFORE the link-local next-hop: 'ipv6 route ::/0 Gi0/0 fe80::2'."
        },
        {
          trap: "Modified EUI-64 Bit-7 Flip Trap (XOR 0x02)",
          why: "Candidates insert FFFE correctly but forget to invert the 7th bit (2's place) of the first byte (e.g., 0x52 -> 0x50, 0x00 -> 0x02).",
          fix: "Convert the 2nd hex digit of the MAC to 4-bit binary and flip the 2nd-from-right bit (0<->2, 4<->6, 8<->A, C<->E)."
        },
        {
          trap: "SLAAC M and O Flags in Router Advertisements",
          why: "M=0, O=1 is Stateless DHCPv6 (SLAAC for IP + DHCPv6 for DNS); M=1, O=x is Stateful DHCPv6.",
          fix: "Look for 'Hosts use stateless autoconfig' + 'Hosts use DHCP to obtain other configuration' in 'show ipv6 interface'."
        }
      ],
      flashcards: [
        { front: "Solicited-Node multicast + Ethernet MAC for 2001:db8:1::7b:c409?", back: "FF02::1:FF7B:C409 and Ethernet MAC 3333.FF7B.C409 (last 24 bits appended to FF02::1:FF00:0/104)." },
        { front: "Usable range and broadcast of 172.16.88.0/21?", back: "Block size 8 in 3rd octet -> 172.16.88.1 – 172.16.95.254, broadcast 172.16.95.255." },
        { front: "Is 10.119.205.63 valid on 255.255.252.0 (/22)?", back: "YES! Subnet is 10.119.204.0/22 (.204.1 – .207.254). Don't be fooled by '.63'!" }
      ]
    },
    "vlans-trunks-intervlan": {
      diagramType: "vlans",
      examTraps: [
        {
          trap: "'switchport trunk allowed vlan 40' Overwrites All Existing VLANs!",
          why: "Omitting 'add' immediately prunes every other VLAN from the trunk, causing an instant outage.",
          fix: "Always use 'switchport trunk allowed vlan add 40'."
        },
        {
          trap: "Router-on-a-Stick Native VLAN Mismatch",
          why: "If the switch trunk uses native VLAN 99 (untagged) but R1 Gi0/0.99 has only 'encapsulation dot1Q 99' (expects tagged), VLAN 99 fails.",
          fix: "Configure 'encapsulation dot1Q 99 native' on R1 Gi0/0.99 (or match native VLANs)."
        },
        {
          trap: "SVI Shows 'up/down' Even After 'no shutdown'",
          why: "An SVI requires the VLAN to exist/be active in the VLAN database AND at least one access/trunk port carrying that VLAN to be up/up and STP forwarding.",
          fix: "Verify 'show vlan brief' and ensure an active forwarding port exists for that VLAN."
        }
      ],
      flashcards: [
        { front: "Will 'dynamic auto' + 'dynamic auto' form an 802.1Q trunk?", back: "NO — neither side initiates DTP negotiation, so the link stays an access port." },
        { front: "Will 'trunk + nonegotiate' + 'dynamic desirable' form a trunk?", back: "NO — nonegotiate stops sending DTP frames, so the desirable side falls back to access mode." },
        { front: "Why can hosts in VLAN 10 and 20 ping their own MLS SVIs but not each other?", back: "'ip routing' is missing in global configuration mode on the Layer 3 switch." }
      ]
    },
    "stp-etherchannel": {
      diagramType: "stp-etherchannel",
      examTraps: [
        {
          trap: "STP Equal-Cost Tie-Breaker Uses UPSTREAM (Sender) Port ID First!",
          why: "When SW2 has two 1G links to Root SW1, lowering port-priority on SW2 does NOTHING—SW2 compares SW1's advertised Port ID first.",
          fix: "Lower 'spanning-tree vlan X port-priority 64' on the UPSTREAM switch (SW1) port."
        },
        {
          trap: "LACP 'mode active' + Static 'mode on' Will NOT Bundle",
          why: "'mode on' sends zero LACP frames; the 'active' side puts the port into stand-alone (I) or suspended (s).",
          fix: "Match protocols: active+active/passive (LACP), desirable+desirable/auto (PAgP), or on+on."
        },
        {
          trap: "Layer 3 EtherChannel Missing 'no switchport' on Port-channel",
          why: "Putting 'no switchport' only on physical members leaves Port-channel1 as Layer 2 and rejects the IP address.",
          fix: "Configure 'no switchport' on BOTH the physical members AND interface Port-channel."
        }
      ],
      flashcards: [
        { front: "In 'show etherchannel summary', what do flags (P), (I), and (s) mean?", back: "(P) = Bundled in port-channel; (I) = Stand-alone (no peer LACP/PAgP); (s) = Suspended (config mismatch)." },
        { front: "Root Guard vs BPDU Guard on a switch uplink?", back: "Root Guard allows normal BPDUs and only blocks superior BPDUs (root-inconsistent). BPDU Guard err-disables on ANY BPDU (use only on edge/PortFast ports)." },
        { front: "RSTP Alternate Port vs Backup Port?", back: "Alternate = backup to Root Port (superior BPDU from ANOTHER switch); Backup = backup to Designated Port (superior BPDU from SAME switch via hub)." }
      ]
    },
    "wireless-wlc": {
      diagramType: "wireless",
      examTraps: [
        {
          trap: "FlexConnect Local Switching Survives WAN Outages",
          why: "Central-switched SSIDs drop when CAPWAP to the HQ WLC fails, whereas FlexConnect local-switched SSIDs switch locally onto branch VLANs.",
          fix: "Configure the branch switch port to a FlexConnect AP as an 802.1Q trunk carrying the local VLANs."
        },
        {
          trap: "Remote Branch AP Fails to Discover WLC Across Layer 3",
          why: "Broadcast CAPWAP discovery doesn't cross routers.",
          fix: "Configure DHCP Option 43 or DNS record 'CISCO-CAPWAP-CONTROLLER.<domain>'."
        },
        {
          trap: "2.4 GHz Overlapping Channels + Max TX Power = Sticky Clients",
          why: "Using channels 3 or 8 causes adjacent-channel interference; max AP power makes clients cling to distant APs.",
          fix: "Use only 1, 6, 11 on 2.4 GHz and lower AP TX power (or enable RRM/TPC) with 15–20% cell overlap."
        }
      ],
      flashcards: [
        { front: "Monitor Mode vs Sniffer Mode on a Cisco lightweight AP?", back: "Monitor Mode = dedicated rogue AP / wIPS scanning (no client traffic); Sniffer Mode = forwards raw 802.11 frames to Wireshark/capture host." },
        { front: "Why does WPA3-Personal (SAE) defeat offline dictionary attacks?", back: "SAE (Dragonfly) uses a zero-knowledge handshake with Forward Secrecy—attackers cannot crack captured handshakes offline." },
        { front: "Cisco WLC recommended EtherChannel load-balancing method?", back: "src-dst-ip (or dst-ip) because all CAPWAP traffic from one WLC interface shares the same MAC." }
      ]
    },
    "wlc-gui-simulator": {
      diagramType: "wireless",
      examTraps: [
        {
          trap: "WLAN Created But Disabled or Mapped to Wrong Interface",
          why: "New WLANs in Cisco WLC default to Status = Disabled and Management interface unless explicitly mapped to a dynamic VLAN interface.",
          fix: "Check Status = Enabled, correct Interface/Interface Group, and Security -> Layer 2 (WPA2+AES / 802.1X or PSK)."
        }
      ],
      flashcards: [
        { front: "Which WLC GUI tab configures RADIUS server IPs & shared secrets?", back: "Security -> AAA -> RADIUS -> Authentication." },
        { front: "Where do you enable FlexConnect Local Switching in the WLC GUI?", back: "WLANs -> [WLAN ID] -> Advanced tab -> FlexConnect Local Switching." }
      ]
    },
    "fhrp-hsrp": {
      diagramType: "fhrp",
      examTraps: [
        {
          trap: "HSRP Preempt Is OFF by Default!",
          why: "Even if R1 has Priority 110 > R2's 100, R1 will NOT reclaim Active after recovering unless 'standby <grp> preempt' is configured.",
          fix: "Configure 'standby <grp> preempt' on both routers when using interface/object tracking."
        },
        {
          trap: "HSRPv1 and HSRPv2 Do NOT Interoperate",
          why: "HSRPv1 uses 224.0.0.2 & MAC 0000.0c07.acXX; HSRPv2 uses 224.0.0.102 & MAC 0000.0c9f.fXXX -> split-brain dual Active!",
          fix: "Verify 'standby version 2' matches on both routers."
        }
      ],
      flashcards: [
        { front: "HSRPv2 virtual MAC for Group 10 (0x0A)?", back: "0000.0c9f.f00a (HSRPv1 Group 10 would be 0000.0c07.ac0a)." },
        { front: "Default HSRP priority, Hello/Hold timers, and preempt state?", back: "Priority 100, Hello 3s / Hold 10s, Preempt DISABLED by default." }
      ]
    },
    "nat-dhcp-ntp": {
      diagramType: "nat-dhcp",
      examTraps: [
        {
          trap: "NAT Configured But 'show ip nat translations' Is Empty",
          why: "90% of CCNA NAT bugs are: (1) missing/reversed 'ip nat inside'/'ip nat outside', or (2) NAT ACL matching the wrong internal subnet.",
          fix: "Verify inside/outside on both interfaces and match the ACL prefix against the LAN subnet."
        },
        {
          trap: "'ip helper-address' Must Go on the CLIENT-Facing Interface",
          why: "R1 relays the LAN's broadcast DHCPDISCOVER as unicast to the DHCP server and stamps GIADDR with the client-facing interface's IP.",
          fix: "Place 'ip helper-address <dhcp-server-ip>' on the router/SVI facing the DHCP clients."
        },
        {
          trap: "NTP 'reach 377' Means Healthy, Not 377 Errors!",
          why: "Reach is an 8-bit octal shift register: 377 (octal) = 11111111 (binary) = last 8 polls succeeded. '*~' = synced system peer.",
          fix: "Local router stratum = synced peer stratum + 1."
        }
      ],
      flashcards: [
        { front: "In 'show ip nat translations', what does '---' with no port mean?", back: "A Static 1:1 NAT mapping (whereas multiple rows sharing one Inside Global IP with different ports = PAT/Overload)." },
        { front: "How does Cisco IOS DHCP server avoid leasing an IP already in use by a static printer?", back: "IOS sends 2 ICMP pings before offering; if it gets a reply, it skips the IP and logs it in 'show ip dhcp conflict'." }
      ]
    },
    "syslog-snmp-qos-cdp": {
      diagramType: "nat-dhcp",
      examTraps: [
        {
          trap: "Syslog 'logging trap warnings' Sends Levels 0–4 (NOT Just Level 4)",
          why: "Cisco Syslog filters include the configured level AND every more severe (lower-numbered) level down to 0 (Emergencies).",
          fix: "Memorize 0–7: Every Awesome Cisco Engineer Will Need Icecream Daily (Emerg, Alert, Crit, Err, Warn, Notice, Info, Debug)."
        },
        {
          trap: "QoS Shaping (Outbound Buffer) vs Policing (Drop/Re-mark)",
          why: "Shaping buffers excess bursts to match a sub-rate WAN CIR (outbound only); Policing drops or re-marks excess traffic immediately.",
          fix: "Use LLQ (strict priority + policer) for VoIP DSCP EF (46); shape outbound on CE routers facing ISP policers."
        }
      ],
      flashcards: [
        { front: "SNMPv3 'authPriv' vs 'authNoPriv' & Traps vs Informs?", back: "authPriv = SHA auth + AES encryption; authNoPriv = auth only. Informs require NMS ACK; Traps are unacknowledged." },
        { front: "Where should the QoS trust boundary sit on a campus access switch?", back: "At the access switch port trusting the Cisco IP phone (via CDP/LLDP) while remarking untrusted PC traffic to DSCP 0." }
      ]
    },
    "acls-ssh-aaa": {
      diagramType: "security",
      examTraps: [
        {
          trap: "Implicit 'deny ip any any' Breaks Ping & SSH After Adding Permit Rules",
          why: "Every Cisco ACL has an invisible 'deny ip any any' at the bottom.",
          fix: "Verify every required return/management protocol (ICMP, DNS, SSH) is explicitly permitted before the end of the ACL."
        },
        {
          trap: "Non-Contiguous Wildcards Match Even/Odd Octets!",
          why: "Wildcard 0.0.254.255 has binary 11111110 in the 3rd octet -> last bit MUST match 0 -> matches ALL even 3rd octets (0, 2, 4, ..., 254).",
          fix: "Remember wildcard 0 = must match, 1 = don't care."
        },
        {
          trap: "VTY 'access-class MGMT in' Only Filters INBOUND Sessions to the Router",
          why: "It does NOT block outbound SSH initiated from the router's CLI.",
          fix: "Check direction ('in' vs 'out') and verify 'ip domain-name' + 'crypto key generate rsa modulus 2048' + 'ip ssh version 2'."
        }
      ],
      flashcards: [
        { front: "How do you insert a new ACE before sequence 20 in named ACL CORP_IN without downtime?", back: "Enter 'ip access-list extended CORP_IN' and type '15 permit ...' (explicit sequence number between 10 and 20)." },
        { front: "Why choose TACACS+ over RADIUS for router/switch CLI administration?", back: "TACACS+ (TCP 49) encrypts the entire packet and separates AAA, enabling granular per-command authorization." }
      ]
    },
    "l2-security-vpns": {
      diagramType: "security",
      examTraps: [
        {
          trap: "Enabling DHCP Snooping + DAI Without Trusting Uplinks Causes Instant Outage",
          why: "All ports default to UNTRUSTED — blocking upstream DHCP replies and trunk ARPs.",
          fix: "Configure BOTH 'ip dhcp snooping trust' and 'ip arp inspection trust' on uplinks to the DHCP server/core."
        },
        {
          trap: "DAI Drops ARP From Static-IP Servers",
          why: "Static hosts never appear in the DHCP Snooping binding table.",
          fix: "Create an 'arp access-list' for the static IP+MAC and apply 'ip arp inspection filter <name> vlan X'."
        },
        {
          trap: "Port Security Violation Modes: Restrict vs Protect vs Shutdown",
          why: "Shutdown (default) err-disables; Restrict drops + logs + increments counter; Protect drops silently (no log/counter).",
          fix: "Check 'Violation Mode' and 'Security Violation Count' in 'show port-security interface'."
        }
      ],
      flashcards: [
        { front: "Two commands that stop BOTH switch-spoofing AND double-tagging VLAN hopping?", back: "1) 'switchport mode access' + 'switchport nonegotiate' on user ports; 2) Move trunk native VLAN to an unused VLAN (and optionally 'vlan dot1q tag native')." },
        { front: "IPsec site-to-site VPN over Internet: Tunnel vs Transport & ESP vs AH?", back: "Tunnel Mode + ESP (IP Proto 50) — encrypts the full original private packet and wraps it in a new public IP header (AH does NOT encrypt)." }
      ]
    },
    "automation-sdn-apis": {
      diagramType: "automation",
      extraDefinitions: [
        {
          term: "Terraform vs Ansible (CCNA 200-301 v1.1)",
          badge: "v1.1 Exam Objective",
          summary: "CCNA 200-301 v1.1 explicitly tests Terraform alongside Ansible. Terraform is a declarative Infrastructure-as-Code (IaC) provisioning tool using HCL and a state file, while Ansible is an agentless configuration management tool using YAML playbooks over SSH/NETCONF/RESTCONF.",
          points: [
            "Terraform: Declarative HCL (.tf files), tracks deployed infrastructure in a state file (terraform.tfstate), excels at provisioning cloud VPCs, firewalls, and network fabrics.",
            "Ansible: Agentless push over SSH/APIs, YAML playbooks + inventory, idempotent configuration management (use 'gather_facts: false' for Cisco IOS).",
            "Puppet & Chef: Agent-based pull models (Puppet = TCP 8140 manifests; Chef = Ruby cookbooks/recipes)."
          ]
        },
        {
          term: "Predictive AI & Generative AI in NetOps (CCNA 200-301 v1.1)",
          badge: "v1.1 Exam Objective",
          summary: "Modern Cisco Catalyst Center and network platforms combine Predictive AI (ML baselining, anomaly detection, capacity forecasting) with Generative AI (LLM-powered config generation, natural-language queries, and remediation summaries).",
          points: [
            "Predictive AI: Learns normal telemetry baselines to forecast failures, RF degradation, or traffic anomalies before outages occur.",
            "Generative AI: Synthesizes human-readable troubleshooting steps, API scripts, and configuration templates from prompts.",
            "Model-Driven Telemetry (MDT): Push-based pub/sub YANG streaming over gRPC/gNMI replacing CPU-heavy SNMP polling."
          ]
        }
      ],
      examTraps: [
        {
          trap: "RESTCONF PATCH vs PUT",
          why: "PUT replaces the ENTIRE resource (potentially erasing omitted IP addresses), whereas PATCH performs a partial merge updating only specified fields.",
          fix: "Use PATCH for safe incremental updates; verify 'Content-Type: application/yang-data+json'."
        },
        {
          trap: "Strict JSON Trailing Commas & Quotes",
          why: "A single trailing comma after the last key-value pair breaks RFC 8259 JSON parsing.",
          fix: "Check every JSON exhibit for trailing commas, single quotes (invalid!), and unquoted keys."
        },
        {
          trap: "Catalyst Center (DNA Center) JWT Token Expires After 1 Hour",
          why: "Scripts returning HTTP 401 Unauthorized after 60 minutes need to POST to /dna/system/api/v1/auth/token for a new X-Auth-Token.",
          fix: "Refresh X-Auth-Token before expiry; remember Northbound = App<->Controller (REST), Southbound = Controller<->Devices (NETCONF/SSH)."
        }
      ],
      flashcards: [
        { front: "SD-Access Control Plane, Data Plane, and Policy Plane protocols?", back: "Control = LISP | Data = VXLAN | Policy = Cisco TrustSec (SGTs)." },
        { front: "NETCONF vs RESTCONF transport, port, and encoding?", back: "NETCONF = SSH TCP 830, XML only, candidate datastore; RESTCONF = HTTPS TCP 443, JSON or XML, HTTP CRUD verbs." },
        { front: "Terraform vs Ansible in CCNA 200-301 v1.1?", back: "Terraform = Declarative IaC provisioning (HCL + state file); Ansible = Agentless config management (YAML playbooks over SSH/APIs)." }
      ]
    },
    "ios-cli-master-cheatsheet": {
      diagramType: "ios-cli",
      examTraps: [
        {
          trap: "'show ip interface brief' vs 'show interfaces'",
          why: "'show ip int brief' shows Layer 1/2 up/down & IP only; it hides duplex mismatches, CRC errors, MTU, and runts/giants.",
          fix: "Use 'show interfaces' for physical/duplex/MTU counters and 'show interfaces status err-disabled' for BPDU Guard/Port Security shutdowns."
        }
      ],
      flashcards: [
        { front: "Command to verify why a Catalyst switch port is err-disabled?", back: "show interfaces status err-disabled" },
        { front: "Command to verify OSPF timers, network type, DR/BDR, and cost on Gi0/0?", back: "show ip ospf interface GigabitEthernet0/0" }
      ]
    }
  };

  // Apply enhancements to all 14 existing study topics
  window.CCNA_STUDY_TOPICS.forEach((topic) => {
    const enh = ENHANCEMENTS[topic.id];
    if (!enh) return;
    topic.diagramType = enh.diagramType || "routing";
    if (enh.examTraps) topic.examTraps = enh.examTraps;
    if (enh.flashcards) topic.flashcards = enh.flashcards;
    if (enh.extraDefinitions && Array.isArray(topic.definitions)) {
      topic.definitions.push(...enh.extraDefinitions);
    }
  });

  // Append 2 brand-new high-yield CCNA 200-301 v1.1 Study Guides (Topics 15 & 16)
  window.CCNA_STUDY_TOPICS.push(
    {
      id: "ccna-exam-traps-forensics",
      icon: "🎯",
      sectionCode: "3.0",
      sectionName: "All CCNA Domains",
      diagramType: "routing",
      title: "CCNA 200-301 v1.1 Exam Traps & 'show' Output Forensics",
      shortDesc: "Master the exact Cisco IOS 'show' outputs, routing table traps, STP/EtherChannel flags, and misdirection patterns that appear most frequently on the real Pearson VUE CCNA exam.",
      tags: ["Exam Traps", "show ip route", "OSPF", "STP", "EtherChannel", "NAT", "Forensics"],
      overview:
        "On the real CCNA 200-301 v1.1 exam, Cisco rarely asks textbook definitions—instead, you are given a Cisco IOS 'show' output or config snippet and asked to pinpoint the exact forwarding decision or root cause. This guide distills the highest-yield forensic patterns across all 6 domains.",
      definitions: [
        {
          term: "Routing Table Decision Hierarchy",
          badge: "Highest-Yield Exam Rule",
          summary: "Always evaluate candidate routes in strict order: (1) Longest Prefix Match, (2) Lowest Administrative Distance (when prefix/mask are identical), (3) Lowest Routing Protocol Metric.",
          points: [
            "A /24 RIP route (AD 120) ALWAYS beats a /23 Static route (AD 1) for matching IPs.",
            "Floating static backups for OSPF (AD 110) must use AD > 110 (e.g., 115 or 120)—never < 110.",
            "Recursive static routes resolve the next-hop IP through another route in the RIB before forwarding."
          ]
        },
        {
          term: "OSPF Neighbor State Forensics",
          badge: "show ip ospf neighbor",
          summary: "The state where an OSPF neighbor stalls immediately reveals the exact layer of misconfiguration.",
          points: [
            "No neighbor / INIT: Area ID mismatch, subnet mask mismatch, Hello/Dead mismatch, passive-interface, or ACL blocking IP Proto 89 / 224.0.0.5.",
            "2WAY/DROTHER: Completely healthy between two DROTHER routers on a broadcast LAN.",
            "EXSTART / EXCHANGE: Classic IP MTU mismatch (DBD packets fail MTU check).",
            "FULL but missing routes: Broadcast vs Point-to-Point OSPF network-type mismatch!"
          ]
        },
        {
          term: "EtherChannel & STP Output Flags",
          badge: "show etherchannel / spanning-tree",
          summary: "Reading 1-letter flags in 'show etherchannel summary' and Root/Bridge IDs in 'show spanning-tree' solves most Domain 2.0 exhibit questions in seconds.",
          points: [
            "Po1(SU) = L2 in-use; Po1(RU) = L3 in-use; Po1(SD) = L2 down.",
            "(P) = bundled; (I) = stand-alone (peer not running LACP/PAgP); (s) = suspended (speed/duplex/VLAN mismatch).",
            "STP Root Port tie-breakers: Lowest Root Path Cost -> Lowest Upstream Bridge ID -> Lowest UPSTREAM Port ID -> Lowest Local Port ID."
          ]
        },
        {
          term: "Security & Services Outage Traps",
          badge: "ACLs, DAI, NAT, NTP",
          summary: "Spot the single missing command that breaks production traffic in security and IP services exhibits.",
          points: [
            "DHCP Snooping + DAI enabled without 'trust' on uplink trunk -> total VLAN outage.",
            "Extended ACL with permit rules but no permit for ICMP/DNS/SSH -> implicit 'deny ip any any' drops them.",
            "NAT empty translations -> check 'ip nat inside/outside' and verify the NAT ACL matches the real LAN subnet."
          ]
        }
      ],
      tables: [
        {
          title: "Instant Symptom -> Root Cause Diagnostic Matrix",
          headers: ["Observed Symptom / Output", "Exact Root Cause", "Verified Fix"],
          rows: [
            ["Full-duplex port: high CRC + runts, 0 late collisions", "Duplex mismatch (peer is Half-Duplex)", "Set both ends to speed/duplex auto"],
            ["OSPF neighbor stuck in EXSTART", "IP MTU mismatch on link", "Match MTU or 'ip ospf mtu-ignore'"],
            ["OSPF FULL, but no routes installed", "Network-type mismatch (P2P vs Broadcast)", "Match 'ip ospf network point-to-point'"],
            ["SVI Vlan30 is up/down after 'no shut'", "VLAN 30 missing or no active port in VLAN 30", "Create VLAN 30 + verify forwarding trunk/access port"],
            ["Users lose VLAN 10/20/30 after adding VLAN 40", "Used 'allowed vlan 40' instead of 'add 40'", "switchport trunk allowed vlan add 40"],
            ["Static server loses LAN after enabling DAI", "No DHCP Snooping binding for static IP", "Configure 'arp access-list' + 'ip arp inspection filter'"],
            ["Catalyst Center script hits HTTP 401 after 60m", "JWT X-Auth-Token expired (1h TTL)", "Re-POST /dna/system/api/v1/auth/token"]
          ]
        }
      ],
      cliBlocks: [
        {
          title: "Top 8 CCNA Forensic 'show' Commands",
          code:
`show ip route
show ip ospf neighbor
show ip ospf interface brief
show spanning-tree vlan 10
show etherchannel summary
show interfaces status err-disabled
show ip nat translations
show ntp associations`
        }
      ],
      examTips: [
        "Always check the subnet mask in both the exhibit AND the question stem before picking an answer.",
        "When a question asks 'Which two...', eliminate options that violate Cisco defaults (e.g., HSRP preempt is OFF by default; DAI/DHCP Snooping ports are UNTRUSTED by default).",
        "Never guess on 'show ip route' — write out the prefix range and pick the LONGEST matching prefix first."
      ],
      examTraps: [
        {
          trap: "Misreading 'show spanning-tree' Cost Column vs Root ID Cost",
          why: "The interface table shows ONLY the local link cost (e.g., 4 for 1G), while the top 'Root ID -> Cost' shows total cumulative cost to the Root Bridge.",
          fix: "Compare Root ID Address with Bridge ID Address first to check if this switch IS the Root Bridge."
        },
        {
          trap: "Assuming 'reach 377' in 'show ntp associations' Is an Error",
          why: "377 in octal = 11111111 in binary (all 8 recent NTP polls succeeded).",
          fix: "Look for '*~' (synchronized peer) and add +1 to its stratum to get the local router's stratum."
        }
      ],
      flashcards: [
        { front: "OSPF neighbor is FULL, yet neither router installs routes across the link. Cause?", back: "OSPF network-type mismatch (one side is Point-to-Point, the other is Broadcast — both use 10s/40s timers so they reach FULL, but their LSAs disagree on a DR)." },
        { front: "A switch port shows 'err-disabled' due to 'bpduguard'. Two steps to fix?", back: "1) Remove the rogue switch/loop; 2) Run 'shutdown' then 'no shutdown' (or enable 'errdisable recovery cause bpduguard')." },
        { front: "R1 has Gi0/0 203.0.113.1 (up), Loopback0 10.0.0.1 (up), Loopback1 10.0.0.99 (admin down). OSPF Router ID?", back: "10.0.0.1 — highest UP/UP Loopback beats higher physical IPs; shutdown Loopbacks are ignored." }
      ]
    },
    {
      id: "end-to-end-packet-walk",
      icon: "📦",
      sectionCode: "1.0",
      sectionName: "1.0 Network Fundamentals",
      diagramType: "packet-walk",
      title: "End-to-End Packet Walk: L2 Switching, ARP, Routing & NAT",
      shortDesc: "Trace exactly how Source/Destination MAC addresses, IPv4/IPv6 headers, 802.1Q VLAN tags, and TTL change at every single hop from Host-A to an Internet server.",
      tags: ["Packet Walk", "MAC Rewrite", "ARP", "802.1Q", "TTL", "NAT", "IPv6 NDP"],
      overview:
        "One of the most frequently tested CCNA concepts is predicting exact Layer 2 and Layer 3 header values mid-flight. Mastering how switches, routers, trunks, and NAT gateways process frames guarantees easy points across Domains 1.0, 2.0, 3.0, and 4.0.",
      definitions: [
        {
          term: "Same-Subnet vs Remote-Subnet Decision",
          badge: "Step 1 — Host Logic",
          summary: "Host-A ANDs its own IP and the Destination IP with its subnet mask. If they match, Host-A ARPs for the Destination IP directly; if not, Host-A ARPs for its Default Gateway IP.",
          points: [
            "Wrong subnet mask on a host (e.g., /25 instead of /24) breaks this decision—making local peers or the default gateway appear unreachable.",
            "In IPv6, ARP is replaced by ICMPv6 Neighbor Solicitation (NS) sent to the target's Solicited-Node Multicast address (FF02::1:FFxx:xxxx)."
          ]
        },
        {
          term: "Layer 2 Switch Forwarding & 802.1Q Tagging",
          badge: "Step 2 — Access & Trunk",
          summary: "Switches NEVER modify Source or Destination MAC addresses or IP addresses. They learn Source MAC -> ingress port/VLAN, insert a 4-byte 802.1Q tag on trunks (except native VLAN), and forward to the Destination MAC.",
          points: [
            "Unknown unicast frames are flooded out all OTHER forwarding ports in the same VLAN.",
            "Frames exiting a trunk for the Native VLAN are sent UNTAGGED."
          ]
        },
        {
          term: "Router Hop-by-Hop L2 Rewrite",
          badge: "Step 3 — Layer 3 Forwarding",
          summary: "At every router hop, the router strips the incoming L2 frame, decrements IPv4 TTL (or IPv6 Hop Limit) by 1, performs Longest Prefix Match in the RIB/FIB, and wraps the packet in a brand-new L2 header.",
          points: [
            "Without NAT: Source IP and Destination IP NEVER change end-to-end.",
            "Source MAC becomes the router's EGRESS interface MAC; Destination MAC becomes the NEXT-HOP router's (or final host's) MAC.",
            "If TTL reaches 0, the router drops the packet and sends ICMP Time Exceeded (Type 11)."
          ]
        },
        {
          term: "NAT/PAT Edge Translation",
          badge: "Step 4 — Perimeter Rewrite",
          summary: "When a packet crosses from 'ip nat inside' to 'ip nat outside', PAT rewrites the Source IP to the router's Inside Global public IP and tracks the Source TCP/UDP port in the NAT table.",
          points: [
            "Return packets arriving at 'ip nat outside' match the NAT table by Destination IP + Destination Port and are translated back to the original Inside Local host IP."
          ]
        }
      ],
      tables: [
        {
          title: "Header Field Changes Across Every Device Type",
          headers: ["Device", "Src / Dst MAC", "Src / Dst IP", "IPv4 TTL / IPv6 Hop", "802.1Q Tag"],
          rows: [
            ["Layer 2 Access Switch", "Unchanged", "Unchanged", "Unchanged", "Added on trunk / stripped on access"],
            ["Router (No NAT)", "Rewritten at every hop", "Unchanged", "Decremented by 1", "Subinterface dot1Q tag if RoaS"],
            ["NAT / PAT Edge Router", "Rewritten at every hop", "Src IP (+ Src Port) rewritten", "Decremented by 1", "Untagged on WAN"]
          ]
        }
      ],
      cliBlocks: [
        {
          title: "Verify End-to-End Forwarding & ARP/NDP State",
          code:
`show mac address-table dynamic
show ip arp
show ipv6 neighbors
show ip cef 10.2.20.80 detail
traceroute 10.2.20.80`
        }
      ],
      examTips: [
        "On every packet-walk exhibit, immediately eliminate any option that changes Source/Dest IP when no NAT is present.",
        "Remember: Source MAC = router's EGRESS port; Destination MAC = NEXT-HOP's INGRESS port (never the final remote host's MAC across a router!)."
      ],
      examTraps: [
        {
          trap: "Putting Final Host-B's MAC Address on a Frame Exiting Router R1 Toward R2",
          why: "Layer 2 MAC addresses only have local segment scope—R1 cannot know or use Host-B's MAC across R2.",
          fix: "Destination MAC on R1 -> R2 is ALWAYS R2's ingress interface MAC."
        },
        {
          trap: "Thinking a Switch Decrements IPv4 TTL",
          why: "Layer 2 switches forward strictly on Ethernet headers and never decrement TTL.",
          fix: "Only Layer 3 routing hops (routers and L3 SVIs) decrement TTL by 1."
        }
      ],
      flashcards: [
        { front: "As a packet exits R1 toward R2 (no NAT), what changes: IP or MAC?", back: "IP addresses stay Host-A -> Host-B; MAC addresses rewrite to R1-egress -> R2-ingress; TTL decrements by 1." },
        { front: "PC1 pings its default gateway 10.20.30.1 and 'ip neigh' shows FAILED. Which layer failed?", back: "Layer 1/2 local segment (ARP failed for the gateway—check VLAN, cable, port status, or gateway interface)." },
        { front: "What happens if an IPv4 packet's TTL decrements to 0 on a router?", back: "The router drops the packet and sends an ICMP Time Exceeded (Type 11) message back to the source IP." }
      ]
    }
  );
})();
