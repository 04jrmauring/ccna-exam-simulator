// CCNA v7 — ITN (Introduction to Networks) Original 50-Question Practice Pack (ITN-01 to ITN-50)
// Appended cleanly to window.CCNA_QUESTION_POOL with ccnaV7Course: "ITN"

(function () {
  window.CCNA_QUESTION_POOL = window.CCNA_QUESTION_POOL || [];

  const ITN_QUESTIONS = [
    {
      id: "ITN-01",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — OSI & Encapsulation",
      ccnaV7Course: "ITN",
      stem: "During data encapsulation down the OSI model on a sending host, which Protocol Data Unit (PDU) order is correct from Layer 4 down to Layer 1?",
      options: [
        { key: "A", text: "Segment → Packet → Frame → Bits" },
        { key: "B", text: "Packet → Segment → Frame → Bits" },
        { key: "C", text: "Frame → Packet → Segment → Bits" },
        { key: "D", text: "Segment → Frame → Packet → Bits" }
      ],
      correct: "A",
      explanation: "Encapsulation wraps application Data into Layer 4 Segments (or Datagrams), Layer 3 Packets, Layer 2 Frames, and finally Layer 1 Bits on the physical medium."
    },
    {
      id: "ITN-02",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — TCP/IP Model",
      ccnaV7Course: "ITN",
      stem: "Which three OSI layers map directly into the single Application layer of the TCP/IP model?",
      options: [
        { key: "A", text: "Application, Presentation, and Session" },
        { key: "B", text: "Application, Transport, and Network" },
        { key: "C", text: "Session, Transport, and Data Link" },
        { key: "D", text: "Presentation, Network, and Physical" }
      ],
      correct: "A",
      explanation: "The TCP/IP Application layer combines OSI Layers 7 (Application), 6 (Presentation), and 5 (Session). OSI Layers 1 and 2 map to TCP/IP Network Access."
    },
    {
      id: "ITN-03",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — IOS Configuration Memory",
      ccnaV7Course: "ITN",
      stem: "Where is the Cisco IOS running-config stored while a router is powered on, and where is the startup-config saved so it survives a reboot?",
      options: [
        { key: "A", text: "Running-config in volatile RAM; startup-config in non-volatile NVRAM." },
        { key: "B", text: "Running-config in Flash; startup-config in ROM." },
        { key: "C", text: "Running-config in NVRAM; startup-config in RAM." },
        { key: "D", text: "Both running-config and startup-config are stored in ROM." }
      ],
      correct: "A",
      explanation: "Active running-config lives in RAM (lost on power cycle). Running 'copy running-config startup-config' (or 'wr') writes it to NVRAM, while IOS images reside in Flash."
    },
    {
      id: "ITN-04",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — Cisco IOS Command Modes",
      ccnaV7Course: "ITN",
      stem: "An administrator sees the prompt 'SW1(config-line)#' on a Catalyst switch. Which command immediately returns the prompt directly to Privileged EXEC mode ('SW1#')?",
      options: [
        { key: "A", text: "end (or Ctrl+Z)" },
        { key: "B", text: "exit" },
        { key: "C", text: "disable" },
        { key: "D", text: "logout" }
      ],
      correct: "A",
      explanation: "'exit' moves up only one level (to Global Config 'SW1(config)#'), whereas 'end' or Ctrl+Z jumps straight back to Privileged EXEC ('SW1#')."
    },
    {
      id: "ITN-05",
      sectionCode: "5.0",
      section: "5.0 Security Fundamentals",
      subtopic: "CCNA v7 ITN — Password Encryption",
      ccnaV7Course: "ITN",
      stem: "Which Cisco IOS global configuration command obscures clear-text console, VTY, and enable passwords in the output of 'show running-config'?",
      options: [
        { key: "A", text: "service password-encryption" },
        { key: "B", text: "enable password encrypt" },
        { key: "C", text: "security passwords min-length 8" },
        { key: "D", text: "ip ssh version 2" }
      ],
      correct: "A",
      explanation: "'service password-encryption' applies Type 7 obfuscation to all current and future clear-text passwords in running-config. Use 'enable secret' for strong cryptographic hashing."
    },
    {
      id: "ITN-06",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — Copper Cabling & Crosstalk",
      ccnaV7Course: "ITN",
      stem: "Why are wire pairs twisted together inside Unshielded Twisted-Pair (UTP) Ethernet cables?",
      options: [
        { key: "A", text: "To cancel out electromagnetic interference (EMI) and reduce crosstalk between adjacent wire pairs." },
        { key: "B", text: "To extend the maximum copper Ethernet distance beyond 500 meters." },
        { key: "C", text: "To allow light pulses to reflect down the copper core." },
        { key: "D", text: "To prevent ARP broadcast storms on switches." }
      ],
      correct: "A",
      explanation: "Twisting pairs of copper wires creates opposing magnetic fields that cancel external EMI/RFI and minimize crosstalk between pairs (max UTP length remains 100m)."
    },
    {
      id: "ITN-07",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — Straight-Through vs Crossover",
      ccnaV7Course: "ITN",
      stem: "Without Auto-MDIX enabled, which pair of devices requires an Ethernet crossover cable (T568A on one end, T568B on the other)?",
      options: [
        { key: "A", text: "Switch to Switch (or Router to PC)" },
        { key: "B", text: "PC to Switch" },
        { key: "C", text: "Router to Switch" },
        { key: "D", text: "Wireless AP to Switch" }
      ],
      correct: "A",
      explanation: "Like devices that transmit on the same pins (Switch-to-Switch, Router-to-Router, PC-to-PC, Router-to-PC) require a crossover cable unless Auto-MDIX automatically swaps Tx/Rx."
    },
    {
      id: "ITN-08",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — Fiber-Optic Media",
      ccnaV7Course: "ITN",
      stem: "A university needs to connect two campus buildings 4 kilometers apart over fiber optics. Which fiber type and light source should be chosen?",
      options: [
        { key: "A", text: "Single-Mode Fiber (SMF) with a laser light source (e.g., 1000BASE-LX / 10GBASE-LR)." },
        { key: "B", text: "Multimode Fiber (MMF) with an LED light source." },
        { key: "C", text: "Category 6A Shielded Twisted-Pair (STP) copper." },
        { key: "D", text: "Coaxial RG-6 baseband cabling." }
      ],
      correct: "A",
      explanation: "Single-Mode Fiber (9 µm core, laser transceiver) supports multi-kilometer distances (up to 10–40+ km) with minimal dispersion, whereas Multimode Fiber is typically limited to ~300–550 meters."
    },
    {
      id: "ITN-09",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — Binary & Decimal Conversion",
      ccnaV7Course: "ITN",
      stem: "What is the dotted-decimal IPv4 address represented by the binary string 11000000.10101000.00001010.00110101?",
      options: [
        { key: "A", text: "192.168.10.53" },
        { key: "B", text: "192.168.12.53" },
        { key: "C", text: "192.168.10.45" },
        { key: "D", text: "172.168.10.53" }
      ],
      correct: "A",
      explanation: "11000000 = 128+64 = 192; 10101000 = 128+32+8 = 168; 00001010 = 8+2 = 10; 00110101 = 32+16+4+1 = 53 → 192.168.10.53."
    },
    {
      id: "ITN-10",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — Hexadecimal Conversion",
      ccnaV7Course: "ITN",
      stem: "What is the decimal equivalent of the hexadecimal byte 0xCA?",
      options: [
        { key: "A", text: "202" },
        { key: "B", text: "194" },
        { key: "C", text: "218" },
        { key: "D", text: "186" }
      ],
      correct: "A",
      explanation: "In hexadecimal, C = 12 and A = 10. Therefore 0xCA = (12 × 16) + 10 = 192 + 10 = 202."
    },
    {
      id: "ITN-11",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — Data Link Sublayers",
      ccnaV7Course: "ITN",
      stem: "Which two sublayers divide the IEEE 802 Data Link layer (Layer 2)? (Choose two.)",
      type: "multi",
      chooseCount: 2,
      options: [
        { key: "A", text: "Logical Link Control (LLC — 802.2), which communicates with upper Layer 3 protocols." },
        { key: "B", text: "Media Access Control (MAC — 802.3/802.11), which handles physical addressing and media access." },
        { key: "C", text: "Network Access Control (NAC)." },
        { key: "D", text: "Transmission Control Protocol (TCP)." },
        { key: "E", text: "Internet Control Message Protocol (ICMP)." }
      ],
      correct: ["A", "B"],
      explanation: "Layer 2 consists of the upper LLC sublayer (identifies Layer 3 protocol like IPv4/IPv6) and the lower MAC sublayer (framing, MAC addressing, error detection via FCS)."
    },
    {
      id: "ITN-12",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "CCNA v7 ITN — Ethernet Frame Size & FCS",
      ccnaV7Course: "ITN",
      stem: "What is the valid size range of a standard untagged IEEE 802.3 Ethernet frame (excluding Preamble/SFD), and what happens if a switch receives a 48-byte frame?",
      options: [
        { key: "A", text: "64 to 1518 bytes; the 48-byte frame is discarded as a runt (collision fragment)." },
        { key: "B", text: "32 to 1500 bytes; the 48-byte frame is forwarded normally." },
        { key: "C", text: "64 to 1500 bytes; the 48-byte frame is discarded as a giant." },
        { key: "D", text: "128 to 9000 bytes; the 48-byte frame is padded by the switch." }
      ],
      correct: "A",
      explanation: "Standard untagged Ethernet frames must be 64–1518 bytes (1522 bytes with a 4-byte 802.1Q VLAN tag). Frames smaller than 64 bytes are dropped as runts."
    },
    {
      id: "ITN-13",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "CCNA v7 ITN — Ethernet MAC Address Structure",
      ccnaV7Course: "ITN",
      stem: "In a 48-bit Ethernet MAC address such as 00:1A:2B:3C:4D:5E, what do the first 24 bits (00:1A:2B) represent?",
      options: [
        { key: "A", text: "The Organizationally Unique Identifier (OUI) assigned to the hardware vendor by IEEE." },
        { key: "B", text: "The IPv4 network prefix of the local VLAN." },
        { key: "C", text: "The multicast group identifier for OSPF routers." },
        { key: "D", text: "The serial number of the connected switchport." }
      ],
      correct: "A",
      explanation: "A 48-bit MAC address consists of a 24-bit IEEE vendor OUI followed by a 24-bit vendor-assigned unique NIC identifier."
    },
    {
      id: "ITN-14",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "CCNA v7 ITN — Switch MAC Learning & Flooding",
      ccnaV7Course: "ITN",
      stem: "A Layer 2 switch receives a unicast Ethernet frame on Fa0/1 whose destination MAC address is NOT in its MAC address table. What two actions does the switch perform? (Choose two.)",
      type: "multi",
      chooseCount: 2,
      options: [
        { key: "A", text: "Learns the SOURCE MAC address and maps it to port Fa0/1 in the MAC table." },
        { key: "B", text: "Floods the frame out all active ports in the same VLAN EXCEPT incoming port Fa0/1." },
        { key: "C", text: "Drops the frame and sends an ICMP Destination Unreachable message." },
        { key: "D", text: "Floods the frame out all ports INCLUDING incoming port Fa0/1." },
        { key: "E", text: "Learns the DESTINATION MAC address on port Fa0/1." }
      ],
      correct: ["A", "B"],
      explanation: "Switches ALWAYS learn from the SOURCE MAC address of incoming frames. When the destination MAC is unknown (or broadcast FF:FF:FF:FF:FF:FF), the switch floods the frame out every port in that VLAN except the ingress port."
    },
    {
      id: "ITN-15",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "CCNA v7 ITN — Store-and-Forward vs Cut-Through",
      ccnaV7Course: "ITN",
      stem: "What is the primary advantage of Store-and-Forward switching compared to Cut-Through switching?",
      options: [
        { key: "A", text: "It receives the entire frame and verifies the FCS (CRC) checksum before forwarding, preventing corrupt frames from wasting bandwidth." },
        { key: "B", text: "It forwards frames immediately after reading only the first 6 bytes (destination MAC) for lowest latency." },
        { key: "C", text: "It eliminates the need for a MAC address table." },
        { key: "D", text: "It allows half-duplex hubs to run at 10 Gbps." }
      ],
      correct: "A",
      explanation: "Store-and-Forward buffers the full frame to perform CRC/FCS error checking (and supports mixed-speed ports and QoS buffering). Cut-Through starts forwarding after reading the destination MAC for ultra-low latency but may forward corrupted frames."
    },
    {
      id: "ITN-16",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — IPv4 Header & TTL",
      ccnaV7Course: "ITN",
      stem: "What is the purpose of the Time-to-Live (TTL) field in an IPv4 packet header (and Hop Limit in IPv6)?",
      options: [
        { key: "A", text: "Prevents routing loops from letting packets circulate forever; each router decrements it by 1 and drops the packet at 0." },
        { key: "B", text: "Measures the exact round-trip latency in milliseconds." },
        { key: "C", text: "Controls how long a DHCP lease remains valid." },
        { key: "D", text: "Sets the TCP retransmission timeout on the destination host." }
      ],
      correct: "A",
      explanation: "Every Layer 3 router decrements IPv4 TTL (or IPv6 Hop Limit) by 1. If it reaches 0, the router discards the packet and replies with an ICMP Time Exceeded message (used by traceroute)."
    },
    {
      id: "ITN-17",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — L2 vs L3 Addresses Across Hops",
      ccnaV7Course: "ITN",
      stem: "When an IPv4 packet travels from PC-A (192.168.1.10) through Router R1 to Server-B (10.50.0.20) without NAT, what changes as R1 forwards the packet onto the next link?",
      options: [
        { key: "A", text: "Source and Destination MAC addresses are rewritten at every hop; Source and Destination IP addresses remain unchanged." },
        { key: "B", text: "Source and Destination IP addresses are rewritten; MAC addresses remain unchanged." },
        { key: "C", text: "Only the Destination IP changes to R1's egress interface IP." },
        { key: "D", text: "Both MAC and IP addresses stay identical from PC-A to Server-B." }
      ],
      correct: "A",
      explanation: "Layer 3 IP addresses provide end-to-end logical addressing (unchanged unless NAT is used), while Layer 2 MAC addresses provide hop-by-hop local delivery and are rewritten by every router."
    },
    {
      id: "ITN-18",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — ARP Request & Reply",
      ccnaV7Course: "ITN",
      stem: "PC-A wants to ping a host on a DIFFERENT IPv4 subnet and its ARP cache is empty. Which IP address does PC-A resolve in its ARP Request, and how are ARP Requests and Replies sent?",
      options: [
        { key: "A", text: "Resolves its Default Gateway's IP; ARP Request is Broadcast (FF:FF:FF:FF:FF:FF) and ARP Reply is Unicast." },
        { key: "B", text: "Resolves the remote host's IP; both ARP Request and Reply are Broadcast." },
        { key: "C", text: "Resolves its Default Gateway's IP; ARP Request is Unicast and ARP Reply is Multicast." },
        { key: "D", text: "Resolves the remote router's Loopback IP via Multicast 224.0.0.1." }
      ],
      correct: "A",
      explanation: "For remote destinations, a host ARPs for its own Default Gateway IP. ARP Requests are Layer 2 broadcasts so all local devices receive them; only the target replies directly with a Layer 2 unicast ARP Reply."
    },
    {
      id: "ITN-19",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — IPv6 Neighbor Discovery (NDP)",
      ccnaV7Course: "ITN",
      stem: "IPv6 does NOT use ARP or broadcasts. Which ICMPv6 Neighbor Discovery Protocol (NDP) messages replace IPv4 ARP to resolve an IPv6 address to a MAC address?",
      options: [
        { key: "A", text: "Neighbor Solicitation (NS) and Neighbor Advertisement (NA)" },
        { key: "B", text: "Router Solicitation (RS) and Router Advertisement (RA)" },
        { key: "C", text: "Echo Request and Echo Reply" },
        { key: "D", text: "DHCPv6 Solicit and Advertise" }
      ],
      correct: "A",
      explanation: "IPv6 NDP uses Neighbor Solicitation (NS, sent to the Solicited-Node multicast address) and Neighbor Advertisement (NA) for MAC address resolution and Duplicate Address Detection (DAD)."
    },
    {
      id: "ITN-20",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — Default Gateway Requirement",
      ccnaV7Course: "ITN",
      stem: "A workstation can successfully ping other PCs and printers on its local 192.168.10.0/24 LAN, but cannot ping any device on 10.20.0.0/24 or the Internet. What host configuration parameter is most likely missing or incorrect?",
      options: [
        { key: "A", text: "Default Gateway" },
        { key: "B", text: "DNS Server" },
        { key: "C", text: "MAC Address" },
        { key: "D", text: "Loopback 127.0.0.1" }
      ],
      correct: "A",
      explanation: "Local LAN traffic stays within the same subnet via Layer 2 switching. Reaching ANY remote IP subnet by IP address requires a valid Default Gateway on the host's local subnet."
    },
    {
      id: "ITN-21",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — IPv4 Subnet Calculation",
      ccnaV7Course: "ITN",
      stem: "What are the network address and broadcast address for host IP 172.16.45.140/26?",
      options: [
        { key: "A", text: "Network: 172.16.45.128 | Broadcast: 172.16.45.191" },
        { key: "B", text: "Network: 172.16.45.128 | Broadcast: 172.16.45.255" },
        { key: "C", text: "Network: 172.16.45.64 | Broadcast: 172.16.45.127" },
        { key: "D", text: "Network: 172.16.45.136 | Broadcast: 172.16.45.143" }
      ],
      correct: "A",
      explanation: "/26 has subnet mask 255.255.255.192 and block size 64 (0, 64, 128, 192). Host .140 falls in 128–191: Network = .128, Usable = .129–.190, Broadcast = .191."
    },
    {
      id: "ITN-22",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — Usable Hosts Formula",
      ccnaV7Course: "ITN",
      stem: "How many usable host IPv4 addresses are available in a /27 subnet (255.255.255.224)?",
      options: [
        { key: "A", text: "30" },
        { key: "B", text: "32" },
        { key: "C", text: "62" },
        { key: "D", text: "14" }
      ],
      correct: "A",
      explanation: "A /27 leaves 32 - 27 = 5 host bits. Usable hosts = 2^5 - 2 = 32 - 2 = 30 usable addresses (excluding network ID and broadcast address)."
    },
    {
      id: "ITN-23",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — Subnetting Requirement",
      ccnaV7Course: "ITN",
      stem: "An engineer must divide 192.168.50.0/24 into subnets that each support at least 25 hosts while maximizing the number of subnets. Which subnet mask should be used?",
      options: [
        { key: "A", text: "255.255.255.224 (/27) — provides 8 subnets of 30 usable hosts each." },
        { key: "B", text: "255.255.255.240 (/28) — provides 16 subnets of 14 usable hosts each." },
        { key: "C", text: "255.255.255.192 (/26) — provides 4 subnets of 62 usable hosts each." },
        { key: "D", text: "255.255.255.248 (/29) — provides 32 subnets of 6 usable hosts each." }
      ],
      correct: "A",
      explanation: "25 hosts needs at least 5 host bits (2^5 - 2 = 30 ≥ 25). Borrowing 3 bits from /24 yields /27 (255.255.255.224), giving 2^3 = 8 subnets with 30 hosts each."
    },
    {
      id: "ITN-24",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — WAN Point-to-Point Subnet",
      ccnaV7Course: "ITN",
      stem: "Which two IPv4 host addresses belong to the SAME /30 point-to-point WAN subnet? (Choose two.)",
      type: "multi",
      chooseCount: 2,
      options: [
        { key: "A", text: "10.1.1.5/30" },
        { key: "B", text: "10.1.1.6/30" },
        { key: "C", text: "10.1.1.4/30" },
        { key: "D", text: "10.1.1.7/30" },
        { key: "E", text: "10.1.1.9/30" }
      ],
      correct: ["A", "B"],
      explanation: "With /30 (block size 4), subnet 10.1.1.4/30 has Network = .4, Usable Hosts = .5 and .6, Broadcast = .7. (.9 is in subnet .8/30.)"
    },
    {
      id: "ITN-25",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — RFC 1918 Private Addresses",
      ccnaV7Course: "ITN",
      stem: "Which three IPv4 addresses are valid RFC 1918 private addresses? (Choose three.)",
      type: "multi",
      chooseCount: 3,
      options: [
        { key: "A", text: "10.250.14.9" },
        { key: "B", text: "172.24.88.12" },
        { key: "C", text: "192.168.99.200" },
        { key: "D", text: "172.32.10.5" },
        { key: "E", text: "192.169.1.1" },
        { key: "F", text: "169.254.12.44" }
      ],
      correct: ["A", "B", "C"],
      explanation: "RFC 1918 private ranges are 10.0.0.0/8, 172.16.0.0/12 (172.16.x.x – 172.31.x.x), and 192.168.0.0/16. (172.32.x.x and 192.169.x.x are public; 169.254.x.x is APIPA.)"
    },
    {
      id: "ITN-26",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — APIPA Troubleshooting",
      ccnaV7Course: "ITN",
      stem: "A Windows workstation runs 'ipconfig' and shows IPv4 address 169.254.44.109 with subnet mask 255.255.0.0. What does this indicate?",
      options: [
        { key: "A", text: "The PC is configured for DHCP but failed to reach a DHCP server, so it self-assigned an APIPA link-local IP." },
        { key: "B", text: "The PC received a valid public IP from the ISP." },
        { key: "C", text: "The PC is using a loopback diagnostic address." },
        { key: "D", text: "NAT Overload translated the host's private IP." }
      ],
      correct: "A",
      explanation: "169.254.0.0/16 is APIPA (Automatic Private IP Addressing / RFC 3927). Hosts auto-assign it when DHCP Discover fails to receive an Offer."
    },
    {
      id: "ITN-27",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — VLSM Allocation",
      ccnaV7Course: "ITN",
      stem: "Starting from 192.168.20.0/24 using VLSM, Subnet A needs 100 hosts (192.168.20.0/25) and Subnet B needs 50 hosts. What is the next available contiguous network address and prefix for Subnet B?",
      options: [
        { key: "A", text: "192.168.20.128/26" },
        { key: "B", text: "192.168.20.128/27" },
        { key: "C", text: "192.168.20.64/26" },
        { key: "D", text: "192.168.20.192/26" }
      ],
      correct: "A",
      explanation: "Subnet A occupies 192.168.20.0 – 192.168.20.127 (/25). Subnet B starts at .128 and needs 50 hosts (2^6 - 2 = 62 usable → /26), giving 192.168.20.128/26 (.128–.191)."
    },
    {
      id: "ITN-28",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — IPv6 Compression Rules",
      ccnaV7Course: "ITN",
      stem: "What is the shortest VALID compressed representation of the IPv6 address 2001:0db8:0000:0000:000a:0000:0000:0001?",
      options: [
        { key: "A", text: "2001:db8::a:0:0:1" },
        { key: "B", text: "2001:db8::a::1" },
        { key: "C", text: "2001:db8:0:0:a:0:0:1" },
        { key: "D", text: "2001:db8::0a::1" }
      ],
      correct: "A",
      explanation: "IPv6 rule 1 strips leading zeros per hextet; rule 2 allows '::' ONLY ONCE per address (preferring the leftmost run when tied). Therefore 2001:db8::a:0:0:1 is shortest and valid; using '::' twice is invalid."
    },
    {
      id: "ITN-29",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — IPv6 Address Types",
      ccnaV7Course: "ITN",
      stem: "Which IPv6 address is a Link-Local Unicast address that routers NEVER forward beyond the local subnet?",
      options: [
        { key: "A", text: "fe80::1" },
        { key: "B", text: "2001:db8:1::1" },
        { key: "C", text: "fc00::1" },
        { key: "D", text: "ff02::2" }
      ],
      correct: "A",
      explanation: "FE80::/10 identifies IPv6 Link-Local Unicast addresses. (2001:db8:: is Global Unicast, FC00::/7 is Unique Local, FF02::2 is All-Routers Multicast.)"
    },
    {
      id: "ITN-30",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — IPv6 Multicast Addresses",
      ccnaV7Course: "ITN",
      stem: "To which IPv6 multicast address does an IPv6 host send a Router Solicitation (RS) message to discover local IPv6 routers?",
      options: [
        { key: "A", text: "FF02::2 (All IPv6 Routers on the local link)" },
        { key: "B", text: "FF02::1 (All IPv6 Nodes on the local link)" },
        { key: "C", text: "FF02::5 (All OSPFv3 Routers)" },
        { key: "D", text: "::1 (IPv6 Loopback)" }
      ],
      correct: "A",
      explanation: "Hosts send Router Solicitations (RS) to FF02::2 (All Routers multicast). Routers send periodic Router Advertisements (RA) to FF02::1 (All Nodes multicast)."
    },
    {
      id: "ITN-31",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — Modified EUI-64",
      ccnaV7Course: "ITN",
      stem: "A router interface has MAC address 001A.2B3C.4D5E and generates an IPv6 Interface ID using Modified EUI-64. What is the resulting 64-bit Interface ID?",
      options: [
        { key: "A", text: "021A:2BFF:FE3C:4D5E" },
        { key: "B", text: "001A:2BFF:FE3C:4D5E" },
        { key: "C", text: "021A:2BFE:FF3C:4D5E" },
        { key: "D", text: "001A:FFFE:2B3C:4D5E" }
      ],
      correct: "A",
      explanation: "Split 001A2B | 3C4D5E → insert FFFE in the middle (001A:2BFF:FE3C:4D5E) → flip the 7th bit (0x00 = 00000000 → 00000010 = 0x02) → 021A:2BFF:FE3C:4D5E."
    },
    {
      id: "ITN-32",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — IPv6 Subnetting",
      ccnaV7Course: "ITN",
      stem: "An ISP allocates 2001:db8:acad::/48 to an enterprise. Using standard /64 LAN subnets, how many /64 subnets can the enterprise create?",
      options: [
        { key: "A", text: "65,536 subnets (16 bits in the Subnet ID field)" },
        { key: "B", text: "256 subnets (8 bits)" },
        { key: "C", text: "4,096 subnets (12 bits)" },
        { key: "D", text: "16 subnets (4 bits)" }
      ],
      correct: "A",
      explanation: "From /48 to /64 provides 16 bits for the Subnet ID (one full 4-hex-digit hextet: 0000 through ffff), yielding 2^16 = 65,536 distinct /64 LAN subnets."
    },
    {
      id: "ITN-33",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — IPv6 Duplicate Address Detection",
      ccnaV7Course: "ITN",
      stem: "Before using a newly assigned IPv6 unicast address on a LAN, a host sends a Neighbor Solicitation for its OWN target IPv6 address. What is this process called?",
      options: [
        { key: "A", text: "Duplicate Address Detection (DAD)" },
        { key: "B", text: "Inverse ARP" },
        { key: "C", text: "Reverse Path Forwarding (RPF)" },
        { key: "D", text: "Dynamic ARP Inspection (DAI)" }
      ],
      correct: "A",
      explanation: "DAD sends an ICMPv6 Neighbor Solicitation for the tentative IPv6 address. If no Neighbor Advertisement returns, the address is confirmed unique on the link."
    },
    {
      id: "ITN-34",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — ICMP & Traceroute",
      ccnaV7Course: "ITN",
      stem: "How does the 'traceroute' utility discover every intermediate router hop along the path to a remote destination?",
      options: [
        { key: "A", text: "It sends probes with incrementally increasing TTL values (1, 2, 3...) and records each router that returns an ICMP Time Exceeded message." },
        { key: "B", text: "It queries OSPF Link-State Databases across all routers along the path." },
        { key: "C", text: "It sends CDP packets across Layer 3 WAN hops." },
        { key: "D", text: "It broadcasts ARP requests to every remote subnet." }
      ],
      correct: "A",
      explanation: "Traceroute starts with TTL=1 (first router drops it and replies ICMP Time Exceeded), then TTL=2, TTL=3, etc., until reaching the destination (which replies ICMP Echo Reply or Port Unreachable)."
    },
    {
      id: "ITN-35",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — Ping Loopback Diagnostic",
      ccnaV7Course: "ITN",
      stem: "What does a successful 'ping 127.0.0.1' (or 'ping ::1') verify on a workstation?",
      options: [
        { key: "A", text: "The local host's internal TCP/IP protocol stack is installed and functioning properly." },
        { key: "B", text: "The Ethernet cable is plugged into a working switchport." },
        { key: "C", text: "The default gateway router is reachable." },
        { key: "D", text: "DNS resolution is working properly." }
      ],
      correct: "A",
      explanation: "127.0.0.1 (IPv4) and ::1 (IPv6) test only the host's internal TCP/IP stack without sending packets onto the physical cable."
    },
    {
      id: "ITN-36",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — TCP 3-Way Handshake",
      ccnaV7Course: "ITN",
      stem: "Which exact sequence of TCP control flags establishes a reliable TCP connection between a web browser and an HTTPS server?",
      options: [
        { key: "A", text: "SYN → SYN-ACK → ACK" },
        { key: "B", text: "SYN → ACK → FIN" },
        { key: "C", text: "ACK → SYN → SYN-ACK" },
        { key: "D", text: "RST → SYN → ACK" }
      ],
      correct: "A",
      explanation: "TCP connection establishment uses the 3-way handshake: Client sends SYN → Server replies SYN-ACK → Client replies ACK. Teardown uses FIN/ACK."
    },
    {
      id: "ITN-37",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — TCP Flow Control (Windowing)",
      ccnaV7Course: "ITN",
      stem: "Which TCP header field enables Flow Control by telling the sender how many bytes the receiver can accept before requiring an acknowledgment?",
      options: [
        { key: "A", text: "Window Size" },
        { key: "B", text: "Urgent Pointer" },
        { key: "C", text: "Header Length" },
        { key: "D", text: "Checksum" }
      ],
      correct: "A",
      explanation: "TCP Window Size dynamically controls how much unacknowledged data can be in flight, preventing a fast sender from overwhelming a slower receiver's buffers."
    },
    {
      id: "ITN-38",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — TCP vs UDP Characteristics",
      ccnaV7Course: "ITN",
      stem: "Why do VoIP (RTP) and live video streaming prefer UDP over TCP at Layer 4?",
      options: [
        { key: "A", text: "UDP has lower header overhead (8 bytes), no connection handshake, and avoids retransmission delays that disrupt real-time audio/video." },
        { key: "B", text: "UDP guarantees in-order delivery and automatic packet retransmission." },
        { key: "C", text: "UDP encrypts voice streams automatically with AES-256." },
        { key: "D", text: "TCP does not support port numbers above 1023." }
      ],
      correct: "A",
      explanation: "Real-time audio/video cannot tolerate the latency spikes caused by TCP retransmissions and window throttling; UDP's lightweight best-effort delivery keeps jitter and delay low."
    },
    {
      id: "ITN-39",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — Port Number Ranges",
      ccnaV7Course: "ITN",
      stem: "A PC opens two simultaneous HTTPS sessions to a web server. How does the PC keep the two browser tabs separated when responses return from destination port 443?",
      options: [
        { key: "A", text: "It assigns a different dynamic/ephemeral source port (49152–65535) to each session." },
        { key: "B", text: "It assigns a different MAC address to each browser tab." },
        { key: "C", text: "It changes the server's well-known port from 443 to 444." },
        { key: "D", text: "It uses two different default gateways." }
      ],
      correct: "A",
      explanation: "Multiplexing relies on socket pairs (Source IP:Source Port + Dest IP:Dest Port). Each outgoing session receives a unique ephemeral source port (49152–65535)."
    },
    {
      id: "ITN-40",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — Well-Known Ports",
      ccnaV7Course: "ITN",
      stem: "Which three protocols use UDP at the Transport Layer? (Choose three.)",
      type: "multi",
      chooseCount: 3,
      options: [
        { key: "A", text: "DHCP (Ports 67/68)" },
        { key: "B", text: "TFTP (Port 69)" },
        { key: "C", text: "SNMP (Ports 161/162)" },
        { key: "D", text: "SSH (Port 22)" },
        { key: "E", text: "HTTPS (Port 443)" },
        { key: "F", text: "SMTP (Port 25)" }
      ],
      correct: ["A", "B", "C"],
      explanation: "DHCP (67/68), TFTP (69), SNMP (161/162), NTP (123), and Syslog (514) use UDP. SSH (22), HTTPS (443), and SMTP (25) use TCP."
    },
    {
      id: "ITN-41",
      sectionCode: "4.0",
      section: "4.0 IP Services",
      subtopic: "CCNA v7 ITN — DNS Record Types",
      ccnaV7Course: "ITN",
      stem: "Which DNS resource record type maps a domain name (such as www.cisco.com) to an IPv6 address, and which maps it to a mail exchange server?",
      options: [
        { key: "A", text: "AAAA record for IPv6; MX record for Mail Exchange." },
        { key: "B", text: "A record for IPv6; NS record for Mail Exchange." },
        { key: "C", text: "CNAME record for IPv6; PTR record for Mail Exchange." },
        { key: "D", text: "SOA record for IPv6; TXT record for Mail Exchange." }
      ],
      correct: "A",
      explanation: "DNS record types: A = IPv4 address, AAAA = IPv6 address, MX = Mail Exchange server, NS = Authoritative Name Server, CNAME = Alias."
    },
    {
      id: "ITN-42",
      sectionCode: "4.0",
      section: "4.0 IP Services",
      subtopic: "CCNA v7 ITN — Email Protocols",
      ccnaV7Course: "ITN",
      stem: "What is the key difference between POP3 (TCP 110) and IMAP (TCP 143) when retrieving email from a mail server?",
      options: [
        { key: "A", text: "IMAP synchronizes and keeps copies of messages on the server across multiple devices; POP3 typically downloads and deletes them from the server." },
        { key: "B", text: "POP3 sends outgoing mail between servers while IMAP only sends attachments." },
        { key: "C", text: "IMAP uses UDP while POP3 uses ICMP." },
        { key: "D", text: "POP3 supports folders on the server while IMAP does not." }
      ],
      correct: "A",
      explanation: "SMTP (TCP 25) sends mail. To retrieve mail, IMAP keeps messages/folders synced on the server (ideal for phone + laptop), whereas POP3 traditionally downloads and removes messages."
    },
    {
      id: "ITN-43",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — FTP Control vs Data Ports",
      ccnaV7Course: "ITN",
      stem: "Which two TCP ports are used by standard active FTP for control commands and data transfers?",
      options: [
        { key: "A", text: "TCP 21 for Control and TCP 20 for Data" },
        { key: "B", text: "TCP 22 for Control and TCP 23 for Data" },
        { key: "C", text: "UDP 69 for Control and UDP 68 for Data" },
        { key: "D", text: "TCP 80 for Control and TCP 443 for Data" }
      ],
      correct: "A",
      explanation: "FTP uses two separate TCP connections: Port 21 for control/authentication commands and Port 20 for data transfer."
    },
    {
      id: "ITN-44",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — Collision vs Broadcast Domains",
      ccnaV7Course: "ITN",
      stem: "A small office connects 12 PCs to a single 24-port Catalyst switch (all ports in VLAN 1), which connects to one Router interface. How many Collision Domains and Broadcast Domains exist on this LAN?",
      options: [
        { key: "A", text: "13 Collision Domains (1 per active switchport) and 1 Broadcast Domain." },
        { key: "B", text: "1 Collision Domain and 13 Broadcast Domains." },
        { key: "C", text: "13 Collision Domains and 13 Broadcast Domains." },
        { key: "D", text: "1 Collision Domain and 1 Broadcast Domain." }
      ],
      correct: "A",
      explanation: "Every switchport creates its own Collision Domain (12 PCs + 1 router uplink = 13). All ports in the same VLAN on a switch share 1 Broadcast Domain (bounded by the router interface)."
    },
    {
      id: "ITN-45",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — Switch SVI & Default Gateway",
      ccnaV7Course: "ITN",
      stem: "An administrator configures IP address 192.168.10.2/24 on interface Vlan10 of a Layer 2 switch. Local admins can SSH to it, but admins from another subnet (10.99.0.0/24) cannot. Which command is missing on the Layer 2 switch?",
      options: [
        { key: "A", text: "ip default-gateway 192.168.10.1" },
        { key: "B", text: "ip routing" },
        { key: "C", text: "router ospf 1" },
        { key: "D", text: "switchport mode access" }
      ],
      correct: "A",
      explanation: "A Layer 2 switch needs 'ip default-gateway <router-IP>' in global configuration mode so its management SVI can send return SSH/ping packets back to remote subnets."
    },
    {
      id: "ITN-46",
      sectionCode: "5.0",
      section: "5.0 Security Fundamentals",
      subtopic: "CCNA v7 ITN — Console & VTY Hardening",
      ccnaV7Course: "ITN",
      stem: "An engineer wants to automatically log out idle console or VTY sessions after 5 minutes and 30 seconds of inactivity, and stop console log messages from interrupting typed commands. Which two line commands achieve this? (Choose two.)",
      type: "multi",
      chooseCount: 2,
      options: [
        { key: "A", text: "exec-timeout 5 30" },
        { key: "B", text: "logging synchronous" },
        { key: "C", text: "login block-for 300" },
        { key: "D", text: "transport input all" },
        { key: "E", text: "no ip domain-lookup" }
      ],
      correct: ["A", "B"],
      explanation: "'exec-timeout 5 30' sets idle logout to 5 min 30 sec, and 'logging synchronous' cleanly redraws your command line after IOS syslog messages appear."
    },
    {
      id: "ITN-47",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — MOTD Banner",
      ccnaV7Course: "ITN",
      stem: "Which Cisco IOS command displays a legal warning message to anyone attempting to log in via console or SSH?",
      options: [
        { key: "A", text: "banner motd # Authorized Access Only! #" },
        { key: "B", text: "description Authorized Access Only!" },
        { key: "C", text: "hostname Authorized-Only" },
        { key: "D", text: "logging banner Authorized Access Only!" }
      ],
      correct: "A",
      explanation: "'banner motd <delim> <message> <delim>' displays the Message-of-the-Day legal warning before authentication. Avoid using the word 'Welcome' in security banners!"
    },
    {
      id: "ITN-48",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — IOS Show Verification",
      ccnaV7Course: "ITN",
      stem: "Which single Cisco IOS command gives a compact one-line-per-interface summary showing IPv4 address, Status (Layer 1), and Protocol (Layer 2) for every router interface?",
      options: [
        { key: "A", text: "show ip interface brief" },
        { key: "B", text: "show ip route" },
        { key: "C", text: "show running-config" },
        { key: "D", text: "show arp" }
      ],
      correct: "A",
      explanation: "'show ip interface brief' (short: 'sh ip int br') is the fastest command to verify IP addresses and up/up Layer 1/Layer 2 status on all interfaces."
    },
    {
      id: "ITN-49",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — IOS Domain Lookup",
      ccnaV7Course: "ITN",
      stem: "Whenever a technician mistypes a command in Privileged EXEC mode, the router freezes for 30 seconds displaying 'Translating \"shwo\"...domain server (255.255.255.255)'. Which global command stops this behavior?",
      options: [
        { key: "A", text: "no ip domain-lookup" },
        { key: "B", text: "no ip routing" },
        { key: "C", text: "no cdp run" },
        { key: "D", text: "no logging console" }
      ],
      correct: "A",
      explanation: "By default, IOS assumes an unrecognized EXEC command is a hostname to Telnet to and broadcasts a DNS lookup. 'no ip domain-lookup' disables that annoying delay."
    },
    {
      id: "ITN-50",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ITN — Physical vs Logical Topology",
      ccnaV7Course: "ITN",
      stem: "What is the difference between a Physical Topology diagram and a Logical Topology diagram?",
      options: [
        { key: "A", text: "Physical shows rack/room locations and cable paths; Logical shows devices, ports, VLANs, and IP addressing schemes." },
        { key: "B", text: "Physical shows IP subnets and routing protocols; Logical shows ceiling cable trays." },
        { key: "C", text: "Logical diagrams only include switches and hubs." },
        { key: "D", text: "Physical diagrams cannot show routers." }
      ],
      correct: "A",
      explanation: "Physical topologies document hardware placement, racks, rooms, and cabling; Logical topologies document interfaces, VLANs, IP subnets, and routing relationships."
    }
  ];

  const existingIds = new Set(window.CCNA_QUESTION_POOL.map((q) => q.id));
  ITN_QUESTIONS.forEach((q) => {
    if (!existingIds.has(q.id)) {
      window.CCNA_QUESTION_POOL.push(q);
      existingIds.add(q.id);
    }
  });
})();
