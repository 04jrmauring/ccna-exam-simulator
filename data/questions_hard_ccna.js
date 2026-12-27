// CCNA 200-301 v1.1 Hard Exam-Grade Question Pack (HARD-0001 to HARD-0100)
// 100% official CCNA 200-301 v1.1 blueprint-aligned scenario, CLI exhibit, and multi-select questions.
(function () {
  if (!Array.isArray(window.CCNA_QUESTION_POOL)) window.CCNA_QUESTION_POOL = [];

  const HARD_CCNA_QUESTIONS = [
  {
    "id": "HARD-0001",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv4 Subnetting & VLSM",
    "exhibit": {
      "title": "Branch VLSM Allocation Table",
      "code": "Allocated Block: 172.24.64.0/21\nAssigned Subnets:\n  HQ-Users:      172.24.64.0/23   (500 hosts)\n  Branch-Sales:  172.24.66.0/24   (220 hosts)\n  Branch-Voice:  172.24.67.0/25   (110 hosts)\n  Server-DMZ:    172.24.67.128/26 (50 hosts)\n  WAN-Links:     172.24.67.192/28 (future P2P links)\nNew Requirement:\n  Guest-WiFi:    120 usable hosts (single contiguous subnet)"
    },
    "stem": "Refer to the exhibit. An engineer must allocate the lowest available non-overlapping subnet from 172.24.64.0/21 for Guest-WiFi (120 usable hosts) without renumbering existing subnets. Which subnet must be assigned?",
    "options": [
      {
        "key": "A",
        "text": "172.24.68.128/25"
      },
      {
        "key": "B",
        "text": "172.24.67.208/25"
      },
      {
        "key": "C",
        "text": "172.24.68.0/25"
      },
      {
        "key": "D",
        "text": "172.24.68.0/26"
      }
    ],
    "correct": "C",
    "explanation": "120 usable hosts requires 7 host bits (2^7 - 2 = 126 usable), which is a /25 mask (block size 128). In 172.24.67.0/24, .0–.127 is used by Branch-Voice, .128–.191 by Server-DMZ, and .192–.207 by WAN-Links, so no /25 boundary fits in .67.x. The next valid /25 boundary inside 172.24.64.0/21 (172.24.64.0–172.24.71.255) is 172.24.68.0/25.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0002",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv4 Summarization",
    "exhibit": {
      "title": "R2 Connected Branch Networks",
      "code": "10.48.20.0/24\n10.48.21.0/24\n10.48.22.0/24\n10.48.23.0/24\n10.48.24.0/24\n10.48.25.0/24"
    },
    "stem": "Refer to the exhibit. Which single summary route advertises all six branch networks while minimizing the number of unallocated addresses included in the summary?",
    "options": [
      {
        "key": "A",
        "text": "10.48.20.0/22"
      },
      {
        "key": "B",
        "text": "10.48.16.0/21"
      },
      {
        "key": "C",
        "text": "10.48.20.0/21"
      },
      {
        "key": "D",
        "text": "10.48.16.0/20"
      }
    ],
    "correct": "D",
    "explanation": "In binary, 20 = 00010100 and 25 = 00011001. They share the first 4 bits of the third octet (0001xxxx = 16–31), giving a /20 prefix: 10.48.16.0/20. 10.48.16.0/21 only covers .16–.23 (missing .24 and .25), and 10.48.20.0 is not a valid /21 or /20 network boundary.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0003",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "Interface Troubleshooting",
    "exhibit": {
      "title": "SW1# show interfaces GigabitEthernet0/12",
      "code": "GigabitEthernet0/12 is up, line protocol is up (connected)\n  Hardware is Gigabit Ethernet, address is 001e.49a2.110c\n  MTU 1500 bytes, BW 100000 Kbit/sec, DLY 100 usec,\n  Full-duplex, 100Mb/s, media type is 10/100/1000BaseTX\n  5 minute input rate 142000 bits/sec, 180 packets/sec\n  5 minute output rate 118000 bits/sec, 145 packets/sec\n     482910 packets input, 91827364 bytes, 0 no buffer\n     1942 runts, 0 giants, 0 throttles\n     8421 input errors, 7910 CRC, 412 frame, 0 overrun, 0 ignored\n     0 output errors, 0 collisions, 1 interface resets\n     0 babbles, 0 late collision, 0 deferred"
    },
    "stem": "Refer to the exhibit. Users on the server attached to Gi0/12 report severely degraded TCP throughput. Based on the counters on SW1, what is the most likely configuration on the attached server NIC?",
    "options": [
      {
        "key": "A",
        "text": "The server NIC is sending 9000-byte jumbo frames across a 1500-byte MTU port"
      },
      {
        "key": "B",
        "text": "The server NIC is running at 1000 Mb/s full-duplex while SW1 is hardcoded to 100 Mb/s"
      },
      {
        "key": "C",
        "text": "SW1 has PortFast disabled and is dropping BPDUs as CRC errors"
      },
      {
        "key": "D",
        "text": "The server NIC is hardcoded to 100 Mb/s half-duplex while SW1 is hardcoded to 100 Mb/s full-duplex"
      }
    ],
    "correct": "D",
    "explanation": "On a duplex mismatch, the full-duplex side (SW1) experiences high CRC, frame, and runt input errors with zero late collisions, because it transmits while receiving and interprets truncated collision fragments from the half-duplex peer as runts and CRC errors. The half-duplex side records late collisions.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0004",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "Packet Forwarding Walk",
    "exhibit": {
      "title": "Multi-Hop Routing Path",
      "code": "Host-A (10.1.10.50, MAC aaaa.0001.0001)\n   |\n  [Gi0/0: 10.1.10.1, MAC r100.0001.0000] R1 [Gi0/1: 10.1.99.1, MAC r100.0001.0001]\n   |\n  [Gi0/0: 10.1.99.2, MAC r200.0002.0000] R2 [Gi0/1: 10.2.20.1, MAC r200.0002.0001]\n   |\nHost-B (10.2.20.80, MAC bbbb.0002.0002)"
    },
    "stem": "Refer to the exhibit. Host-A sends an IPv4 packet to Host-B (no NAT is configured). What are the Source IP, Destination IP, Source MAC, and Destination MAC as the frame exits R1 Gi0/1 toward R2?",
    "options": [
      {
        "key": "A",
        "text": "Src IP: 10.1.99.1 | Dst IP: 10.2.20.80 | Src MAC: r100.0001.0001 | Dst MAC: r200.0002.0000"
      },
      {
        "key": "B",
        "text": "Src IP: 10.1.10.50 | Dst IP: 10.2.20.80 | Src MAC: r100.0001.0001 | Dst MAC: r200.0002.0000"
      },
      {
        "key": "C",
        "text": "Src IP: 10.1.10.50 | Dst IP: 10.2.20.80 | Src MAC: aaaa.0001.0001 | Dst MAC: bbbb.0002.0002"
      },
      {
        "key": "D",
        "text": "Src IP: 10.1.10.50 | Dst IP: 10.1.99.2 | Src MAC: r100.0001.0001 | Dst MAC: r200.0002.0000"
      }
    ],
    "correct": "B",
    "explanation": "Without NAT, Layer 3 Source and Destination IP addresses remain end-to-end (10.1.10.50 -> 10.2.20.80) across every router hop. At each hop, the router rewrites the Layer 2 header so Src MAC is the egress router interface (r100.0001.0001) and Dst MAC is the next-hop router interface (r200.0002.0000).",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0005",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 SLAAC & DHCPv6 Flags",
    "exhibit": {
      "title": "R1# show ipv6 interface GigabitEthernet0/1",
      "code": "GigabitEthernet0/1 is up, line protocol is up\n  IPv6 is enabled, link-local address is FE80::1\n  Global unicast address(es):\n    2001:DB8:10:20::1, subnet is 2001:DB8:10:20::/64\n  ND advertised prefix: 2001:DB8:10:20::/64 (A=1, L=1)\n  Hosts use stateless autoconfig for addresses.\n  Hosts use DHCP to obtain other configuration."
    },
    "stem": "Refer to the exhibit. Which Router Advertisement (RA) flag combination is R1 advertising on Gi0/1, and how will IPv6 clients obtain their IPv6 address and DNS server?",
    "options": [
      {
        "key": "A",
        "text": "M=1, O=1; clients ignore the advertised prefix and wait for DHCPv6 Prefix Delegation"
      },
      {
        "key": "B",
        "text": "M=1, O=0; clients obtain both their IPv6 address and DNS server from a stateful DHCPv6 server"
      },
      {
        "key": "C",
        "text": "M=0, O=1; clients generate their own IPv6 address via SLAAC and query stateless DHCPv6 for DNS"
      },
      {
        "key": "D",
        "text": "M=0, O=0; clients generate their IPv6 address via SLAAC and receive DNS solely via RDNSS in the RA"
      }
    ],
    "correct": "C",
    "explanation": "Stateless DHCPv6 sets A=1, M=0 (Managed Address Configuration off -> use SLAAC for the IPv6 address), and O=1 (Other Configuration on -> query DHCPv6 for DNS/domain options), configured in IOS with 'ipv6 nd other-config-flag'.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0006",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 Solicited-Node Multicast",
    "stem": "A Cisco router interface is configured with the IPv6 Global Unicast Address 2001:db8:acad:1a0::7b:c409/64. Which Solicited-Node multicast address and Ethernet multicast MAC address does the interface automatically join for NDP and DAD?",
    "options": [
      {
        "key": "A",
        "text": "FF02::1:FF7B:C409 and 0100.5E7B.C409"
      },
      {
        "key": "B",
        "text": "FF02::1:FFA0:C409 and 3333.FFA0.C409"
      },
      {
        "key": "C",
        "text": "FF02::1:FF7B:C409 and 3333.FF7B.C409"
      },
      {
        "key": "D",
        "text": "FF02::1:FF00:C409 and 3333.FF00.C409"
      }
    ],
    "correct": "C",
    "explanation": "Expanded, ::7b:c409 ends with 007b:c409. The last 24 bits (6 hex digits) are 7b:c409, appended to FF02::1:FF00:0/104 -> FF02::1:FF7B:C409. IPv6 multicast Ethernet MACs map 3333.xxxx.xxxx using the last 32 bits of the IPv6 multicast address -> 3333.FF7B.C409 (0100.5E is IPv4 multicast).",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0007",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv4 Subnet Overlap Troubleshooting",
    "exhibit": {
      "title": "R1 Configuration Attempt",
      "code": "R1(config)# interface Gi0/0\nR1(config-if)# ip address 192.168.42.190 255.255.255.192\nR1(config-if)# no shutdown\nR1(config-if)# interface Gi0/1\nR1(config-if)# ip address 192.168.42.129 255.255.255.224"
    },
    "stem": "Refer to the exhibit. What happens immediately when the engineer presses Enter on the last command?",
    "options": [
      {
        "key": "A",
        "text": "IOS rejects the command with an overlap error because 192.168.42.129/27 falls inside Gi0/0's 192.168.42.128/26 subnet"
      },
      {
        "key": "B",
        "text": "IOS accepts the address but puts Gi0/1 into err-disabled state until OSPF is enabled"
      },
      {
        "key": "C",
        "text": "IOS rejects the command because 192.168.42.190 is the broadcast address of a /26 subnet"
      },
      {
        "key": "D",
        "text": "IOS accepts the address because /26 and /27 are different prefix lengths"
      }
    ],
    "correct": "A",
    "explanation": "192.168.42.190/26 belongs to subnet 192.168.42.128/26 (usable .129–.190, broadcast .191). Therefore 192.168.42.129/27 (.128–.159) directly overlaps Gi0/0, and IOS refuses the command with '% 192.168.42.128 overlaps with GigabitEthernet0/0'.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0008",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 EUI-64 & Bit-7 Flip",
    "stem": "A Cisco router interface GigabitEthernet0/2 has burned-in MAC address 52a4.9c10.33ef and is configured with 'ipv6 address 2001:db8:55:1::/64 eui-64'. Which IPv6 Global Unicast Address does IOS assign?",
    "options": [
      {
        "key": "A",
        "text": "2001:db8:55:1:50a4:9cff:fe10:33ef"
      },
      {
        "key": "B",
        "text": "2001:db8:55:1:54a4:9cff:fe10:33ef"
      },
      {
        "key": "C",
        "text": "2001:db8:55:1:52a4:9cff:fe10:33ef"
      },
      {
        "key": "D",
        "text": "2001:db8:55:1:50a4:9cfe:ff10:33ef"
      }
    ],
    "correct": "A",
    "explanation": "Insert FFFE in the middle -> 52a4:9cff:fe10:33ef. Flip bit 7 (the 2's-place bit of the first byte): 0x52 = 0101 0010 -> XOR 0x02 = 0101 0000 = 0x50. Result: 2001:db8:55:1:50a4:9cff:fe10:33ef.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0009",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 Compression & Ambiguity",
    "type": "multi",
    "chooseCount": 2,
    "stem": "Which two IPv6 notations are INVALID according to RFC 5952 / RFC 4291? (Choose two.)",
    "options": [
      {
        "key": "A",
        "text": "2001:db8:0:1::1/64"
      },
      {
        "key": "B",
        "text": "2001:db8::1::5/64"
      },
      {
        "key": "C",
        "text": "fe80::1/10"
      },
      {
        "key": "D",
        "text": "2001:0db8:0000:0000:0001:0000:0000:0001:0002/64"
      },
      {
        "key": "E",
        "text": "::ffff:192.0.2.128"
      }
    ],
    "correct": [
      "B",
      "D"
    ],
    "explanation": "B is invalid because double-colon (::) zero compression can appear at most once in an IPv6 address. D is invalid because it contains 9 hextets (144 bits) instead of 8 hextets (128 bits). A, C, and E (IPv4-mapped IPv6) are all valid.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0010",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv4 Subnet Mask Troubleshooting",
    "exhibit": {
      "title": "LAN Host IP Configuration",
      "code": "Router R1 Gi0/0: 192.168.10.1 /24\nPC-A:            192.168.10.50  mask 255.255.255.0    GW 192.168.10.1\nPC-B:            192.168.10.140 mask 255.255.255.128  GW 192.168.10.1"
    },
    "stem": "Refer to the exhibit. Both PC-A and PC-B are in VLAN 10 on the same switch. PC-A can ping R1 (192.168.10.1) and the Internet, but PC-B CANNOT ping R1 or PC-A. What is the root cause?",
    "options": [
      {
        "key": "A",
        "text": "R1 Gi0/0 requires a secondary IP address for hosts above .127"
      },
      {
        "key": "B",
        "text": "PC-B must be moved to a separate VLAN because .140 cannot share VLAN 10 with .50"
      },
      {
        "key": "C",
        "text": "PC-B's /25 mask places PC-B in 192.168.10.128/25, so PC-B treats both R1 (192.168.10.1) and PC-A (192.168.10.50) as remote subnets and cannot reach its own default gateway"
      },
      {
        "key": "D",
        "text": "192.168.10.140 is a broadcast address under a /25 mask"
      }
    ],
    "correct": "C",
    "explanation": "With mask 255.255.255.128 (/25), PC-B calculates its local subnet as 192.168.10.128–192.168.10.255. Because its default gateway 192.168.10.1 and PC-A (.50) are outside .128/25, PC-B cannot ARP for its gateway or PC-A. Changing PC-B's mask to 255.255.255.0 fixes it.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0011",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "Interface Err-Disabled & Recovery",
    "exhibit": {
      "title": "SW2# show interfaces status err-disabled",
      "code": "Port      Name               Status       Reason               Err-disabled Recovery\nFa0/14    Conference-Room    err-disabled bpduguard            Disabled"
    },
    "stem": "Refer to the exhibit. Port Fa0/14 entered err-disabled state when a user plugged a mini desktop switch into the wall jack. After unplugging the unauthorized switch, which two actions restore Fa0/14 or allow future automatic recovery? (Choose two.)",
    "type": "multi",
    "chooseCount": 2,
    "options": [
      {
        "key": "A",
        "text": "Disable Spanning Tree globally on the VLAN"
      },
      {
        "key": "B",
        "text": "Change the port speed from auto to 100 Mb/s"
      },
      {
        "key": "C",
        "text": "Run 'shutdown' followed by 'no shutdown' on interface Fa0/14 to manually clear err-disabled"
      },
      {
        "key": "D",
        "text": "Configure 'errdisable recovery cause bpduguard' (and optional 'errdisable recovery interval') in global config for automatic recovery after the timer expires"
      },
      {
        "key": "E",
        "text": "Run 'clear counters FastEthernet0/14' to bring the port back up immediately"
      }
    ],
    "correct": [
      "C",
      "D"
    ],
    "explanation": "BPDU Guard err-disables a PortFast port upon receiving a BPDU. Once the rogue switch is removed, the port recovers manually via 'shutdown' + 'no shutdown', or automatically if 'errdisable recovery cause bpduguard' is enabled.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0012",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "Network Architectures (Spine-Leaf)",
    "type": "multi",
    "chooseCount": 2,
    "stem": "An architect is migrating a data center from a 3-tier STP campus design to a Layer 3 Spine-and-Leaf Clos fabric. Which two design rules MUST be enforced in a standard Spine-and-Leaf topology? (Choose two.)",
    "options": [
      {
        "key": "A",
        "text": "Every Leaf switch connects to every Spine switch, and no Leaf-to-Leaf or Spine-to-Spine links are added for regular data forwarding"
      },
      {
        "key": "B",
        "text": "End servers, firewalls, and WAN edge routers attach only to Leaf (or Border Leaf) switches, never directly to Spine switches"
      },
      {
        "key": "C",
        "text": "Spanning Tree Protocol must run on all Spine-to-Leaf links to block redundant uplinks"
      },
      {
        "key": "D",
        "text": "Every Spine switch must have a direct mesh link to every other Spine switch for east-west traffic"
      },
      {
        "key": "E",
        "text": "Each server must dual-home to one Spine switch and one Leaf switch"
      }
    ],
    "correct": [
      "A",
      "B"
    ],
    "explanation": "In a standard Clos Spine-Leaf fabric, every Leaf uplinks to every Spine using L3 ECMP (no STP blocking), endpoints connect only to Leaf/Border Leaf switches, and neither Spine-to-Spine nor Leaf-to-Leaf links are used for normal forwarding—preserving deterministic 2-hop east-west latency.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0013",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "Wireless RF & Roaming",
    "stem": "On a densely populated office floor, 2.4 GHz APs are set to maximum transmit power (20 dBm) on channels 1, 3, 6, 8, and 11. Users report slow throughput and sticky clients staying attached to distant APs. Which two changes directly resolve both issues? (Choose two.)",
    "type": "multi",
    "chooseCount": 2,
    "options": [
      {
        "key": "A",
        "text": "Bond 2.4 GHz channels to 40 MHz wide so clients finish transmitting faster"
      },
      {
        "key": "B",
        "text": "Enable 802.11b 1 Mbps and 2 Mbps data rates so distant clients stay connected longer"
      },
      {
        "key": "C",
        "text": "Switch all APs to Channel 1 so roaming requires zero channel scanning"
      },
      {
        "key": "D",
        "text": "Use only non-overlapping channels 1, 6, and 11 on 2.4 GHz to eliminate adjacent-channel interference"
      },
      {
        "key": "E",
        "text": "Lower AP transmit power (or enable RRM/TPC) to match client transmit power and shrink cell size for clean roaming"
      }
    ],
    "correct": [
      "D",
      "E"
    ],
    "explanation": "Channels 3 and 8 overlap 1/6/11 causing severe adjacent-channel interference (corrupted frames rather than orderly CSMA/CA sharing). Excessive AP transmit power causes asymmetric links and sticky clients; lowering TX power and restricting 2.4 GHz to 1, 6, and 11 fixes both.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0014",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv4 Subnetting & Broadcast",
    "stem": "A host has IP address 10.119.205.63 with subnet mask 255.255.252.0. Can this IP address be assigned to a standard workstation NIC?",
    "options": [
      {
        "key": "A",
        "text": "No, because 10.119.205.63 is the network ID of the subnet"
      },
      {
        "key": "B",
        "text": "No, because any IP ending in .63 is reserved for multicast"
      },
      {
        "key": "C",
        "text": "No, because .63 is the broadcast address of a /26 subnet"
      },
      {
        "key": "D",
        "text": "Yes, because the subnet is 10.119.204.0/22 (usable range 10.119.204.1 – 10.119.207.254)"
      }
    ],
    "correct": "D",
    "explanation": "255.255.252.0 is /22 (block size 4 in the third octet). 204 is a multiple of 4, so the subnet is 10.119.204.0/22 with broadcast 10.119.207.255. Therefore 10.119.205.63 is a completely valid host address.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0015",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 Neighbor Discovery & DAD",
    "stem": "Before assigning a newly generated SLAAC Global Unicast Address to its interface, how does an IPv6 host verify that no other node on the link is already using that address?",
    "options": [
      {
        "key": "A",
        "text": "It sends an ICMPv6 Neighbor Solicitation (NS) with source :: and destination set to the target's Solicited-Node multicast address"
      },
      {
        "key": "B",
        "text": "It sends an ICMPv6 Router Solicitation (RS) to FF02::2 and waits for the router to approve the host ID"
      },
      {
        "key": "C",
        "text": "It sends a DHCPv6 Confirm message to FF02::1:2"
      },
      {
        "key": "D",
        "text": "It sends a Gratuitous ARP broadcast to FF:FF:FF:FF:FF:FF"
      }
    ],
    "correct": "A",
    "explanation": "Duplicate Address Detection (DAD) sends an ICMPv6 Neighbor Solicitation from the unspecified source address (::) to the tentative address's Solicited-Node multicast address (FF02::1:FFxx:xxxx). If a Neighbor Advertisement comes back, a duplicate exists.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0016",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "PoE Budget & LLDP-MED",
    "exhibit": {
      "title": "SW3# show power inline",
      "code": "Available:370.0(w)  Used:355.6(w)  Remaining:14.4(w)\n\nInterface Admin  Oper       Power   Device              Class Max\n--------- ------ ---------- ------- ------------------- ----- ----\nGi1/0/1   auto   on         15.4    AIR-AP2802I         4     30.0\n...\nGi1/0/24  auto   off        0.0     n/a                 n/a   30.0"
    },
    "stem": "Refer to the exhibit. An engineer connects a new Class 4 PoE+ access point (requiring 25.5W) to Gi1/0/24, but the AP does not power on. What is the root cause?",
    "options": [
      {
        "key": "A",
        "text": "Gi1/0/24 is configured with 'power inline never'"
      },
      {
        "key": "B",
        "text": "The switch has only 14.4W remaining in its 370W PoE budget, which is insufficient to allocate 25.5W/30W to a Class 4 PoE+ device"
      },
      {
        "key": "C",
        "text": "Class 4 devices require 802.3bt UPOE (60W) and cannot run on 802.3at ports"
      },
      {
        "key": "D",
        "text": "CDP must be disabled on Gi1/0/24 before PoE negotiation can start"
      }
    ],
    "correct": "B",
    "explanation": "The switch PoE budget has 355.6W used out of 370.0W, leaving only 14.4W. A Class 4 (802.3at PoE+) AP requests up to 30W (25.5W at PD), so the switch denies power on Gi1/0/24.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0017",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "Virtualization & vSwitch Trunking",
    "stem": "A VMware ESXi host has two 10G pNICs connected to a Catalyst switch. VMs on VLAN 10 and VLAN 20 can ping each other on the same ESXi host, but cannot reach their default gateways on the physical distribution switch. The Catalyst ports are configured as 'switchport mode access' in VLAN 10. What must be changed on the Catalyst switch ports?",
    "options": [
      {
        "key": "A",
        "text": "Disable STP on VLAN 20"
      },
      {
        "key": "B",
        "text": "Change the Catalyst ports to 802.1Q trunks allowing VLANs 10 and 20 (matching the vSwitch port-group VLAN tagging)"
      },
      {
        "key": "C",
        "text": "Enable 'ip routing' on the ESXi vSwitch"
      },
      {
        "key": "D",
        "text": "Configure 'switchport voice vlan 20' on the Catalyst ports"
      }
    ],
    "correct": "B",
    "explanation": "When a vSwitch tags frames with 802.1Q headers for multiple VM port groups (VLAN 10 and VLAN 20), the physical switch ports must be 802.1Q trunks permitting both VLANs; access ports drop tagged frames.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0018",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv4 Subnetting (Reverse Calculation)",
    "stem": "Two hosts, 172.18.141.200 and 172.18.143.10, must reside in the SAME IPv4 subnet while keeping the subnet as small as possible. Which subnet mask satisfies this requirement?",
    "options": [
      {
        "key": "A",
        "text": "255.255.248.0 (/21)"
      },
      {
        "key": "B",
        "text": "255.255.255.0 (/24)"
      },
      {
        "key": "C",
        "text": "255.255.254.0 (/23)"
      },
      {
        "key": "D",
        "text": "255.255.252.0 (/22)"
      }
    ],
    "correct": "D",
    "explanation": "In binary, 141 = 10001101 and 143 = 10001111. They match on the first 6 bits of the third octet (100011xx = 140–143), which is a /22 (255.255.252.0, block size 4: 172.18.140.0–172.18.143.255). A /23 (140–141 and 142–143) splits them into two different subnets.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0019",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "Interface Troubleshooting (Speed/Duplex)",
    "stem": "An engineer connects a Catalyst 9200 port (set to 'speed auto' and 'duplex auto') to a legacy industrial controller hardcoded to 100 Mb/s Full-Duplex (autonegotiation disabled). According to IEEE 802.3 parallel detection, what speed and duplex will the Catalyst port negotiate?",
    "options": [
      {
        "key": "A",
        "text": "100 Mb/s Half-Duplex (creating a duplex mismatch)"
      },
      {
        "key": "B",
        "text": "1000 Mb/s Full-Duplex"
      },
      {
        "key": "C",
        "text": "The link will stay down/down until both sides match"
      },
      {
        "key": "D",
        "text": "100 Mb/s Full-Duplex"
      }
    ],
    "correct": "A",
    "explanation": "When one side disables autonegotiation and hardcodes 100/Full, the auto-negotiating switch detects the 100 Mb/s speed via parallel detection but cannot negotiate duplex—so IEEE 802.3 mandates falling back to Half-Duplex, causing a duplex mismatch.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0020",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 Link-Local & Default Gateway",
    "exhibit": {
      "title": "PC1> ipconfig /all (excerpt)",
      "code": "IPv6 Address. . . . . . . . . . . : 2001:db8:20:10::45a1(Preferred)\nLink-local IPv6 Address . . . . . : fe80::45a1%12(Preferred)\nDefault Gateway . . . . . . . . . : fe80::1%12"
    },
    "stem": "Refer to the exhibit. A junior engineer notices PC1's IPv6 default gateway is FE80::1 rather than the router's Global Unicast Address 2001:db8:20:10::1 and assumes it is misconfigured. What is accurate about this configuration?",
    "options": [
      {
        "key": "A",
        "text": "It is normal and recommended; routers advertise their Link-Local address as the default gateway in RA messages so host gateways remain valid even if global prefixes are renumbered"
      },
      {
        "key": "B",
        "text": "It is invalid because Link-Local addresses cannot forward packets destined for the Internet"
      },
      {
        "key": "C",
        "text": "PC1 will only be able to reach hosts on 2001:db8:20:10::/64 until a GUA gateway is configured"
      },
      {
        "key": "D",
        "text": "The '%12' zone ID indicates a duplicate address conflict on NIC 12"
      }
    ],
    "correct": "A",
    "explanation": "In IPv6, NDP Router Advertisements always source from the router's Link-Local address (FE80::/10), and hosts use that Link-Local address as their default gateway. '%12' is simply the OS interface zone index required for link-local scope.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0021",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "Switching & Broadcast Domains",
    "stem": "A campus switch has 24 active FastEthernet access ports split equally across VLAN 10, VLAN 20, and VLAN 30, plus 1 trunk port to a router-on-a-stick (3 subinterfaces). How many collision domains and Layer 2 broadcast domains exist on this switch?",
    "options": [
      {
        "key": "A",
        "text": "25 collision domains and 4 broadcast domains"
      },
      {
        "key": "B",
        "text": "25 collision domains and 3 broadcast domains"
      },
      {
        "key": "C",
        "text": "3 collision domains and 25 broadcast domains"
      },
      {
        "key": "D",
        "text": "24 collision domains and 1 broadcast domain"
      }
    ],
    "correct": "B",
    "explanation": "Every switch port is its own collision domain (24 access + 1 trunk = 25 collision domains). Each active VLAN (10, 20, 30) is a separate Layer 2 broadcast domain, separated at Layer 3 by the router subinterfaces -> 3 broadcast domains.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0022",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "Client OS Network Diagnostics",
    "stem": "A Linux host (10.20.30.45/24, gateway 10.20.30.1) cannot reach server 10.20.99.10. Running 'ping 10.20.30.1' fails with 'Destination Host Unreachable', and 'ip neigh' shows '10.20.30.1 dev eth0 FAILED'. What does this immediately prove?",
    "options": [
      {
        "key": "A",
        "text": "DNS resolution for 10.20.99.10 timed out"
      },
      {
        "key": "B",
        "text": "The return route from 10.20.99.10 back to 10.20.30.0/24 is missing on the remote router"
      },
      {
        "key": "C",
        "text": "The remote server 10.20.99.10 has a host firewall blocking ICMP"
      },
      {
        "key": "D",
        "text": "ARP resolution for the local default gateway 10.20.30.1 failed at Layer 2 (e.g., wrong VLAN, down gateway port, or cable/L2 isolation)"
      }
    ],
    "correct": "D",
    "explanation": "'ip neigh' showing FAILED for 10.20.30.1 means the host never received an ARP Reply from its own default gateway on the local Layer 2 segment—isolating the fault to local L1/L2 connectivity, VLAN assignment, or the gateway interface itself.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0023",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "EtherChannel Troubleshooting",
    "exhibit": {
      "title": "SW1# show etherchannel summary",
      "code": "Flags:  D - down        P - bundled in port-channel\n        I - stand-alone s - suspended\n        H - Hot-standby (LACP only)\n        R - Layer3      S - Layer2\n        U - in use      f - failed to allocate aggregator\n\nGroup  Port-channel  Protocol    Ports\n------+-------------+-----------+-----------------------------------------------\n1      Po1(SU)         LACP      Gi0/1(P)   Gi0/2(P)   Gi0/3(I)   Gi0/4(s)"
    },
    "stem": "Refer to the exhibit. Which statement accurately explains the status of interfaces Gi0/3 and Gi0/4 on SW1?",
    "options": [
      {
        "key": "A",
        "text": "Gi0/3 and Gi0/4 are hot-standby backup links because LACP only allows 2 active ports"
      },
      {
        "key": "B",
        "text": "Po1 is a Layer 3 routed EtherChannel and Gi0/3 has an IP mismatch"
      },
      {
        "key": "C",
        "text": "Gi0/3 is administratively shut down while Gi0/4 is forwarding normally"
      },
      {
        "key": "D",
        "text": "Gi0/3 is receiving no LACP PDUs from the remote switch (operating stand-alone), while Gi0/4 was suspended due to a configuration mismatch (such as speed, duplex, or trunk/VLAN settings)"
      }
    ],
    "correct": "D",
    "explanation": "Po1(SU) is a Layer 2 (S) in-use (U) Port-Channel. Flag (I) means stand-alone (typically remote side is not sending LACP frames, e.g., configured 'mode on' or not in channel-group). Flag (s) means suspended due to port-channel parameter mismatch or LACP misconfiguration.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0024",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "Spanning Tree (RSTP) Root & Port Election",
    "exhibit": {
      "title": "SW3# show spanning-tree vlan 20",
      "code": "VLAN0020\n  Spanning tree enabled protocol rstp\n  Root ID    Priority    24596\n             Address     001a.2b3c.0001\n             Cost        19\n             Port        25 (GigabitEthernet0/1)\n  Bridge ID  Priority    32788  (priority 32768 sys-id-ext 20)\n             Address     001a.2b3c.0003\n\nInterface           Role Sts Cost      Prio.Nbr Type\n------------------- ---- --- --------- -------- --------------------------------\nGi0/1               Root FWD 4         128.25   P2p\nGi0/2               Altn BLK 4         128.26   P2p\nFa0/10              Desg FWD 19        128.10   P2p Edge"
    },
    "stem": "Refer to the exhibit. Why does the Root ID section report a cumulative Root Path Cost of 19 even though Gi0/1 has a local port cost of 4?",
    "options": [
      {
        "key": "A",
        "text": "Gi0/1 is connected to a non-root upstream switch whose own path cost to the Root Bridge is 15 (or 19 minus 4), making SW3's total cost to the Root 19"
      },
      {
        "key": "B",
        "text": "Gi0/1 is actually operating at 100 Mbps and STP failed to update the port cost column"
      },
      {
        "key": "C",
        "text": "SW3 is the Root Bridge for VLAN 20 and adds 19 for Fa0/10"
      },
      {
        "key": "D",
        "text": "Gi0/1 and Gi0/2 costs are summed because they are not in an EtherChannel"
      }
    ],
    "correct": "A",
    "explanation": "The Root ID 'Cost 19' is the total cumulative Root Path Cost from SW3 to the Root Bridge (received BPDU cost + local ingress port cost 4 = 19), proving SW3 is not directly connected to the Root over a single 1 Gbps link—there is an upstream switch (e.g., over a 100M link or multi-hop path) between SW3 and the Root.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0025",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "STP Tie-Breaker (Port Priority)",
    "exhibit": {
      "title": "Dual-Link Topology Between SW1 (Root) and SW2",
      "code": "SW1 (Root Bridge, Priority 4096)\n  Gi0/1 (Prio 128.1) <---- 1 Gbps ----> Gi0/2 (Prio 128.2) SW2\n  Gi0/2 (Prio 128.2) <---- 1 Gbps ----> Gi0/1 (Prio 128.1) SW2"
    },
    "stem": "Refer to the exhibit. Both links operate at 1 Gbps and carry VLAN 10. Without changing port costs, which single configuration forces SW2 to elect its Gi0/1 as the Root Port for VLAN 10 instead of Gi0/2?",
    "options": [
      {
        "key": "A",
        "text": "On SW1 Gi0/1, configure 'spanning-tree vlan 10 port-priority 64'"
      },
      {
        "key": "B",
        "text": "On SW2 Gi0/1, configure 'spanning-tree vlan 10 port-priority 64'"
      },
      {
        "key": "C",
        "text": "On SW1 Gi0/2, configure 'spanning-tree vlan 10 port-priority 64'"
      },
      {
        "key": "D",
        "text": "On SW2 Gi0/2, configure 'spanning-tree vlan 10 port-priority 192'"
      }
    ],
    "correct": "C",
    "explanation": "When a non-root switch (SW2) has two equal-cost links to the same upstream switch (SW1), the tie-breaker is the **sender's (upstream SW1's) Port ID** before local Port ID! By default SW1 sends Prio 128.1 on Gi0/1 (received on SW2 Gi0/2) and 128.2 on Gi0/2 (received on SW2 Gi0/1), so SW2 picks Gi0/2. Lowering SW1 Gi0/2's port-priority to 64 makes SW2 receive 64.2 on SW2 Gi0/1, flipping the Root Port to SW2 Gi0/1.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0026",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "STP Root Guard vs BPDU Guard",
    "stem": "A distribution switch (SW-Dist) connects to an access switch (SW-Acc) over Gi1/0/10. The network team wants SW-Acc to participate normally in RSTP, but wants to prevent SW-Acc from ever hijacking the Root Bridge role if someone lowers its bridge priority. Which feature should be configured on SW-Dist Gi1/0/10?",
    "options": [
      {
        "key": "A",
        "text": "BPDU Filter ('spanning-tree bpdufilter enable')"
      },
      {
        "key": "B",
        "text": "PortFast ('spanning-tree portfast')"
      },
      {
        "key": "C",
        "text": "BPDU Guard ('spanning-tree bpduguard enable')"
      },
      {
        "key": "D",
        "text": "Root Guard ('spanning-tree guard root')"
      }
    ],
    "correct": "D",
    "explanation": "BPDU Guard err-disables a port on ANY BPDU (which would immediately break the SW-Acc uplink!). Root Guard allows normal BPDUs from SW-Acc, but puts Gi1/0/10 into root-inconsistent (blocking) state if a superior BPDU arrives, and auto-recovers once superior BPDUs stop.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0027",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "802.1Q Native VLAN Mismatch",
    "exhibit": {
      "title": "Trunk Configuration Between SW1 and SW2",
      "code": "SW1 Gi0/1:\n  switchport mode trunk\n  switchport trunk native vlan 99\n  switchport trunk allowed vlan 10,20,99\n\nSW2 Gi0/1:\n  switchport mode trunk\n  switchport trunk native vlan 10\n  switchport trunk allowed vlan 10,20,99"
    },
    "stem": "Refer to the exhibit. What happens when a host in VLAN 99 on SW1 sends a broadcast frame across the trunk to SW2?",
    "options": [
      {
        "key": "A",
        "text": "SW1 tags the frame with VLAN 99; SW2 drops it because VLAN 99 is not native on SW2"
      },
      {
        "key": "B",
        "text": "DTP immediately shuts down the trunk and places both ports into err-disabled"
      },
      {
        "key": "C",
        "text": "SW2 re-tags the frame as VLAN 1 and forwards it to the default gateway"
      },
      {
        "key": "D",
        "text": "SW1 sends the frame untagged; SW2 receives the untagged frame and floods it into VLAN 10, leaking traffic across VLANs"
      }
    ],
    "correct": "D",
    "explanation": "Native VLAN frames leave an 802.1Q trunk untagged. SW1 sends VLAN 99 untagged; SW2 maps incoming untagged frames to its own native VLAN (VLAN 10), causing cross-VLAN traffic leakage (and CDP/STP PVID_Inc warnings).",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0028",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "DTP Trunk Negotiation Matrix",
    "type": "multi",
    "chooseCount": 2,
    "stem": "Two Cisco switches are connected directly with DTP enabled. Which two port-mode combinations will FAIL to form an 802.1Q trunk link? (Choose two.)",
    "options": [
      {
        "key": "A",
        "text": "SW1: switchport mode trunk  <-->  SW2: switchport mode dynamic auto"
      },
      {
        "key": "B",
        "text": "SW1: switchport mode dynamic desirable  <-->  SW2: switchport mode dynamic auto"
      },
      {
        "key": "C",
        "text": "SW1: switchport mode trunk + switchport nonegotiate  <-->  SW2: switchport mode trunk + switchport nonegotiate"
      },
      {
        "key": "D",
        "text": "SW1: switchport mode dynamic auto  <-->  SW2: switchport mode dynamic auto"
      },
      {
        "key": "E",
        "text": "SW1: switchport mode trunk + switchport nonegotiate  <-->  SW2: switchport mode dynamic desirable"
      }
    ],
    "correct": [
      "D",
      "E"
    ],
    "explanation": "Dynamic auto + dynamic auto stays an access link because neither side initiates DTP negotiation. Trunk + nonegotiate stops sending DTP frames, so a dynamic desirable peer never receives DTP and falls back to access mode (causing a trunk/access mismatch).",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0029",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "VLAN Trunk Allowed List Trap",
    "exhibit": {
      "title": "SW1 Running Config (Before & After)",
      "code": "! Before:\ninterface GigabitEthernet0/1\n switchport mode trunk\n switchport trunk allowed vlan 10,20,30\n\n! Engineer runs:\nSW1(config-if)# switchport trunk allowed vlan 40"
    },
    "stem": "Refer to the exhibit. Immediately after the engineer executes the command, users in VLANs 10, 20, and 30 lose all connectivity across Gi0/1. What happened, and which command should have been used?",
    "options": [
      {
        "key": "A",
        "text": "The engineer needed to run 'switchport trunk encapsulation dot1q' first"
      },
      {
        "key": "B",
        "text": "The command overwrote the allowed VLAN list so only VLAN 40 is permitted; the engineer should have used 'switchport trunk allowed vlan add 40'"
      },
      {
        "key": "C",
        "text": "VLAN 40 did not exist in the VLAN database, causing the trunk to shut down"
      },
      {
        "key": "D",
        "text": "Adding a fourth VLAN exceeded the 802.1Q header limit without VTP v3"
      }
    ],
    "correct": "B",
    "explanation": "Omitting the 'add' keyword replaces the entire allowed VLAN list with only VLAN 40, immediately pruning VLANs 10, 20, and 30 from the trunk.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0030",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "WLC FlexConnect Architecture",
    "stem": "A branch office has 12 Cisco lightweight APs configured in FlexConnect mode with Local Switching and Local Authentication enabled, connected to a central HQ Catalyst 9800 WLC over a WAN link. If the WAN link to HQ goes down, what happens to wireless clients at the branch?",
    "options": [
      {
        "key": "A",
        "text": "APs automatically elect one AP as a Mobility Express master WLC and migrate central-switched SSIDs"
      },
      {
        "key": "B",
        "text": "Only guest SSIDs remain up while corporate VLANs are blocked until CAPWAP recovers"
      },
      {
        "key": "C",
        "text": "All wireless clients immediately disconnect because CAPWAP control and data tunnels to HQ are lost"
      },
      {
        "key": "D",
        "text": "Existing locally switched clients keep full local LAN/Internet access, and new clients on locally authenticated SSIDs can still authenticate while the AP operates in FlexConnect standalone mode"
      }
    ],
    "correct": "D",
    "explanation": "FlexConnect APs switch local-switching SSIDs directly onto local branch VLANs (via an 802.1Q trunk to the branch switch) and fall back to standalone mode during WAN outages, maintaining active sessions and local authentication.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0031",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "Lightweight AP CAPWAP Discovery",
    "stem": "A newly installed Cisco lightweight AP at a remote branch boots up, receives an IP address from the local DHCP server, and has full IP reachability to the HQ WLC (10.10.5.10), yet it never joins the WLC. The branch switch port is in VLAN 50 (10.50.0.0/24). Which two options could resolve the AP discovery failure? (Choose two.)",
    "type": "multi",
    "chooseCount": 2,
    "options": [
      {
        "key": "A",
        "text": "Configure 'ip helper-address 10.10.5.10' on the WLC management interface"
      },
      {
        "key": "B",
        "text": "Change the AP switch port to half-duplex so CAPWAP UDP 5246 negotiates"
      },
      {
        "key": "C",
        "text": "Configure DHCP Option 43 on the branch DHCP scope with the WLC management IP 10.10.5.10"
      },
      {
        "key": "D",
        "text": "Create a DNS A record for CISCO-CAPWAP-CONTROLLER.<local-domain> pointing to 10.10.5.10"
      },
      {
        "key": "E",
        "text": "Enable broadcast forwarding on the branch router so the AP's Layer 2 broadcast reaches HQ"
      }
    ],
    "correct": [
      "C",
      "D"
    ],
    "explanation": "Because the WLC is on a different subnet, Layer 3 broadcast discovery won't cross the router. Lightweight APs discover a remote WLC via previously primed IP, DHCP Option 43, or DNS lookup of CISCO-CAPWAP-CONTROLLER.<domain>.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0032",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "Voice & Data Access Port Config",
    "exhibit": {
      "title": "SW-Acc1 Port Configuration",
      "code": "interface GigabitEthernet1/0/8\n switchport mode access\n switchport access vlan 10\n switchport voice vlan 20\n spanning-tree portfast"
    },
    "stem": "Refer to the exhibit. A Cisco IP phone is plugged into Gi1/0/8 and a workstation is daisy-chained behind the phone. How are Ethernet frames tagged on the wire between the IP phone and Gi1/0/8?",
    "options": [
      {
        "key": "A",
        "text": "Both voice and workstation frames are sent untagged because the port is in access mode"
      },
      {
        "key": "B",
        "text": "Voice frames are 802.1Q-tagged with VLAN 20 (with CoS marking), while workstation frames are sent untagged and placed into VLAN 10"
      },
      {
        "key": "C",
        "text": "Workstation frames are tagged with VLAN 10 and voice frames are sent untagged in VLAN 20"
      },
      {
        "key": "D",
        "text": "Both voice (VLAN 20) and workstation (VLAN 10) frames are 802.1Q-tagged"
      }
    ],
    "correct": "B",
    "explanation": "A voice VLAN access port acts as a mini-trunk: CDP/LLDP-MED instructs the IP phone to tag its own voice traffic with 802.1Q VLAN 20 (plus CoS 5), while passing the attached PC's frames untagged into the access VLAN (VLAN 10).",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0033",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "Layer 3 EtherChannel Configuration",
    "exhibit": {
      "title": "Dist-SW1 Partial Config",
      "code": "interface range GigabitEthernet1/0/1 - 2\n no switchport\n channel-group 5 mode active\n!\ninterface Port-channel5\n ip address 10.255.1.1 255.255.255.252"
    },
    "stem": "Refer to the exhibit. After applying this configuration, 'show ip interface brief' shows Port-channel5 as unassigned and L3 pings fail. What is missing from the configuration?",
    "options": [
      {
        "key": "A",
        "text": "'switchport mode trunk' must be added to Port-channel5"
      },
      {
        "key": "B",
        "text": "'no switchport' must also be configured on interface Port-channel5 before applying the IP address"
      },
      {
        "key": "C",
        "text": "The IP address must be configured on Gi1/0/1 and Gi1/0/2 instead of Port-channel5"
      },
      {
        "key": "D",
        "text": "Layer 3 EtherChannels only support 'mode on' and cannot use LACP"
      }
    ],
    "correct": "B",
    "explanation": "On Cisco Catalyst switches, a Layer 3 EtherChannel requires 'no switchport' on the logical Port-channel interface itself (as well as the physical members) before an IP address can be accepted on Port-channel5.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0034",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "STP Port States & Convergence (RSTP vs PVST+)",
    "stem": "An edge port on a Rapid PVST+ switch has 'spanning-tree portfast' configured (without BPDU Guard). Someone accidentally plugs a hub looping back to another switch port into this interface, causing it to receive a BPDU. What does RSTP immediately do?",
    "options": [
      {
        "key": "A",
        "text": "The port loses its operational Edge (PortFast) status, transitions into normal RSTP participation, and triggers a Topology Change Notification"
      },
      {
        "key": "B",
        "text": "It disables RSTP globally on the VLAN"
      },
      {
        "key": "C",
        "text": "It puts the port into err-disabled state immediately"
      },
      {
        "key": "D",
        "text": "It drops the BPDU and keeps the port in Edge Forwarding state"
      }
    ],
    "correct": "A",
    "explanation": "Without BPDU Guard, receiving a BPDU on a PortFast/Edge port does NOT err-disable the port—instead, the port immediately loses its operational Edge status and reverts to standard RSTP behavior to prevent a switching loop.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0035",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "CDP & LLDP Discovery Troubleshooting",
    "exhibit": {
      "title": "SW1# show cdp neighbors detail (empty) & show lldp neighbors",
      "code": "SW1# show cdp neighbors\nDevice ID        Local Intrfce     Holdtme    Capability  Platform  Port ID\n(no entries)\n\nSW1# show lldp neighbors\nDevice ID           Local Intf     Hold-time  Capability      Port ID\nCORE-ARISTA-01      Gi0/24         120        B,R             Ethernet1/1"
    },
    "stem": "Refer to the exhibit. Which statement accurately explains why CORE-ARISTA-01 appears in 'show lldp neighbors' but not in 'show cdp neighbors', and what do capabilities 'B,R' indicate?",
    "options": [
      {
        "key": "A",
        "text": "CDP is disabled globally on SW1; 'B,R' indicates Backup Root"
      },
      {
        "key": "B",
        "text": "Gi0/24 is in err-disabled state for CDP; 'B,R' indicates Broadcast Relay"
      },
      {
        "key": "C",
        "text": "LLDP operates at Layer 3 while CDP operates at Layer 2; 'B,R' indicates BGP Router"
      },
      {
        "key": "D",
        "text": "CDP is Cisco-proprietary and not supported by the non-Cisco peer, whereas LLDP (IEEE 802.1AB) is vendor-neutral; 'B,R' indicates Bridge (Layer 2 Switch) and Router capabilities"
      }
    ],
    "correct": "D",
    "explanation": "LLDP (IEEE 802.1AB) is an open standard supported across multi-vendor switches/routers. In 'show lldp neighbors', B = Bridge (Switch) and R = Router.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0036",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "WLC Security & CAPWAP Ports",
    "stem": "A firewall sits between a remote branch AP subnet and the central Cisco WLC. The firewall permits UDP 5246 and UDP 5247 bidirectionally, and the AP successfully joins the WLC, but wireless clients on a central-switched SSID cannot pass traffic when CAPWAP data encryption is enabled. What is true about CAPWAP traffic?",
    "options": [
      {
        "key": "A",
        "text": "CAPWAP control uses UDP 5246 (DTLS-encrypted by default) and CAPWAP data uses UDP 5247 (unencrypted by default unless DTLS data encryption is explicitly enabled); verify UDP 5247 fragmentation/MTU and DTLS license/config on the WLC"
      },
      {
        "key": "B",
        "text": "CAPWAP data uses TCP 5247 while control uses UDP 5246"
      },
      {
        "key": "C",
        "text": "CAPWAP control uses UDP 5247 and data uses UDP 5246"
      },
      {
        "key": "D",
        "text": "CAPWAP requires GRE protocol 47 in addition to UDP 5246/5247"
      }
    ],
    "correct": "A",
    "explanation": "CAPWAP uses UDP 5246 for Control (always DTLS-encrypted) and UDP 5247 for Data (plaintext by default, optionally DTLS-encrypted). Enabling DTLS data encryption adds header overhead and requires proper MTU/WLC support.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0037",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "EtherChannel Load-Balancing",
    "exhibit": {
      "title": "SW1# show etherchannel load-balance",
      "code": "EtherChannel Load-Balancing Configuration:\n        src-mac\n\nEtherChannel Load-Balancing Addresses Used Per-Protocol:\nNon-IP: Source MAC address\n  IPv4: Source MAC address\n  IPv6: Source MAC address"
    },
    "stem": "Refer to the exhibit. A 4-link 1G EtherChannel connects SW1 to an upstream router (R1). Traffic from R1 to 200 users on SW1 is saturating only ONE 1G link while the other three sit idle. What is the root cause and fix?",
    "options": [
      {
        "key": "A",
        "text": "The switch needs 'ip cef' disabled so packets round-robin per frame"
      },
      {
        "key": "B",
        "text": "All frames arriving from R1 share R1's single source MAC address, so 'src-mac' hashes every packet onto the same link; change load-balancing on R1/SW1 to 'src-dst-ip' (or 'dst-mac')"
      },
      {
        "key": "C",
        "text": "Three of the links are in STP blocking state because LACP is not enabled"
      },
      {
        "key": "D",
        "text": "EtherChannel only load-balances IPv6 traffic across multiple links"
      }
    ],
    "correct": "B",
    "explanation": "With 'src-mac' load-balancing, all return frames from R1 have the exact same source MAC (R1's egress interface), hashing 100% of return traffic onto a single physical member. Switching to 'src-dst-ip' distributes flows across all 4 links.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0038",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "VLAN Database & SVI State",
    "exhibit": {
      "title": "Core-SW1# show ip interface brief | include Vlan30",
      "code": "Vlan30                 10.10.30.1      YES manual up                    down"
    },
    "stem": "Refer to the exhibit. Interface Vlan30 is 'up/down' even though 'no shutdown' was applied. Which two conditions could cause SVI Vlan30's line protocol to remain down? (Choose two.)",
    "type": "multi",
    "chooseCount": 2,
    "options": [
      {
        "key": "A",
        "text": "'ip routing' is not enabled globally on Core-SW1"
      },
      {
        "key": "B",
        "text": "OSPF is not advertising 10.10.30.0/24"
      },
      {
        "key": "C",
        "text": "Another switch on the network has an SVI for VLAN 30"
      },
      {
        "key": "D",
        "text": "VLAN 30 does not exist in the Layer 2 VLAN database (or is in 'suspend' state)"
      },
      {
        "key": "E",
        "text": "No active access port in VLAN 30 and no active trunk port carrying VLAN 30 is currently up/up and STP forwarding"
      }
    ],
    "correct": [
      "D",
      "E"
    ],
    "explanation": "For an SVI to reach up/up: (1) the VLAN must exist and be active in the VLAN database, (2) the SVI must be 'no shutdown', and (3) at least one access or trunk port carrying that VLAN must be up/up and STP forwarding (unless autostate is excluded).",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0039",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "Spanning Tree Extended System ID",
    "stem": "An engineer runs 'spanning-tree vlan 40 root primary' on SW1. Before this command, the current Root Bridge for VLAN 40 had a configured priority of 28672. What Bridge Priority value (including Extended System ID) will SW1 automatically set for VLAN 40?",
    "options": [
      {
        "key": "A",
        "text": "28672 + 40 = 28712"
      },
      {
        "key": "B",
        "text": "4096 + 40 = 4136"
      },
      {
        "key": "C",
        "text": "0 + 40 = 40"
      },
      {
        "key": "D",
        "text": "24576 + 40 = 24616"
      }
    ],
    "correct": "D",
    "explanation": "'spanning-tree vlan X root primary' sets the base priority to 24576 if the current root is > 24576, OR 4096 less than the current root if the current root is <= 24576. Here 28672 - 4096 = 24576, plus the VLAN 40 Extended System ID = 24616.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0040",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "Wireless AP Modes & WLC GUI",
    "stem": "A security engineer wants a dedicated Cisco lightweight AP to continuously scan all 2.4 GHz and 5 GHz channels for rogue APs, wIPS attacks, and RF interferers without serving any wireless clients. Which AP mode must be selected in the WLC?",
    "options": [
      {
        "key": "A",
        "text": "Local Mode"
      },
      {
        "key": "B",
        "text": "Monitor Mode"
      },
      {
        "key": "C",
        "text": "FlexConnect Mode"
      },
      {
        "key": "D",
        "text": "Sniffer Mode"
      }
    ],
    "correct": "B",
    "explanation": "Monitor Mode dedicates the AP's radios to continuous off-channel scanning for rogue APs, wIPS/IDS signatures, and location tracking without serving client traffic. (Sniffer Mode forwards raw 802.11 frames to a Wireshark/WildPackets capture server.)",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0041",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "RSTP Alternate vs Backup Port",
    "stem": "In Rapid Spanning Tree Protocol (802.1w), what is the exact operational difference between an Alternate Port and a Backup Port?",
    "options": [
      {
        "key": "A",
        "text": "A Backup Port immediately replaces a failed Root Port while an Alternate Port replaces a failed Designated Port"
      },
      {
        "key": "B",
        "text": "An Alternate Port is a backup path to the Root Bridge receiving superior BPDUs from ANOTHER switch; a Backup Port is a redundant path on a shared segment receiving superior BPDUs from ANOTHER PORT ON THE SAME SWITCH"
      },
      {
        "key": "C",
        "text": "An Alternate Port is in Forwarding state while a Backup Port is in Learning state"
      },
      {
        "key": "D",
        "text": "An Alternate Port only exists on the Root Bridge while a Backup Port only exists on access switches"
      }
    ],
    "correct": "B",
    "explanation": "Alternate Port = backup to the Root Port (hears superior BPDU from a different upstream switch). Backup Port = backup to a Designated Port on the same shared collision domain/hub (hears its own switch's superior BPDU).",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0042",
    "sectionCode": "2.0",
    "section": "2.0 Network Access",
    "subtopic": "MAC Table Flooding & Unknown Unicast",
    "stem": "SW1 receives an Ethernet frame on Fa0/2 (VLAN 10) with Source MAC 0011.2233.4455 and Destination MAC aabb.ccdd.eeff. Neither MAC is currently in SW1's MAC table. SW1 has Fa0/3 in VLAN 10, Fa0/4 in VLAN 20, and Gi0/1 as an 802.1Q trunk allowing VLANs 10 and 20. What does SW1 do?",
    "options": [
      {
        "key": "A",
        "text": "Learns aabb.ccdd.eeff on Fa0/2 and floods the frame out Fa0/3, Fa0/4, and Gi0/1"
      },
      {
        "key": "B",
        "text": "Floods the frame out Gi0/1 only because it is a trunk port"
      },
      {
        "key": "C",
        "text": "Learns 0011.2233.4455 on Fa0/2 (VLAN 10), then floods the frame out Fa0/3 (untagged) and Gi0/1 (tagged VLAN 10), but NOT out Fa0/2 or Fa0/4"
      },
      {
        "key": "D",
        "text": "Drops the frame and sends an ARP request for aabb.ccdd.eeff"
      }
    ],
    "correct": "C",
    "explanation": "Switches always learn from the SOURCE MAC on the ingress port/VLAN, then flood unknown unicast frames out all OTHER forwarding ports in the same VLAN (Fa0/3 untagged, Gi0/1 tagged VLAN 10)—never back out the ingress port or into other VLANs.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0043",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "Longest Prefix Match vs AD vs Metric",
    "exhibit": {
      "title": "R1# show ip route (excerpt)",
      "code": "D    10.40.0.0/16 [90/2170112] via 192.168.1.2, 01:12:04, GigabitEthernet0/0\nO    10.40.16.0/21 [110/20] via 192.168.2.2, 00:45:10, GigabitEthernet0/1\nS    10.40.20.0/23 [1/0] via 192.168.3.2\nR    10.40.21.0/24 [120/2] via 192.168.4.2, 00:00:14, GigabitEthernet0/2\nS*   0.0.0.0/0 [1/0] via 192.168.5.2"
    },
    "stem": "Refer to the exhibit. R1 receives a packet destined to 10.40.21.135. Which next-hop IP address will R1 forward the packet to?",
    "options": [
      {
        "key": "A",
        "text": "192.168.4.2 (RIP route 10.40.21.0/24 has the longest prefix match)"
      },
      {
        "key": "B",
        "text": "192.168.1.2 (EIGRP has a better AD than OSPF and RIP)"
      },
      {
        "key": "C",
        "text": "192.168.2.2 (OSPF has the lowest metric among dynamic protocols)"
      },
      {
        "key": "D",
        "text": "192.168.3.2 (Static route has the lowest AD of 1)"
      }
    ],
    "correct": "A",
    "explanation": "Routing table lookup ALWAYS applies Longest Prefix Match FIRST, regardless of Administrative Distance or metric! All five routes match 10.40.21.135, and 10.40.21.0/24 (/24 > /23 > /21 > /16 > /0) wins, forwarding to 192.168.4.2.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0044",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "OSPF Neighbor Adjacency (EXSTART/EXCHANGE)",
    "exhibit": {
      "title": "R1# show ip ospf neighbor",
      "code": "Neighbor ID     Pri   State           Dead Time   Address         Interface\n2.2.2.2           1   EXSTART/DR      00:00:34    10.0.12.2       GigabitEthernet0/0"
    },
    "stem": "Refer to the exhibit. R1 and R2 remain stuck indefinitely in EXSTART/EXCHANGE state and never reach FULL. Hello and Dead timers match, both are in Area 0, and pings between 10.0.12.1 and 10.0.12.2 succeed. What is the most likely cause?",
    "options": [
      {
        "key": "A",
        "text": "IP MTU mismatch between R1 Gi0/0 and R2 Gi0/0 (DBD packets fail MTU check)"
      },
      {
        "key": "B",
        "text": "Subnet mask mismatch on the 10.0.12.0 link"
      },
      {
        "key": "C",
        "text": "Area ID mismatch between R1 and R2"
      },
      {
        "key": "D",
        "text": "Passive-interface is configured on R1 Gi0/0"
      }
    ],
    "correct": "A",
    "explanation": "Hello/Dead, Area ID, subnet mask, and passive-interface mismatches prevent neighbors from passing INIT/DOWN. Getting stuck in EXSTART/EXCHANGE is the classic signature of an IP MTU mismatch (resolved by matching MTU or configuring 'ip ospf mtu-ignore').",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0045",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "OSPF Neighbor Stuck in 2WAY",
    "exhibit": {
      "title": "R3# show ip ospf neighbor",
      "code": "Neighbor ID     Pri   State           Dead Time   Address         Interface\n1.1.1.1         100   FULL/DR         00:00:36    10.1.1.1        GigabitEthernet0/0\n2.2.2.2          50   FULL/BDR        00:00:38    10.1.1.2        GigabitEthernet0/0\n4.4.4.4           0   2WAY/DROTHER    00:00:33    10.1.1.4        GigabitEthernet0/0"
    },
    "stem": "Refer to the exhibit. R3 (Router ID 3.3.3.3, Priority 0) sees neighbor 4.4.4.4 in state 2WAY/DROTHER on Ethernet segment 10.1.1.0/24. What should the engineer do?",
    "options": [
      {
        "key": "A",
        "text": "Clear the OSPF process on R3 to force a new DR election"
      },
      {
        "key": "B",
        "text": "Configure 'ip ospf mtu-ignore' on R3 and R4 to allow them to reach FULL"
      },
      {
        "key": "C",
        "text": "Do nothing—this is completely normal because two DROTHER routers on a broadcast Ethernet segment intentionally stop at 2WAY and only form FULL adjacencies with the DR and BDR"
      },
      {
        "key": "D",
        "text": "Raise R4's OSPF priority to 1 so R3 and R4 form a FULL adjacency"
      }
    ],
    "correct": "C",
    "explanation": "On multi-access broadcast networks, DROTHERs only form FULL adjacencies with the DR (1.1.1.1) and BDR (2.2.2.2). Remaining in 2WAY/DROTHER between R3 and R4 is expected and healthy.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0046",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "OSPF Reference Bandwidth & Cost",
    "exhibit": {
      "title": "OSPF Path Topology (auto-cost reference-bandwidth 10000 on all routers)",
      "code": "R1 ---[10 Gbps]--- R2 ---[1 Gbps]--- R4 (Loopback 10.4.4.4/32, cost 1)\n |                                    |\n +----[100 Mbps]-- R3 ---[10 Gbps]----+"
    },
    "stem": "Refer to the exhibit. All routers run OSPFv2 with 'auto-cost reference-bandwidth 10000' (10 Gbps). What is the total OSPF metric from R1 to R4's Loopback 10.4.4.4/32 along the preferred path?",
    "options": [
      {
        "key": "A",
        "text": "102 (via R3: 100 + 1 + 1)"
      },
      {
        "key": "B",
        "text": "11 (via R2: 1 + 10)"
      },
      {
        "key": "C",
        "text": "12 (via R2: 1 + 10 + 1)"
      },
      {
        "key": "D",
        "text": "3 (via R2: 1 + 1 + 1)"
      }
    ],
    "correct": "C",
    "explanation": "With reference-bandwidth = 10,000 Mbps: 10 Gbps cost = 10000/10000 = 1; 1 Gbps cost = 10000/1000 = 10; 100 Mbps cost = 10000/100 = 100; Loopback = 1. Path via R2 = 1 + 10 + 1 = 12 (beats path via R3 = 100 + 1 + 1 = 102).",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0047",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "IPv6 Static Route with Link-Local Next-Hop",
    "stem": "An engineer wants to configure a static IPv6 default route on R1 pointing to ISP router R2's link-local address FE80::2 reachable out R1's GigabitEthernet0/0 interface. Which command is required?",
    "options": [
      {
        "key": "A",
        "text": "ipv6 route ::/0 GigabitEthernet0/0 fe80::2"
      },
      {
        "key": "B",
        "text": "ipv6 route 0.0.0.0/0 GigabitEthernet0/0 fe80::2"
      },
      {
        "key": "C",
        "text": "ipv6 route ::/0 fe80::2 GigabitEthernet0/0"
      },
      {
        "key": "D",
        "text": "ipv6 route ::/0 fe80::2"
      }
    ],
    "correct": "A",
    "explanation": "Because link-local addresses (FE80::/10) are only unique per link, IOS REQUIRES the outgoing interface BEFORE the link-local next-hop address: 'ipv6 route ::/0 GigabitEthernet0/0 fe80::2'.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0048",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "Floating Static Route Behavior",
    "exhibit": {
      "title": "R1 Routing Config",
      "code": "router ospf 1\n network 10.1.0.0 0.0.255.255 area 0\n!\nip route 10.2.50.0 255.255.255.0 192.168.99.2 105"
    },
    "stem": "Refer to the exhibit. R1 also learns 10.2.50.0/24 via OSPFv2 (default AD 110) over its primary fiber link. Which route will R1 install in its routing table while the primary fiber link is UP?",
    "options": [
      {
        "key": "A",
        "text": "The OSPF route, because dynamic routes always beat floating static routes"
      },
      {
        "key": "B",
        "text": "The static route via 192.168.99.2, because its configured AD of 105 is LOWER (more preferred) than OSPF's AD of 110"
      },
      {
        "key": "C",
        "text": "Both routes are installed for unequal-cost load balancing"
      },
      {
        "key": "D",
        "text": "Neither route is installed until 'redistribute static' is added"
      }
    ],
    "correct": "B",
    "explanation": "A floating static backup for OSPF must have an AD HIGHER than 110 (e.g., 115 or 120). Setting AD to 105 makes the static route MORE preferred than OSPF (110), so R1 installs the static route even while OSPF is up!",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0049",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "OSPF Network Type Mismatch",
    "exhibit": {
      "title": "Interface Configs on Point-to-Point Ethernet Link",
      "code": "R1(config-if)# interface Gi0/0\nR1(config-if)# ip address 10.12.0.1 255.255.255.252\nR1(config-if)# ip ospf network point-to-point\nR1(config-if)# ip ospf 1 area 0\n\nR2(config-if)# interface Gi0/0\nR2(config-if)# ip address 10.12.0.2 255.255.255.252\nR2(config-if)# ip ospf 1 area 0"
    },
    "stem": "Refer to the exhibit. Both routers show FULL neighbor adjacency in 'show ip ospf neighbor', yet neither router installs OSPF routes learned across this link into its IP routing table. Why?",
    "options": [
      {
        "key": "A",
        "text": "R2 has no Loopback interface so it cannot compute SPF"
      },
      {
        "key": "B",
        "text": "R1 uses OSPF network type point-to-point while R2 defaults to broadcast; both share 10s/40s timers so they reach FULL, but SPF fails because R1's Type-1 LSA describes a P2P link while R2's expects a Type-2 Network LSA from a DR"
      },
      {
        "key": "C",
        "text": "A /30 mask is unsupported on broadcast Ethernet interfaces in OSPFv2"
      },
      {
        "key": "D",
        "text": "OSPF process 1 requires a 'network' statement in addition to 'ip ospf 1 area 0'"
      }
    ],
    "correct": "B",
    "explanation": "Broadcast and Point-to-Point OSPF network types both default to 10s Hello / 40s Dead, so R1 and R2 form a FULL adjacency—yet their LSAs disagree on whether a DR/Type-2 Network LSA exists, breaking SPF route installation! Both sides must match.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0050",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "OSPF DR/BDR Non-Preemption",
    "stem": "On Ethernet LAN 10.5.5.0/24, R1 (Router ID 1.1.1.1, Priority 1) is the current DR and R2 (Router ID 2.2.2.2, Priority 1) is the BDR. An engineer adds R3 (Router ID 9.9.9.9, Priority 255) to the LAN. What happens to the DR and BDR roles?",
    "options": [
      {
        "key": "A",
        "text": "R3 immediately becomes BDR and R2 drops to DROTHER"
      },
      {
        "key": "B",
        "text": "All three routers drop to INIT and re-elect R3 as DR"
      },
      {
        "key": "C",
        "text": "R3 immediately preempts R1 and becomes the DR"
      },
      {
        "key": "D",
        "text": "R1 stays DR and R2 stays BDR because OSPF DR/BDR election is non-preemptive; R3 becomes a DROTHER until R1 or R2 fails (or OSPF is cleared)"
      }
    ],
    "correct": "D",
    "explanation": "OSPF DR/BDR election is strictly non-preemptive to avoid unnecessary LSA churn. A higher-priority router joining an already-elected segment becomes a DROTHER until the current DR/BDR fails or OSPF is reset.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0051",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "OSPF Default Route Injection",
    "exhibit": {
      "title": "R-Edge Configuration",
      "code": "router ospf 1\n router-id 10.0.0.1\n default-information originate\n!\n! Note: R-Edge currently has NO 0.0.0.0/0 route in its RIB"
    },
    "stem": "Refer to the exhibit. Internal OSPF routers do not receive a default route (O*E2 0.0.0.0/0) from R-Edge. Why, and how can R-Edge advertise the default route unconditionally?",
    "options": [
      {
        "key": "A",
        "text": "OSPF requires 'redistribute connected' before advertising a default route"
      },
      {
        "key": "B",
        "text": "The router-id must be 0.0.0.0 to originate a default route"
      },
      {
        "key": "C",
        "text": "Internal routers must configure 'ip ospf accept-default' on their interfaces"
      },
      {
        "key": "D",
        "text": "'default-information originate' only advertises 0.0.0.0/0 if a default route already exists in R-Edge's routing table; add the 'always' keyword ('default-information originate always')"
      }
    ],
    "correct": "D",
    "explanation": "Without the 'always' keyword, 'default-information originate' checks R-Edge's RIB for an existing 0.0.0.0/0 route. Adding 'always' forces R-Edge to generate a Type-5 External (O*E2) default route unconditionally.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0052",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "OSPF Passive-Interface Behavior",
    "exhibit": {
      "title": "R1 OSPF Configuration",
      "code": "router ospf 10\n passive-interface default\n no passive-interface GigabitEthernet0/0\n network 10.10.10.0 0.0.0.255 area 0\n network 10.20.20.0 0.0.0.255 area 0"
    },
    "stem": "Refer to the exhibit. Gi0/0 is 10.10.10.1/24 (uplink to R2) and Gi0/1 is 10.20.20.1/24 (user LAN). What is the exact effect of this configuration on Gi0/1?",
    "options": [
      {
        "key": "A",
        "text": "10.20.20.0/24 is NOT advertised to R2 because Gi0/1 is passive"
      },
      {
        "key": "B",
        "text": "R1 suppresses OSPF Hellos on Gi0/1 (preventing rogue adjacencies on the user LAN), while STILL advertising 10.20.20.0/24 to R2 as a stub network in its Type-1 LSA"
      },
      {
        "key": "C",
        "text": "R1 listens for OSPF Hellos on Gi0/1 and forms adjacencies only if another router initiates them"
      },
      {
        "key": "D",
        "text": "Gi0/1 is shut down at Layer 3 until 'no passive-interface Gi0/1' is entered"
      }
    ],
    "correct": "B",
    "explanation": "In OSPF, 'passive-interface' stops sending and processing OSPF Hello packets on that interface (preventing neighbor adjacencies), while STILL advertising that interface's connected subnet into OSPF.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0053",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "OSPF DR/BDR Election (Area 0)",
    "exhibit": {
      "title": "Four Routers Booting Simultaneously on Ethernet LAN 10.1.1.0/24 (Area 0)",
      "code": "R1: Priority 100 | Loopback0 1.1.1.1  | Gi0/0 10.1.1.1/24\nR2: Priority 0   | Loopback0 9.9.9.9  | Gi0/0 10.1.1.2/24\nR3: Priority 100 | Loopback0 3.3.3.3  | Gi0/0 10.1.1.3/24\nR4: Priority 1   | Loopback0 4.4.4.4  | Gi0/0 10.1.1.4/24"
    },
    "stem": "Refer to the exhibit. All four routers boot simultaneously on the same single-area OSPF Area 0 broadcast segment (no manual router-id configured). Which routers are elected DR and BDR?",
    "options": [
      {
        "key": "A",
        "text": "DR: R3 | BDR: R2"
      },
      {
        "key": "B",
        "text": "DR: R2 | BDR: R4"
      },
      {
        "key": "C",
        "text": "DR: R3 | BDR: R1"
      },
      {
        "key": "D",
        "text": "DR: R1 | BDR: R3"
      }
    ],
    "correct": "C",
    "explanation": "Priority 0 (R2) is permanently ineligible to become DR or BDR regardless of its high Router ID (9.9.9.9). Among eligible routers, R1 and R3 tie at highest Priority 100, so the higher Router ID wins: R3 (3.3.3.3) becomes DR and R1 (1.1.1.1) becomes BDR.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0054",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "Router-on-a-Stick Troubleshooting",
    "exhibit": {
      "title": "R1 Subinterface Config",
      "code": "interface GigabitEthernet0/0\n no shutdown\n!\ninterface GigabitEthernet0/0.10\n encapsulation dot1Q 10\n ip address 10.10.10.1 255.255.255.0\n!\ninterface GigabitEthernet0/0.99\n encapsulation dot1Q 99\n ip address 10.10.99.1 255.255.255.0"
    },
    "stem": "Refer to the exhibit. The connected switch trunk has 'switchport trunk native vlan 99'. Hosts in VLAN 10 can ping 10.10.10.1, but hosts in VLAN 99 cannot ping 10.10.99.1. What single fix resolves VLAN 99 connectivity?",
    "options": [
      {
        "key": "A",
        "text": "Configure 'ip routing' on R1"
      },
      {
        "key": "B",
        "text": "Change Gi0/0.99 to 'encapsulation dot1Q 1'"
      },
      {
        "key": "C",
        "text": "Add the 'native' keyword on R1 Gi0/0.99: 'encapsulation dot1Q 99 native'"
      },
      {
        "key": "D",
        "text": "Add 'no shutdown' on Gi0/0.99"
      }
    ],
    "correct": "C",
    "explanation": "The switch sends VLAN 99 frames untagged because VLAN 99 is the native VLAN on the trunk. R1 Gi0/0.99 expects tagged VLAN 99 frames unless 'encapsulation dot1Q 99 native' is configured.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0055",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "OSPF Router ID Selection Order",
    "exhibit": {
      "title": "R4 Interfaces Before Enabling OSPF (no manual router-id configured)",
      "code": "GigabitEthernet0/0   203.0.113.1/30    up   up\nGigabitEthernet0/1   192.168.50.1/24   up   up\nLoopback0            10.0.0.4/32       up   up\nLoopback1            10.0.0.99/32      administratively down  down"
    },
    "stem": "Refer to the exhibit. Which IPv4 address will OSPFv2 automatically select as R4's Router ID when 'router ospf 1' is started?",
    "options": [
      {
        "key": "A",
        "text": "10.0.0.99"
      },
      {
        "key": "B",
        "text": "10.0.0.4"
      },
      {
        "key": "C",
        "text": "192.168.50.1"
      },
      {
        "key": "D",
        "text": "203.0.113.1"
      }
    ],
    "correct": "B",
    "explanation": "OSPF Router ID selection order: (1) manual 'router-id', (2) highest IP of an UP/UP Loopback interface (even if lower numerically than physical IPs!), (3) highest IP of an UP/UP physical interface. Loopback1 is administratively down, so Loopback0 (10.0.0.4) wins.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0056",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "Recursive Static Route Lookup",
    "exhibit": {
      "title": "R1# show ip route",
      "code": "C    10.1.12.0/30 is directly connected, GigabitEthernet0/0\nO    10.2.23.0/30 [110/2] via 10.1.12.2, 00:15:10, GigabitEthernet0/0\nS    172.31.100.0/24 [1/0] via 10.2.23.2"
    },
    "stem": "Refer to the exhibit. When R1 forwards a packet destined to 172.31.100.55, what happens in R1's forwarding process?",
    "options": [
      {
        "key": "A",
        "text": "R1 drops the packet because 10.2.23.2 is not directly connected to R1"
      },
      {
        "key": "B",
        "text": "R1 performs a recursive lookup: 172.31.100.0/24 -> next-hop 10.2.23.2 -> matches OSPF route 10.2.23.0/30 -> forwards out Gi0/0 to 10.1.12.2"
      },
      {
        "key": "C",
        "text": "R1 ARPs directly for 10.2.23.2 out GigabitEthernet0/0"
      },
      {
        "key": "D",
        "text": "R1 ignores the static route because OSPF has a connected egress interface"
      }
    ],
    "correct": "B",
    "explanation": "Because the static route specifies only a next-hop IP (10.2.23.2) that is not directly connected, R1 recursively looks up 10.2.23.2 in its RIB (matching OSPF 10.2.23.0/30 via 10.1.12.2 out Gi0/0) and forwards the packet to 10.1.12.2.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0057",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "OSPF Wildcard Mask Matching",
    "exhibit": {
      "title": "R1 Interface Addresses",
      "code": "Gi0/0: 10.16.4.1/24\nGi0/1: 10.16.5.1/24\nGi0/2: 10.16.6.1/24\nGi0/3: 10.16.7.1/24\nGi0/4: 10.16.8.1/24"
    },
    "stem": "Refer to the exhibit. Which single OSPFv2 'network' command activates OSPF Area 0 on Gi0/0, Gi0/1, Gi0/2, and Gi0/3 WITHOUT activating OSPF on Gi0/4?",
    "options": [
      {
        "key": "A",
        "text": "network 10.16.4.0 0.0.3.255 area 0"
      },
      {
        "key": "B",
        "text": "network 10.16.4.0 0.0.7.255 area 0"
      },
      {
        "key": "C",
        "text": "network 10.16.4.0 0.0.4.255 area 0"
      },
      {
        "key": "D",
        "text": "network 10.16.0.0 0.0.7.255 area 0"
      }
    ],
    "correct": "A",
    "explanation": "Wildcard 0.0.3.255 matches a block of 4 third-octet values starting at 4 (4, 5, 6, 7 -> binary 000001xx), activating Gi0/0–Gi0/3 while excluding 10.16.8.1 (Gi0/4). Option D would also match .0–.3 if present; A is exact.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0058",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "IPv6 Unicast Routing & OSPFv3",
    "exhibit": {
      "title": "R1 Configuration",
      "code": "interface GigabitEthernet0/0\n ipv6 address 2001:db8:12::1/64\n ipv6 ospf 1 area 0\n!\nipv6 router ospf 1\n router-id 1.1.1.1"
    },
    "stem": "Refer to the exhibit. R1 is configured for OSPFv3, but 'show ipv6 ospf neighbor' is empty and IOS displayed a warning when entering 'ipv6 router ospf 1'. What global command is missing on R1?",
    "options": [
      {
        "key": "A",
        "text": "ipv6 enable"
      },
      {
        "key": "B",
        "text": "ipv6 ospf network broadcast"
      },
      {
        "key": "C",
        "text": "ipv6 unicast-routing"
      },
      {
        "key": "D",
        "text": "ip routing"
      }
    ],
    "correct": "C",
    "explanation": "Cisco IOS disables IPv6 routing by default. Without 'ipv6 unicast-routing' in global config mode, R1 will not forward IPv6 packets, send RAs, or run OSPFv3.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0059",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "ECMP Load Balancing in OSPF",
    "exhibit": {
      "title": "R1# show ip route 10.99.0.0",
      "code": "Routing entry for 10.99.0.0/24\n  Known via \"ospf 1\", distance 110, metric 20, type intra area\n  Routing Descriptor Blocks:\n  * 10.1.1.2, from 4.4.4.4, 00:12:04 ago, via GigabitEthernet0/0\n      Route metric is 20, traffic share count is 1\n    10.1.2.2, from 4.4.4.4, 00:12:04 ago, via GigabitEthernet0/1\n      Route metric is 20, traffic share count is 1"
    },
    "stem": "Refer to the exhibit. By default on Cisco IOS, how many equal-cost paths can OSPFv2 install simultaneously in the routing table, and how does CEF distribute packets across Gi0/0 and Gi0/1?",
    "options": [
      {
        "key": "A",
        "text": "Up to 2 equal-cost paths by default; CEF alternates strictly per-packet across Gi0/0 and Gi0/1"
      },
      {
        "key": "B",
        "text": "Up to 16 equal-cost paths by default; only the path marked with '*' carries traffic while the second is standby"
      },
      {
        "key": "C",
        "text": "Up to 4 equal-cost paths; OSPF can also load-balance unequal-cost paths using the 'variance' command"
      },
      {
        "key": "D",
        "text": "Up to 4 equal-cost paths by default; CEF performs per-destination/flow hash load-balancing (preserving packet order within each TCP flow)"
      }
    ],
    "correct": "D",
    "explanation": "Cisco IOS OSPF defaults to 'maximum-paths 4' for equal-cost multi-path (ECMP) routing (OSPF does not support unequal-cost variance like EIGRP). CEF defaults to per-session/per-destination hashing to avoid out-of-order TCP segments.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0060",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "Inter-VLAN Routing on Layer 3 Switch",
    "exhibit": {
      "title": "MLS1 Configuration",
      "code": "vlan 10\n name SALES\nvlan 20\n name ENG\n!\ninterface Vlan10\n ip address 10.10.10.1 255.255.255.0\n no shutdown\ninterface Vlan20\n ip address 10.10.20.1 255.255.255.0\n no shutdown"
    },
    "stem": "Refer to the exhibit. On multilayer switch MLS1, both Vlan10 and Vlan20 SVIs are up/up. Hosts in VLAN 10 can ping 10.10.10.1, and hosts in VLAN 20 can ping 10.10.20.1, but hosts in VLAN 10 CANNOT ping hosts in VLAN 20. What single command is missing on MLS1?",
    "options": [
      {
        "key": "A",
        "text": "ip routing (in global configuration mode)"
      },
      {
        "key": "B",
        "text": "no switchport (on Vlan10 and Vlan20)"
      },
      {
        "key": "C",
        "text": "ip default-gateway 10.10.10.1"
      },
      {
        "key": "D",
        "text": "switchport trunk allowed vlan 10,20"
      }
    ],
    "correct": "A",
    "explanation": "Many Catalyst L3 switches ship with 'ip routing' disabled by default. Without 'ip routing', SVIs respond to pings on their own subnet but the switch will not route packets between VLAN 10 and VLAN 20.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0061",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "OSPF Hello/Dead Timer Mismatch",
    "exhibit": {
      "title": "R1 & R2 Interface OSPF Settings",
      "code": "R1 Gi0/0:\n  ip ospf hello-interval 5\n  ip ospf dead-interval 20\n\nR2 Gi0/0:\n  ip ospf hello-interval 5"
    },
    "stem": "Refer to the exhibit. Both interfaces are in Area 0 with matching subnets and MTU. Will R1 and R2 form an OSPF neighbor adjacency?",
    "options": [
      {
        "key": "A",
        "text": "Yes, because OSPF Dead intervals do not need to match as long as Hello intervals match"
      },
      {
        "key": "B",
        "text": "No, because R2's dead-interval stays at 40 seconds while R1's is 20 seconds"
      },
      {
        "key": "C",
        "text": "Yes, because changing 'ip ospf hello-interval 5' on R2 automatically adjusts R2's default dead-interval to 4x Hello (20 seconds)"
      },
      {
        "key": "D",
        "text": "No, because 5 seconds is below the minimum OSPF Hello interval"
      }
    ],
    "correct": "C",
    "explanation": "On Cisco IOS, changing 'ip ospf hello-interval X' automatically updates the dead-interval to 4*X (here 4*5 = 20s) unless dead-interval was manually hardcoded. Thus both R1 and R2 have 5s/20s and form FULL adjacency!",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0062",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "Static Route Exit Interface vs Next-Hop on Ethernet",
    "stem": "An engineer configures 'ip route 10.50.0.0 255.255.255.0 GigabitEthernet0/0' (specifying only the egress Ethernet interface without a next-hop IP) on R1. Why is this considered a bad practice on multi-access Ethernet segments?",
    "options": [
      {
        "key": "A",
        "text": "The static route gets an Administrative Distance of 255 and is never installed"
      },
      {
        "key": "B",
        "text": "It disables CEF globally on the router"
      },
      {
        "key": "C",
        "text": "R1 treats 10.50.0.0/24 as directly attached to Gi0/0 and sends a separate ARP request for EVERY unique destination IP in 10.50.0.0/24, relying on Proxy ARP on the next-hop router and bloating R1's ARP table"
      },
      {
        "key": "D",
        "text": "IOS rejects exit-interface-only static routes on Ethernet interfaces"
      }
    ],
    "correct": "C",
    "explanation": "Specifying only an Ethernet exit interface makes the router ARP for every remote destination IP individually; if Proxy ARP is disabled on the next-hop router (best practice), forwarding fails completely. Always include the next-hop IP on Ethernet.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0063",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "OSPF Neighbor Requirements (Area 0)",
    "type": "multi",
    "chooseCount": 2,
    "stem": "Two Cisco routers R1 and R2 are directly connected over Ethernet and configured for Single-Area OSPFv2. Which two parameter differences will NOT prevent R1 and R2 from forming a FULL OSPF neighbor adjacency? (Choose two.)",
    "options": [
      {
        "key": "A",
        "text": "R1 has Gi0/0 in Area 0 while R2 has Gi0/0 in Area 1"
      },
      {
        "key": "B",
        "text": "R1 uses 10.1.1.1/24 while R2 uses 10.1.1.2/30"
      },
      {
        "key": "C",
        "text": "R1 uses Hello/Dead 10/40 while R2 uses Hello/Dead 5/20"
      },
      {
        "key": "D",
        "text": "R1 uses 'router ospf 10' while R2 uses 'router ospf 20'"
      },
      {
        "key": "E",
        "text": "R1 has interface OSPF cost 10 while R2 has interface OSPF cost 20"
      }
    ],
    "correct": [
      "D",
      "E"
    ],
    "explanation": "OSPF Process ID is locally significant and does NOT need to match, nor do interface OSPF costs! Area ID (C), subnet mask on broadcast/Ethernet links (D), and Hello/Dead timers (E) MUST all match to form an adjacency.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0064",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "IPv6 Routing Table Lookup",
    "exhibit": {
      "title": "R1# show ipv6 route (excerpt)",
      "code": "S   ::/0 [1/0]\n     via 2001:DB8:FFFF::1\nO   2001:DB8:ACAD::/48 [110/20]\n     via FE80::2, GigabitEthernet0/0\nS   2001:DB8:ACAD:10::/60 [1/0]\n     via FE80::3, GigabitEthernet0/1\nO   2001:DB8:ACAD:10::/64 [110/30]\n     via FE80::4, GigabitEthernet0/2"
    },
    "stem": "Refer to the exhibit. R1 receives two IPv6 packets: Packet 1 destined to 2001:DB8:ACAD:10::55, and Packet 2 destined to 2001:DB8:ACAD:15::10. Out which interfaces does R1 forward Packet 1 and Packet 2 respectively?",
    "options": [
      {
        "key": "A",
        "text": "Packet 1 -> Gi0/2 ; Packet 2 -> Gi0/1"
      },
      {
        "key": "B",
        "text": "Packet 1 -> Gi0/1 ; Packet 2 -> Gi0/0"
      },
      {
        "key": "C",
        "text": "Packet 1 -> Gi0/2 ; Packet 2 -> Gi0/0"
      },
      {
        "key": "D",
        "text": "Packet 1 -> Gi0/1 ; Packet 2 -> Gi0/1"
      }
    ],
    "correct": "A",
    "explanation": "Packet 1 (2001:DB8:ACAD:10::55) matches /64 on Gi0/2 (longest prefix). For Packet 2, 2001:DB8:ACAD:10::/60 covers fourth-hextet values 0x0010 through 0x001F (16 subnets), so :15::10 matches /60 on Gi0/1 (/60 > /48).",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0065",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "OSPF Interface-Level vs Network Statement",
    "exhibit": {
      "title": "R1 Partial Config",
      "code": "interface GigabitEthernet0/0\n ip address 10.1.1.1 255.255.255.252\n ip ospf 1 area 10\n!\nrouter ospf 1\n network 10.0.0.0 0.255.255.255 area 0"
    },
    "stem": "Refer to the exhibit. Which OSPF area will GigabitEthernet0/0 join?",
    "options": [
      {
        "key": "A",
        "text": "Neither; IOS disables OSPF on Gi0/0 due to area conflict"
      },
      {
        "key": "B",
        "text": "Area 0, because router-mode 'network' statements override interface commands"
      },
      {
        "key": "C",
        "text": "Area 10, because interface-level 'ip ospf 1 area 10' takes precedence over the router-mode 'network' statement"
      },
      {
        "key": "D",
        "text": "Both Area 0 and Area 10 simultaneously"
      }
    ],
    "correct": "C",
    "explanation": "Interface-specific 'ip ospf <pid> area <area>' configuration always takes precedence over router-mode 'network' statements.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0066",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "Routing Loop & TTL Expiry",
    "stem": "R1 has a static route 'ip route 10.80.0.0 255.255.255.0 10.0.12.2' (pointing to R2), and R2 has 'ip route 0.0.0.0 0.0.0.0 10.0.12.1' (pointing back to R1). When R2's link to 10.80.0.0/24 goes down, what happens to packets sent toward 10.80.0.50?",
    "options": [
      {
        "key": "A",
        "text": "The packets loop forever because static routes do not decrement TTL"
      },
      {
        "key": "B",
        "text": "R1 automatically withdraws the static route via Split Horizon"
      },
      {
        "key": "C",
        "text": "They bounce back and forth between R1 and R2 until the IPv4 TTL decrements to 0, at which point the router drops the packet and sends ICMP Time Exceeded (Type 11)"
      },
      {
        "key": "D",
        "text": "R2 immediately detects the loop using Spanning Tree and blocks 10.0.12.2"
      }
    ],
    "correct": "C",
    "explanation": "When R2 loses its connected 10.80.0.0/24 route, R2 matches its default route back to R1, creating a Layer 3 routing loop. Each hop decrements TTL by 1 until TTL hits 0, triggering a drop and ICMP Time Exceeded.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0067",
    "sectionCode": "3.0",
    "section": "3.0 IP Connectivity",
    "subtopic": "FHRP (HSRP) Tracking & Failover",
    "exhibit": {
      "title": "R1# show standby brief",
      "code": "Interface   Grp  Pri P State   Active          Standby         Virtual IP\nGi0/1       10   110 P Active  local           10.10.10.3      10.10.10.1\n! R1 config:\n!   standby 10 priority 110\n!   standby 10 preempt\n!   standby 10 track 1 decrement 20\n! R2 config:\n!   standby 10 priority 100\n!   standby 10 preempt"
    },
    "stem": "Refer to the exhibit. Tracked WAN object 1 on R1 goes DOWN. What happens to the HSRP Active role, and what happens when WAN object 1 later comes back UP?",
    "options": [
      {
        "key": "A",
        "text": "R1's priority drops to 90, but R2 cannot take over until R1's Gi0/1 goes down"
      },
      {
        "key": "B",
        "text": "R2 becomes Active, and remains Active permanently even after R1 recovers because HSRP never preempts back"
      },
      {
        "key": "C",
        "text": "R1's priority drops to 100, causing a tie that R1 wins"
      },
      {
        "key": "D",
        "text": "R1's priority drops to 90, so R2 (100, preempt) preempts and becomes Active; when object 1 recovers, R1's priority returns to 110 and R1 preempts back to Active"
      }
    ],
    "correct": "D",
    "explanation": "110 - 20 = 90 < R2's 100. Because R2 has 'standby 10 preempt', R2 immediately takes over as Active. When object 1 recovers, R1 returns to 110 and—because R1 also has 'preempt'—reclaims Active.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0068",
    "sectionCode": "4.0",
    "section": "4.0 IP Services",
    "subtopic": "NAT / PAT Troubleshooting",
    "exhibit": {
      "title": "R-Edge NAT Configuration",
      "code": "interface GigabitEthernet0/0\n ip address 203.0.113.2 255.255.255.252\n ip nat outside\n!\ninterface GigabitEthernet0/1\n ip address 10.10.20.1 255.255.255.0\n ip nat inside\n!\nip access-list standard NAT_USERS\n permit 10.10.10.0 0.0.0.255\n!\nip nat inside source list NAT_USERS interface GigabitEthernet0/0 overload"
    },
    "stem": "Refer to the exhibit. Users on the 10.10.20.0/24 LAN can ping 10.10.20.1 and R-Edge can ping 8.8.8.8, but users on 10.10.20.0/24 cannot reach the Internet, and 'show ip nat translations' is empty. What is the root cause?",
    "options": [
      {
        "key": "A",
        "text": "Standard ACL NAT_USERS permits 10.10.10.0/24 instead of 10.10.20.0/24, so traffic from Gi0/1 never matches the NAT rule"
      },
      {
        "key": "B",
        "text": "'ip nat inside' and 'ip nat outside' are reversed on Gi0/0 and Gi0/1"
      },
      {
        "key": "C",
        "text": "PAT requires an extended ACL rather than a standard ACL"
      },
      {
        "key": "D",
        "text": "The 'overload' keyword cannot be used with an egress interface"
      }
    ],
    "correct": "A",
    "explanation": "Gi0/1 is 10.10.20.0/24, but ACL NAT_USERS only matches 10.10.10.0/24. Because packets from 10.10.20.0/24 hit the implicit deny of NAT_USERS, they leave untranslated with a private source IP and are dropped by the ISP.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0069",
    "sectionCode": "4.0",
    "section": "4.0 IP Services",
    "subtopic": "NAT Translation Table Analysis",
    "exhibit": {
      "title": "R1# show ip nat translations",
      "code": "Pro  Inside global      Inside local       Outside local      Outside global\ntcp  198.51.100.5:41022 10.1.1.50:41022    203.0.113.80:443   203.0.113.80:443\ntcp  198.51.100.5:41023 10.1.1.51:41022    203.0.113.80:443   203.0.113.80:443\n---  198.51.100.10      10.1.1.200         ---                ---"
    },
    "stem": "Refer to the exhibit. Which two statements accurately describe the NAT configuration active on R1? (Choose two.)",
    "type": "multi",
    "chooseCount": 2,
    "options": [
      {
        "key": "A",
        "text": "198.51.100.10 is R1's Inside Local interface address"
      },
      {
        "key": "B",
        "text": "10.1.1.50 and 10.1.1.51 are both using PAT (NAT Overload) sharing Inside Global IP 198.51.100.5, with R1 translating 10.1.1.51's colliding source port 41022 to 41023"
      },
      {
        "key": "C",
        "text": "10.1.1.200 has a Static 1:1 NAT mapping to public Inside Global IP 198.51.100.10"
      },
      {
        "key": "D",
        "text": "203.0.113.80 is an internal server being accessed by external Internet clients"
      },
      {
        "key": "E",
        "text": "Dynamic NAT pool exhaustion prevented 10.1.1.51 from keeping port 41022"
      }
    ],
    "correct": [
      "B",
      "C"
    ],
    "explanation": "The first two TCP rows share Inside Global 198.51.100.5 with distinct translated ports (41022 and 41023) -> PAT/Overload. The permanent '---' row mapping 10.1.1.200 <-> 198.51.100.10 with no port/outside entries is a Static 1:1 NAT entry.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0070",
    "sectionCode": "4.0",
    "section": "4.0 IP Services",
    "subtopic": "DHCP Relay (ip helper-address) Mechanics",
    "exhibit": {
      "title": "DHCP Relay Topology",
      "code": "[Client in VLAN 30: 10.30.0.0/24]\n        |\n   (Gi0/1: 10.30.0.1/24) R1 (Gi0/0: 10.99.0.1/30) ---> [DHCP Server: 10.200.0.50]"
    },
    "stem": "Refer to the exhibit. On which interface must 'ip helper-address 10.200.0.50' be configured, and how does the DHCP server know to allocate an IP from the 10.30.0.0/24 scope instead of 10.99.0.0/30?",
    "options": [
      {
        "key": "A",
        "text": "Configure 'ip helper-address 10.30.0.1' on Gi0/0; R1 forwards the packet as a Layer 2 broadcast across Gi0/0"
      },
      {
        "key": "B",
        "text": "Configure 'ip helper-address 10.200.0.50' on both Gi0/0 and Gi0/1; the DHCP server uses the packet's TTL to identify VLAN 30"
      },
      {
        "key": "C",
        "text": "Configure 'ip helper-address 10.200.0.50' on R1 Gi0/1; R1 converts the broadcast DHCPDISCOVER to unicast and populates the GIADDR field with 10.30.0.1 so the DHCP server selects the 10.30.0.0/24 pool"
      },
      {
        "key": "D",
        "text": "Configure 'ip helper-address 10.200.0.50' on R1 Gi0/0; the DHCP server inspects the client's MAC OUI to choose the pool"
      }
    ],
    "correct": "C",
    "explanation": "'ip helper-address' is ALWAYS applied on the router interface facing the DHCP clients (Gi0/1). R1 relays DHCPDISCOVER as a unicast to 10.200.0.50 with GIADDR = 10.30.0.1, telling the server which subnet scope to lease from.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0071",
    "sectionCode": "4.0",
    "section": "4.0 IP Services",
    "subtopic": "QoS Trust Boundary, DSCP & LLQ",
    "stem": "In an enterprise campus QoS policy, VoIP RTP media packets are marked DSCP EF (46) by Cisco IP phones and must experience minimal jitter and latency during link congestion without starving business-critical ERP traffic (AF31). Which queuing mechanism and trust boundary design meets Cisco best practices?",
    "options": [
      {
        "key": "A",
        "text": "Place the QoS trust boundary at the Core router and assign EF to Best-Effort FIFO with WRED tail-drop"
      },
      {
        "key": "B",
        "text": "Trust all DSCP markings from end-user PCs directly and put EF into an unlimited strict-priority queue with no bandwidth cap"
      },
      {
        "key": "C",
        "text": "Apply traffic shaping on VoIP RTP packets to buffer voice bursts during congestion"
      },
      {
        "key": "D",
        "text": "Place the QoS trust boundary at the access switch port (trusting CoS/DSCP from the IP phone via CDP/LLDP while remarking untrusted PC traffic to DSCP 0) and assign EF to a Low Latency Queueing (LLQ) strict-priority queue with a bandwidth policer"
      }
    ],
    "correct": "D",
    "explanation": "Cisco QoS best practice trusts the IP phone (not the PC behind it) at the access edge, and places VoIP EF into an LLQ strict-priority queue WITH a built-in policer so voice gets immediate forwarding while never starving AF31/other queues.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0072",
    "sectionCode": "4.0",
    "section": "4.0 IP Services",
    "subtopic": "QoS Policing vs Shaping",
    "stem": "An enterprise connects to a 100 Mbps MPLS circuit over a 1 Gbps Ethernet handoff from the service provider. The ISP strictly drops any traffic exceeding 100 Mbps. Which QoS tool should the enterprise configure outbound on its CE router toward the ISP, and why?",
    "options": [
      {
        "key": "A",
        "text": "Traffic Shaping at 100 Mbps, because shaping buffers excess bursts in memory and releases them smoothly at the CIR, avoiding ISP policer drops and TCP retransmissions"
      },
      {
        "key": "B",
        "text": "Traffic Policing at 1 Gbps, because policing buffers excess traffic until the link clears"
      },
      {
        "key": "C",
        "text": "WRED only, because WRED caps the physical Ethernet clock rate to 100 Mbps"
      },
      {
        "key": "D",
        "text": "Ingress Traffic Shaping on the LAN interface, because shaping can only be applied inbound"
      }
    ],
    "correct": "A",
    "explanation": "Shaping (outbound only) buffers excess bursts and paces packets smoothly to match the sub-rate 100 Mbps CIR so the ISP's ingress policer doesn't drop bursts. Policing drops (or re-marks) excess packets immediately without buffering.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0073",
    "sectionCode": "4.0",
    "section": "4.0 IP Services",
    "subtopic": "NTP Stratum & Associations",
    "exhibit": {
      "title": "R2# show ntp associations",
      "code": "  address         ref clock       st   when   poll reach  delay  offset   disp\n*~10.1.1.1        127.127.1.1      4     18     64   377  1.204   0.142  0.810\n+~10.1.1.2        192.0.2.10       3     22     64   377  4.512  -0.310  1.120"
    },
    "stem": "Refer to the exhibit. Which statement accurately describes R2's NTP synchronization state?",
    "options": [
      {
        "key": "A",
        "text": "10.1.1.1 is an atomic GPS Stratum 1 clock (127.127.1.1)"
      },
      {
        "key": "B",
        "text": "R2 is currently synchronized (*~) to NTP server 10.1.1.1 (Stratum 4), making R2 a Stratum 5 NTP server, while 10.1.1.2 is a reachable candidate (+)"
      },
      {
        "key": "C",
        "text": "R2 is unsynchronized because 'reach 377' indicates 377 failed polls"
      },
      {
        "key": "D",
        "text": "R2 is synchronized to 10.1.1.2 because it has a lower stratum (3)"
      }
    ],
    "correct": "B",
    "explanation": "The '*' marks the current system peer (10.1.1.1 at Stratum 4, using its own local master clock 127.127.1.1), so R2 operates at Stratum 4 + 1 = 5. 'reach 377' (octal 11111111) means the last 8 consecutive NTP polls succeeded.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0074",
    "sectionCode": "4.0",
    "section": "4.0 IP Services",
    "subtopic": "Syslog Severity Level Filtering",
    "exhibit": {
      "title": "R1 Logging Configuration",
      "code": "logging host 10.50.0.100\nlogging trap warnings\nlogging buffered debugging"
    },
    "stem": "Refer to the exhibit. Which Syslog severity levels are sent to the remote Syslog server 10.50.0.100?",
    "options": [
      {
        "key": "A",
        "text": "Levels 4 through 7 (Warnings, Notifications, Informational, Debugging)"
      },
      {
        "key": "B",
        "text": "Levels 0 through 7 because 'logging buffered debugging' overrides 'logging trap'"
      },
      {
        "key": "C",
        "text": "Levels 0 through 4 (Emergencies, Alerts, Critical, Errors, Warnings)"
      },
      {
        "key": "D",
        "text": "Only Level 4 (Warnings)"
      }
    ],
    "correct": "C",
    "explanation": "'logging trap warnings' sends all messages of severity 4 (Warnings) AND MORE SEVERE (0 = Emergencies, 1 = Alerts, 2 = Critical, 3 = Errors, 4 = Warnings) to the remote Syslog server. 'logging buffered debugging' applies only to local RAM buffer.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0075",
    "sectionCode": "4.0",
    "section": "4.0 IP Services",
    "subtopic": "SNMPv3 Security Levels & Informs",
    "stem": "A security audit mandates that SNMP monitoring must authenticate every packet using SHA and encrypt all payloads using AES-128, AND that alert notifications sent from routers to the NMS must be acknowledged by the NMS. Which SNMPv3 configuration satisfies both requirements?",
    "options": [
      {
        "key": "A",
        "text": "SNMPv3 security level 'authNoPriv' with SNMP Traps"
      },
      {
        "key": "B",
        "text": "SNMPv2c with an encrypted read-only community string and SNMP Traps"
      },
      {
        "key": "C",
        "text": "SNMPv3 security level 'noAuthNoPriv' with SNMP Informs"
      },
      {
        "key": "D",
        "text": "SNMPv3 security level 'authPriv' (using SHA + AES-128) with SNMP Informs"
      }
    ],
    "correct": "D",
    "explanation": "SNMPv3 'authPriv' provides BOTH authentication (SHA/HMAC) and encryption (AES). SNMP Informs require an NMS acknowledgment (retransmitting if unacknowledged), whereas Traps are unacknowledged fire-and-forget.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0076",
    "sectionCode": "4.0",
    "section": "4.0 IP Services",
    "subtopic": "IOS DHCP Server Excluded-Address & Conflict",
    "exhibit": {
      "title": "R1 DHCP Server Config",
      "code": "ip dhcp excluded-address 10.20.1.1 10.20.1.20\n!\nip dhcp pool LAN_20\n network 10.20.1.0 255.255.255.0\n default-router 10.20.1.1\n dns-server 10.20.1.10"
    },
    "stem": "Refer to the exhibit. A printer was statically configured with 10.20.1.25 without updating R1. Before offering 10.20.1.25 to a new DHCP client, how does Cisco IOS DHCP server detect the duplicate IP, and where is it recorded?",
    "options": [
      {
        "key": "A",
        "text": "IOS pings 10.20.1.25 (default 2 ICMP pings) before offering it; upon receiving a reply, IOS skips .25 and logs it in 'show ip dhcp conflict' until manually cleared"
      },
      {
        "key": "B",
        "text": "IOS sends a DHCPNAK to the printer forcing it to change its static IP"
      },
      {
        "key": "C",
        "text": "IOS automatically adds 'ip dhcp excluded-address 10.20.1.25' to the startup-config"
      },
      {
        "key": "D",
        "text": "IOS offers 10.20.1.25 anyway because DHCP servers never check for static IPs"
      }
    ],
    "correct": "A",
    "explanation": "Cisco IOS DHCP server pings candidate addresses (2 pings by default) before leasing them. Any responding IP is placed into the DHCP conflict table ('show ip dhcp conflict') and skipped until cleared.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0077",
    "sectionCode": "4.0",
    "section": "4.0 IP Services",
    "subtopic": "HSRPv1 vs HSRPv2 Interoperability",
    "stem": "An engineer configures R1 with 'standby version 2' and 'standby 10 ip 10.1.1.1', while R2 is configured with default HSRPv1 ('standby 10 ip 10.1.1.1'). What happens on the LAN segment?",
    "options": [
      {
        "key": "A",
        "text": "Both routers enter Init state and disable 10.1.1.1"
      },
      {
        "key": "B",
        "text": "Both R1 and R2 become Active simultaneously because HSRPv1 (224.0.0.2, virtual MAC 0000.0c07.ac0a) and HSRPv2 (224.0.0.102, virtual MAC 0000.0c9f.f00a) use different multicast groups and packet formats and cannot interoperate"
      },
      {
        "key": "C",
        "text": "R1 automatically negotiates down to HSRPv1 and forms a standby pair with R2"
      },
      {
        "key": "D",
        "text": "R2 automatically upgrades to HSRPv2 upon receiving an HSRPv2 hello"
      }
    ],
    "correct": "B",
    "explanation": "HSRPv1 (224.0.0.2, 0000.0c07.acXX) and HSRPv2 (224.0.0.102, 0000.0c9f.fXXX) are incompatible. Neither hears the other's hellos, causing split-brain dual-Active routers for 10.1.1.1.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0078",
    "sectionCode": "5.0",
    "section": "5.0 Security Fundamentals",
    "subtopic": "Extended ACL Packet-Matching Trap",
    "exhibit": {
      "title": "R1 Extended ACL Applied Inbound on Gi0/0 (10.1.10.0/24 LAN)",
      "code": "ip access-list extended BLOCK_WEB_ADMIN\n 10 deny tcp 10.1.10.0 0.0.0.255 host 172.16.50.10 eq 443\n 20 permit tcp 10.1.10.0 0.0.0.255 any eq 80\n 30 permit tcp 10.1.10.0 0.0.0.255 any eq 443\n 40 permit udp 10.1.10.0 0.0.0.255 any eq 53"
    },
    "stem": "Refer to the exhibit. After applying BLOCK_WEB_ADMIN inbound on Gi0/0, users on 10.1.10.0/24 can browse external HTTPS websites and resolve DNS, but CANNOT ping their own default gateway (10.1.10.1) or SSH to internal servers. Why?",
    "options": [
      {
        "key": "A",
        "text": "Inbound ACLs on Gi0/0 always block router-destined pings regardless of permit statements"
      },
      {
        "key": "B",
        "text": "Sequence 40 uses UDP 53 instead of TCP 53, causing DNS to drop SSH"
      },
      {
        "key": "C",
        "text": "The implicit 'deny ip any any' at the end of the ACL drops all ICMP and TCP port 22 traffic not explicitly permitted"
      },
      {
        "key": "D",
        "text": "Sequence 10 denies all TCP traffic to 172.16.50.10 including SSH and ICMP"
      }
    ],
    "correct": "C",
    "explanation": "Every Cisco ACL ends with an invisible implicit 'deny ip any any'. Because BLOCK_WEB_ADMIN only permits TCP 80, TCP 443, and UDP 53, all ICMP (ping) and TCP 22 (SSH) packets are silently dropped.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0079",
    "sectionCode": "5.0",
    "section": "5.0 Security Fundamentals",
    "subtopic": "ACL Placement & Non-Contiguous Wildcard",
    "stem": "An engineer writes the ACE 'permit ip 10.20.0.0 0.0.254.255 any'. Which IPv4 source addresses match this Access Control Entry?",
    "options": [
      {
        "key": "A",
        "text": "All hosts in 10.20.x.y where the third octet (x) is an ODD number (1, 3, 5, ..., 255)"
      },
      {
        "key": "B",
        "text": "Only 10.20.0.0/23 (10.20.0.x and 10.20.1.x)"
      },
      {
        "key": "C",
        "text": "IOS rejects non-contiguous wildcard masks like 0.0.254.255"
      },
      {
        "key": "D",
        "text": "All hosts in 10.20.x.y where the third octet (x) is an EVEN number (0, 2, 4, ..., 254)"
      }
    ],
    "correct": "D",
    "explanation": "In binary, wildcard 254 = 11111110 (the last bit is 0 = MUST MATCH). Since the network third octet is 0 (00000000), the last bit must be 0, which matches EVERY even third octet (0, 2, 4, ..., 254)!",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0080",
    "sectionCode": "5.0",
    "section": "5.0 Security Fundamentals",
    "subtopic": "DHCP Snooping & DAI Troubleshooting",
    "exhibit": {
      "title": "SW-Acc1 Security Config",
      "code": "ip dhcp snooping\nip dhcp snooping vlan 10\nip arp inspection vlan 10\n!\ninterface GigabitEthernet0/1\n description Uplink to Core Switch & DHCP Server\n switchport mode trunk\n!\ninterface range FastEthernet0/1 - 24\n switchport mode access\n switchport access vlan 10"
    },
    "stem": "Refer to the exhibit. Immediately after applying this configuration, ALL workstations on VLAN 10 fail to obtain DHCP leases AND lose all LAN/gateway connectivity. What single interface configuration was omitted?",
    "options": [
      {
        "key": "A",
        "text": "'ip dhcp snooping trust' and 'ip arp inspection trust' on uplink trunk Gi0/1"
      },
      {
        "key": "B",
        "text": "'ip dhcp snooping trust' on FastEthernet0/1 - 24"
      },
      {
        "key": "C",
        "text": "'no ip dhcp snooping information option' on FastEthernet0/1 - 24"
      },
      {
        "key": "D",
        "text": "'switchport port-security' on Gi0/1"
      }
    ],
    "correct": "A",
    "explanation": "Both DHCP Snooping and DAI default ALL ports to UNTRUSTED. Because uplink Gi0/1 was not trusted, SW-Acc1 drops legitimate DHCPOFFER/DHCPACK replies from the upstream DHCP server AND drops ARP packets arriving over the trunk!",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0081",
    "sectionCode": "5.0",
    "section": "5.0 Security Fundamentals",
    "subtopic": "Switch Port Security Violation Modes",
    "exhibit": {
      "title": "SW1# show port-security interface FastEthernet0/5",
      "code": "Port Security              : Enabled\nPort Status                : Secure-up\nViolation Mode             : Restrict\nMaximum MAC Addresses      : 2\nTotal MAC Addresses        : 2\nConfigured MAC Addresses   : 0\nSticky MAC Addresses       : 2\nSecurity Violation Count   : 14"
    },
    "stem": "Refer to the exhibit. A user plugs an unauthorized 3rd device via a mini-hub into Fa0/5. What is the exact behavior on Fa0/5 right now?",
    "options": [
      {
        "key": "A",
        "text": "The 3rd MAC overwrites the oldest sticky MAC entry"
      },
      {
        "key": "B",
        "text": "The port stays UP for the 2 learned sticky MACs, drops frames from the 3rd unauthorized MAC, sends Syslog/SNMP notifications, and increments Security Violation Count (now 14)"
      },
      {
        "key": "C",
        "text": "The port stays UP and silently drops frames from the 3rd MAC WITHOUT logging or incrementing the violation counter"
      },
      {
        "key": "D",
        "text": "The port immediately enters err-disabled state and blocks all 3 devices"
      }
    ],
    "correct": "B",
    "explanation": "'Restrict' keeps the port Secure-up, drops unauthorized frames, increments the violation counter (14), and generates Syslog/SNMP traps. ('Protect' drops silently with no counter/log; 'Shutdown' err-disables the port.)",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0082",
    "sectionCode": "5.0",
    "section": "5.0 Security Fundamentals",
    "subtopic": "TACACS+ vs RADIUS Architecture",
    "type": "multi",
    "chooseCount": 2,
    "stem": "An enterprise is choosing between TACACS+ and RADIUS for authenticating network engineers accessing Cisco routers/switches via SSH with per-command authorization (blocking 'reload' and 'debug' for junior admins). Which two statements accurately justify choosing TACACS+? (Choose two.)",
    "options": [
      {
        "key": "A",
        "text": "TACACS+ separates Authentication, Authorization, and Accounting (AAA), enabling granular per-command authorization on Cisco IOS devices"
      },
      {
        "key": "B",
        "text": "TACACS+ uses TCP port 49 and encrypts the entire packet body (username, password, commands), whereas RADIUS uses UDP 1812/1813 and encrypts only the password"
      },
      {
        "key": "C",
        "text": "TACACS+ is an IEEE open standard supported natively by 802.1X wireless supplicants"
      },
      {
        "key": "D",
        "text": "TACACS+ combines Authentication and Authorization into a single UDP exchange"
      },
      {
        "key": "E",
        "text": "RADIUS cannot perform Accounting for network access sessions"
      }
    ],
    "correct": [
      "A",
      "B"
    ],
    "explanation": "TACACS+ (TCP 49) encrypts the entire payload and decouples A-A-A, making it ideal for device administration and per-command authorization. RADIUS (UDP 1812/1813) combines AuthN+AuthZ and encrypts only the password, making it standard for 802.1X/network access.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0083",
    "sectionCode": "5.0",
    "section": "5.0 Security Fundamentals",
    "subtopic": "VTY SSH Access-Class Direction",
    "exhibit": {
      "title": "R1 Management Access Config",
      "code": "ip access-list standard MGMT_HOSTS\n permit 10.100.0.0 0.0.0.255\n!\nline vty 0 4\n access-class MGMT_HOSTS in\n transport input ssh\n login local"
    },
    "stem": "Refer to the exhibit. An admin at 10.100.0.25 successfully SSHes into R1, then tries to SSH from R1's CLI to SW1 (10.200.0.10). Will the outbound SSH session from R1 to SW1 be blocked by MGMT_HOSTS?",
    "options": [
      {
        "key": "A",
        "text": "Yes, because 10.200.0.10 is not permitted in MGMT_HOSTS"
      },
      {
        "key": "B",
        "text": "Yes, because 'transport input ssh' disables outbound SSH sessions"
      },
      {
        "key": "C",
        "text": "No, because standard ACLs cannot be applied to VTY lines"
      },
      {
        "key": "D",
        "text": "No, because 'access-class MGMT_HOSTS in' only filters INBOUND management sessions coming TO R1's VTY lines; outbound SSH from R1 is unaffected"
      }
    ],
    "correct": "D",
    "explanation": "'access-class <acl> in' restricts which source IPs can connect IN to R1's VTY lines. Outbound connections initiated from R1 would only be filtered by 'access-class <acl> out' and 'transport output'.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0084",
    "sectionCode": "5.0",
    "section": "5.0 Security Fundamentals",
    "subtopic": "WPA3-Enterprise vs WPA3-Personal (SAE)",
    "stem": "Why is WPA3-Personal (using SAE — Simultaneous Authentication of Equals) significantly more resistant to offline dictionary attacks than WPA2-Personal (PSK)?",
    "options": [
      {
        "key": "A",
        "text": "SAE uses the Dragonfly key exchange (zero-knowledge proof) with Forward Secrecy so an attacker who captures the 4-way handshake cannot crack the passphrase offline or decrypt previously captured traffic"
      },
      {
        "key": "B",
        "text": "SAE requires an external RADIUS server and X.509 client certificates for every home device"
      },
      {
        "key": "C",
        "text": "SAE switches encryption from AES to TKIP with dynamic WEP keys"
      },
      {
        "key": "D",
        "text": "SAE hides the SSID beacon so attackers cannot detect the wireless network"
      }
    ],
    "correct": "A",
    "explanation": "WPA2-PSK's 4-way handshake allows offline brute-forcing of the PSK from a captured handshake. WPA3-Personal replaces PSK with SAE (Dragonfly), forcing online active guesses per attempt and providing Perfect Forward Secrecy.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0085",
    "sectionCode": "5.0",
    "section": "5.0 Security Fundamentals",
    "subtopic": "IPsec VPN Tunnel vs Transport Mode & ESP",
    "stem": "Two enterprise branch routers build a site-to-site IPsec VPN over the public Internet to carry private 10.1.0.0/16 <-> 10.2.0.0/16 traffic. Which IPsec mode and protocol must be used to encrypt the original IPv4 header and payload while passing through ISP routers?",
    "options": [
      {
        "key": "A",
        "text": "IPsec Transport Mode with ESP, which allows private 10.x.x.x headers to route directly across the public Internet"
      },
      {
        "key": "B",
        "text": "IPsec Tunnel Mode with ESP (IP Protocol 50), which encrypts the entire original private IP packet and prepends a new public IP header"
      },
      {
        "key": "C",
        "text": "IPsec Transport Mode with AH (IP Protocol 51), which encrypts the payload without adding a new IP header"
      },
      {
        "key": "D",
        "text": "IPsec Tunnel Mode with AH (IP Protocol 51), which provides AES-256 confidentiality"
      }
    ],
    "correct": "B",
    "explanation": "Site-to-site VPNs carrying RFC 1918 private IPs across the Internet require Tunnel Mode (new outer public IP header) + ESP (Encapsulating Security Payload, IP protocol 50) for confidentiality/encryption (AH provides integrity/authentication only, NO encryption).",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0086",
    "sectionCode": "5.0",
    "section": "5.0 Security Fundamentals",
    "subtopic": "VLAN Hopping Mitigation",
    "type": "multi",
    "chooseCount": 2,
    "stem": "Which two switch hardening configurations directly prevent BOTH switch-spoofing AND double-tagging (802.1Q) VLAN hopping attacks on access ports? (Choose two.)",
    "options": [
      {
        "key": "A",
        "text": "Assign all user access ports to VLAN 1 and leave trunks on native VLAN 1"
      },
      {
        "key": "B",
        "text": "Disable CDP globally on the switch"
      },
      {
        "key": "C",
        "text": "Explicitly set all user ports to 'switchport mode access' and disable DTP with 'switchport nonegotiate'"
      },
      {
        "key": "D",
        "text": "Change the trunk native VLAN to a dedicated unused VLAN ID (not assigned to any user access port) and optionally tag native VLAN traffic ('vlan dot1q tag native')"
      },
      {
        "key": "E",
        "text": "Enable 'spanning-tree portfast' on all trunk links"
      }
    ],
    "correct": [
      "C",
      "D"
    ],
    "explanation": "Hardcoding 'switchport mode access' + 'switchport nonegotiate' stops switch-spoofing (DTP negotiation). Moving the trunk native VLAN away from any user VLAN (and tagging native VLAN) stops double-tagging because the first switch will never strip an untagged native outer tag from a user port.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0087",
    "sectionCode": "5.0",
    "section": "5.0 Security Fundamentals",
    "subtopic": "SSHv2 Hardening Prerequisites",
    "exhibit": {
      "title": "R1 Config Attempt",
      "code": "R1(config)# hostname R1-PROD\nR1(config)# username netadmin algorithm-type scrypt secret Cisc0#Strong99\nR1(config)# crypto key generate rsa modulus 2048"
    },
    "stem": "Refer to the exhibit. IOS immediately responds '% Please define a domain-name first.' and refuses to generate the RSA keypair. What two commands are needed to generate the key and enforce SSHv2 only?",
    "options": [
      {
        "key": "A",
        "text": "'ip name-server 8.8.8.8', then 'ip ssh version 2'"
      },
      {
        "key": "B",
        "text": "'ip host R1-PROD 10.0.0.1', then 'transport input ssh'"
      },
      {
        "key": "C",
        "text": "'aaa new-model', then 'ip ssh version 1'"
      },
      {
        "key": "D",
        "text": "'ip domain-name corp.local' (before 'crypto key generate rsa modulus 2048'), then 'ip ssh version 2'"
      }
    ],
    "correct": "D",
    "explanation": "Cisco IOS requires both a non-default hostname AND 'ip domain-name <domain>' to name the RSA keypair before 'crypto key generate rsa modulus 2048' succeeds. 'ip ssh version 2' then disables legacy SSHv1.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0088",
    "sectionCode": "5.0",
    "section": "5.0 Security Fundamentals",
    "subtopic": "802.1X Authentication Roles",
    "stem": "In an IEEE 802.1X wired Port-Based Network Access Control deployment, a laptop plugs into a Catalyst switch connected to Cisco ISE. Before authentication succeeds, which traffic is permitted on the switch port, and what are the three 802.1X roles?",
    "options": [
      {
        "key": "A",
        "text": "Only EAPOL (802.1X), CDP, and STP frames are allowed; Laptop = Supplicant, Catalyst Switch = Authenticator, Cisco ISE = Authentication Server (RADIUS)"
      },
      {
        "key": "B",
        "text": "Only HTTP and DNS traffic is allowed; Laptop = Authenticator, Switch = Supplicant, ISE = RADIUS Proxy"
      },
      {
        "key": "C",
        "text": "All Layer 2 traffic is allowed while Layer 3 is blocked; Switch = Authentication Server, ISE = Supplicant"
      },
      {
        "key": "D",
        "text": "No frames of any kind—including EAPOL—can enter the port until ISE pushes a CoA"
      }
    ],
    "correct": "A",
    "explanation": "On an unauthorized 802.1X port, the Authenticator (switch) blocks normal user traffic and allows only EAPOL (plus L2 control like CDP/STP) between the Supplicant (endpoint) and the Authenticator, which relays credentials via RADIUS to the Authentication Server (ISE).",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0089",
    "sectionCode": "5.0",
    "section": "5.0 Security Fundamentals",
    "subtopic": "Dynamic ARP Inspection (DAI) & Static Hosts",
    "stem": "An engineer enables Dynamic ARP Inspection (DAI) on VLAN 50 along with DHCP Snooping. A critical database server on Fa0/12 in VLAN 50 has a STATIC IP address (never uses DHCP), and immediately loses connectivity after DAI is enabled. What is the cleanest, most secure fix?",
    "options": [
      {
        "key": "A",
        "text": "Clear the switch MAC address table"
      },
      {
        "key": "B",
        "text": "Create an ARP Access List ('arp access-list') permitting the server's static IP-to-MAC mapping and apply it with 'ip arp inspection filter <acl-name> vlan 50'"
      },
      {
        "key": "C",
        "text": "Disable DAI on VLAN 50 entirely"
      },
      {
        "key": "D",
        "text": "Configure 'ip dhcp snooping trust' on Fa0/12"
      }
    ],
    "correct": "B",
    "explanation": "Because a statically addressed server has no entry in the DHCP Snooping binding table, DAI drops its ARPs. Creating an ARP ACL binding that exact IP+MAC and applying 'ip arp inspection filter <name> vlan 50' permits the static server without weakening DAI by trusting an end-host port.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0090",
    "sectionCode": "5.0",
    "section": "5.0 Security Fundamentals",
    "subtopic": "Extended ACL Sequence Editing",
    "exhibit": {
      "title": "R1# show access-lists CORP_IN",
      "code": "Extended IP access list CORP_IN\n    10 permit tcp 10.1.0.0 0.0.255.255 host 10.9.9.10 eq 443\n    20 deny ip 10.1.0.0 0.0.255.255 10.9.9.0 0.0.0.255\n    30 permit ip any any"
    },
    "stem": "Refer to the exhibit. An engineer needs to allow host 10.1.5.50 to SSH (TCP 22) to 10.9.9.10 WITHOUT removing the ACL from the interface. Which sequence command accomplishes this?",
    "options": [
      {
        "key": "A",
        "text": "Under 'ip access-list extended CORP_IN', enter: 'permit tcp host 10.1.5.50 host 10.9.9.10 eq 22' (no sequence number)"
      },
      {
        "key": "B",
        "text": "Enter 'no ip access-list extended CORP_IN' and rebuild from scratch"
      },
      {
        "key": "C",
        "text": "Under 'ip access-list extended CORP_IN', enter: '15 permit tcp host 10.1.5.50 host 10.9.9.10 eq 22'"
      },
      {
        "key": "D",
        "text": "Under 'ip access-list extended CORP_IN', enter: '40 permit tcp host 10.1.5.50 host 10.9.9.10 eq 22'"
      }
    ],
    "correct": "C",
    "explanation": "Because sequence 20 already denies 10.1.0.0/16 to 10.9.9.0/24, appending at the end (no sequence number -> 40) would never be reached! Inserting at sequence 15 places the permit BEFORE sequence 20 with zero downtime.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0091",
    "sectionCode": "6.0",
    "section": "6.0 Automation and Programmability",
    "subtopic": "RESTCONF Request & Headers",
    "exhibit": {
      "title": "RESTCONF API Call to Cisco IOS-XE Device",
      "code": "PATCH https://10.10.1.1/restconf/data/ietf-interfaces:interfaces/interface=GigabitEthernet2\nAuthorization: Basic YWRtaW46Q2lzY28xMjM=\nContent-Type: application/yang-data+json\nAccept: application/yang-data+json\n\n{\n  \"ietf-interfaces:interface\": {\n    \"name\": \"GigabitEthernet2\",\n    \"description\": \"Uplink-to-Core\",\n    \"enabled\": true\n  }\n}"
    },
    "stem": "Refer to the exhibit. What is the difference between using HTTP PATCH versus HTTP PUT in this RESTCONF request against GigabitEthernet2?",
    "options": [
      {
        "key": "A",
        "text": "PUT updates only modified fields while PATCH creates a brand-new physical interface"
      },
      {
        "key": "B",
        "text": "PATCH is read-only like GET, whereas PUT commits changes to startup-config"
      },
      {
        "key": "C",
        "text": "RESTCONF does not support JSON and requires Content-Type: text/xml for PATCH"
      },
      {
        "key": "D",
        "text": "PATCH updates only the specified fields (description and enabled) while preserving existing config like IP addresses; PUT replaces the entire interface resource (potentially wiping omitted fields)"
      }
    ],
    "correct": "D",
    "explanation": "In REST / RESTCONF (RFC 8040), PATCH performs a partial merge/update of only the fields supplied in the body, whereas PUT replaces the entire target resource representation.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0092",
    "sectionCode": "6.0",
    "section": "6.0 Automation and Programmability",
    "subtopic": "JSON Syntax Validation",
    "exhibit": {
      "title": "JSON Payload Snippet",
      "code": "{\n  \"hostname\": \"R1-EDGE\",\n  \"ospf_process\": 1,\n  \"interfaces\": [\n    {\n      \"name\": \"Gi0/0\",\n      \"ip\": \"10.1.1.1/30\",\n      \"enabled\": true,\n    }\n  ]\n}"
    },
    "stem": "Refer to the exhibit. A Python automation script fails with 'json.decoder.JSONDecodeError' when parsing this payload. Which exact syntax error breaks strict RFC 8259 JSON?",
    "options": [
      {
        "key": "A",
        "text": "The trailing comma after '\"enabled\": true,' inside the interface object"
      },
      {
        "key": "B",
        "text": "Unquoted integer '1' for ospf_process"
      },
      {
        "key": "C",
        "text": "Lowercase boolean 'true' instead of 'True'"
      },
      {
        "key": "D",
        "text": "Using an array '[' for the interfaces value"
      }
    ],
    "correct": "A",
    "explanation": "Strict JSON (RFC 8259) forbids trailing commas after the last key-value pair in an object or array. Numbers (1), lowercase booleans (true/false), and arrays ([]) are all valid JSON.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0093",
    "sectionCode": "6.0",
    "section": "6.0 Automation and Programmability",
    "subtopic": "RESTCONF vs NETCONF Comparison",
    "type": "multi",
    "chooseCount": 2,
    "stem": "Which two statements accurately compare NETCONF and RESTCONF for managing Cisco IOS-XE devices? (Choose two.)",
    "options": [
      {
        "key": "A",
        "text": "RESTCONF uses UDP port 830 and does not use YANG data models"
      },
      {
        "key": "B",
        "text": "NETCONF uses HTTP POST requests with JSON bodies to push configs"
      },
      {
        "key": "C",
        "text": "Neither NETCONF nor RESTCONF supports Cisco IOS-XE devices"
      },
      {
        "key": "D",
        "text": "NETCONF runs over SSH (default TCP port 830) and encodes YANG-modeled data exclusively in XML, supporting candidate datastores and rollback-on-error"
      },
      {
        "key": "E",
        "text": "RESTCONF runs over HTTPS (default TCP port 443), maps CRUD operations to HTTP verbs (GET/POST/PUT/PATCH/DELETE), and supports both JSON and XML encoding"
      }
    ],
    "correct": [
      "D",
      "E"
    ],
    "explanation": "NETCONF = SSH TCP 830, XML only, full datastore transactions (candidate/running/startup). RESTCONF = HTTPS TCP 443, JSON or XML, RESTful HTTP verbs mapped to YANG models.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0094",
    "sectionCode": "6.0",
    "section": "6.0 Automation and Programmability",
    "subtopic": "Ansible vs Terraform (CCNA v1.1)",
    "stem": "Under the CCNA 200-301 v1.1 automation blueprint, how do Terraform and Ansible primarily differ in enterprise infrastructure automation?",
    "options": [
      {
        "key": "A",
        "text": "Ansible tracks infrastructure in a state file using HCL, whereas Terraform pushes CLI lines using YAML playbooks"
      },
      {
        "key": "B",
        "text": "Terraform only works with SNMPv2c while Ansible only works with OpenFlow"
      },
      {
        "key": "C",
        "text": "Terraform is a declarative Infrastructure-as-Code (IaC) tool (using HCL and a state file) focused on provisioning/lifecycle-managing cloud and network infrastructure, whereas Ansible is an agentless configuration management tool (using YAML playbooks over SSH/APIs) focused on configuring devices and apps"
      },
      {
        "key": "D",
        "text": "Terraform requires installing a Ruby agent on every Cisco Catalyst switch, whereas Ansible requires a central Puppet Master on TCP 8140"
      }
    ],
    "correct": "C",
    "explanation": "CCNA 200-301 v1.1 specifically contrasts Terraform (declarative IaC using HCL + state tracking for provisioning cloud/network resources) with Ansible (agentless YAML playbooks over SSH/NETCONF/RESTCONF for configuration management).",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0095",
    "sectionCode": "6.0",
    "section": "6.0 Automation and Programmability",
    "subtopic": "Cisco Catalyst Center (DNA Center) & SD-Access",
    "stem": "In a Cisco SD-Access campus fabric managed by Cisco Catalyst Center (formerly DNA Center), which three protocols/technologies serve as the Fabric Control Plane, Data Plane, and Policy Plane respectively?",
    "options": [
      {
        "key": "A",
        "text": "Control Plane: STP | Data Plane: GRE | Policy Plane: Standard ACLs"
      },
      {
        "key": "B",
        "text": "Control Plane: BGP | Data Plane: MPLS | Policy Plane: SNMPv3"
      },
      {
        "key": "C",
        "text": "Control Plane: VXLAN | Data Plane: LISP | Policy Plane: CDP"
      },
      {
        "key": "D",
        "text": "Control Plane: LISP | Data Plane: VXLAN | Policy Plane: Cisco TrustSec (SGTs)"
      }
    ],
    "correct": "D",
    "explanation": "Cisco SD-Access uses LISP as the Control Plane (endpoint-to-switch mapping), VXLAN as the Data Plane (overlay encapsulation carrying SGTs), and Cisco TrustSec Scalable Group Tags (SGTs) as the Policy Plane.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0096",
    "sectionCode": "6.0",
    "section": "6.0 Automation and Programmability",
    "subtopic": "YAML Playbook Reading",
    "exhibit": {
      "title": "Cisco IOS Ansible Playbook",
      "code": "---\n- name: Configure NTP on Campus Switches\n  hosts: campus_switches\n  gather_facts: false\n  tasks:\n    - name: Apply NTP servers\n      cisco.ios.ios_config:\n        lines:\n          - ntp server 10.1.1.1 prefer\n          - ntp server 10.1.1.2\n        save_when: modified"
    },
    "stem": "Refer to the exhibit. Why does this playbook set 'gather_facts: false' and 'save_when: modified'?",
    "options": [
      {
        "key": "A",
        "text": "'gather_facts: false' skips Linux/Python fact discovery (which fails on Cisco IOS), and 'save_when: modified' copies running-config to startup-config ONLY if a configuration change was actually applied"
      },
      {
        "key": "B",
        "text": "'gather_facts: false' disables SSH encryption, and 'save_when: modified' reloads the switch after applying NTP"
      },
      {
        "key": "C",
        "text": "'gather_facts: false' prevents Ansible from reading the inventory file, and 'save_when: modified' backs up the config to TFTP"
      },
      {
        "key": "D",
        "text": "Both options are mandatory syntax headers required by every YAML file"
      }
    ],
    "correct": "A",
    "explanation": "Cisco IOS does not run a standard Python/Linux setup module, so 'gather_facts: false' avoids slow/failing default fact gathering. 'save_when: modified' preserves idempotency by writing memory only when the running-config actually changed.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0097",
    "sectionCode": "6.0",
    "section": "6.0 Automation and Programmability",
    "subtopic": "REST API Authentication & Pagination",
    "exhibit": {
      "title": "Cisco Catalyst Center Token Workflow",
      "code": "Step 1: POST https://dnac.corp.local/dna/system/api/v1/auth/token\n        Authorization: Basic <base64(user:pass)>\n        Response: 200 OK -> { \"Token\": \"eyJhbGciOiJSUzI1NiIs...\" }\n\nStep 2: GET https://dnac.corp.local/dna/intent/api/v1/network-device\n        X-Auth-Token: eyJhbGciOiJSUzI1NiIs..."
    },
    "stem": "Refer to the exhibit. After 60 minutes, Step 2 suddenly returns HTTP 401 Unauthorized even though the script was unchanged. What is the root cause?",
    "options": [
      {
        "key": "A",
        "text": "HTTP 401 means the requested network device ID was not found"
      },
      {
        "key": "B",
        "text": "The Catalyst Center JWT authentication token expired (default 1-hour lifetime); the script must re-request a fresh token via Step 1"
      },
      {
        "key": "C",
        "text": "HTTP GET is not allowed on /network-device; it must use POST"
      },
      {
        "key": "D",
        "text": "Catalyst Center switched from HTTPS to SSH port 830"
      }
    ],
    "correct": "B",
    "explanation": "Cisco Catalyst Center Intent API tokens expire after 1 hour. Receiving HTTP 401 Unauthorized after 60 minutes means the script must authenticate again at /dna/system/api/v1/auth/token to obtain a fresh X-Auth-Token.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0098",
    "sectionCode": "6.0",
    "section": "6.0 Automation and Programmability",
    "subtopic": "AI & Machine Learning in Network Operations (v1.1)",
    "stem": "Under the CCNA 200-301 v1.1 blueprint, how do Predictive AI and Generative AI differ in enterprise network operations (such as Cisco Catalyst Center AI Analytics)?",
    "options": [
      {
        "key": "A",
        "text": "Generative AI replaces OSPF and BGP routing tables in real time, whereas Predictive AI only sends Syslog traps"
      },
      {
        "key": "B",
        "text": "Predictive AI and Generative AI are identical synonyms for SNMP polling"
      },
      {
        "key": "C",
        "text": "Predictive AI analyzes historical telemetry/baselines to forecast anomalies, capacity issues, or root causes; Generative AI creates new human-readable outputs such as config templates, troubleshooting summaries, or natural-language policy recommendations"
      },
      {
        "key": "D",
        "text": "Predictive AI requires no training data while Generative AI only runs on Layer 2 access switches"
      }
    ],
    "correct": "C",
    "explanation": "CCNA 200-301 v1.1 distinguishes Predictive AI (statistical/ML forecasting, baselining, anomaly detection) from Generative AI (LLM-based synthesis of configs, queries, remediation guides, and summaries).",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0099",
    "sectionCode": "6.0",
    "section": "6.0 Automation and Programmability",
    "subtopic": "SDN Southbound vs Northbound APIs",
    "stem": "A network team writes a Python application that queries Cisco Catalyst Center over REST/HTTPS to retrieve switch health scores and push a new QoS policy across 80 branch routers. Catalyst Center then communicates with the routers over NETCONF and SSH. Which API directions are used at each layer?",
    "options": [
      {
        "key": "A",
        "text": "Python app <-> Catalyst Center uses the Southbound API; Catalyst Center <-> branch routers uses the Northbound API"
      },
      {
        "key": "B",
        "text": "Both layers use Southbound APIs because REST and NETCONF are both management protocols"
      },
      {
        "key": "C",
        "text": "Both layers use East-West APIs because Catalyst Center is a Spine-Leaf fabric"
      },
      {
        "key": "D",
        "text": "Python app <-> Catalyst Center uses the Northbound API (REST/HTTPS); Catalyst Center <-> branch routers uses Southbound APIs (NETCONF/SSH)"
      }
    ],
    "correct": "D",
    "explanation": "Northbound APIs (REST/JSON) connect external apps/orchestrators UP to the SDN controller. Southbound APIs (NETCONF, RESTCONF, OpenFlow, OpFlex, SSH) connect the controller DOWN to network devices.",
    "hardExam": true,
    "difficulty": "hard"
  },
  {
    "id": "HARD-0100",
    "sectionCode": "6.0",
    "section": "6.0 Automation and Programmability",
    "subtopic": "Model-Driven Telemetry vs SNMP Polling",
    "stem": "Why does Model-Driven Streaming Telemetry (MDT) scale far better than legacy SNMP polling on large enterprise routers?",
    "options": [
      {
        "key": "A",
        "text": "MDT uses a push-based pub/sub model over gRPC/TCP where the device streams structured YANG data periodically or on-change (sub-second granularity) without repeated CPU-heavy SNMP GET walks"
      },
      {
        "key": "B",
        "text": "MDT polls every OID over UDP port 161 every 100 milliseconds using community strings"
      },
      {
        "key": "C",
        "text": "MDT eliminates the need for IP reachability between the router and collector"
      },
      {
        "key": "D",
        "text": "MDT replaces the router's FIB with a JSON database"
      }
    ],
    "correct": "A",
    "explanation": "Legacy SNMP is pull-based (repeated MIB walks create high router CPU and coarse 1–5 min intervals). MDT is push-based using YANG models over gRPC/gNMI, streaming real-time periodic or on-change data efficiently.",
    "hardExam": true,
    "difficulty": "hard"
  }
];

  window.CCNA_QUESTION_POOL.push(...HARD_CCNA_QUESTIONS);
})();
