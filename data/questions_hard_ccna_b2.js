// CCNA 200-301 v1.1 Hard Exam-Grade Question Pack — Batch 2 (HARD-0101 to HARD-0200)
// 100% official CCNA 200-301 v1.1 blueprint-aligned exhibits, troubleshooting, and multi-select questions.
(function () {
  if (!Array.isArray(window.CCNA_QUESTION_POOL)) window.CCNA_QUESTION_POOL = [];

  const HARD_CCNA_BATCH2 = [
  {
    "id": "HARD-0101",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv4 VLSM Design",
    "exhibit": {
      "title": "Campus Address Plan",
      "code": "Block: 10.90.32.0/20\nExisting:\n  Building-A: 10.90.32.0/22 (1000 hosts)\n  Building-B: 10.90.36.0/23 (450 hosts)\n  Building-C: 10.90.38.0/24 (200 hosts)\nNew Requirement:\n  IoT-VLAN:   55 usable hosts (smallest valid mask, lowest free subnet)"
    },
    "stem": "Refer to the exhibit. Which subnet must be assigned to IoT-VLAN?",
    "options": [
      {
        "key": "A",
        "text": "10.90.39.0/27"
      },
      {
        "key": "B",
        "text": "10.90.38.128/26"
      },
      {
        "key": "C",
        "text": "10.90.40.0/26"
      },
      {
        "key": "D",
        "text": "10.90.39.0/26"
      }
    ],
    "correct": "D",
    "explanation": "55 usable hosts requires 6 host bits (2^6 - 2 = 62 usable -> /26). Building-A uses .32–.35, Building-B uses .36–.37, Building-C uses all of .38.0/24. The lowest free /26 inside 10.90.32.0/20 is 10.90.39.0/26.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0102",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 Subnetting (/48 to /56)",
    "stem": "An enterprise is assigned 2001:db8:4a00::/48 by its ISP and allocates a /56 prefix to each regional site. How many /56 site prefixes can be created, and how many /64 LAN subnets exist inside EACH /56 site?",
    "options": [
      {
        "key": "A",
        "text": "256 sites (/56) and 65,536 LAN subnets (/64) per site"
      },
      {
        "key": "B",
        "text": "64 sites (/56) and 64 LAN subnets (/64) per site"
      },
      {
        "key": "C",
        "text": "256 sites (/56) and 256 LAN subnets (/64) per site"
      },
      {
        "key": "D",
        "text": "16 sites (/56) and 256 LAN subnets (/64) per site"
      }
    ],
    "correct": "C",
    "explanation": "From /48 to /56 is 8 bits -> 2^8 = 256 regional /56 sites. From /56 to /64 is another 8 bits -> 2^8 = 256 /64 LAN subnets inside each site.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0103",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 Point-to-Point /127 & /126",
    "stem": "Why do many enterprise engineers assign /127 (RFC 6164) or /64 instead of /128 on router-to-router IPv6 point-to-point links?",
    "options": [
      {
        "key": "A",
        "text": "/128 requires DHCPv4 relay to operate"
      },
      {
        "key": "B",
        "text": "/128 has only 1 address (used for Loopbacks/host routes), whereas /127 provides 2 usable router addresses on a P2P link while mitigating Neighbor Discovery cache exhaustion attacks"
      },
      {
        "key": "C",
        "text": "IPv6 routers cannot forward packets over any prefix longer than /64"
      },
      {
        "key": "D",
        "text": "/127 reserves one address for IPv6 Layer 3 broadcast"
      }
    ],
    "correct": "B",
    "explanation": "A /128 is a single host/Loopback address. RFC 6164 recommends /127 for IPv6 P2P links (both all-zeros and all-ones are usable because IPv6 has no broadcast) to prevent NDP neighbor-cache exhaustion scanning.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0104",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "Fiber SFP Mismatch Troubleshooting",
    "exhibit": {
      "title": "Fiber Link Between Core-SW1 and Dist-SW2",
      "code": "Core-SW1 Gi1/0/49: GLC-SX-MMD (1000BASE-SX, 850nm)\nDist-SW2 Gi1/0/49: GLC-LH-SMD (1000BASE-LX/LH, 1310nm)\nCable: OM4 Multimode Fiber (120 meters)\nStatus: Gi1/0/49 is down/down (notconnect) on both switches"
    },
    "stem": "Refer to the exhibit. Why does the fiber link stay down/down?",
    "options": [
      {
        "key": "A",
        "text": "Wavelength and transceiver mismatch (850nm 1000BASE-SX on one end vs 1310nm 1000BASE-LX on the other); both ends must use matching optical standards (e.g., 1000BASE-SX on both ends for 120m OM4)"
      },
      {
        "key": "B",
        "text": "OM4 multimode fiber is limited to 100 meters for 1000BASE-SX"
      },
      {
        "key": "C",
        "text": "1000BASE-SX requires Auto-MDIX to be disabled on fiber ports"
      },
      {
        "key": "D",
        "text": "Fiber links require 'duplex half' to bring up Layer 1"
      }
    ],
    "correct": "A",
    "explanation": "Both ends of a fiber link must use the same wavelength/optical standard (850nm SX <-> 850nm SX over OM4 MMF supports up to 550m).",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0105",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "Wireless SNR & RSSI Math",
    "stem": "A Wi-Fi 6 client measures an RSSI of -64 dBm from AP-1 with an RF noise floor of -92 dBm. What is the client's Signal-to-Noise Ratio (SNR), and is it sufficient for enterprise VoWLAN (which Cisco recommends >= 25 dB SNR)?",
    "options": [
      {
        "key": "A",
        "text": "156 dB SNR — far above enterprise requirements"
      },
      {
        "key": "B",
        "text": "22 dB SNR — below Cisco's 25 dB VoWLAN recommendation"
      },
      {
        "key": "C",
        "text": "-28 dB SNR — link will drop immediately"
      },
      {
        "key": "D",
        "text": "28 dB SNR — sufficient for enterprise VoWLAN (>= 25 dB)"
      }
    ],
    "correct": "D",
    "explanation": "SNR = RSSI - Noise Floor = (-64) - (-92) = +28 dB, which exceeds Cisco's >= 25 dB SNR target for voice over WLAN.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0106",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 Multicast Well-Known Groups",
    "type": "multi",
    "chooseCount": 2,
    "stem": "Which two IPv6 link-local multicast addresses are used by OSPFv3 routers on an Ethernet segment? (Choose two.)",
    "options": [
      {
        "key": "A",
        "text": "FF02::6 (All OSPFv3 Designated Routers — DR/BDR)"
      },
      {
        "key": "B",
        "text": "FF02::A (All EIGRP Routers)"
      },
      {
        "key": "C",
        "text": "FF02::1 (All Nodes)"
      },
      {
        "key": "D",
        "text": "FF02::9 (All RIPng Routers)"
      },
      {
        "key": "E",
        "text": "FF02::5 (All OSPFv3 Routers)"
      }
    ],
    "correct": [
      "A",
      "E"
    ],
    "explanation": "OSPFv3 mirrors OSPFv2's 224.0.0.5/224.0.0.6 using FF02::5 (AllSPFRouters) and FF02::6 (AllDRouters).",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0107",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "Interface Output Drops & Congestion",
    "exhibit": {
      "title": "R1# show interfaces GigabitEthernet0/0 (excerpt)",
      "code": "Input queue: 0/75/0/0 (size/max/drops/flushes); Total output drops: 48291\n  0 input errors, 0 CRC, 0 frame, 0 overrun, 0 ignored\n  0 output errors, 0 collisions, 0 interface resets"
    },
    "stem": "Refer to the exhibit. Users report intermittent slowness during backup windows, and 'Total output drops' is climbing rapidly with zero CRC/input errors. What does this indicate?",
    "options": [
      {
        "key": "A",
        "text": "STP is blocking Gi0/0"
      },
      {
        "key": "B",
        "text": "Egress link congestion — packets are arriving faster than Gi0/0 can serialize them out, overflowing the output queue (apply QoS/LLQ or upgrade bandwidth)"
      },
      {
        "key": "C",
        "text": "A bad Cat6 cable or duplex mismatch on Gi0/0"
      },
      {
        "key": "D",
        "text": "An inbound ACL is dropping packets on Gi0/0"
      }
    ],
    "correct": "B",
    "explanation": "Rising output drops with 0 CRC/input errors is classic egress bandwidth congestion (interface buffer tail-drop), not a physical/duplex fault.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0108",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv4 Subnetting (Max Subnets)",
    "stem": "A network engineer is given 192.168.16.0/20 and needs to create subnets that each support at least 120 usable hosts. How many equal-sized subnets can be created using the optimal mask?",
    "options": [
      {
        "key": "A",
        "text": "32 subnets (using /25)"
      },
      {
        "key": "B",
        "text": "16 subnets (using /24)"
      },
      {
        "key": "C",
        "text": "64 subnets (using /26)"
      },
      {
        "key": "D",
        "text": "8 subnets (using /23)"
      }
    ],
    "correct": "A",
    "explanation": "120 usable hosts needs 7 host bits -> /25 (126 usable). Borrowing from /20 to /25 borrows 5 subnet bits -> 2^5 = 32 subnets.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0109",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "TCP 3-Way Handshake & Sequence/ACK",
    "exhibit": {
      "title": "TCP Handshake Capture",
      "code": "1. Client -> Server: SYN, Seq = 1000\n2. Server -> Client: SYN-ACK, Seq = 5000, Ack = 1001\n3. Client -> Server: ACK, Seq = ?, Ack = ?"
    },
    "stem": "Refer to the exhibit. What are the exact Sequence and Acknowledgment numbers in Packet 3 (Client's final ACK of the handshake)?",
    "options": [
      {
        "key": "A",
        "text": "Seq = 1000, Ack = 5000"
      },
      {
        "key": "B",
        "text": "Seq = 1001, Ack = 5000"
      },
      {
        "key": "C",
        "text": "Seq = 5001, Ack = 1001"
      },
      {
        "key": "D",
        "text": "Seq = 1001, Ack = 5001"
      }
    ],
    "correct": "D",
    "explanation": "SYN consumes 1 phantom sequence number. Client sent SYN Seq=1000 -> Server acked 1001 and sent SYN Seq=5000 -> Client responds with Seq=1001, Ack=5001.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0110",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "Wireless 5 GHz DFS Channels",
    "stem": "A campus WLAN uses 5 GHz UNII-2 Extended DFS channels (52–144). Suddenly, an AP near an airport drops all clients on channel 100 and switches channels automatically. What caused this behavior?",
    "options": [
      {
        "key": "A",
        "text": "WPA3-SAE forced a channel hop to prevent eavesdropping"
      },
      {
        "key": "B",
        "text": "CAPWAP control traffic exhausted channel 100"
      },
      {
        "key": "C",
        "text": "Dynamic Frequency Selection (DFS) detected radar signals on channel 100 and is legally required to vacate the channel immediately"
      },
      {
        "key": "D",
        "text": "The AP lost PoE+ power and rebooted onto 2.4 GHz"
      }
    ],
    "correct": "C",
    "explanation": "DFS (Dynamic Frequency Selection) requires 5 GHz APs operating in UNII-2/UNII-2e radar-shared bands to vacate a channel immediately upon detecting weather or airport radar.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0111",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 Dual-Stack DNS Resolution",
    "stem": "A dual-stack workstation runs 'ping app.corp.local'. Both an A record (10.5.5.20) and an AAAA record (2001:db8:5::20) exist in DNS. Which protocol does a modern OS try first by default, and what happens if IPv6 connectivity fails?",
    "options": [
      {
        "key": "A",
        "text": "DNS refuses to return both A and AAAA records for the same hostname"
      },
      {
        "key": "B",
        "text": "It prefers IPv6 (AAAA) first; modern browsers/apps use Happy Eyeballs (RFC 8305) to rapidly fall back to IPv4 (A) if IPv6 fails to connect"
      },
      {
        "key": "C",
        "text": "It always ignores AAAA records until IPv4 is disabled"
      },
      {
        "key": "D",
        "text": "It encapsulates the IPv4 packet inside IPv6 automatically"
      }
    ],
    "correct": "B",
    "explanation": "Dual-stack OSes prefer IPv6 (AAAA) by default, and Happy Eyeballs ensures fast automatic fallback to IPv4 (A) if IPv6 is unreachable.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0112",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv4 Broadcast & Network Boundary",
    "stem": "Which IPv4 address is the LAST usable host address in the subnet containing 172.29.155.18/19?",
    "options": [
      {
        "key": "A",
        "text": "172.29.159.254"
      },
      {
        "key": "B",
        "text": "172.29.159.255"
      },
      {
        "key": "C",
        "text": "172.29.191.254"
      },
      {
        "key": "D",
        "text": "172.29.155.254"
      }
    ],
    "correct": "A",
    "explanation": "/19 has a block size of 32 in the 3rd octet (0, 32, 64, 96, 128, 160). 155 falls in 172.29.128.0/19 (range 128.0–159.255). Last usable host = 172.29.159.254.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0113",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "Ethernet Frame Size & 802.1Q Overhead",
    "stem": "Standard Ethernet frames carry a maximum 1500-byte payload (1518 bytes total including 14-byte header + 4-byte FCS). When an 802.1Q VLAN tag is inserted on a trunk link, what is the new maximum standard frame size?",
    "options": [
      {
        "key": "A",
        "text": "1504 bytes (4 bytes subtracted from the IP MTU)"
      },
      {
        "key": "B",
        "text": "1548 bytes (30-byte ISL header + trailer)"
      },
      {
        "key": "C",
        "text": "9000 bytes automatically"
      },
      {
        "key": "D",
        "text": "1522 bytes (4-byte 802.1Q tag added between Source MAC and EtherType)"
      }
    ],
    "correct": "D",
    "explanation": "IEEE 802.1Q inserts a 4-byte tag (TPID 0x8100 + TCI) right after the Source MAC, increasing max standard frame size from 1518 to 1522 bytes without shrinking the 1500-byte IP MTU.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0114",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 Compression Canonical Form (RFC 5952)",
    "stem": "What is the shortest RFC 5952 canonical representation of 2001:0db8:0000:0000:0001:0000:0000:0000?",
    "options": [
      {
        "key": "A",
        "text": "2001:db8::1::"
      },
      {
        "key": "B",
        "text": "2001:db8:0:0:1:0:0:0"
      },
      {
        "key": "C",
        "text": "2001:db8:0:0:1::"
      },
      {
        "key": "D",
        "text": "2001:db8::1:0:0:0"
      }
    ],
    "correct": "C",
    "explanation": "RFC 5952 requires compressing the LONGEST run of all-zero hextets: the trailing run has 3 zero hextets (:0000:0000:0000) vs 2 in the middle (:0000:0000), so 2001:db8:0:0:1:: is canonical.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0115",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "TCP vs UDP Reliability & Windowing",
    "stem": "A TCP receiver advertises a Window Size of 0 (Zero Window) in an ACK segment to a high-speed file server. What does the sender do?",
    "options": [
      {
        "key": "A",
        "text": "Doubles its transmission rate to flush the receiver buffer"
      },
      {
        "key": "B",
        "text": "Pauses sending new data and periodically sends tiny Zero-Window Probe segments until the receiver advertises a non-zero window"
      },
      {
        "key": "C",
        "text": "Immediately tears down the session with a TCP RST flag"
      },
      {
        "key": "D",
        "text": "Switches the file transfer automatically to UDP"
      }
    ],
    "correct": "B",
    "explanation": "TCP flow control uses Window=0 to halt the sender when the receiver's buffer is full; the sender probes periodically until buffer space reopens.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0116",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "Cloud & Virtualization Networking",
    "type": "multi",
    "chooseCount": 2,
    "stem": "An enterprise migrates 40 physical branch firewalls and WAN routers to virtual appliances running on ESXi hosts and AWS VPCs. Which two networking characteristics apply? (Choose two.)",
    "options": [
      {
        "key": "A",
        "text": "Each ESXi host uses a virtual switch (vSwitch) to bridge VM vNICs onto 802.1Q trunk uplinks to physical Top-of-Rack switches"
      },
      {
        "key": "B",
        "text": "Virtual routers on ESXi do not require Layer 2 MAC addresses"
      },
      {
        "key": "C",
        "text": "Containers on ESXi each boot a full separate guest operating system kernel"
      },
      {
        "key": "D",
        "text": "NFV eliminates the need for IP routing protocols and ACLs"
      },
      {
        "key": "E",
        "text": "This is an example of Network Function Virtualization (NFV), decoupling network functions from proprietary hardware appliances"
      }
    ],
    "correct": [
      "A",
      "E"
    ],
    "explanation": "Running virtualized routers/firewalls on commodity x86/cloud hardware is NFV, and hypervisors use vSwitches with 802.1Q trunk uplinks to connect multi-VLAN VMs to the physical network.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0117",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "ARP Cache & Gratuitous ARP",
    "stem": "Immediately after an HSRP failover where R2 takes over virtual IP 10.10.10.1, how do Layer 2 switches in VLAN 10 immediately learn that the HSRP virtual MAC (0000.0c9f.f00a) has moved to R2's switch port?",
    "options": [
      {
        "key": "A",
        "text": "Switches wait 300 seconds for their MAC table to age out before forwarding to R2"
      },
      {
        "key": "B",
        "text": "R2 sends an OSPF Type-1 LSA to the Layer 2 switches"
      },
      {
        "key": "C",
        "text": "Each workstation runs 'arp -d *' automatically"
      },
      {
        "key": "D",
        "text": "R2 transmits a Gratuitous ARP (GARP) broadcast frame sourced from the HSRP virtual MAC so switches immediately update their MAC address tables"
      }
    ],
    "correct": "D",
    "explanation": "Upon assuming Active state, the new HSRP Active router broadcasts a Gratuitous ARP sourced from the virtual MAC, instantly updating every switch's CAM table to point to R2's port.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0118",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv4 Classless Subnet Identification",
    "stem": "Are hosts 192.168.77.126/25 and 192.168.77.129/25 in the same IPv4 subnet?",
    "options": [
      {
        "key": "A",
        "text": "No — .126 is the broadcast address of /25"
      },
      {
        "key": "B",
        "text": "Yes — /25 has a block size of 128 starting at .1"
      },
      {
        "key": "C",
        "text": "No — .126 is the last usable host of 192.168.77.0/25 (.0–.127), while .129 is the first usable host of 192.168.77.128/25 (.128–.255)"
      },
      {
        "key": "D",
        "text": "Yes — both belong to 192.168.77.0/24"
      }
    ],
    "correct": "C",
    "explanation": "/25 splits a /24 at .128: Subnet 1 = .0–.127 (usable .1–.126), Subnet 2 = .128–.255 (usable .129–.254). They must route through a Layer 3 gateway to communicate.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0119",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 Link-Local Scope & Ping",
    "exhibit": {
      "title": "R1# ping fe80::2",
      "code": "% Output Interface: GigabitEthernet0/0"
    },
    "stem": "Refer to the exhibit. Why does Cisco IOS prompt for 'Output Interface' when pinging a Link-Local IPv6 address (fe80::2), whereas pinging 2001:db8:1::2 does not?",
    "options": [
      {
        "key": "A",
        "text": "FE80::2 is a multicast group"
      },
      {
        "key": "B",
        "text": "FE80::/10 is valid on EVERY IPv6-enabled interface simultaneously, so IOS cannot determine which link to send the ICMPv6 Echo Request out without an explicit egress interface"
      },
      {
        "key": "C",
        "text": "Link-Local addresses are not supported by ICMPv6"
      },
      {
        "key": "D",
        "text": "R1 is missing 'ipv6 unicast-routing'"
      }
    ],
    "correct": "B",
    "explanation": "Because every IPv6 interface shares the FE80::/10 link-local prefix, the router's routing table cannot uniquely resolve which link FE80::2 lives on without specifying the output interface.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0120",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "PoE Negotiation & LLDP-MED",
    "stem": "A Cisco Catalyst switch connects to a non-Cisco 802.3at PoE+ IP phone that requires 22W. CDP is unsupported by the phone, and the switch only allocates 15.4W initially, causing the phone to reboot continuously. What must be enabled on the switch?",
    "options": [
      {
        "key": "A",
        "text": "Enable LLDP ('lldp run') so the phone can negotiate 22W PoE+ power dynamically via LLDP-MED TLV extensions"
      },
      {
        "key": "B",
        "text": "Set 'speed 1000' on the switch port"
      },
      {
        "key": "C",
        "text": "Enable 'spanning-tree portfast'"
      },
      {
        "key": "D",
        "text": "Configure 'switchport mode trunk'"
      }
    ],
    "correct": "A",
    "explanation": "Non-Cisco PoE+ endpoints rely on standards-based LLDP-MED (not Cisco-proprietary CDP) to request >15.4W power allocation from Catalyst switches.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0121",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "STP BPDU Filter Trap",
    "stem": "An engineer accidentally configures 'spanning-tree bpdufilter enable' directly on a switch-to-switch trunk interface (interface mode). What is the dangerous consequence?",
    "options": [
      {
        "key": "A",
        "text": "It immediately puts the trunk into err-disabled state"
      },
      {
        "key": "B",
        "text": "It converts the trunk into a Root Port permanently"
      },
      {
        "key": "C",
        "text": "It only blocks BPDUs for VLAN 1 while forwarding VLAN 10 BPDUs"
      },
      {
        "key": "D",
        "text": "Interface-level BPDU Filter unconditionally suppresses sending AND ignores all incoming BPDUs—effectively disabling STP on that trunk and risking an immediate Layer 2 broadcast storm/loop"
      }
    ],
    "correct": "D",
    "explanation": "Unlike global 'spanning-tree portfast bpdufilter default' (which reverts to normal STP if a BPDU arrives), interface-level 'spanning-tree bpdufilter enable' blindly drops all TX/RX BPDUs, creating a severe loop hazard on trunks.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0122",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "EtherChannel Hot-Standby (H Flag)",
    "exhibit": {
      "title": "Core-SW1# show etherchannel summary",
      "code": "Group  Port-channel  Protocol    Ports\n10     Po10(SU)        LACP      Gi1/0/1(P) Gi1/0/2(P) Gi1/0/3(P) Gi1/0/4(P)\n                                 Gi1/0/5(P) Gi1/0/6(P) Gi1/0/7(P) Gi1/0/8(P)\n                                 Gi1/0/9(H) Gi1/0/10(H)"
    },
    "stem": "Refer to the exhibit. Why are Gi1/0/9 and Gi1/0/10 marked with flag (H)?",
    "options": [
      {
        "key": "A",
        "text": "Gi1/0/9 and Gi1/0/10 failed LACP negotiation due to VLAN mismatch"
      },
      {
        "key": "B",
        "text": "The switch ran out of PoE budget on ports 9 and 10"
      },
      {
        "key": "C",
        "text": "LACP allows a maximum of 8 active bundled links (P); the 9th and 10th links automatically enter Hot-Standby (H) and take over seamlessly if an active link fails"
      },
      {
        "key": "D",
        "text": "Gi1/0/9 and Gi1/0/10 are operating in Half-Duplex mode"
      }
    ],
    "correct": "C",
    "explanation": "IEEE 802.3ad LACP supports up to 8 active bundled members (P) plus up to 8 hot-standby members (H) per Port-channel (selected by LACP System Priority and Port Priority).",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0123",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "STP Root Secondary Macro",
    "stem": "SW1 has 'spanning-tree vlan 10 root primary' (resulting in priority 24576). What base priority does 'spanning-tree vlan 10 root secondary' configure on SW2?",
    "options": [
      {
        "key": "A",
        "text": "32768"
      },
      {
        "key": "B",
        "text": "28672 (so SW2 beats default 32768 switches and becomes Root if SW1 fails)"
      },
      {
        "key": "C",
        "text": "20480 (so SW2 preempts SW1 immediately)"
      },
      {
        "key": "D",
        "text": "4096"
      }
    ],
    "correct": "B",
    "explanation": "'spanning-tree vlan X root secondary' always sets the base priority to 28672 (plus Extended System ID), sitting neatly between Root Primary (24576) and default switches (32768).",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0124",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "STP Bridge ID Tie-Breaker",
    "exhibit": {
      "title": "Three Switches in VLAN 30 (Default Priority 32768)",
      "code": "SW-A: MAC 001a.00ff.1111\nSW-B: MAC 001a.00aa.9999\nSW-C: MAC 001b.0000.0001"
    },
    "stem": "Refer to the exhibit. All three switches run Rapid PVST+ with default bridge priorities. Which switch is elected Root Bridge for VLAN 30, and what is its exact Bridge Priority value?",
    "options": [
      {
        "key": "A",
        "text": "SW-B (lowest MAC 001a.00aa.9999), Bridge Priority 32798 (32768 + 30)"
      },
      {
        "key": "B",
        "text": "SW-C (highest MAC), Bridge Priority 32768"
      },
      {
        "key": "C",
        "text": "SW-A (lowest last octet), Bridge Priority 32798"
      },
      {
        "key": "D",
        "text": "SW-B, Bridge Priority 32768"
      }
    ],
    "correct": "A",
    "explanation": "Comparing hex left-to-right: 001a.00aa.9999 < 001a.00ff.1111 < 001b.0000.0001, so SW-B has the lowest MAC. With Extended System ID for VLAN 30, Priority = 32768 + 30 = 32798.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0125",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "EtherChannel Config Mismatch Rules",
    "type": "multi",
    "chooseCount": 2,
    "stem": "Which two interface mismatches will PREVENT two physical ports from bundling into the same Layer 2 EtherChannel? (Choose two.)",
    "options": [
      {
        "key": "A",
        "text": "One port is 1000 Mb/s Full-Duplex while the other is 100 Mb/s Full-Duplex"
      },
      {
        "key": "B",
        "text": "One port has 'description Link-1' while the other has 'description Link-2'"
      },
      {
        "key": "C",
        "text": "One side uses LACP 'mode active' while the peer uses LACP 'mode passive'"
      },
      {
        "key": "D",
        "text": "One switch uses Port-channel 1 while the remote switch uses Port-channel 5"
      },
      {
        "key": "E",
        "text": "One port allows VLANs 10,20 while the other allows VLANs 10,20,30"
      }
    ],
    "correct": [
      "A",
      "E"
    ],
    "explanation": "All EtherChannel members must match speed, duplex, trunk/access mode, native VLAN, and allowed VLAN list. Descriptions (C), active+passive (D), and local Port-channel numbers (E) do NOT need to match.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0126",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "WLC AP Join Failure (NTP / Certificates)",
    "stem": "A brand-new Cisco Catalyst 9120 AP discovers the WLC via Option 43 and begins DTLS handshake, but the WLC logs '%CAPWAP-3-DTLS_CLOSED_ERR: Certificate validity check failed'. The AP has never joined before. What is the most common root cause?",
    "options": [
      {
        "key": "A",
        "text": "The AP is in FlexConnect mode instead of Local mode"
      },
      {
        "key": "B",
        "text": "VLAN 1 is not allowed on the AP switch port"
      },
      {
        "key": "C",
        "text": "The WLC's system clock / NTP time is significantly inaccurate (e.g., set to an old year before the AP's Manufacturer Installed Certificate became valid)"
      },
      {
        "key": "D",
        "text": "UDP port 5247 is blocked on the firewall"
      }
    ],
    "correct": "C",
    "explanation": "CAPWAP DTLS validates X.509 Manufacturer Installed Certificates (MICs) against the WLC's current date/time; an unsynced WLC clock fails certificate validity checks and blocks AP join.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0127",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "Trunk Pruning & Unknown VLAN",
    "exhibit": {
      "title": "SW1 & SW2 Trunk Config",
      "code": "SW1: VLANs 10, 20 exist in VLAN DB. Trunk allows 10, 20.\nSW2: Only VLAN 10 exists in VLAN DB (VLAN 20 was deleted). Trunk allows 10, 20."
    },
    "stem": "Refer to the exhibit. What happens to a frame tagged with VLAN 20 sent from SW1 across the trunk to SW2?",
    "options": [
      {
        "key": "A",
        "text": "SW2 forwards the frame out all trunk ports regardless of its VLAN database"
      },
      {
        "key": "B",
        "text": "SW2 drops the VLAN 20 frame because VLAN 20 does not exist in SW2's local VLAN database (even though it is listed in 'allowed vlan')"
      },
      {
        "key": "C",
        "text": "SW2 automatically creates VLAN 20 upon receiving the tagged frame"
      },
      {
        "key": "D",
        "text": "SW2 strips the tag and floods the frame into VLAN 10"
      }
    ],
    "correct": "B",
    "explanation": "A switch only forwards traffic for VLANs that BOTH exist/are active in its local VLAN database AND are allowed on the trunk.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0128",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "RSTP Sync Proposal/Agreement",
    "stem": "How does Rapid Spanning Tree Protocol (802.1w) achieve sub-second convergence on point-to-point switch uplinks compared to legacy 802.1D's 30–50 second timers?",
    "options": [
      {
        "key": "A",
        "text": "Using an active Proposal/Agreement handshake on full-duplex point-to-point links (temporarily syncing non-edge ports) and skipping the Listening state"
      },
      {
        "key": "B",
        "text": "By disabling BPDUs on all trunk ports"
      },
      {
        "key": "C",
        "text": "By running OSPF Hello packets every 100 ms inside Layer 2 frames"
      },
      {
        "key": "D",
        "text": "By keeping every redundant uplink in Forwarding state simultaneously"
      }
    ],
    "correct": "A",
    "explanation": "RSTP replaces 802.1D's passive Forward Delay timers with a fast Proposal/Agreement handshake on P2P full-duplex links, transitioning directly from Discarding -> Learning -> Forwarding in milliseconds.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0129",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "802.11ax (Wi-Fi 6) Efficiency",
    "type": "multi",
    "chooseCount": 2,
    "stem": "Which two technologies introduced in IEEE 802.11ax (Wi-Fi 6) dramatically improve efficiency in high-density auditoriums and IoT deployments? (Choose two.)",
    "options": [
      {
        "key": "A",
        "text": "Target Wake Time (TWT), allowing IoT/mobile devices to negotiate scheduled sleep/wake intervals to save battery and cut contention"
      },
      {
        "key": "B",
        "text": "TKIP encryption replacing AES-CCMP"
      },
      {
        "key": "C",
        "text": "CSMA/CD collision detection over RF"
      },
      {
        "key": "D",
        "text": "Operating exclusively in the 2.4 GHz band"
      },
      {
        "key": "E",
        "text": "OFDMA (subdividing a channel into Resource Units so multiple clients transmit/receive concurrently)"
      }
    ],
    "correct": [
      "A",
      "E"
    ],
    "explanation": "Wi-Fi 6 (802.11ax) introduces OFDMA (multi-user sub-channel Resource Units), uplink+downlink MU-MIMO, BSS Coloring, and Target Wake Time (TWT) across both 2.4 GHz and 5 GHz.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0130",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "Switchport Access + Voice VLAN Show Output",
    "exhibit": {
      "title": "SW1# show interfaces Gi0/5 switchport (excerpt)",
      "code": "Administrative Mode: static access\nOperational Mode: static access\nAccess Mode VLAN: 10 (DATA)\nVoice VLAN: 20 (VOICE)\nNegotiation of Trunking: Off"
    },
    "stem": "Refer to the exhibit. Which statement is true about Gi0/5?",
    "options": [
      {
        "key": "A",
        "text": "Gi0/5 drops all tagged frames including VLAN 20 voice packets"
      },
      {
        "key": "B",
        "text": "DTP is actively negotiating trunking with the IP phone"
      },
      {
        "key": "C",
        "text": "Gi0/5 sends untagged frames for VLAN 10 and accepts 802.1Q-tagged VLAN 20 frames from an IP phone, with DTP negotiation disabled"
      },
      {
        "key": "D",
        "text": "Gi0/5 is operating as a full 802.1Q trunk carrying all VLANs 1–4094"
      }
    ],
    "correct": "C",
    "explanation": "Access + Voice VLAN keeps Operational Mode as static access (DTP off), placing untagged PC frames in VLAN 10 while permitting 802.1Q-tagged voice frames in VLAN 20.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0131",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "STP Port Cost (Short vs Long Path Cost)",
    "stem": "Under default IEEE 802.1D short path-cost values on Cisco switches, why can a 10 Gbps uplink and a 40 Gbps uplink look identical to STP unless long path-cost mode is enabled?",
    "options": [
      {
        "key": "A",
        "text": "Short path-cost disables RSTP on fiber ports"
      },
      {
        "key": "B",
        "text": "Default 16-bit short path-cost hits a floor of Cost = 2 for 10 Gbps and cannot differentiate 10G/40G/100G; enabling 'spanning-tree pathcost method long' uses 32-bit costs (10G=2000, 1G=20000, 100G=200)"
      },
      {
        "key": "C",
        "text": "STP only supports 100 Mbps and 1 Gbps links"
      },
      {
        "key": "D",
        "text": "40 Gbps links automatically get Cost = 0"
      }
    ],
    "correct": "B",
    "explanation": "Legacy 16-bit short path costs bottom out at 2 for 10G+ links. Switching to 'spanning-tree pathcost method long' (32-bit) accurately differentiates 1G (20,000), 10G (2,000), 40G (500), and 100G (200).",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0132",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "WLC Interface Types (Management vs Dynamic vs Virtual)",
    "stem": "On a Cisco WLC, which interface is used strictly as a non-routable virtual gateway IP (commonly 192.0.2.1) for DHCP relay proxy, WebAuth redirects, and client mobility handoffs?",
    "options": [
      {
        "key": "A",
        "text": "Virtual Interface"
      },
      {
        "key": "B",
        "text": "Service Port Interface"
      },
      {
        "key": "C",
        "text": "Management Interface"
      },
      {
        "key": "D",
        "text": "AP-Manager Interface"
      }
    ],
    "correct": "A",
    "explanation": "The WLC Virtual Interface (e.g., 192.0.2.1) handles mobility management, DHCP relay/proxy, and captive portal WebAuth redirects; it must match across all WLCs in a mobility group.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0133",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "CDP & LLDP Security Hardening",
    "stem": "An enterprise wants to keep LLDP running on internal switch-to-AP and switch-to-phone ports, but stop advertising switch model, IOS version, and management IP out ISP-facing port Gi0/24. Which interface commands achieve this?",
    "options": [
      {
        "key": "A",
        "text": "Globally: 'no lldp run' and 'no cdp run'"
      },
      {
        "key": "B",
        "text": "On Gi0/24: 'switchport nonegotiate'"
      },
      {
        "key": "C",
        "text": "On Gi0/24: 'no ip address'"
      },
      {
        "key": "D",
        "text": "On Gi0/24: 'no lldp transmit' and 'no lldp receive' (plus 'no cdp enable')"
      }
    ],
    "correct": "D",
    "explanation": "Disabling LLDP/CDP strictly on untrusted/ISP-facing interfaces ('no lldp transmit', 'no lldp receive', 'no cdp enable') prevents reconnaissance leaks while keeping internal discovery/PoE/Voice VLAN intact.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0134",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "Layer 2 Switching Loop Symptoms",
    "stem": "A junior technician accidentally creates a Layer 2 loop between two unmanaged switches plugged into Catalyst switch SW1. Which three symptoms immediately appear on SW1? (Choose two.)",
    "type": "multi",
    "chooseCount": 2,
    "options": [
      {
        "key": "A",
        "text": "Severe broadcast storm saturating link bandwidth and spiking switch CPU utilization"
      },
      {
        "key": "B",
        "text": "IPv4 TTL decrements to 0 on Layer 2 frames within 1 second"
      },
      {
        "key": "C",
        "text": "OSPF immediately elects a new DR to stop the Layer 2 loop"
      },
      {
        "key": "D",
        "text": "DHCP leases automatically shorten to 10 seconds"
      },
      {
        "key": "E",
        "text": "MAC address flapping logs (%SW_MATM-4-MACFLAP_NOTIF) as the same MACs keep appearing on different ports"
      }
    ],
    "correct": [
      "A",
      "E"
    ],
    "explanation": "Layer 2 Ethernet frames have NO TTL, so a switching loop causes endless broadcast storms, high CPU, and constant MAC address table flapping.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0135",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "EtherChannel PAgP vs LACP Mode Matrix",
    "exhibit": {
      "title": "Proposed EtherChannel Configurations",
      "code": "Link 1: SW1 'mode active'    <--> SW2 'mode passive'\nLink 2: SW1 'mode passive'   <--> SW2 'mode passive'\nLink 3: SW1 'mode desirable' <--> SW2 'mode auto'\nLink 4: SW1 'mode active'    <--> SW2 'mode desirable'"
    },
    "stem": "Refer to the exhibit. Which links will successfully form an EtherChannel?",
    "options": [
      {
        "key": "A",
        "text": "All four links"
      },
      {
        "key": "B",
        "text": "Link 1 (LACP) and Link 3 (PAgP) only"
      },
      {
        "key": "C",
        "text": "Link 1, Link 2, and Link 3"
      },
      {
        "key": "D",
        "text": "Link 1 and Link 4 only"
      }
    ],
    "correct": "B",
    "explanation": "Link 1 (LACP active+passive) and Link 3 (PAgP desirable+auto) form bundles. Link 2 (passive+passive) never initiates negotiation, and Link 4 mixes incompatible protocols (LACP vs PAgP).",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0136",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "Wireless Channel Bonding Trade-Offs",
    "stem": "Why does Cisco generally recommend 20 MHz or 40 MHz channels instead of 160 MHz channels in high-density enterprise 5 GHz offices?",
    "options": [
      {
        "key": "A",
        "text": "Bonding to 160 MHz leaves only 1–2 non-overlapping 5 GHz channels (causing severe co-channel interference across adjacent APs) and raises the noise floor by ~9 dB"
      },
      {
        "key": "B",
        "text": "160 MHz channels only work on 2.4 GHz"
      },
      {
        "key": "C",
        "text": "160 MHz channels disable WPA2/WPA3 encryption"
      },
      {
        "key": "D",
        "text": "Catalyst APs cannot run CAPWAP over 160 MHz"
      }
    ],
    "correct": "A",
    "explanation": "Wider channels double throughput per single client but drastically cut available non-overlapping channels (increasing co-channel contention) and raise the noise floor (+3 dB per doubling of width).",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0137",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "RSTP PortFast Trunk",
    "stem": "When is it appropriate to configure 'spanning-tree portfast trunk' on a Catalyst switch port?",
    "options": [
      {
        "key": "A",
        "text": "On every switch-to-switch core uplink to speed up convergence"
      },
      {
        "key": "B",
        "text": "On single-VLAN end-user PC access ports"
      },
      {
        "key": "C",
        "text": "On ports where BPDU Filter is already enabled"
      },
      {
        "key": "D",
        "text": "On a trunk port connected directly to a single virtualization host (e.g., ESXi server) or router-on-a-stick that needs multiple VLANs and fast link-up without running STP—NEVER on a switch-to-switch trunk"
      }
    ],
    "correct": "D",
    "explanation": "'spanning-tree portfast trunk' enables PortFast on trunk ports facing non-switching endpoints (ESXi hypervisors, routers) while keeping switch-to-switch trunks protected by full STP.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0138",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "VLAN 1 Security & Management VLAN",
    "stem": "Why does Cisco recommend moving switch management SVIs and user ports off VLAN 1 to dedicated VLANs?",
    "options": [
      {
        "key": "A",
        "text": "VLAN 1 does not participate in Spanning Tree Protocol"
      },
      {
        "key": "B",
        "text": "VLAN 1 is limited to 100 Mbps throughput"
      },
      {
        "key": "C",
        "text": "VLAN 1 is the default access VLAN, default native VLAN, and carries L2 control protocols (CDP/VTP/PAgP/DTP), making it a prime target for VLAN hopping and unauthorized management access"
      },
      {
        "key": "D",
        "text": "VLAN 1 cannot carry IPv4 traffic on Catalyst 9000 switches"
      }
    ],
    "correct": "C",
    "explanation": "Keeping users and management off default VLAN 1 minimizes attack surface and prevents accidental native-VLAN leakage.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0139",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "WLC Autonomous vs Split-MAC Architecture",
    "stem": "In a Cisco Split-MAC (lightweight AP + WLC) architecture, which real-time functions remain on the lightweight AP versus moving to the central WLC?",
    "options": [
      {
        "key": "A",
        "text": "Both AP and WLC run completely independent SSIDs with no CAPWAP tunnel"
      },
      {
        "key": "B",
        "text": "AP handles real-time RF tasks (beacons, probe responses, 802.11 ACKs, frame encryption/decryption); WLC handles authentication, roaming, RRM, QoS/security policies, and client association management"
      },
      {
        "key": "C",
        "text": "WLC sends every 802.11 ACK and beacon frame directly over CAPWAP; AP only supplies PoE"
      },
      {
        "key": "D",
        "text": "AP runs RADIUS locally while WLC only handles Layer 1 RF modulation"
      }
    ],
    "correct": "B",
    "explanation": "Split-MAC keeps time-sensitive 802.11 MAC/RF timing on the AP while centralizing control, authentication, roaming, and RRM on the WLC.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0140",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "Switch Inter-VLAN SVI Autostate",
    "stem": "An engineer creates 'interface Vlan50' on an L3 switch strictly for testing a loopback-like SVI, creates VLAN 50 in the VLAN database, and runs 'no shutdown', yet 'show ip interface brief' still shows Vlan50 up/down. No physical ports are assigned to VLAN 50. What is the cause?",
    "options": [
      {
        "key": "A",
        "text": "SVI autostate keeps Vlan50 line protocol down until at least one physical access or trunk port carrying VLAN 50 is up/up and STP forwarding"
      },
      {
        "key": "B",
        "text": "VLAN 50 requires an OSPF adjacency to come up"
      },
      {
        "key": "C",
        "text": "Vlan50 needs 'switchport mode access'"
      },
      {
        "key": "D",
        "text": "Catalyst switches only support SVIs up to VLAN 40"
      }
    ],
    "correct": "A",
    "explanation": "By default, SVI autostate requires at least one up/up, STP-forwarding access or trunk port carrying that VLAN before the SVI line protocol comes UP.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0141",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "show ip route Host Route /32 Precedence",
    "exhibit": {
      "title": "R1# show ip route (excerpt)",
      "code": "O    10.50.10.0/24 [110/20] via 10.0.1.2, Gi0/0\nD    10.50.10.0/25 [90/30720] via 10.0.2.2, Gi0/1\nS    10.50.10.64/26 [1/0] via 10.0.3.2\nO    10.50.10.77/32 [110/50] via 10.0.4.2, Gi0/3"
    },
    "stem": "Refer to the exhibit. R1 receives packets for 10.50.10.77 and 10.50.10.78. Out which next-hops does R1 forward them?",
    "options": [
      {
        "key": "A",
        "text": "Both -> 10.0.3.2 (Static AD 1 wins)"
      },
      {
        "key": "B",
        "text": "Both -> 10.0.2.2 (EIGRP AD 90 beats OSPF AD 110)"
      },
      {
        "key": "C",
        "text": "10.50.10.77 -> 10.0.4.2 ; 10.50.10.78 -> 10.0.2.2"
      },
      {
        "key": "D",
        "text": "10.50.10.77 -> 10.0.4.2 (/32 host route) ; 10.50.10.78 -> 10.0.3.2 (/26 static)"
      }
    ],
    "correct": "D",
    "explanation": "Longest Prefix Match always wins: 10.50.10.77 matches the exact /32 OSPF host route (10.0.4.2); 10.50.10.78 falls in 10.50.10.64/26 (.64–.127), beating /25 and /24 (10.0.3.2).",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0142",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "OSPF Cost Override Precedence",
    "exhibit": {
      "title": "R1 Gi0/0 Configuration",
      "code": "interface GigabitEthernet0/0\n bandwidth 100000\n ip ospf cost 45\n!\nrouter ospf 1\n auto-cost reference-bandwidth 10000"
    },
    "stem": "Refer to the exhibit. What OSPF cost does R1 advertise for GigabitEthernet0/0?",
    "options": [
      {
        "key": "A",
        "text": "10 (10000 Mbps / 1000 Mbps physical Gi0/0 speed)"
      },
      {
        "key": "B",
        "text": "1 (default 100 Mbps / 100 Mbps)"
      },
      {
        "key": "C",
        "text": "45 (explicit 'ip ospf cost' ALWAYS overrides auto-cost/bandwidth calculation)"
      },
      {
        "key": "D",
        "text": "100 (10000 Mbps / 100 Mbps bandwidth)"
      }
    ],
    "correct": "C",
    "explanation": "Explicit interface 'ip ospf cost <value>' takes absolute precedence over reference-bandwidth and 'bandwidth' formulas.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0143",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "OSPF Exact Network Statement (0.0.0.0)",
    "exhibit": {
      "title": "R1 Interfaces",
      "code": "Gi0/0: 10.1.1.1/30\nGi0/1: 10.1.1.5/30\nGi0/2: 10.1.1.9/30"
    },
    "stem": "Refer to the exhibit. Which OSPF router-mode command enables OSPF Area 0 ONLY on Gi0/1 without affecting Gi0/0 or Gi0/2?",
    "options": [
      {
        "key": "A",
        "text": "network 10.1.1.5 255.255.255.252 area 0"
      },
      {
        "key": "B",
        "text": "network 10.1.1.5 0.0.0.0 area 0"
      },
      {
        "key": "C",
        "text": "network 10.1.1.0 0.0.0.255 area 0"
      },
      {
        "key": "D",
        "text": "network 10.1.1.4 0.0.0.7 area 0"
      }
    ],
    "correct": "B",
    "explanation": "Using the exact interface IP with wildcard 0.0.0.0 ('network 10.1.1.5 0.0.0.0 area 0') matches strictly Gi0/1 (note: OSPF still advertises Gi0/1's real /30 mask, NOT /32!).",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0144",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "OSPF Wildcard Doesn't Change Advertised Mask",
    "stem": "An engineer configures 'network 10.20.30.1 0.0.0.0 area 0' on R1 for interface Gi0/0 (10.20.30.1/24). What prefix length does R1 advertise to its OSPF neighbors for Gi0/0?",
    "options": [
      {
        "key": "A",
        "text": "10.20.30.0/24 (the actual subnet mask configured on interface Gi0/0)"
      },
      {
        "key": "B",
        "text": "10.20.30.1/32 (because wildcard 0.0.0.0 was used)"
      },
      {
        "key": "C",
        "text": "10.0.0.0/8 (classful Class A summary)"
      },
      {
        "key": "D",
        "text": "10.20.30.0/30"
      }
    ],
    "correct": "A",
    "explanation": "The OSPF 'network' statement wildcard ONLY selects WHICH local interfaces join OSPF; the advertised prefix length always comes from the interface's actual IP/mask (except Loopbacks which default to /32 unless 'ip ospf network point-to-point' is set).",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0145",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "OSPF Loopback /32 Advertisement Behavior",
    "exhibit": {
      "title": "R1 Loopback0 Config",
      "code": "interface Loopback0\n ip address 10.99.99.1 255.255.255.0\n ip ospf 1 area 0"
    },
    "stem": "Refer to the exhibit. Neighbor R2 sees 'O 10.99.99.1/32' in its routing table instead of 10.99.99.0/24. Why, and how can R1 advertise the full /24?",
    "options": [
      {
        "key": "A",
        "text": "R1 is missing 'no auto-summary' under router ospf 1"
      },
      {
        "key": "B",
        "text": "Loopback interfaces only support /32 masks in Cisco IOS"
      },
      {
        "key": "C",
        "text": "R2 has an inbound distribute-list shrinking /24 to /32"
      },
      {
        "key": "D",
        "text": "OSPF defaults Loopback interfaces to network type LOOPBACK (advertising /32 host routes); configure 'ip ospf network point-to-point' on Loopback0 to advertise /24"
      }
    ],
    "correct": "D",
    "explanation": "OSPF treats Loopbacks as stub host routes (/32) by default. Adding 'ip ospf network point-to-point' under Loopback0 makes OSPF advertise the configured /24 subnet.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0146",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "OSPF Authentication Mismatch",
    "exhibit": {
      "title": "R1 & R2 Debug Output",
      "code": "R1# debug ip ospf adj\n*OSPF-1 ADJ Gi0/0: Rcv pkt from 10.0.12.2 : Mismatched Authentication type. Input packet specified type 2, we use type 0"
    },
    "stem": "Refer to the exhibit. Why do R1 and R2 fail to form an OSPF neighbor adjacency?",
    "options": [
      {
        "key": "A",
        "text": "R2 is using OSPFv3 while R1 is using OSPFv2"
      },
      {
        "key": "B",
        "text": "R1 has passive-interface enabled on Gi0/0"
      },
      {
        "key": "C",
        "text": "R2 has OSPF MD5 authentication (Type 2) enabled on Gi0/0 while R1 has no authentication (Type 0) configured"
      },
      {
        "key": "D",
        "text": "R1 and R2 are in different OSPF areas (Area 2 vs Area 0)"
      }
    ],
    "correct": "C",
    "explanation": "OSPF authentication types: Type 0 = Null (none), Type 1 = Plaintext, Type 2 = MD5/cryptographic. Both neighbors must match authentication type and key.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0147",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "IPv6 Floating Static Route",
    "stem": "R1 learns 2001:db8:50::/48 via OSPFv3 (AD 110) over its primary fiber link. Which command configures a backup floating static IPv6 route via 2001:db8:ffff::2 that activates ONLY if the OSPFv3 route fails?",
    "options": [
      {
        "key": "A",
        "text": "ip route 2001:db8:50::/48 2001:db8:ffff::2 120"
      },
      {
        "key": "B",
        "text": "ipv6 route 2001:db8:50::/48 2001:db8:ffff::2 120"
      },
      {
        "key": "C",
        "text": "ipv6 route 2001:db8:50::/48 2001:db8:ffff::2 100"
      },
      {
        "key": "D",
        "text": "ipv6 route 2001:db8:50::/48 2001:db8:ffff::2 1"
      }
    ],
    "correct": "B",
    "explanation": "A floating static backup for OSPF (AD 110) must use an AD > 110 (such as 120), using the 'ipv6 route' command.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0148",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "OSPF Router-ID Change Requirement",
    "stem": "An engineer adds 'router-id 10.10.10.10' under an ALREADY RUNNING 'router ospf 1' process on R1, then immediately runs 'show ip ospf' and sees the old Router-ID (192.168.1.1) is still active. Why?",
    "options": [
      {
        "key": "A",
        "text": "OSPF does not apply a new Router-ID dynamically to avoid tearing down active adjacencies; the engineer must run 'clear ip ospf process' (or reload R1)"
      },
      {
        "key": "B",
        "text": "Manual router-id cannot be lower numerically than a physical interface IP"
      },
      {
        "key": "C",
        "text": "The router-id must be configured on Loopback0 first"
      },
      {
        "key": "D",
        "text": "'copy running-config startup-config' is required to activate the Router-ID"
      }
    ],
    "correct": "A",
    "explanation": "Changing the OSPF Router-ID on a running process requires 'clear ip ospf process' (or a reload) to take effect.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0149",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "Connected vs Local (/32) Routes in RIB",
    "exhibit": {
      "title": "R1# show ip route (excerpt)",
      "code": "C    10.10.20.0/24 is directly connected, GigabitEthernet0/1\nL    10.10.20.1/32 is directly connected, GigabitEthernet0/1"
    },
    "stem": "Refer to the exhibit. What is the purpose of the 'L' (Local) /32 route automatically installed by Cisco IOS?",
    "options": [
      {
        "key": "A",
        "text": "It is a Loopback interface route"
      },
      {
        "key": "B",
        "text": "It is an LACP EtherChannel route"
      },
      {
        "key": "C",
        "text": "It indicates a link-local IPv4 APIPA route"
      },
      {
        "key": "D",
        "text": "It identifies the router's own interface IP (10.10.20.1/32) so packets destined directly to the router itself are punted to the router CPU instead of being forwarded out Gi0/1"
      }
    ],
    "correct": "D",
    "explanation": "IOS 15+ automatically adds an 'L' (/32 for IPv4, /128 for IPv6) Local host route for every active interface IP so traffic addressed to the router itself matches /32 and goes to the CPU.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0150",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "Static Route & Gateway of Last Resort",
    "exhibit": {
      "title": "R1# show ip route",
      "code": "Gateway of last resort is not set\n\nC    10.1.1.0/24 is directly connected, Gi0/0\nO    10.2.2.0/24 [110/2] via 10.1.1.2, Gi0/0"
    },
    "stem": "Refer to the exhibit. An engineer enters 'ip route 0.0.0.0 0.0.0.0 10.1.1.254', yet 'show ip route' STILL shows 'Gateway of last resort is not set'—Wait: 10.1.1.254 IS reachable via Gi0/0 (up/up). What WILL appear in 'show ip route'?",
    "options": [
      {
        "key": "A",
        "text": "'O*E2 0.0.0.0/0 [110/1] via 10.1.1.254'"
      },
      {
        "key": "B",
        "text": "'Gateway of last resort is not set' until Gi0/0 receives a ping reply from 10.1.1.254"
      },
      {
        "key": "C",
        "text": "'Gateway of last resort is 10.1.1.254 to network 0.0.0.0' and 'S* 0.0.0.0/0 [1/0] via 10.1.1.254'"
      },
      {
        "key": "D",
        "text": "'S* 0.0.0.0/0' will NOT install unless 'ip default-network' is also entered"
      }
    ],
    "correct": "C",
    "explanation": "Because next-hop 10.1.1.254 falls inside connected up/up subnet 10.1.1.0/24, IOS immediately installs 'S* 0.0.0.0/0 [1/0] via 10.1.1.254' and sets the Gateway of Last Resort.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0151",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "Static Route Withdrawal on Down Interface",
    "stem": "R1 has 'ip route 172.16.50.0 255.255.255.0 10.0.12.2' (where 10.0.12.0/30 is on Gi0/0). If the fiber cable on Gi0/0 is unplugged (Gi0/0 goes down/down), what happens to that static route in R1's routing table?",
    "options": [
      {
        "key": "A",
        "text": "R1 deletes the 'ip route' command from running-config"
      },
      {
        "key": "B",
        "text": "IOS automatically removes the static route from the active RIB because next-hop 10.0.12.2 is no longer reachable, allowing a floating static or dynamic backup route to take over"
      },
      {
        "key": "C",
        "text": "The static route stays in the RIB forever until manually deleted with 'no ip route'"
      },
      {
        "key": "D",
        "text": "R1 keeps forwarding packets to 10.0.12.2 and buffers them until Gi0/0 recovers"
      }
    ],
    "correct": "B",
    "explanation": "IOS removes a static route from the active routing table whenever its egress interface or recursive next-hop goes down (the command remains in running-config and reinstalls automatically when Gi0/0 comes back up).",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0152",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "OSPF Interface Priority 0 vs 255",
    "stem": "On a shared broadcast Ethernet segment with 5 OSPF routers, an engineer wants R1 to be guaranteed DR, R2 to be guaranteed BDR, and R3/R4/R5 to NEVER become DR or BDR even if R1 and R2 both fail. Which priorities should be configured?",
    "options": [
      {
        "key": "A",
        "text": "R1: priority 200, R2: priority 100, and R3/R4/R5: 'ip ospf priority 0'"
      },
      {
        "key": "B",
        "text": "R1: priority 0, R2: priority 1, and R3/R4/R5: priority 255"
      },
      {
        "key": "C",
        "text": "R1: priority 1, R2: priority 2, and R3/R4/R5: priority 255"
      },
      {
        "key": "D",
        "text": "Set 'passive-interface' on R3, R4, and R5"
      }
    ],
    "correct": "A",
    "explanation": "In OSPF, higher priority (1–255) wins DR/BDR, and Priority 0 makes a router permanently ineligible for DR/BDR election.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0153",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "HSRP Virtual IP Subnet Validation",
    "exhibit": {
      "title": "R1 & R2 HSRP Config on VLAN 20 (10.20.0.0/24)",
      "code": "R1 Gi0/0: ip address 10.20.0.2 255.255.255.0 | standby 20 ip 10.20.0.1\nR2 Gi0/0: ip address 10.20.0.3 255.255.255.0 | standby 20 ip 10.20.0.254"
    },
    "stem": "Refer to the exhibit. Why do R1 and R2 fail to form a proper HSRP Active/Standby pair for group 20?",
    "options": [
      {
        "key": "A",
        "text": "10.20.0.2 and 10.20.0.3 must be identical on both routers"
      },
      {
        "key": "B",
        "text": "HSRP group numbers must match the subnet mask"
      },
      {
        "key": "C",
        "text": "HSRP requires 'standby 20 preempt' before forming a Standby state"
      },
      {
        "key": "D",
        "text": "Their HSRP Virtual IP addresses do not match (10.20.0.1 vs 10.20.0.254); both routers in Group 20 must share the exact same Virtual IP"
      }
    ],
    "correct": "D",
    "explanation": "All routers in an HSRP group must be configured with the exact same Virtual IP address (and same HSRP version/group number).",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0154",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "Inter-VLAN Routing & Default Gateway",
    "stem": "A Catalyst L2 access switch (SW-Acc) has management SVI 'interface Vlan99' (10.99.0.10/24). Admins on 10.99.0.50 can SSH to SW-Acc, but admins on remote subnet 10.50.0.20 CANNOT SSH to SW-Acc (though 10.50.0.20 can ping 10.99.0.1). What single command is missing on SW-Acc?",
    "options": [
      {
        "key": "A",
        "text": "ip route 0.0.0.0 0.0.0.0 10.99.0.1"
      },
      {
        "key": "B",
        "text": "switchport access vlan 99 on interface Vlan99"
      },
      {
        "key": "C",
        "text": "ip default-gateway 10.99.0.1 (in global configuration mode)"
      },
      {
        "key": "D",
        "text": "ip routing (on the Layer 2 switch)"
      }
    ],
    "correct": "C",
    "explanation": "A Layer 2 switch (with 'ip routing' disabled) uses 'ip default-gateway <router-ip>' so its management SVI can reply to SSH/SNMP/ping traffic from remote subnets.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0155",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "OSPF Point-to-Point vs Broadcast DR Election",
    "stem": "Two routers connect over a direct GigabitEthernet fiber link configured with 'ip ospf network point-to-point' on both sides. What appears in the State column of 'show ip ospf neighbor'?",
    "options": [
      {
        "key": "A",
        "text": "EXSTART/-"
      },
      {
        "key": "B",
        "text": "FULL/  -  (no DR or BDR is elected on point-to-point OSPF links, speeding up convergence)"
      },
      {
        "key": "C",
        "text": "FULL/DR and FULL/BDR"
      },
      {
        "key": "D",
        "text": "2WAY/DROTHER"
      }
    ],
    "correct": "B",
    "explanation": "Point-to-point OSPF links skip DR/BDR election entirely, displaying 'FULL/  -' and avoiding the 40-second Wait timer on startup.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0156",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "Administrative Distance Tie-Breaking",
    "stem": "Router R1 learns the EXACT same prefix 10.88.0.0/22 from three routing sources: Static (default AD 1), Internal EIGRP (AD 90), and OSPFv2 (AD 110). If the static route is later removed, which route enters the RIB next?",
    "options": [
      {
        "key": "A",
        "text": "Internal EIGRP (AD 90 < OSPF AD 110)"
      },
      {
        "key": "B",
        "text": "OSPFv2 (AD 110), because link-state beats distance vector"
      },
      {
        "key": "C",
        "text": "Both EIGRP and OSPF load-balance equally"
      },
      {
        "key": "D",
        "text": "No route enters until R1 reloads"
      }
    ],
    "correct": "A",
    "explanation": "When prefix and mask match identically (10.88.0.0/22), the lowest Administrative Distance wins: Static (1) -> Internal EIGRP (90) -> OSPF (110).",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0157",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "OSPF Area 0 Wildcard & Multiple Interfaces",
    "exhibit": {
      "title": "R1 OSPF Config",
      "code": "interface Gi0/0\n ip address 10.1.0.1 255.255.255.252\ninterface Gi0/1\n ip address 10.2.0.1 255.255.255.0\ninterface Gi0/2\n ip address 192.168.10.1 255.255.255.0\n!\nrouter ospf 1\n network 0.0.0.0 255.255.255.255 area 0"
    },
    "stem": "Refer to the exhibit. Which interfaces on R1 participate in OSPFv2 Area 0?",
    "options": [
      {
        "key": "A",
        "text": "None — 0.0.0.0 255.255.255.255 only advertises the default route"
      },
      {
        "key": "B",
        "text": "Only Gi0/0 and Gi0/1 (RFC 1918 Class A)"
      },
      {
        "key": "C",
        "text": "IOS rejects 0.0.0.0 255.255.255.255 in OSPF"
      },
      {
        "key": "D",
        "text": "All three interfaces (Gi0/0, Gi0/1, and Gi0/2) because 0.0.0.0 255.255.255.255 matches every IPv4-configured interface on the router"
      }
    ],
    "correct": "D",
    "explanation": "'network 0.0.0.0 255.255.255.255 area 0' matches every IPv4 interface on R1 and places all of them into Area 0 (it does NOT inject a default route—that requires 'default-information originate').",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0158",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "IPv6 Routing Table Longest Prefix Match",
    "exhibit": {
      "title": "R2# show ipv6 route",
      "code": "S   2001:DB8:10::/48 [1/0] via FE80::1, Gi0/0\nO   2001:DB8:10:8::/61 [110/10] via FE80::2, Gi0/1\nO   2001:DB8:10:C::/62 [110/20] via FE80::3, Gi0/2"
    },
    "stem": "Refer to the exhibit. Out which interface will R2 forward a packet destined to 2001:DB8:10:E::100?",
    "options": [
      {
        "key": "A",
        "text": "Gi0/0 (Static AD 1 wins)"
      },
      {
        "key": "B",
        "text": "Packet is dropped because :E is outside all three prefixes"
      },
      {
        "key": "C",
        "text": "Gi0/2 (2001:DB8:10:C::/62 covers :C, :D, :E, and :F — longer than /61 and /48)"
      },
      {
        "key": "D",
        "text": "Gi0/1 (2001:DB8:10:8::/61 covers :8 through :F with lower metric)"
      }
    ],
    "correct": "C",
    "explanation": "/62 in the 4th hextet has block size 4 (0xC = 12 -> covers 12, 13, 14, 15 = C, D, E, F). Both /61 (:8–:F) and /62 (:C–:F) match :E, and /62 is the longest prefix -> Gi0/2.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0159",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "Router-on-a-Stick Subinterface Shutdown Trap",
    "exhibit": {
      "title": "R1# show ip interface brief",
      "code": "GigabitEthernet0/0         unassigned      YES unset  administratively down down\nGigabitEthernet0/0.10      10.10.10.1      YES manual administratively down down\nGigabitEthernet0/0.20      10.10.20.1      YES manual administratively down down"
    },
    "stem": "Refer to the exhibit. The engineer ran 'no shutdown' on Gi0/0.10 and Gi0/0.20, yet both subinterfaces remain administratively down. What single command brings both up?",
    "options": [
      {
        "key": "A",
        "text": "Run 'ip routing' globally"
      },
      {
        "key": "B",
        "text": "'no shutdown' on the parent physical interface GigabitEthernet0/0"
      },
      {
        "key": "C",
        "text": "Assign an IP address to physical GigabitEthernet0/0"
      },
      {
        "key": "D",
        "text": "Add 'encapsulation dot1Q 1 native' to Gi0/0"
      }
    ],
    "correct": "B",
    "explanation": "Subinterfaces inherit the administrative state of their parent physical interface. If Gi0/0 is shut down, all subinterfaces stay administratively down.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0160",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "FHRP Protocol Comparison (HSRP vs VRRP vs GLBP)",
    "type": "multi",
    "chooseCount": 2,
    "stem": "Which two statements accurately differentiate HSRP, VRRP, and GLBP? (Choose two.)",
    "options": [
      {
        "key": "A",
        "text": "GLBP is Cisco-proprietary and supports active-active load balancing across up to 4 Active Virtual Forwarders (AVFs) assigned by a single Active Virtual Gateway (AVG)"
      },
      {
        "key": "B",
        "text": "HSRP is an IEEE open standard with preemption enabled by default"
      },
      {
        "key": "C",
        "text": "VRRP uses virtual MAC 0000.0c07.acXX"
      },
      {
        "key": "D",
        "text": "GLBP only allows 1 router to forward traffic at a time per group"
      },
      {
        "key": "E",
        "text": "VRRP is an open standard (RFC 5798) with preemption ENABLED by default, using Master/Backup roles"
      }
    ],
    "correct": [
      "A",
      "E"
    ],
    "explanation": "VRRP = open standard, Master/Backup, preempt ON by default (MAC 0000.5e00.01XX). GLBP = Cisco-proprietary, 1 AVG + up to 4 AVFs for active-active load balancing. HSRP = Cisco-proprietary, Active/Standby, preempt OFF by default.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0161",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "CEF RIB vs FIB Forwarding",
    "stem": "On a modern Cisco IOS router, what is the difference between the RIB (Routing Information Base) and the CEF FIB (Forwarding Information Base)?",
    "options": [
      {
        "key": "A",
        "text": "The FIB is built by STP while the RIB is built by ARP"
      },
      {
        "key": "B",
        "text": "The RIB forwards every packet in hardware while the FIB runs OSPF SPF"
      },
      {
        "key": "C",
        "text": "CEF replaces the need for ARP completely"
      },
      {
        "key": "D",
        "text": "The RIB is the Control Plane routing table ('show ip route') built by routing protocols; the FIB ('show ip cef') is the Data Plane hardware-optimized mirror of the RIB paired with the Adjacency Table for line-rate packet switching"
      }
    ],
    "correct": "D",
    "explanation": "RIB = Control Plane ('show ip route'). CEF FIB + Adjacency Table = Data Plane ('show ip cef', 'show adjacency') enabling fast hardware/ASIC forwarding without CPU interrupts.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0162",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "OSPF Subnet Mask Mismatch on Ethernet",
    "exhibit": {
      "title": "Directly Connected Ethernet Link",
      "code": "R1 Gi0/0: 10.12.0.1/24  (OSPF Area 0, Broadcast)\nR2 Gi0/0: 10.12.0.2/30  (OSPF Area 0, Broadcast)"
    },
    "stem": "Refer to the exhibit. Pings between 10.12.0.1 and 10.12.0.2 succeed, yet 'show ip ospf neighbor' is completely empty on both routers. Why?",
    "options": [
      {
        "key": "A",
        "text": "OSPFv2 requires /30 on all Ethernet links"
      },
      {
        "key": "B",
        "text": "Both routers have the same OSPF Process ID"
      },
      {
        "key": "C",
        "text": "On multi-access broadcast Ethernet links, OSPFv2 verifies that the subnet mask in Hello packets matches identically (/24 vs /30 fails the Hello check)"
      },
      {
        "key": "D",
        "text": "10.12.0.1 and 10.12.0.2 are in different subnets so they cannot ping"
      }
    ],
    "correct": "C",
    "explanation": "OSPF Hello packets include the sender's Network Mask; on broadcast segments, mismatched masks (/24 vs /30) cause both routers to reject each other's Hellos.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0163",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "Floating Static Route with Recursive Failure",
    "stem": "R1 has a primary OSPF route to 10.50.0.0/24 and a floating static backup 'ip route 10.50.0.0 255.255.255.0 192.168.5.2 115'. When OSPF goes down, R1 installs the static route and traffic fails over cleanly. What happens when OSPF later recovers?",
    "options": [
      {
        "key": "A",
        "text": "OSPF refuses to install the route because a static route already exists"
      },
      {
        "key": "B",
        "text": "OSPF (AD 110) beats the floating static (AD 115), so R1 automatically replaces the static route in the RIB with the OSPF route"
      },
      {
        "key": "C",
        "text": "The static route stays active until manually removed"
      },
      {
        "key": "D",
        "text": "Both routes load-balance 50/50"
      }
    ],
    "correct": "B",
    "explanation": "Because OSPF AD 110 < floating static AD 115, the moment OSPF re-learns 10.50.0.0/24 it automatically preempts the floating static route in the RIB.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0164",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "OSPF Dead Interval Without Hello Change",
    "stem": "An engineer runs 'ip ospf dead-interval 20' on R1 Gi0/0 (leaving Hello at the default 10s), while R2 Gi0/0 uses default OSPF timers (10s/40s). What happens?",
    "options": [
      {
        "key": "A",
        "text": "The OSPF adjacency drops because Dead intervals (20s vs 40s) do not match—changing dead-interval does NOT automatically change hello-interval"
      },
      {
        "key": "B",
        "text": "R1 automatically lowers its Hello interval to 5s and forms adjacency"
      },
      {
        "key": "C",
        "text": "Adjacency stays FULL as long as Hello intervals both equal 10s"
      },
      {
        "key": "D",
        "text": "R2 dynamically adopts R1's 20s Dead interval"
      }
    ],
    "correct": "A",
    "explanation": "Changing Hello auto-updates Dead (4x), but changing Dead does NOT auto-update Hello—and BOTH Hello and Dead must match identically on both neighbors.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0165",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "ECMP Maximum-Paths Tuning",
    "stem": "R1 has 6 equal-cost OSPF paths to 10.200.0.0/24, but 'show ip route 10.200.0.0' only displays 4 next-hops. Which command under 'router ospf 1' allows R1 to use all 6 equal-cost paths?",
    "options": [
      {
        "key": "A",
        "text": "variance 6"
      },
      {
        "key": "B",
        "text": "auto-cost reference-bandwidth 6"
      },
      {
        "key": "C",
        "text": "distance 6"
      },
      {
        "key": "D",
        "text": "maximum-paths 6"
      }
    ],
    "correct": "D",
    "explanation": "Cisco IOS OSPF defaults to 'maximum-paths 4'. Raising it to 'maximum-paths 6' installs all 6 equal-cost routes in the RIB/FIB.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0166",
    "sectionCode": "4.0",
    "section": "4.0 IP Services",
    "subtopic": "Static NAT Port Forwarding (PAT)",
    "stem": "An internal web server (10.1.1.50) must be reachable from the Internet on TCP port 443 using the router's single public IP 203.0.113.10, while keeping port 443 mapped exclusively to 10.1.1.50 without forwarding other ports. Which IOS command configures this?",
    "options": [
      {
        "key": "A",
        "text": "ip nat outside source static tcp 203.0.113.10 443 10.1.1.50 443"
      },
      {
        "key": "B",
        "text": "ip nat pool WEB 203.0.113.10 203.0.113.10 overload"
      },
      {
        "key": "C",
        "text": "ip nat inside source static tcp 10.1.1.50 443 203.0.113.10 443"
      },
      {
        "key": "D",
        "text": "ip nat inside source static 10.1.1.50 203.0.113.10"
      }
    ],
    "correct": "C",
    "explanation": "Static PAT (port forwarding) uses 'ip nat inside source static tcp <inside-local> <local-port> <inside-global> <global-port>' to expose only TCP 443.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0167",
    "sectionCode": "4.0",
    "section": "4.0 IP Services",
    "subtopic": "Dynamic NAT Pool Exhaustion",
    "exhibit": {
      "title": "R1 NAT Configuration",
      "code": "ip nat pool PUB_POOL 198.51.100.1 198.51.100.4 netmask 255.255.255.248\nip nat inside source list 10 pool PUB_POOL"
    },
    "stem": "Refer to the exhibit. The first 4 internal hosts access the Internet smoothly, but the 5th host cannot reach the Internet at all. Why, and what single keyword fixes it?",
    "options": [
      {
        "key": "A",
        "text": "Add 'extendable' to the pool definition"
      },
      {
        "key": "B",
        "text": "Dynamic NAT (without 'overload') maps 1:1 per public IP, exhausting the 4-IP pool at host #5; append the 'overload' keyword to enable PAT"
      },
      {
        "key": "C",
        "text": "The netmask 255.255.255.248 only allows 4 ACL entries"
      },
      {
        "key": "D",
        "text": "Standard ACL 10 cannot match more than 4 hosts"
      }
    ],
    "correct": "B",
    "explanation": "Without 'overload', Dynamic NAT allocates one unique public IP per inside host. Appending 'overload' enables PAT so thousands of hosts share the pool via TCP/UDP ports.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0168",
    "sectionCode": "4.0",
    "section": "4.0 IP Services",
    "subtopic": "DHCP Option 150 vs Option 43",
    "stem": "On a campus DHCP server, which DHCP option provides Cisco IP phones with their CUCM/TFTP server IP addresses, and which option provides Cisco lightweight APs with their WLC management IP?",
    "options": [
      {
        "key": "A",
        "text": "Option 150 for Cisco IP Phones (TFTP/CUCM) ; Option 43 for Cisco Lightweight APs (WLC)"
      },
      {
        "key": "B",
        "text": "Option 43 for Cisco IP Phones ; Option 150 for Lightweight APs"
      },
      {
        "key": "C",
        "text": "Option 3 for IP Phones ; Option 6 for WLC"
      },
      {
        "key": "D",
        "text": "Option 82 for IP Phones ; Option 66 for WLC"
      }
    ],
    "correct": "A",
    "explanation": "Option 150 = Cisco IP Phone TFTP server list; Option 43 = Vendor-Specific WLC IP for Lightweight AP discovery (Option 3 = Default Router, Option 6 = DNS).",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0169",
    "sectionCode": "4.0",
    "section": "4.0 IP Services",
    "subtopic": "QoS DSCP Decimal & PHB Values",
    "stem": "Which DSCP Per-Hop Behavior (PHB) name and 6-bit decimal value is Cisco's standard marking for VoIP RTP bearer audio traffic?",
    "options": [
      {
        "key": "A",
        "text": "AF41 (Assured Forwarding 41) = DSCP 34"
      },
      {
        "key": "B",
        "text": "CS3 (Class Selector 3) = DSCP 24"
      },
      {
        "key": "C",
        "text": "BE (Best Effort) = DSCP 0"
      },
      {
        "key": "D",
        "text": "EF (Expedited Forwarding) = DSCP 46"
      }
    ],
    "correct": "D",
    "explanation": "VoIP RTP media = EF (46); Interactive Video = AF41 (34); Call Signaling (SIP/SCCP) = CS3 (24); Best Effort = 0.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0170",
    "sectionCode": "4.0",
    "section": "4.0 IP Services",
    "subtopic": "QoS WRED & TCP Global Synchronization",
    "stem": "What network congestion problem does Weighted Random Early Detection (WRED) prevent compared to default FIFO Tail Drop?",
    "options": [
      {
        "key": "A",
        "text": "Layer 2 broadcast storms on STP trunks"
      },
      {
        "key": "B",
        "text": "DNS cache poisoning"
      },
      {
        "key": "C",
        "text": "TCP Global Synchronization — WRED selectively drops low-priority TCP packets randomly BEFORE queues hit 100% full, avoiding simultaneous backoff and surge cycles across all TCP flows"
      },
      {
        "key": "D",
        "text": "UDP fragmentation on GRE tunnels"
      }
    ],
    "correct": "C",
    "explanation": "Tail Drop discards bursts from all TCP flows simultaneously when a queue fills, causing all flows to halve their windows together (TCP Global Synchronization). WRED drops selectively early based on DSCP/IP precedence.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0171",
    "sectionCode": "4.0",
    "section": "4.0 IP Services",
    "subtopic": "NTP Stratum Limit & Master Clock",
    "stem": "An isolated air-gapped lab network has no Internet NTP servers. An engineer runs 'ntp master 5' on Core-R1. What stratum will Core-R1 advertise, and what is the maximum valid NTP stratum (beyond which a clock is considered unsynchronized)?",
    "options": [
      {
        "key": "A",
        "text": "'ntp master' always forces Stratum 0"
      },
      {
        "key": "B",
        "text": "Core-R1 advertises Stratum 5 (clients become Stratum 6); Stratum 15 is the maximum valid synchronized stratum (16 = unsynchronized)"
      },
      {
        "key": "C",
        "text": "Core-R1 advertises Stratum 1; maximum valid stratum is 10"
      },
      {
        "key": "D",
        "text": "Core-R1 advertises Stratum 6; maximum valid stratum is 255"
      }
    ],
    "correct": "B",
    "explanation": "Valid NTP strata are 1–15 (0 = atomic/GPS reference clock, 16 = unsynchronized). 'ntp master 5' makes Core-R1 Stratum 5 and its peers Stratum 6.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0172",
    "sectionCode": "4.0",
    "section": "4.0 IP Services",
    "subtopic": "Syslog Timestamps & Forensic Correlation",
    "stem": "A security team correlates Syslog events across 30 routers during an outage, but the log timestamps show only router uptime (e.g., '*Mar 1 00:14:22') instead of real NTP calendar dates with milliseconds. Which global command fixes this?",
    "options": [
      {
        "key": "A",
        "text": "service timestamps log datetime msec"
      },
      {
        "key": "B",
        "text": "logging trap debugging"
      },
      {
        "key": "C",
        "text": "clock timezone UTC 0"
      },
      {
        "key": "D",
        "text": "logging console informational"
      }
    ],
    "correct": "A",
    "explanation": "'service timestamps log datetime msec' stamps every Syslog message with the real NTP-synchronized calendar date/time down to milliseconds.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0173",
    "sectionCode": "4.0",
    "section": "4.0 IP Services",
    "subtopic": "DHCP Relay & UDP Broadcast Forwarding",
    "stem": "When 'ip helper-address 10.200.0.50' is configured on a Cisco router interface, which default behavior occurs besides relaying DHCP (UDP 67/68)?",
    "options": [
      {
        "key": "A",
        "text": "IOS relays ONLY DHCP UDP 67/68 and blocks all other UDP ports"
      },
      {
        "key": "B",
        "text": "IOS relays all Layer 2 ARP broadcasts to 10.200.0.50"
      },
      {
        "key": "C",
        "text": "IOS enables a local DHCP server pool automatically"
      },
      {
        "key": "D",
        "text": "IOS automatically relays 8 default UDP broadcast services (including DHCP 67/68, TFTP 69, DNS 53, Time 37, NetBIOS 137/138, TACACS 49) as unicast to 10.200.0.50 unless restricted with 'no ip forward-protocol udp'"
      }
    ],
    "correct": "D",
    "explanation": "By default, 'ip helper-address' forwards 8 specific UDP broadcast ports (67/68, 69, 53, 37, 49, 137, 138). Best practice disables unneeded ones with 'no ip forward-protocol udp <port>'.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0174",
    "sectionCode": "4.0",
    "section": "4.0 IP Services",
    "subtopic": "File Transfer Protocols (TFTP vs FTP vs SCP)",
    "stem": "A security policy prohibits sending Cisco IOS images or startup-config backups in cleartext over the management network. Which protocol should the engineer use instead of TFTP or standard FTP?",
    "options": [
      {
        "key": "A",
        "text": "Active FTP over TCP ports 20 and 21"
      },
      {
        "key": "B",
        "text": "SNMPv2c MIB file transfer"
      },
      {
        "key": "C",
        "text": "SCP (Secure Copy) or SFTP over SSH (TCP port 22), which encrypts both credentials and file data"
      },
      {
        "key": "D",
        "text": "TFTP over UDP port 69 with a community string"
      }
    ],
    "correct": "C",
    "explanation": "TFTP (UDP 69, no auth, plaintext) and FTP (TCP 20/21, plaintext) expose configs/passwords. SCP/SFTP runs encrypted over SSH (TCP 22).",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0175",
    "sectionCode": "4.0",
    "section": "4.0 IP Services",
    "subtopic": "SNMPv2c vs SNMPv3 & OIDs/MIBs",
    "stem": "In SNMP network monitoring, what is the role of the MIB (Management Information Base) and an OID (Object Identifier)?",
    "options": [
      {
        "key": "A",
        "text": "MIBs are used only by RESTCONF and YAML"
      },
      {
        "key": "B",
        "text": "The MIB is the hierarchical database schema of manageable device variables, and each variable is uniquely addressed by a dotted-numeric OID (e.g., 1.3.6.1.2.1.1.3 for sysUpTime)"
      },
      {
        "key": "C",
        "text": "The MIB encrypts SNMPv3 packets while the OID stores the AES key"
      },
      {
        "key": "D",
        "text": "The OID is the NMS IP address while the MIB is UDP port 162"
      }
    ],
    "correct": "B",
    "explanation": "SNMP agents expose counters/settings organized in a hierarchical MIB tree, where every leaf variable has a unique numeric OID.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0176",
    "sectionCode": "5.0",
    "section": "5.0 Security Fundamentals",
    "subtopic": "Extended ACL Source vs Destination Port Trap",
    "exhibit": {
      "title": "R1 ACL Applied Inbound on Gi0/1 (Facing User LAN 10.10.0.0/24)",
      "code": "ip access-list extended ALLOW_WEB\n 10 permit tcp 10.10.0.0 0.0.0.255 eq 443 any\n 20 permit udp 10.10.0.0 0.0.0.255 any eq 53"
    },
    "stem": "Refer to the exhibit. Users on 10.10.0.0/24 can resolve DNS, but ALL outbound HTTPS web browsing fails with 0 hits on sequence 10. Why?",
    "options": [
      {
        "key": "A",
        "text": "Sequence 10 placed 'eq 443' after the SOURCE network instead of the DESTINATION ('any eq 443'); user browsers send from random ephemeral source ports TO destination port 443"
      },
      {
        "key": "B",
        "text": "HTTPS uses UDP port 443, not TCP"
      },
      {
        "key": "C",
        "text": "Extended ACLs must be applied outbound on Gi0/1"
      },
      {
        "key": "D",
        "text": "Wildcard 0.0.0.255 is inverted for extended ACLs"
      }
    ],
    "correct": "A",
    "explanation": "Classic CCNA exam trap! Client HTTPS requests originate from random ephemeral ports (e.g., 51234) TO destination TCP 443. Sequence 10 should be 'permit tcp 10.10.0.0 0.0.0.255 any eq 443'.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0177",
    "sectionCode": "5.0",
    "section": "5.0 Security Fundamentals",
    "subtopic": "Standard vs Extended ACL Placement Rule",
    "stem": "Why does Cisco recommend placing Standard IPv4 ACLs as close to the DESTINATION as possible, whereas Extended IPv4 ACLs should be placed as close to the SOURCE as possible?",
    "options": [
      {
        "key": "A",
        "text": "Standard ACLs can only be applied outbound while Extended ACLs can only be applied inbound"
      },
      {
        "key": "B",
        "text": "Extended ACLs do not have an implicit deny at the end"
      },
      {
        "key": "C",
        "text": "Standard ACLs inspect Layer 7 payloads which requires core router CPU"
      },
      {
        "key": "D",
        "text": "Standard ACLs filter ONLY on source IP (placing them near the source would block that host from reaching ALL destinations); Extended ACLs filter source+destination+port so placing them near the source drops unwanted traffic immediately without wasting WAN bandwidth"
      }
    ],
    "correct": "D",
    "explanation": "Standard ACLs (source IP only) placed near the source would over-block everything; Extended ACLs (5-tuple) placed near the source drop unwanted flows before they traverse the network.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0178",
    "sectionCode": "5.0",
    "section": "5.0 Security Fundamentals",
    "subtopic": "DHCP Snooping Option 82 Relay Trap",
    "stem": "An engineer enables 'ip dhcp snooping' on access switch SW1 (which sits between VLAN 10 clients and router R1 running 'ip helper-address'). Immediately, clients stop getting DHCP leases even though SW1's uplink to R1 IS configured with 'ip dhcp snooping trust'. What Cisco IOS default causes R1 to drop the relayed DHCPDISCOVER?",
    "options": [
      {
        "key": "A",
        "text": "DHCP Snooping is incompatible with 'ip helper-address'"
      },
      {
        "key": "B",
        "text": "SW1 needs 'ip routing' enabled for DHCP Snooping"
      },
      {
        "key": "C",
        "text": "SW1 inserts DHCP Option 82 with GIADDR = 0.0.0.0 by default, causing R1's DHCP relay to drop it; disable Option 82 on SW1 with 'no ip dhcp snooping information option'"
      },
      {
        "key": "D",
        "text": "SW1's access ports also need 'ip dhcp snooping trust'"
      }
    ],
    "correct": "C",
    "explanation": "Catalyst switches enable Option 82 insertion by default when DHCP Snooping is turned on. If the upstream router doesn't trust Option 82 with GIADDR=0.0.0.0, it drops the DHCPDISCOVER unless 'no ip dhcp snooping information option' is set on the L2 switch.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0179",
    "sectionCode": "5.0",
    "section": "5.0 Security Fundamentals",
    "subtopic": "Port Security Sticky MAC Persistence",
    "stem": "An engineer configures 'switchport port-security mac-address sticky' on Fa0/1–24. Two weeks later, the switch loses power and reboots, and all previously learned sticky MAC addresses are gone. Why?",
    "options": [
      {
        "key": "A",
        "text": "'switchport port-security' was not saved to VLAN.dat"
      },
      {
        "key": "B",
        "text": "Sticky MAC addresses are added dynamically to running-config only—they are lost on reboot unless saved to startup-config with 'copy running-config startup-config'"
      },
      {
        "key": "C",
        "text": "Sticky MACs automatically expire after 7 days"
      },
      {
        "key": "D",
        "text": "Sticky MACs are stored only in RAM ARP cache"
      }
    ],
    "correct": "B",
    "explanation": "Sticky learning writes learned MACs into running-config; without saving running-config to startup-config ('wr' / 'copy run start'), they vanish on reload.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0180",
    "sectionCode": "5.0",
    "section": "5.0 Security Fundamentals",
    "subtopic": "AAA Local Fallback Best Practice",
    "exhibit": {
      "title": "R1 AAA Login Configuration",
      "code": "aaa new-model\naaa authentication login default group tacacs+ local"
    },
    "stem": "Refer to the exhibit. If the TACACS+ server is reachable and REJECTS an engineer's mistyped password, will R1 fall back and check the local username database?",
    "options": [
      {
        "key": "A",
        "text": "No — AAA falls back to 'local' ONLY when the TACACS+ server is UNREACHABLE (times out/error), NEVER when the server actively rejects invalid credentials"
      },
      {
        "key": "B",
        "text": "Yes — R1 always tries local credentials whenever TACACS+ returns an authentication failure"
      },
      {
        "key": "C",
        "text": "Yes — R1 checks local first and TACACS+ second"
      },
      {
        "key": "D",
        "text": "No — 'local' only applies to Console port, not VTY"
      }
    ],
    "correct": "A",
    "explanation": "Critical CCNA AAA rule: fallback methods ('local') are consulted ONLY if the primary TACACS+/RADIUS group is unreachable/unresponsive—never on a valid REJECT response.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0181",
    "sectionCode": "5.0",
    "section": "5.0 Security Fundamentals",
    "subtopic": "Cisco IOS Password Hash Types (Type 7 vs 5 vs 8/9)",
    "exhibit": {
      "title": "R1 Running Config Password Excerpt",
      "code": "username admin1 password 7 0822455D0A16\nusername admin2 secret 5 $1$mERr$hx5rVt7rPNoS4wqbXKX7m0\nusername admin3 algorithm-type scrypt secret Cisc0#2026"
    },
    "stem": "Refer to the exhibit. Which statement accurately ranks the cryptographic strength of these three password storage types?",
    "options": [
      {
        "key": "A",
        "text": "Type 7 is AES-256 encrypted and stronger than Type 5"
      },
      {
        "key": "B",
        "text": "Type 5 is plaintext while Type 7 is SHA-256"
      },
      {
        "key": "C",
        "text": "All three provide identical cryptographic security"
      },
      {
        "key": "D",
        "text": "Type 9 scrypt (admin3) is strongest -> Type 5 MD5 (admin2) is legacy -> Type 7 (admin1) is trivially reversible weak Vigenere obfuscation created by 'service password-encryption'"
      }
    ],
    "correct": "D",
    "explanation": "Type 7 ('service password-encryption') is trivially cracked in milliseconds. Type 5 (MD5) is legacy one-way hashing. Type 8 (PBKDF2-SHA256) and Type 9 (scrypt) are modern Cisco IOS best practices.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0182",
    "sectionCode": "5.0",
    "section": "5.0 Security Fundamentals",
    "subtopic": "802.1X & MAB Fallback for IoT/Printers",
    "stem": "An enterprise enforces IEEE 802.1X on all switch access ports, but legacy badge readers and network printers do not support an 802.1X supplicant. Which switch feature allows Cisco ISE to authenticate those non-802.1X devices by their MAC address?",
    "options": [
      {
        "key": "A",
        "text": "WPA3-SAE"
      },
      {
        "key": "B",
        "text": "BPDU Guard"
      },
      {
        "key": "C",
        "text": "MAB (MAC Authentication Bypass)"
      },
      {
        "key": "D",
        "text": "DAI (Dynamic ARP Inspection)"
      }
    ],
    "correct": "C",
    "explanation": "MAB (MAC Authentication Bypass) detects when an endpoint fails to respond to EAPOL frames and sends the device's MAC address via RADIUS to ISE for authorization.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0183",
    "sectionCode": "5.0",
    "section": "5.0 Security Fundamentals",
    "subtopic": "DAI Optional Validation Checks",
    "stem": "By default, Dynamic ARP Inspection (DAI) checks an ARP packet's sender IP and sender MAC against the DHCP Snooping binding table. Which command adds extra checks verifying that the Ethernet header Source/Destination MACs match the ARP body MACs and rejects invalid IPs (0.0.0.0, 255.255.255.255)?",
    "options": [
      {
        "key": "A",
        "text": "switchport port-security violation restrict"
      },
      {
        "key": "B",
        "text": "ip arp inspection validate src-mac dst-mac ip"
      },
      {
        "key": "C",
        "text": "ip arp inspection trust"
      },
      {
        "key": "D",
        "text": "ip dhcp snooping verify mac-address"
      }
    ],
    "correct": "B",
    "explanation": "'ip arp inspection validate [src-mac] [dst-mac] [ip]' enforces strict consistency between the Ethernet L2 header and the ARP payload plus blocks bogus IPs.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0184",
    "sectionCode": "5.0",
    "section": "5.0 Security Fundamentals",
    "subtopic": "IPsec IKE Phase 1 & NAT-T Ports",
    "stem": "A perimeter firewall sits in front of an IPsec VPN router that also traverses a NAT device. Which UDP ports and IP protocol must be permitted for IKEv1/IKEv2 negotiation, NAT-Traversal (NAT-T), and ESP data traffic?",
    "options": [
      {
        "key": "A",
        "text": "UDP 500 (IKE), UDP 4500 (IPsec NAT-T), and IP Protocol 50 (ESP)"
      },
      {
        "key": "B",
        "text": "TCP 500 (IKE) and TCP 4500 (ESP)"
      },
      {
        "key": "C",
        "text": "UDP 1701 and IP Protocol 47 only"
      },
      {
        "key": "D",
        "text": "TCP 443 and UDP 5246"
      }
    ],
    "correct": "A",
    "explanation": "IPsec uses UDP 500 for IKE Phase 1/2, IP Protocol 50 for ESP (or UDP 4500 when encapsulated for NAT-Traversal).",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0185",
    "sectionCode": "5.0",
    "section": "5.0 Security Fundamentals",
    "subtopic": "Extended ACL Hit Count & Shadowed ACE",
    "exhibit": {
      "title": "R1# show access-lists WEB_FILTER",
      "code": "Extended IP access list WEB_FILTER\n    10 permit ip 10.1.0.0 0.0.255.255 any (4820 matches)\n    20 deny tcp 10.1.5.0 0.0.0.255 host 172.16.1.10 eq 80 (0 matches)"
    },
    "stem": "Refer to the exhibit. Why does sequence 20 have 0 matches even though hosts in 10.1.5.0/24 are actively browsing 172.16.1.10 on TCP port 80?",
    "options": [
      {
        "key": "A",
        "text": "Sequence 20 is missing the 'log' keyword so counters don't increment"
      },
      {
        "key": "B",
        "text": "Host 172.16.1.10 is on a different subnet"
      },
      {
        "key": "C",
        "text": "TCP port 80 requires 'eq www' instead of 'eq 80'"
      },
      {
        "key": "D",
        "text": "ACLs are evaluated top-down (first match wins); sequence 10 already permits ALL IP traffic from 10.1.0.0/16 (which includes 10.1.5.0/24), completely shadowing sequence 20"
      }
    ],
    "correct": "D",
    "explanation": "Because ACLs stop at the FIRST matching line, placing the broader 'permit ip 10.1.0.0/16 any' at sequence 10 shadows the more specific deny at sequence 20. Specific deny rules must go BEFORE broader permits.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0186",
    "sectionCode": "5.0",
    "section": "5.0 Security Fundamentals",
    "subtopic": "Port Security Prerequisite Command",
    "exhibit": {
      "title": "SW1 Config Error",
      "code": "SW1(config-if)# interface Fa0/8\nSW1(config-if)# switchport port-security\nCommand rejected: FastEthernet0/8 is a dynamic port."
    },
    "stem": "Refer to the exhibit. Why did SW1 reject 'switchport port-security' on Fa0/8?",
    "options": [
      {
        "key": "A",
        "text": "Fa0/8 must be assigned to VLAN 10 first"
      },
      {
        "key": "B",
        "text": "Port Security only works on GigabitEthernet interfaces"
      },
      {
        "key": "C",
        "text": "Port Security cannot run on a dynamic DTP port; configure 'switchport mode access' first"
      },
      {
        "key": "D",
        "text": "Port Security requires 'shutdown' before enabling"
      }
    ],
    "correct": "C",
    "explanation": "Default switch ports operate in dynamic auto/desirable mode. You must statically configure 'switchport mode access' (or static trunk) before 'switchport port-security' is accepted.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0187",
    "sectionCode": "5.0",
    "section": "5.0 Security Fundamentals",
    "subtopic": "WPA2-Enterprise vs WPA3-Enterprise",
    "stem": "Which wireless security standard uses 802.1X/EAP + RADIUS with Protected Management Frames (PMF — 802.11w) MANDATORY to prevent deauthentication spoofing attacks?",
    "options": [
      {
        "key": "A",
        "text": "WPA-TKIP"
      },
      {
        "key": "B",
        "text": "WPA3-Enterprise (and WPA3-Personal)"
      },
      {
        "key": "C",
        "text": "WPA2-Personal (PSK)"
      },
      {
        "key": "D",
        "text": "Open + Captive Portal WebAuth"
      }
    ],
    "correct": "B",
    "explanation": "WPA3 makes Protected Management Frames (802.11w PMF) mandatory, blocking forged deauthentication/disassociation DoS frames.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0188",
    "sectionCode": "5.0",
    "section": "5.0 Security Fundamentals",
    "subtopic": "DHCP Snooping Rate Limiting",
    "stem": "An attacker connects to untrusted access port Fa0/9 and floods 500 DHCPDISCOVER packets per second with spoofed MAC addresses to exhaust the DHCP pool. Which interface command on Fa0/9 mitigates this DoS rate flood?",
    "options": [
      {
        "key": "A",
        "text": "ip dhcp snooping limit rate 15 (puts Fa0/9 into err-disabled if DHCP packets/sec exceed 15)"
      },
      {
        "key": "B",
        "text": "ip dhcp snooping trust"
      },
      {
        "key": "C",
        "text": "ip arp inspection trust"
      },
      {
        "key": "D",
        "text": "spanning-tree bpduguard enable"
      }
    ],
    "correct": "A",
    "explanation": "'ip dhcp snooping limit rate <pps>' caps DHCP packets per second on untrusted access ports and err-disables the port on flood attacks (combined with Port Security max MACs to block MAC spoofing).",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0189",
    "sectionCode": "5.0",
    "section": "5.0 Security Fundamentals",
    "subtopic": "Remote Access VPN (TLS/SSL vs IPsec)",
    "stem": "Why do many enterprises deploy Cisco Secure Client (AnyConnect) over TLS/HTTPS (TCP 443 / DTLS UDP 443) for traveling employees instead of legacy IPsec-only clients?",
    "options": [
      {
        "key": "A",
        "text": "TLS VPNs do not require user authentication"
      },
      {
        "key": "B",
        "text": "IPsec cannot encrypt IPv4 traffic"
      },
      {
        "key": "C",
        "text": "TLS VPNs bypass the need for X.509 certificates"
      },
      {
        "key": "D",
        "text": "TLS/HTTPS on port 443 traverses hotel, airport, and corporate guest firewalls/NAT seamlessly where UDP 500 / IP Proto 50 are often blocked"
      }
    ],
    "correct": "D",
    "explanation": "Almost every guest/hotel firewall permits outbound TCP 443, making TLS-based remote-access VPNs far more reliable across restrictive networks than raw IPsec.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0190",
    "sectionCode": "5.0",
    "section": "5.0 Security Fundamentals",
    "subtopic": "VTY Line Transport Input & Telnet Risk",
    "exhibit": {
      "title": "R1# show running-config | section line vty",
      "code": "line vty 0 4\n login local\n transport input all"
    },
    "stem": "Refer to the exhibit. A vulnerability scan flags R1 for permitting cleartext Telnet logins. Which single command under 'line vty 0 4' fixes this without disrupting SSH?",
    "options": [
      {
        "key": "A",
        "text": "no login local"
      },
      {
        "key": "B",
        "text": "ip ssh version 2"
      },
      {
        "key": "C",
        "text": "transport input ssh"
      },
      {
        "key": "D",
        "text": "transport input none"
      }
    ],
    "correct": "C",
    "explanation": "'transport input ssh' restricts VTY 0–4 exclusively to SSH, immediately disabling cleartext Telnet ('transport input none' would block BOTH SSH and Telnet!).",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0191",
    "sectionCode": "6.0",
    "section": "6.0 Automation and Programmability",
    "subtopic": "REST API HTTP Status Codes",
    "exhibit": {
      "title": "RESTCONF Operations",
      "code": "1. POST /restconf/data/ietf-interfaces:interfaces  (creates Loopback99)\n2. DELETE /restconf/data/ietf-interfaces:interfaces/interface=Loopback99\n3. GET /restconf/data/ietf-interfaces:interfaces/interface=Loopback999"
    },
    "stem": "Refer to the exhibit. Assuming valid authentication, which HTTP status codes are typically returned for requests 1, 2, and 3 respectively?",
    "options": [
      {
        "key": "A",
        "text": "1 -> 301 Moved | 2 -> 400 Bad Request | 3 -> 409 Conflict"
      },
      {
        "key": "B",
        "text": "1 -> 201 Created | 2 -> 204 No Content | 3 -> 404 Not Found"
      },
      {
        "key": "C",
        "text": "1 -> 200 OK | 2 -> 401 Unauthorized | 3 -> 500 Internal Server Error"
      },
      {
        "key": "D",
        "text": "1 -> 204 No Content | 2 -> 201 Created | 3 -> 403 Forbidden"
      }
    ],
    "correct": "B",
    "explanation": "RESTCONF standard responses: POST resource creation -> 201 Created; DELETE success with empty body -> 204 No Content; GET non-existent resource -> 404 Not Found.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0192",
    "sectionCode": "6.0",
    "section": "6.0 Automation and Programmability",
    "subtopic": "Terraform Workflow (CCNA v1.1)",
    "stem": "In a CCNA 200-301 v1.1 Infrastructure-as-Code workflow using Terraform, what is the exact purpose of running 'terraform plan' BEFORE 'terraform apply'?",
    "options": [
      {
        "key": "A",
        "text": "'terraform plan' compares the desired HCL configuration against the current state file and shows a dry-run diff of resources to be created, modified, or destroyed WITHOUT making any live changes"
      },
      {
        "key": "B",
        "text": "'terraform plan' downloads provider plugins from the registry"
      },
      {
        "key": "C",
        "text": "'terraform plan' pushes YAML playbooks over SSH to switches"
      },
      {
        "key": "D",
        "text": "'terraform plan' deletes all existing infrastructure before rebuilding"
      }
    ],
    "correct": "A",
    "explanation": "Terraform workflow: 'terraform init' (downloads providers) -> 'terraform plan' (dry-run execution preview vs state) -> 'terraform apply' (provisions changes) -> 'terraform destroy' (tears down).",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0193",
    "sectionCode": "6.0",
    "section": "6.0 Automation and Programmability",
    "subtopic": "YAML Data Structures Reading",
    "exhibit": {
      "title": "vlans.yml",
      "code": "---\nvlans:\n  - id: 10\n    name: USERS\n  - id: 20\n    name: VOICE"
    },
    "stem": "Refer to the exhibit. How is the top-level key 'vlans' represented when parsed into JSON/Python data structures?",
    "options": [
      {
        "key": "A",
        "text": "A single dictionary with 4 flat string keys"
      },
      {
        "key": "B",
        "text": "A plain text string because YAML does not support arrays"
      },
      {
        "key": "C",
        "text": "Invalid YAML because quotes are missing around USERS and VOICE"
      },
      {
        "key": "D",
        "text": "A list (array) containing two dictionary (object) elements, each with keys 'id' and 'name'"
      }
    ],
    "correct": "D",
    "explanation": "In YAML, leading hyphens ('- ') denote list/array elements, and indented 'key: value' pairs inside each hyphen item form an object/dictionary (unquoted strings are valid in YAML).",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0194",
    "sectionCode": "6.0",
    "section": "6.0 Automation and Programmability",
    "subtopic": "SD-Access Fabric Roles (Edge, Border, Control Plane)",
    "stem": "In a Cisco SD-Access campus fabric, which fabric node connects end-user wired hosts and wireless APs into the VXLAN overlay, and which node connects the fabric to external WAN/Internet networks?",
    "options": [
      {
        "key": "A",
        "text": "Fabric Intermediate Node connects endpoints ; Fabric Edge Node connects to the ISP"
      },
      {
        "key": "B",
        "text": "Catalyst Center directly forwards all user data packets"
      },
      {
        "key": "C",
        "text": "Fabric Edge Node connects endpoints/APs ; Fabric Border Node connects the fabric to external L3 networks"
      },
      {
        "key": "D",
        "text": "Fabric Border Node connects endpoints ; Fabric Control Plane Node carries all user VXLAN data"
      }
    ],
    "correct": "C",
    "explanation": "SD-Access roles: Edge Node = access layer (endpoints/APs enter VXLAN here); Border Node = gateway in/out of the fabric; Control Plane Node = LISP host-tracking database.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0195",
    "sectionCode": "6.0",
    "section": "6.0 Automation and Programmability",
    "subtopic": "JSON vs XML vs YAML Encoding",
    "type": "multi",
    "chooseCount": 2,
    "stem": "Which two statements accurately compare JSON, XML, and YAML in network automation? (Choose two.)",
    "options": [
      {
        "key": "A",
        "text": "XML uses opening and closing tags (e.g., <interface>...</interface>) and is the mandatory encoding for NETCONF"
      },
      {
        "key": "B",
        "text": "JSON requires XML namespaces and opening/closing angle-bracket tags"
      },
      {
        "key": "C",
        "text": "YAML is the only format supported by RESTCONF"
      },
      {
        "key": "D",
        "text": "JSON allows single-quoted keys and trailing commas"
      },
      {
        "key": "E",
        "text": "YAML uses whitespace indentation (spaces, NOT tabs) for hierarchy and supports '#' comments, whereas strict JSON forbids comments"
      }
    ],
    "correct": [
      "A",
      "E"
    ],
    "explanation": "YAML uses spaces for nesting and supports # comments; JSON forbids comments/single quotes/trailing commas; XML uses <tag></tag> pairs and is mandatory for NETCONF.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0196",
    "sectionCode": "6.0",
    "section": "6.0 Automation and Programmability",
    "subtopic": "Ansible Inventory & Group Variables",
    "exhibit": {
      "title": "inventory.ini",
      "code": "[campus_switches]\nSW1 ansible_host=10.10.0.11\nSW2 ansible_host=10.10.0.12\n\n[campus_switches:vars]\nansible_network_os=cisco.ios.ios\nansible_connection=ansible.netcommon.network_cli"
    },
    "stem": "Refer to the exhibit. Why does the inventory set 'ansible_connection=ansible.netcommon.network_cli' for campus_switches?",
    "options": [
      {
        "key": "A",
        "text": "Cisco IOS switches do not run a Python interpreter locally, so Ansible uses a persistent SSH CLI plugin (network_cli) on the control node instead of copying Python scripts to the switch"
      },
      {
        "key": "B",
        "text": "It installs an Ansible agent daemon onto SW1 and SW2"
      },
      {
        "key": "C",
        "text": "It switches Ansible from SSH to Telnet port 23"
      },
      {
        "key": "D",
        "text": "It enables SNMPv3 polling instead of SSH"
      }
    ],
    "correct": "A",
    "explanation": "'network_cli' executes Ansible modules locally on the Linux control node and pushes CLI commands over a persistent SSH session to Cisco IOS devices.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0197",
    "sectionCode": "6.0",
    "section": "6.0 Automation and Programmability",
    "subtopic": "Cisco Catalyst Center Webhooks vs Polling",
    "stem": "A NetOps team wants ServiceNow to automatically open an incident ticket within seconds whenever a core switch interface goes down in Cisco Catalyst Center. Which integration mechanism is most efficient?",
    "options": [
      {
        "key": "A",
        "text": "Run a cron job polling 'GET /network-device' every 1 second"
      },
      {
        "key": "B",
        "text": "Enable Telnet scraping on every core switch"
      },
      {
        "key": "C",
        "text": "Configure STP BPDUs to trigger ServiceNow"
      },
      {
        "key": "D",
        "text": "Configure an Event Notification Webhook in Catalyst Center to push an HTTP POST JSON alert directly to ServiceNow on-change"
      }
    ],
    "correct": "D",
    "explanation": "Webhooks are event-driven HTTP POST callbacks pushed immediately when an event occurs, avoiding wasteful continuous API polling.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0198",
    "sectionCode": "6.0",
    "section": "6.0 Automation and Programmability",
    "subtopic": "YANG Data Models (OpenConfig vs IETF vs Native)",
    "stem": "Why do multi-vendor enterprises often prefer OpenConfig or IETF YANG models over vendor-native YANG models when building NETCONF/RESTCONF automation?",
    "options": [
      {
        "key": "A",
        "text": "OpenConfig YANG models run over SNMPv2c"
      },
      {
        "key": "B",
        "text": "IETF YANG models eliminate the need for SSH or HTTPS"
      },
      {
        "key": "C",
        "text": "OpenConfig and IETF YANG models provide vendor-neutral schemas so the same automation code/payload works across Cisco, Arista, and Juniper devices"
      },
      {
        "key": "D",
        "text": "Vendor-native YANG models cannot configure IP addresses"
      }
    ],
    "correct": "C",
    "explanation": "IETF and OpenConfig YANG models standardize configuration/state trees across vendors, whereas Cisco-native YANG exposes Cisco-specific features.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0199",
    "sectionCode": "6.0",
    "section": "6.0 Automation and Programmability",
    "subtopic": "AI/ML Machine Learning Types (CCNA v1.1)",
    "stem": "Under CCNA 200-301 v1.1 AI fundamentals, which type of machine learning trains on LABELED historical datasets (e.g., network flows pre-tagged as 'benign' vs 'DDoS attack') to classify future traffic?",
    "options": [
      {
        "key": "A",
        "text": "Static Rule-Based ACLs"
      },
      {
        "key": "B",
        "text": "Supervised Learning"
      },
      {
        "key": "C",
        "text": "Unsupervised Learning"
      },
      {
        "key": "D",
        "text": "Reinforcement Learning"
      }
    ],
    "correct": "B",
    "explanation": "Supervised learning trains on labeled examples (classification/regression); Unsupervised learning finds hidden clusters/anomalies in unlabeled data; Reinforcement learning learns via reward/penalty feedback.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0200",
    "sectionCode": "6.0",
    "section": "6.0 Automation and Programmability",
    "subtopic": "Traditional vs Controller-Based SDN Planes",
    "stem": "How does a controller-based Software-Defined Networking (SDN) architecture fundamentally alter the Control Plane compared to traditional distributed networking?",
    "options": [
      {
        "key": "A",
        "text": "It decouples and centralizes the Control Plane (and policy orchestration) into a software controller while keeping high-speed packet forwarding in the distributed hardware Data Plane"
      },
      {
        "key": "B",
        "text": "It moves all Data Plane packet forwarding into a single central cloud VM"
      },
      {
        "key": "C",
        "text": "It removes the Management Plane entirely"
      },
      {
        "key": "D",
        "text": "It forces every switch to run independent manual CLI configs"
      }
    ],
    "correct": "A",
    "explanation": "SDN separates and centralizes Control/Policy intelligence in a controller (pushing intent via Southbound APIs) while switches/routers keep forwarding packets at line rate in the hardware Data Plane.",
    "hardExam": true,
    "difficulty": "hard"
  }
];

  window.CCNA_QUESTION_POOL.push(...HARD_CCNA_BATCH2);
})();
