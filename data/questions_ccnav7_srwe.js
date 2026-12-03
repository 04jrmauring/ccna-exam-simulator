// CCNA v7 — SRWE (Switching, Routing, and Wireless Essentials) Original 50-Question Pack (SRWE-01 to SRWE-50)
// Appended cleanly to window.CCNA_QUESTION_POOL with ccnaV7Course: "SRWE"

(function () {
  window.CCNA_QUESTION_POOL = window.CCNA_QUESTION_POOL || [];

  const SRWE_QUESTIONS = [
    {
      id: "SRWE-01",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "CCNA v7 SRWE — Switch Boot Sequence",
      ccnaV7Course: "SRWE",
      stem: "During a Cisco Catalyst switch boot sequence, what is the role of the BOOT environment variable?",
      options: [
        { key: "A", text: "Specifies the path and filename of the Cisco IOS operating system image to load from Flash." },
        { key: "B", text: "Stores the VLAN database entries (vlan.dat)." },
        { key: "C", text: "Sets the console baud rate to 115200." },
        { key: "D", text: "Automatically resets NVRAM to factory defaults." }
      ],
      correct: "A",
      explanation: "After POST and boot loader initialization, the switch checks the BOOT environment variable (configured via 'boot system flash:...') to locate the IOS image in Flash."
    },
    {
      id: "SRWE-02",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "CCNA v7 SRWE — VLAN Storage (vlan.dat)",
      ccnaV7Course: "SRWE",
      stem: "After running 'erase startup-config' and 'reload' on a Catalyst 2960 switch, the administrator notices that VLANs 10, 20, and 30 still exist. Why?",
      options: [
        { key: "A", text: "Normal-range VLANs (1–1005) are stored in flash:vlan.dat, which must be deleted separately with 'delete flash:vlan.dat'." },
        { key: "B", text: "VLANs are stored permanently in ROM and cannot be removed." },
        { key: "C", text: "VLANs are stored inside the ARP table." },
        { key: "D", text: "The switch automatically downloads VLANs from DHCP." }
      ],
      correct: "A",
      explanation: "On Cisco Catalyst switches, normal-range VLANs reside in 'flash:vlan.dat' rather than NVRAM startup-config. Full factory reset requires BOTH 'erase startup-config' and 'delete flash:vlan.dat'."
    },
    {
      id: "SRWE-03",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "CCNA v7 SRWE — Deleting an Active VLAN",
      ccnaV7Course: "SRWE",
      stem: "Ports Fa0/1 through Fa0/8 are assigned to VLAN 20. An administrator issues 'no vlan 20' in global config without reassigning those ports first. What happens to Fa0/1–8?",
      options: [
        { key: "A", text: "The ports become INACTIVE (blackholed) until reassigned to an active existing VLAN or until VLAN 20 is recreated." },
        { key: "B", text: "The ports automatically return to VLAN 1 and stay active." },
        { key: "C", text: "The ports automatically convert to 802.1Q trunks." },
        { key: "D", text: "The switch blocks the 'no vlan 20' command with an error." }
      ],
      correct: "A",
      explanation: "Deleting an active VLAN leaves any access ports assigned to it orphaned/inactive (not returned to VLAN 1!) until you reassign them or recreate the VLAN."
    },
    {
      id: "SRWE-04",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "CCNA v7 SRWE — 802.1Q Tag Format",
      ccnaV7Course: "SRWE",
      stem: "How many bytes does an IEEE 802.1Q VLAN tag add to an Ethernet frame header, and how many bits identify the VLAN ID (VID)?",
      options: [
        { key: "A", text: "4 bytes added; 12-bit VLAN ID supporting up to 4,096 VLAN IDs (1–4094 usable)." },
        { key: "B", text: "2 bytes added; 8-bit VLAN ID supporting 256 VLANs." },
        { key: "C", text: "16 bytes added; 24-bit VLAN ID." },
        { key: "D", text: "8 bytes added; 16-bit VLAN ID." }
      ],
      correct: "A",
      explanation: "IEEE 802.1Q inserts a 4-byte tag (TPID 0x8100 + 3-bit PCP/CoS + 1-bit DEI + 12-bit VID) directly after the Source MAC address and recalculates the Ethernet FCS."
    },
    {
      id: "SRWE-05",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "CCNA v7 SRWE — Native VLAN Behavior",
      ccnaV7Course: "SRWE",
      stem: "On an 802.1Q trunk with Native VLAN 99, how does a switch transmit frames belonging to VLAN 99 across the trunk link?",
      options: [
        { key: "A", text: "Untagged (no 4-byte 802.1Q header is inserted)." },
        { key: "B", text: "Double-tagged with VLAN 1 and VLAN 99." },
        { key: "C", text: "Tagged with VLAN ID 0." },
        { key: "D", text: "Encrypted with AES-CCMP." }
      ],
      correct: "A",
      explanation: "The Native VLAN is the single VLAN sent untagged across an 802.1Q trunk. Both ends of the trunk MUST match Native VLANs to prevent traffic leaks and CDP mismatch alerts."
    },
    {
      id: "SRWE-06",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "CCNA v7 SRWE — DTP Negotiation Matrix",
      ccnaV7Course: "SRWE",
      stem: "SW1 Gi0/1 is configured as 'switchport mode dynamic auto' and SW2 Gi0/1 is also configured as 'switchport mode dynamic auto'. What operational mode does the link form?",
      options: [
        { key: "A", text: "Static Access link (neither side actively initiates DTP trunking)." },
        { key: "B", text: "802.1Q Trunk link." },
        { key: "C", text: "Err-disabled port." },
        { key: "D", text: "LACP EtherChannel." }
      ],
      correct: "A",
      explanation: "Dynamic Auto passively waits for the neighbor to initiate trunking. Auto + Auto = Access! At least one side must be 'dynamic desirable' or static 'trunk' to form a trunk."
    },
    {
      id: "SRWE-07",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "CCNA v7 SRWE — Disabling DTP",
      ccnaV7Course: "SRWE",
      stem: "To prevent VLAN hopping attacks via DTP spoofing on an unconditional trunk port Gi0/1, which two commands should be configured? (Choose two.)",
      type: "multi",
      chooseCount: 2,
      options: [
        { key: "A", text: "switchport mode trunk" },
        { key: "B", text: "switchport nonegotiate" },
        { key: "C", text: "switchport mode dynamic desirable" },
        { key: "D", text: "no cdp enable" },
        { key: "E", text: "spanning-tree portfast" }
      ],
      correct: ["A", "B"],
      explanation: "Configuring static 'switchport mode trunk' plus 'switchport nonegotiate' disables DTP frame transmission completely on the trunk."
    },
    {
      id: "SRWE-08",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "CCNA v7 SRWE — Voice VLAN Configuration",
      ccnaV7Course: "SRWE",
      stem: "A Cisco IP Phone connects to Fa0/3 with a PC daisy-chained behind it. The PC must be in Data VLAN 10 and the IP Phone in Voice VLAN 20. Which interface commands are required on Fa0/3?",
      options: [
        { key: "A", text: "switchport mode access, switchport access vlan 10, switchport voice vlan 20" },
        { key: "B", text: "switchport mode trunk, switchport access vlan 10, switchport voice vlan 20" },
        { key: "C", text: "switchport mode access, switchport trunk allowed vlan 10,20" },
        { key: "D", text: "switchport mode dynamic auto, switchport access vlan 20" }
      ],
      correct: "A",
      explanation: "A voice+data access port uses 'switchport mode access', 'switchport access vlan 10' (untagged PC data), and 'switchport voice vlan 20' (802.1Q-tagged voice frames)."
    },
    {
      id: "SRWE-09",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "CCNA v7 SRWE — Trunk Allowed VLANs Trap",
      ccnaV7Course: "SRWE",
      stem: "Trunk Gi0/1 currently allows VLANs 10 and 20. An administrator wants to ALSO allow VLAN 30 without interrupting VLAN 10 and 20 users. Which exact command must be typed?",
      options: [
        { key: "A", text: "switchport trunk allowed vlan add 30" },
        { key: "B", text: "switchport trunk allowed vlan 30" },
        { key: "C", text: "switchport access vlan 30" },
        { key: "D", text: "vlan 30 allowed trunk" }
      ],
      correct: "A",
      explanation: "Typing 'switchport trunk allowed vlan 30' WITHOUT the 'add' keyword overwrites the list and immediately drops VLANs 10 and 20! Always use 'add'."
    },
    {
      id: "SRWE-10",
      sectionCode: "3.0",
      section: "3.0 IP Connectivity",
      subtopic: "CCNA v7 SRWE — Router-on-a-Stick Subinterfaces",
      ccnaV7Course: "SRWE",
      stem: "When configuring Router-on-a-Stick (ROAS) subinterfaces Gi0/0.10 and Gi0/0.20 on a Cisco router, why might both subinterfaces show 'administratively down' even after configuring 'encapsulation dot1q' and IP addresses?",
      options: [
        { key: "A", text: "The physical parent interface GigabitEthernet0/0 has not been enabled with 'no shutdown'." },
        { key: "B", text: "'ip routing' is disabled by default on Cisco routers." },
        { key: "C", text: "The subinterface number must be higher than 100." },
        { key: "D", text: "Router-on-a-Stick requires OSPF on the subinterfaces first." }
      ],
      correct: "A",
      explanation: "Router subinterfaces inherit the Layer 1 state of their parent physical interface. You must run 'no shutdown' on physical interface Gi0/0 (with NO IP address on Gi0/0 itself)."
    },
    {
      id: "SRWE-11",
      sectionCode: "3.0",
      section: "3.0 IP Connectivity",
      subtopic: "CCNA v7 SRWE — Layer 3 Switch Inter-VLAN Routing",
      ccnaV7Course: "SRWE",
      stem: "An administrator configures SVIs Vlan 10 (10.10.10.1/24) and Vlan 20 (10.10.20.1/24) on a Catalyst 3650 Layer 3 switch, and both SVIs are up/up. Hosts can ping their own SVI gateway, but VLAN 10 cannot reach VLAN 20. Which global command is missing?",
      options: [
        { key: "A", text: "ip routing" },
        { key: "B", text: "no switchport" },
        { key: "C", text: "ipv6 unicast-routing" },
        { key: "D", text: "spanning-tree mode rapid-pvst" }
      ],
      correct: "A",
      explanation: "Cisco multilayer switches have Layer 3 IPv4 routing DISABLED by default. Entering 'ip routing' in global config enables inter-VLAN routing between SVIs."
    },
    {
      id: "SRWE-12",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "CCNA v7 SRWE — STP Root Bridge Election",
      ccnaV7Course: "SRWE",
      stem: "Three switches run Rapid PVST+ for VLAN 10:\n• SW1: Priority 32768, MAC 001A.1111.1111\n• SW2: Priority 24576, MAC 001A.9999.9999\n• SW3: Priority 32768, MAC 0001.AAAA.BBBB\nWhich switch becomes the Root Bridge for VLAN 10?",
      options: [
        { key: "A", text: "SW2 (lowest Bridge Priority 24576 beats all 32768 switches regardless of MAC)." },
        { key: "B", text: "SW3 (lowest MAC address always wins first)." },
        { key: "C", text: "SW1 (lowest numerical hostname)." },
        { key: "D", text: "Both SW2 and SW3 share Root Bridge duties." }
      ],
      correct: "A",
      explanation: "STP elects the lowest Bridge ID (Priority + VLAN ID + MAC). Priority is compared FIRST: SW2's 24576 is lower than 32768, so SW2 immediately wins."
    },
    {
      id: "SRWE-13",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "CCNA v7 SRWE — STP Root Port Selection",
      ccnaV7Course: "SRWE",
      stem: "A non-root switch has two equal-cost Gigabit links directly to the SAME Root Bridge (connected to Root Bridge ports Gi0/1 and Gi0/2). Which tie-breaker selects the non-root switch's Root Port?",
      options: [
        { key: "A", text: "Lowest SENDER Port ID (the Root Bridge's Gi0/1 beats Gi0/2)." },
        { key: "B", text: "Highest local MAC address." },
        { key: "C", text: "Lowest local IP address on Vlan 1." },
        { key: "D", text: "Highest port speed configured." }
      ],
      correct: "A",
      explanation: "STP Root Port tie-breaker order: 1) Lowest Root Path Cost → 2) Lowest Sender Bridge ID → 3) Lowest Sender Port ID → 4) Lowest Receiver (Local) Port ID."
    },
    {
      id: "SRWE-14",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "CCNA v7 SRWE — Rapid PVST+ Port States",
      ccnaV7Course: "SRWE",
      stem: "Which three port states exist in Rapid Spanning Tree Protocol (802.1w / Rapid PVST+), replacing legacy 802.1D's five states?",
      options: [
        { key: "A", text: "Discarding, Learning, and Forwarding" },
        { key: "B", text: "Blocking, Listening, and Forwarding" },
        { key: "C", text: "Disabled, Blocking, and Learning" },
        { key: "D", text: "Alternate, Backup, and Designated" }
      ],
      correct: "A",
      explanation: "RSTP (802.1w) consolidates legacy Disabled, Blocking, and Listening into a single 'Discarding' state, leaving only Discarding, Learning, and Forwarding."
    },
    {
      id: "SRWE-15",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "CCNA v7 SRWE — PortFast & BPDU Guard",
      ccnaV7Course: "SRWE",
      stem: "Why should 'spanning-tree portfast' ONLY be enabled on host-facing access ports (and paired with BPDU Guard), never on switch-to-switch trunks?",
      options: [
        { key: "A", text: "PortFast skips Listening/Learning and jumps straight to Forwarding, which could create a temporary Layer 2 loop if a switch is connected — BPDU Guard shuts down the port if any BPDU arrives." },
        { key: "B", text: "PortFast disables 802.1Q tagging permanently on the entire switch." },
        { key: "C", text: "PortFast forces the port into Half-duplex 10 Mbps." },
        { key: "D", text: "BPDU Guard blocks DHCP requests from end-user PCs." }
      ],
      correct: "A",
      explanation: "PortFast speeds up host DHCP/PXE boot by immediately entering Forwarding. Pairing it with BPDU Guard protects the topology by err-disabling the port if someone plugs in an unauthorized switch."
    },
    {
      id: "SRWE-16",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "CCNA v7 SRWE — STP Priority Increment",
      ccnaV7Course: "SRWE",
      stem: "When manually setting a switch's STP bridge priority with 'spanning-tree vlan 10 priority <value>', what mathematical rule must the value obey?",
      options: [
        { key: "A", text: "It must be a multiple of 4096 between 0 and 61440 (e.g., 4096, 8192, 24576)." },
        { key: "B", text: "Any integer from 1 to 255." },
        { key: "C", text: "Any multiple of 100 from 100 to 1000." },
        { key: "D", text: "It must equal the VLAN ID multiplied by 10." }
      ],
      correct: "A",
      explanation: "Because the 16-bit Bridge Priority field uses the top 4 bits for priority and the bottom 12 bits for Extended System ID (VLAN ID), valid priorities increment in steps of 4096 (0–61440)."
    },
    {
      id: "SRWE-17",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "CCNA v7 SRWE — EtherChannel LACP vs PAgP",
      ccnaV7Course: "SRWE",
      stem: "Which two pairs of EtherChannel channel-group modes will successfully negotiate and form an active EtherChannel bundle? (Choose two.)",
      type: "multi",
      chooseCount: 2,
      options: [
        { key: "A", text: "LACP Active ↔ LACP Passive" },
        { key: "B", text: "PAgP Desirable ↔ PAgP Auto" },
        { key: "C", text: "LACP Passive ↔ LACP Passive" },
        { key: "D", text: "PAgP Auto ↔ PAgP Auto" },
        { key: "E", text: "LACP Active ↔ PAgP Desirable" }
      ],
      correct: ["A", "B"],
      explanation: "LACP requires at least one Active end (Active+Active or Active+Passive). PAgP requires at least one Desirable end (Desirable+Desirable or Desirable+Auto). Never mix LACP and PAgP."
    },
    {
      id: "SRWE-18",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "CCNA v7 SRWE — EtherChannel Summary Flags",
      ccnaV7Course: "SRWE",
      stem: "In the output of 'show etherchannel summary', Port-channel 1 shows 'Po1(SU)' and member ports show 'Gi0/1(P) Gi0/2(P)'. What do the flags (SU) and (P) mean?",
      options: [
        { key: "A", text: "Po1 is Layer 2 (S) and In Use (U); both Gi0/1 and Gi0/2 are actively Bundled in the Port-channel (P)." },
        { key: "B", text: "Po1 is Suspended (S) and Unbundled (U); ports are Passive (P)." },
        { key: "C", text: "Po1 is a Layer 3 routed channel; ports are blocked by STP." },
        { key: "D", text: "Po1 is down and waiting for PAgP." }
      ],
      correct: "A",
      explanation: "In 'show etherchannel summary': S = Layer 2, R = Layer 3, U = In Use, D = Down; on member ports: P = Bundled in port-channel, I = stand-alone, s = suspended, H = hot-standby."
    },
    {
      id: "SRWE-19",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "CCNA v7 SRWE — EtherChannel Consistency Rules",
      ccnaV7Course: "SRWE",
      stem: "An administrator bundles Gi0/1 and Gi0/2 into an LACP EtherChannel, but Gi0/2 enters suspended (s) state. Which mismatch between Gi0/1 and Gi0/2 causes this?",
      options: [
        { key: "A", text: "Gi0/1 allows VLANs 10,20 while Gi0/2 allows only VLAN 10 (all member ports must share identical speed, duplex, trunk mode, native VLAN, and allowed VLANs)." },
        { key: "B", text: "Gi0/1 and Gi0/2 have different interface descriptions." },
        { key: "C", text: "SW1 uses channel-group 1 while SW2 uses channel-group 5." },
        { key: "D", text: "Gi0/1 has a different burned-in MAC address than Gi0/2." }
      ],
      correct: "A",
      explanation: "All physical member ports in an EtherChannel must have matching speed, duplex, switchport mode (access/trunk), native VLAN, and allowed VLAN list. Channel-group numbers are locally significant and do NOT have to match across switches."
    },
    {
      id: "SRWE-20",
      sectionCode: "4.0",
      section: "4.0 IP Services",
      subtopic: "CCNA v7 SRWE — DHCPv4 DORA Order",
      ccnaV7Course: "SRWE",
      stem: "What is the exact four-message sequence (DORA) a client uses to obtain a brand-new IPv4 lease from a DHCPv4 server?",
      options: [
        { key: "A", text: "DHCPDISCOVER → DHCPOFFER → DHCPREQUEST → DHCPACK" },
        { key: "B", text: "DHCPREQUEST → DHCPOFFER → DHCPDISCOVER → DHCPACK" },
        { key: "C", text: "DHCPDISCOVER → DHCPREQUEST → DHCPOFFER → DHCPACK" },
        { key: "D", text: "DHCPOFFER → DHCPDISCOVER → DHCPACK → DHCPREQUEST" }
      ],
      correct: "A",
      explanation: "DORA: Client broadcasts Discover → Server replies Offer → Client broadcasts Request (confirming chosen offer) → Server sends Acknowledge (ACK)."
    },
    {
      id: "SRWE-21",
      sectionCode: "4.0",
      section: "4.0 IP Services",
      subtopic: "CCNA v7 SRWE — DHCPv4 Excluded Addresses",
      ccnaV7Course: "SRWE",
      stem: "On Cisco IOS router R1 acting as a DHCPv4 server, where must the 'ip dhcp excluded-address 192.168.10.1 192.168.10.10' command be entered?",
      options: [
        { key: "A", text: "Global Configuration mode ('R1(config)#')." },
        { key: "B", text: "DHCP Pool Configuration mode ('R1(dhcp-config)#')." },
        { key: "C", text: "Interface Configuration mode ('R1(config-if)#')." },
        { key: "D", text: "Privileged EXEC mode ('R1#')." }
      ],
      correct: "A",
      explanation: "'ip dhcp excluded-address <low> <high>' is a GLOBAL configuration command, whereas 'network', 'default-router', and 'dns-server' are configured inside 'ip dhcp pool <name>'."
    },
    {
      id: "SRWE-22",
      sectionCode: "4.0",
      section: "4.0 IP Services",
      subtopic: "CCNA v7 SRWE — DHCPv4 Relay Agent",
      ccnaV7Course: "SRWE",
      stem: "A branch LAN on R2's Gi0/0 interface must obtain IP addresses from a central DHCP server at 10.99.0.20 located across a WAN link on Gi0/1. On which interface of R2 must 'ip helper-address 10.99.0.20' be applied?",
      options: [
        { key: "A", text: "R2's LAN interface Gi0/0 (the interface receiving client DHCPDISCOVER broadcasts)." },
        { key: "B", text: "R2's WAN interface Gi0/1 facing the central DHCP server." },
        { key: "C", text: "R2's Loopback0 interface." },
        { key: "D", text: "Global configuration mode on R2." }
      ],
      correct: "A",
      explanation: "'ip helper-address' is ALWAYS applied to the router interface facing the DHCP clients (Gi0/0) so the router intercepts their UDP broadcasts and forwards them as unicast to 10.99.0.20."
    },
    {
      id: "SRWE-23",
      sectionCode: "4.0",
      section: "4.0 IP Services",
      subtopic: "CCNA v7 SRWE — Router as DHCP Client",
      ccnaV7Course: "SRWE",
      stem: "Which interface command configures a small-office Cisco router's WAN interface Gi0/1 to automatically acquire its public IPv4 address from an ISP DHCP server?",
      options: [
        { key: "A", text: "ip address dhcp" },
        { key: "B", text: "ip dhcp client enable" },
        { key: "C", text: "ip helper-address dhcp" },
        { key: "D", text: "service dhcp" }
      ],
      correct: "A",
      explanation: "'ip address dhcp' inside interface configuration mode makes the Cisco router act as a DHCPv4 client on that WAN link."
    },
    {
      id: "SRWE-24",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 SRWE — SLAAC & IPv6 RA Flags (M & O)",
      ccnaV7Course: "SRWE",
      stem: "In IPv6 Router Advertisement (RA) messages, what do the A, O, and M flags equal for Stateless DHCPv6 (host generates its own IPv6 address via SLAAC, but contacts a DHCPv6 server for DNS server info)?",
      options: [
        { key: "A", text: "A=1, O=1, M=0 (configured on the router interface with 'ipv6 nd other-config-flag')." },
        { key: "B", text: "A=1, O=0, M=0 (SLAAC only, default)." },
        { key: "C", text: "A=0, O=0, M=1 (Stateful DHCPv6)." },
        { key: "D", text: "A=0, O=1, M=1 (Static IPv6 only)." }
      ],
      correct: "A",
      explanation: "RA Flag Combinations: SLAAC Only = A=1 O=0 M=0 (default); Stateless DHCPv6 = A=1 O=1 M=0 ('ipv6 nd other-config-flag'); Stateful DHCPv6 = A=0 O=0 M=1 ('ipv6 nd managed-config-flag' + 'ipv6 nd prefix default no-autoconfig')."
    },
    {
      id: "SRWE-25",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 SRWE — Stateful DHCPv6",
      ccnaV7Course: "SRWE",
      stem: "Which router interface command sets the Managed Address Configuration (M) flag to 1 in IPv6 Router Advertisements so clients obtain their IPv6 addresses from a Stateful DHCPv6 server?",
      options: [
        { key: "A", text: "ipv6 nd managed-config-flag" },
        { key: "B", text: "ipv6 nd other-config-flag" },
        { key: "C", text: "ipv6 address autoconfig" },
        { key: "D", text: "ip helper-address ipv6" }
      ],
      correct: "A",
      explanation: "'ipv6 nd managed-config-flag' sets M=1 in RAs to instruct IPv6 hosts to request full stateful addressing from a DHCPv6 server. (Default gateway still comes from the router's Link-Local address in the RA!)"
    },
    {
      id: "SRWE-26",
      sectionCode: "3.0",
      section: "3.0 IP Connectivity",
      subtopic: "CCNA v7 SRWE — HSRP Default Priority & Preempt",
      ccnaV7Course: "SRWE",
      stem: "R1 (HSRP priority 150) and R2 (HSRP priority 100) share Virtual IP 10.10.10.1 in HSRP Group 10. R1 reboots and comes back online, yet R2 remains the Active router. Why did R1 fail to reclaim the Active role?",
      options: [
        { key: "A", text: "'standby 10 preempt' was not configured on R1 (HSRP preemption is disabled by default)." },
        { key: "B", text: "HSRP elects the lowest priority (100 beats 150)." },
        { key: "C", text: "R2's Virtual MAC address changed after R1 rebooted." },
        { key: "D", text: "HSRP requires OSPF to elect an Active router." }
      ],
      correct: "A",
      explanation: "In HSRP, preemption is OFF by default. Even with a higher priority (150 vs 100), R1 will stay in Standby upon recovery unless 'standby 10 preempt' is configured."
    },
    {
      id: "SRWE-27",
      sectionCode: "3.0",
      section: "3.0 IP Connectivity",
      subtopic: "CCNA v7 SRWE — HSRP Virtual MAC Address",
      ccnaV7Course: "SRWE",
      stem: "A PC's ARP cache shows the MAC address 0000.0c9f.f00a for its default gateway 192.168.10.1. Which FHRP protocol and group number is in use?",
      options: [
        { key: "A", text: "HSRPv2, Group 10 (0x00a = 10 decimal)" },
        { key: "B", text: "HSRPv1, Group 10" },
        { key: "C", text: "VRRP, Group 10" },
        { key: "D", text: "GLBP, Group 10" }
      ],
      correct: "A",
      explanation: "HSRPv2 virtual MAC format is 0000.0c9f.fXXX (00a hex = group 10). HSRPv1 uses 0000.0c07.acXX, VRRP uses 0000.5e00.01XX, and GLBP uses 0007.b400.XXYY."
    },
    {
      id: "SRWE-28",
      sectionCode: "3.0",
      section: "3.0 IP Connectivity",
      subtopic: "CCNA v7 SRWE — GLBP Active/Active Load Balancing",
      ccnaV7Course: "SRWE",
      stem: "Which First-Hop Redundancy Protocol allows multiple gateway routers in the same subnet to simultaneously forward LAN traffic (Active/Active load balancing) using an AVG and up to four AVFs?",
      options: [
        { key: "A", text: "GLBP (Gateway Load Balancing Protocol)" },
        { key: "B", text: "HSRPv1" },
        { key: "C", text: "VRRP" },
        { key: "D", text: "IRDP" }
      ],
      correct: "A",
      explanation: "GLBP elects one Active Virtual Gateway (AVG) that responds to host ARP requests with different Virtual MAC addresses assigned to up to 4 Active Virtual Forwarders (AVFs)."
    },
    {
      id: "SRWE-29",
      sectionCode: "5.0",
      section: "5.0 Security Fundamentals",
      subtopic: "CCNA v7 SRWE — MAC Flooding Attack",
      ccnaV7Course: "SRWE",
      stem: "How does a MAC address table flooding attack allow an attacker on a switched LAN to capture traffic destined for other hosts?",
      options: [
        { key: "A", text: "It fills the switch's CAM/MAC table with thousands of spoofed source MACs, forcing the switch to flood frames out all ports like a hub." },
        { key: "B", text: "It sends forged STP BPDUs to become the Root Bridge." },
        { key: "C", text: "It exhausts the DHCP server's IP pool." },
        { key: "D", text: "It encrypts the switch startup-config." }
      ],
      correct: "A",
      explanation: "Overflowing the CAM table forces the switch into fail-open flooding behavior for unknown unicasts. Mitigation: enable Switch Port Security with a strict maximum MAC limit."
    },
    {
      id: "SRWE-30",
      sectionCode: "5.0",
      section: "5.0 Security Fundamentals",
      subtopic: "CCNA v7 SRWE — Port Security Defaults",
      ccnaV7Course: "SRWE",
      stem: "An administrator configures ONLY 'switchport mode access' and 'switchport port-security' on Fa0/2 without specifying maximum MACs or violation mode. What are the default Port Security settings?",
      options: [
        { key: "A", text: "Maximum 1 MAC address; Violation mode Shutdown (err-disables the port)." },
        { key: "B", text: "Maximum 2 MAC addresses; Violation mode Restrict." },
        { key: "C", text: "Maximum 1 MAC address; Violation mode Protect." },
        { key: "D", text: "Maximum 10 MAC addresses; Violation mode Shutdown." }
      ],
      correct: "A",
      explanation: "Cisco Port Security defaults strictly to maximum = 1 MAC address and violation = shutdown (which puts the port into err-disabled state upon violation)."
    },
    {
      id: "SRWE-31",
      sectionCode: "5.0",
      section: "5.0 Security Fundamentals",
      subtopic: "CCNA v7 SRWE — Port Security Restrict vs Protect",
      ccnaV7Course: "SRWE",
      stem: "Which Port Security violation mode drops frames from unauthorized MAC addresses, increments the security violation counter, and sends a Syslog/SNMP alert while keeping the switchport UP?",
      options: [
        { key: "A", text: "Restrict" },
        { key: "B", text: "Protect" },
        { key: "C", text: "Shutdown" },
        { key: "D", text: "Err-disable" }
      ],
      correct: "A",
      explanation: "Restrict drops unauthorized frames + logs Syslog/SNMP + increments violation counter while keeping the port up. Protect drops silently (no log, no counter). Shutdown err-disables the port."
    },
    {
      id: "SRWE-32",
      sectionCode: "5.0",
      section: "5.0 Security Fundamentals",
      subtopic: "CCNA v7 SRWE — DHCP Starvation vs Rogue DHCP",
      ccnaV7Course: "SRWE",
      stem: "Which two security features work together on a Catalyst access switch to stop both DHCP Starvation attacks and Rogue DHCP Server (spoofing) attacks? (Choose two.)",
      type: "multi",
      chooseCount: 2,
      options: [
        { key: "A", text: "DHCP Snooping ('ip dhcp snooping' + trusted uplinks + 'ip dhcp snooping limit rate')." },
        { key: "B", text: "Port Security (limits MAC addresses per access port to prevent spoofed MAC floods)." },
        { key: "C", text: "HSRPv2 preemption." },
        { key: "D", text: "CDP timer 30." },
        { key: "E", text: "Router-on-a-Stick subinterfaces." }
      ],
      correct: ["A", "B"],
      explanation: "DHCP Snooping blocks rogue DHCP Offers/ACKs on untrusted ports and rate-limits DHCP Discovers, while Port Security stops an attacker from spoofing hundreds of source MACs to starve the DHCP pool."
    },
    {
      id: "SRWE-33",
      sectionCode: "5.0",
      section: "5.0 Security Fundamentals",
      subtopic: "CCNA v7 SRWE — Dynamic ARP Inspection (DAI)",
      ccnaV7Course: "SRWE",
      stem: "What prerequisite feature must be enabled and active on VLAN 10 before Dynamic ARP Inspection (DAI) can validate dynamic ARP packets on untrusted switchports?",
      options: [
        { key: "A", text: "DHCP Snooping (builds the IP-to-MAC Binding Database that DAI checks)." },
        { key: "B", text: "Rapid PVST+ Root Guard." },
        { key: "C", text: "LACP EtherChannel." },
        { key: "D", text: "OSPF Area 0." }
      ],
      correct: "A",
      explanation: "DAI inspects incoming ARP packets on untrusted ports against the DHCP Snooping Binding Database (or static ARP ACLs for static-IP servers) and drops spoofed ARP replies."
    },
    {
      id: "SRWE-34",
      sectionCode: "5.0",
      section: "5.0 Security Fundamentals",
      subtopic: "CCNA v7 SRWE — VLAN Hopping Mitigation",
      ccnaV7Course: "SRWE",
      stem: "Which three best practices mitigate switch-spoofing and double-tagging VLAN hopping attacks on Catalyst switches? (Choose three.)",
      type: "multi",
      chooseCount: 3,
      options: [
        { key: "A", text: "Disable DTP using 'switchport nonegotiate' on trunk ports and force unused/user ports to static 'switchport mode access'." },
        { key: "B", text: "Change the trunk Native VLAN away from VLAN 1 to an unused dedicated VLAN (e.g., VLAN 99)." },
        { key: "C", text: "Shut down unused switchports and place them in an unused 'parking lot' VLAN." },
        { key: "D", text: "Leave all ports in 'dynamic desirable' mode." },
        { key: "E", text: "Assign all user PCs to the Native VLAN." },
        { key: "F", text: "Disable Spanning Tree on access ports." }
      ],
      correct: ["A", "B", "C"],
      explanation: "Preventing VLAN hopping requires disabling DTP, setting static access/trunk modes, moving Native VLAN off VLAN 1 (with no users in the native VLAN), and shutting down unused ports in a blackhole VLAN."
    },
    {
      id: "SRWE-35",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "CCNA v7 SRWE — CAPWAP Tunnels & Ports",
      ccnaV7Course: "SRWE",
      stem: "Which two UDP ports are used by CAPWAP between a Lightweight AP and a Cisco Wireless LAN Controller (WLC), and which tunnel is encrypted with DTLS by default?",
      options: [
        { key: "A", text: "UDP 5246 (Control — encrypted with DTLS by default) and UDP 5247 (Data — unencrypted by default)." },
        { key: "B", text: "UDP 1812 (Control) and UDP 1813 (Data — encrypted by default)." },
        { key: "C", text: "TCP 443 (Control) and TCP 22 (Data)." },
        { key: "D", text: "UDP 67 (Control) and UDP 68 (Data)." }
      ],
      correct: "A",
      explanation: "CAPWAP uses UDP 5246 for the DTLS-encrypted Control tunnel and UDP 5247 for the Data tunnel (optional DTLS data encryption can be enabled separately)."
    },
    {
      id: "SRWE-36",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "CCNA v7 SRWE — Autonomous vs Lightweight AP",
      ccnaV7Course: "SRWE",
      stem: "How does a Lightweight AP (CAPWAP) differ from an Autonomous AP in enterprise management?",
      options: [
        { key: "A", text: "A Lightweight AP requires no initial per-AP SSID config and is centrally controlled by a WLC via split-MAC CAPWAP; an Autonomous AP is standalone and configured individually." },
        { key: "B", text: "An Autonomous AP requires a WLC to broadcast SSIDs." },
        { key: "C", text: "A Lightweight AP cannot support WPA2-Enterprise." },
        { key: "D", text: "A Lightweight AP only operates on 2.4 GHz." }
      ],
      correct: "A",
      explanation: "Lightweight APs download their configuration and firmware automatically from a WLC over CAPWAP, allowing hundreds of APs to be managed centrally."
    },
    {
      id: "SRWE-37",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "CCNA v7 SRWE — BSS vs ESS Roaming",
      ccnaV7Course: "SRWE",
      stem: "When deploying multiple Access Points in an Extended Service Set (ESS) across an office floor, what two design rules ensure seamless client roaming? (Choose two.)",
      type: "multi",
      chooseCount: 2,
      options: [
        { key: "A", text: "Configure all APs with the SAME SSID and matching security settings." },
        { key: "B", text: "Provide 10% to 15% RF cell overlap using NON-OVERLAPPING channels (e.g., 1, 6, 11 on 2.4 GHz)." },
        { key: "C", text: "Assign every AP the exact same 2.4 GHz channel (Channel 6)." },
        { key: "D", text: "Give each AP a unique SSID name (Floor1-AP1, Floor1-AP2)." },
        { key: "E", text: "Leave zero overlap between adjacent AP coverage cells." }
      ],
      correct: ["A", "B"],
      explanation: "An ESS unites multiple BSS cells using the SAME SSID and security policy, with 10–15% cell overlap on non-overlapping RF channels so clients roam smoothly without dropping calls."
    },
    {
      id: "SRWE-38",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "CCNA v7 SRWE — CSMA/CA Wireless Media Access",
      ccnaV7Course: "SRWE",
      stem: "Why does Wi-Fi (IEEE 802.11) use CSMA/CA (Collision Avoidance) instead of Ethernet's CSMA/CD (Collision Detection)?",
      options: [
        { key: "A", text: "Wireless radios are half-duplex and cannot listen for collisions while simultaneously transmitting, so Wi-Fi uses RTS/CTS, random backoff, and ACKs to avoid collisions." },
        { key: "B", text: "Wi-Fi operates in full-duplex mode on all channels." },
        { key: "C", text: "CSMA/CA is only required for 5 GHz channels." },
        { key: "D", text: "Wireless frames do not contain MAC addresses." }
      ],
      correct: "A",
      explanation: "Because wireless RF is a shared half-duplex medium where a transmitting radio cannot detect collisions in real time, 802.11 uses CSMA/CA with explicit Layer 2 acknowledgments."
    },
    {
      id: "SRWE-39",
      sectionCode: "5.0",
      section: "5.0 Security Fundamentals",
      subtopic: "CCNA v7 SRWE — Wireless Threats (Evil Twin)",
      ccnaV7Course: "SRWE",
      stem: "An attacker sets up a laptop broadcasting the exact same SSID name ('CorpGuest') with a stronger signal near a coffee shop to trick users into connecting and intercept their credentials. What is this attack called?",
      options: [
        { key: "A", text: "Evil Twin (Rogue AP Man-in-the-Middle) attack" },
        { key: "B", text: "VLAN Hopping attack" },
        { key: "C", text: "STP Root Spoofing attack" },
        { key: "D", text: "DHCP Starvation attack" }
      ],
      correct: "A",
      explanation: "An Evil Twin mimics a legitimate SSID with higher signal strength to lure unsuspecting clients into a Man-in-the-Middle trap. Mitigation: WPA2/WPA3-Enterprise with server certificate validation + WLC Rogue AP detection."
    },
    {
      id: "SRWE-40",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "CCNA v7 SRWE — WLC Dynamic Interface Role",
      ccnaV7Course: "SRWE",
      stem: "Why does a Cisco WLC use Dynamic Interfaces (created under Controller > Interfaces)?",
      options: [
        { key: "A", text: "To map individual WLAN SSIDs to separate tagged client VLANs (e.g., Corp VLAN 30, Guest VLAN 40, Voice VLAN 50)." },
        { key: "B", text: "To establish OSPF neighbor adjacencies with Lightweight APs." },
        { key: "C", text: "To convert a Lightweight AP into an Autonomous AP." },
        { key: "D", text: "To replace the physical Ethernet ports on the WLC." }
      ],
      correct: "A",
      explanation: "Dynamic Interfaces act like virtual VLAN interfaces on the WLC so each WLAN SSID places its wireless users onto the correct enterprise VLAN/subnet."
    },
    {
      id: "SRWE-41",
      sectionCode: "3.0",
      section: "3.0 IP Connectivity",
      subtopic: "CCNA v7 SRWE — Routing Table Codes (C & L)",
      ccnaV7Course: "SRWE",
      stem: "On a Cisco IOS router with Gi0/0 configured as 192.168.10.1/24 (up/up), what do the 'C' and 'L' entries in 'show ip route' represent?",
      options: [
        { key: "A", text: "C = Directly Connected subnet (192.168.10.0/24); L = Local host interface IP (192.168.10.1/32)." },
        { key: "B", text: "C = Candidate default route; L = Link-Local IPv6 route." },
        { key: "C", text: "C = Cisco proprietary EIGRP; L = Learned static route." },
        { key: "D", text: "C = Classful summary; L = Loopback route only." }
      ],
      correct: "A",
      explanation: "IOS 15+ automatically installs two routes for every active IPv4 interface: 'C' for the connected subnet (/24) and 'L' (/32) for the router's own exact interface IP."
    },
    {
      id: "SRWE-42",
      sectionCode: "3.0",
      section: "3.0 IP Connectivity",
      subtopic: "CCNA v7 SRWE — Packet Forwarding Decision",
      ccnaV7Course: "SRWE",
      stem: "A router receives an IPv4 packet whose destination IP does NOT match any specific route in its routing table, and NO Gateway of Last Resort (0.0.0.0/0) is configured. What does the router do?",
      options: [
        { key: "A", text: "Drops the packet and sends an ICMP Destination Unreachable message back to the source." },
        { key: "B", text: "Floods the packet out all active router interfaces." },
        { key: "C", text: "Broadcasts an ARP Request for the destination IP." },
        { key: "D", text: "Forwards the packet back out the incoming interface." }
      ],
      correct: "A",
      explanation: "Unlike switches (which flood unknown MACs), routers NEVER flood unknown IP packets — with no matching route or default route, the packet is dropped and ICMP Unreachable is returned."
    },
    {
      id: "SRWE-43",
      sectionCode: "3.0",
      section: "3.0 IP Connectivity",
      subtopic: "CCNA v7 SRWE — Longest Prefix Match",
      ccnaV7Course: "SRWE",
      stem: "A router has these four routes in its table:\n• 172.16.0.0/16 via 10.0.0.1\n• 172.16.10.0/24 via 10.0.0.2\n• 172.16.10.0/26 via 10.0.0.3\n• 0.0.0.0/0 via 10.0.0.4\nWhich next-hop is selected for destination 172.16.10.50?",
      options: [
        { key: "A", text: "10.0.0.3 (matches 172.16.10.0/26 [.0–.63], the longest prefix match)." },
        { key: "B", text: "10.0.0.2 (172.16.10.0/24)." },
        { key: "C", text: "10.0.0.1 (172.16.0.0/16)." },
        { key: "D", text: "10.0.0.4 (default route)." }
      ],
      correct: "A",
      explanation: "172.16.10.50 matches all four prefixes, and /26 (26 matching bits) is the longest/most specific match — Longest Prefix Match ALWAYS wins."
    },
    {
      id: "SRWE-44",
      sectionCode: "3.0",
      section: "3.0 IP Connectivity",
      subtopic: "CCNA v7 SRWE — Equal-Cost Load Balancing",
      ccnaV7Course: "SRWE",
      stem: "When a router learns two paths to 10.50.0.0/24 through OSPF with the EXACT SAME Administrative Distance (110) and the EXACT SAME OSPF Cost (20), what does Cisco IOS do by default?",
      options: [
        { key: "A", text: "Installs BOTH routes in the routing table and performs Equal-Cost Load Balancing (up to 4 equal-cost paths by default)." },
        { key: "B", text: "Drops both routes to avoid a routing loop." },
        { key: "C", text: "Installs only the route with the higher next-hop IP address." },
        { key: "D", text: "Converts one route into a floating static route with AD 120." }
      ],
      correct: "A",
      explanation: "Cisco IOS supports Equal-Cost Load Balancing (ECMP) by default (up to 4 equal-cost paths in OSPF/EIGRP/RIP) whenever prefix, AD, and metric are identical."
    },
    {
      id: "SRWE-45",
      sectionCode: "3.0",
      section: "3.0 IP Connectivity",
      subtopic: "CCNA v7 SRWE — IPv4 Default Static Route",
      ccnaV7Course: "SRWE",
      stem: "Which command configures an IPv4 Default Static Route (Gateway of Last Resort) on a stub branch router pointing to ISP next-hop 203.0.113.1?",
      options: [
        { key: "A", text: "ip route 0.0.0.0 0.0.0.0 203.0.113.1" },
        { key: "B", text: "ip default-gateway 203.0.113.1" },
        { key: "C", text: "ip route 255.255.255.255 0.0.0.0 203.0.113.1" },
        { key: "D", text: "ipv6 route ::/0 203.0.113.1" }
      ],
      correct: "A",
      explanation: "'ip route 0.0.0.0 0.0.0.0 <next-hop>' creates a Layer 3 default static route ('S*') on a router. ('ip default-gateway' is for Layer 2 switches with IP routing disabled.)"
    },
    {
      id: "SRWE-46",
      sectionCode: "3.0",
      section: "3.0 IP Connectivity",
      subtopic: "CCNA v7 SRWE — Floating Static Backup Route",
      ccnaV7Course: "SRWE",
      stem: "A router uses OSPF (AD 110) as its primary routing protocol to reach HQ (10.1.0.0/16). Which command configures a floating static backup route via 198.51.100.2 that ONLY activates if OSPF fails?",
      options: [
        { key: "A", text: "ip route 10.1.0.0 255.255.0.0 198.51.100.2 120" },
        { key: "B", text: "ip route 10.1.0.0 255.255.0.0 198.51.100.2 5" },
        { key: "C", text: "ip route 10.1.0.0 255.255.0.0 198.51.100.2 90" },
        { key: "D", text: "ip route 10.1.0.0 255.255.0.0 198.51.100.2" }
      ],
      correct: "A",
      explanation: "To stay hidden behind OSPF (AD 110), the floating static route MUST have an Administrative Distance GREATER than 110 (such as 120). AD 1, 5, or 90 would override OSPF immediately!"
    },
    {
      id: "SRWE-47",
      sectionCode: "3.0",
      section: "3.0 IP Connectivity",
      subtopic: "CCNA v7 SRWE — IPv6 Static Route via Link-Local",
      ccnaV7Course: "SRWE",
      stem: "When configuring an IPv6 static route using a neighbor router's Link-Local next-hop address (fe80::2) on Gi0/0, why MUST you include the outgoing exit interface ('ipv6 route 2001:db8:2::/64 gigabitethernet 0/0 fe80::2')?",
      options: [
        { key: "A", text: "Because Link-Local addresses (fe80::2) are NOT globally unique and can exist on multiple interfaces — the router must know which link to send packets out." },
        { key: "B", text: "Because IPv6 static routes cannot use next-hop addresses at all." },
        { key: "C", text: "Because Link-Local addresses do not support NDP." },
        { key: "D", text: "Because 'ipv6 unicast-routing' ignores Link-Local routes." }
      ],
      correct: "A",
      explanation: "Since fe80::2 could be reused on every point-to-point interface, a fully specified IPv6 static route using a Link-Local next-hop MUST specify BOTH the egress interface AND the fe80:: next-hop."
    },
    {
      id: "SRWE-48",
      sectionCode: "3.0",
      section: "3.0 IP Connectivity",
      subtopic: "CCNA v7 SRWE — IPv4 & IPv6 Host Routes",
      ccnaV7Course: "SRWE",
      stem: "Which two commands configure exact host routes to a single IPv4 server (172.16.50.10) and a single IPv6 server (2001:db8:50::10)? (Choose two.)",
      type: "multi",
      chooseCount: 2,
      options: [
        { key: "A", text: "ip route 172.16.50.10 255.255.255.255 10.0.0.2" },
        { key: "B", text: "ipv6 route 2001:db8:50::10/128 2001:db8:1::2" },
        { key: "C", text: "ip route 172.16.50.10 255.255.255.0 10.0.0.2" },
        { key: "D", text: "ipv6 route 2001:db8:50::10/64 2001:db8:1::2" },
        { key: "E", text: "ip route 172.16.50.10 0.0.0.0 10.0.0.2" }
      ],
      correct: ["A", "B"],
      explanation: "Host routes match a single exact destination IP using /32 (255.255.255.255) in IPv4 and /128 in IPv6."
    },
    {
      id: "SRWE-49",
      sectionCode: "3.0",
      section: "3.0 IP Connectivity",
      subtopic: "CCNA v7 SRWE — Recursive vs Fully Specified Static Route",
      ccnaV7Course: "SRWE",
      stem: "Why is a next-hop IP (or fully specified exit-interface + next-hop IP) preferred over specifying ONLY an Ethernet exit interface ('ip route 10.2.0.0 255.255.0.0 gi0/0') on multi-access Ethernet networks?",
      options: [
        { key: "A", text: "Specifying only an Ethernet exit interface forces the router to send a separate ARP Request for EVERY remote destination IP (relying on Proxy ARP), wasting memory and CPU." },
        { key: "B", text: "Ethernet interfaces do not support static routes." },
        { key: "C", text: "Using an exit interface sets the Administrative Distance to 255." },
        { key: "D", text: "Next-hop IP routes bypass the CEF forwarding table." }
      ],
      correct: "A",
      explanation: "On multi-access Ethernet links, using only an exit interface makes the router think every destination IP is directly connected and ARP for each remote host. Always provide the next-hop IP (or both exit interface + next-hop IP)."
    },
    {
      id: "SRWE-50",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "CCNA v7 SRWE — Switch Routed Port (no switchport)",
      ccnaV7Course: "SRWE",
      stem: "An administrator wants to assign IP address 10.0.0.2/30 directly to physical uplink Gi0/1 on a Catalyst Layer 3 switch connecting to an edge router. Which command converts Gi0/1 from a Layer 2 switchport into a Layer 3 routed port?",
      options: [
        { key: "A", text: "no switchport" },
        { key: "B", text: "switchport mode routed" },
        { key: "C", text: "ip routing enable" },
        { key: "D", text: "no vlan 1" }
      ],
      correct: "A",
      explanation: "Entering 'no switchport' under interface Gi0/1 on a multilayer switch converts it to a dedicated Layer 3 routed port so you can configure 'ip address 10.0.0.2 255.255.255.252' directly on it."
    }
  ];

  const existingIds = new Set(window.CCNA_QUESTION_POOL.map((q) => q.id));
  SRWE_QUESTIONS.forEach((q) => {
    if (!existingIds.has(q.id)) {
      window.CCNA_QUESTION_POOL.push(q);
      existingIds.add(q.id);
    }
  });
})();
