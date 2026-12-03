// CCNA v7 — ENSA (Enterprise Networking, Security, and Automation) Original 50-Question Pack (ENSA-01 to ENSA-50)
// Appended cleanly to window.CCNA_QUESTION_POOL with ccnaV7Course: "ENSA"

(function () {
  window.CCNA_QUESTION_POOL = window.CCNA_QUESTION_POOL || [];

  const ENSA_QUESTIONS = [
    {
      id: "ENSA-01",
      sectionCode: "3.0",
      section: "3.0 IP Connectivity",
      subtopic: "CCNA v7 ENSA — OSPF Tables & SPF",
      ccnaV7Course: "ENSA",
      stem: "Which three operational tables does Single-Area OSPFv2 maintain on every participating router? (Choose three.)",
      type: "multi",
      chooseCount: 3,
      options: [
        { key: "A", text: "Neighbor Table (Adjacency Database — verified with 'show ip ospf neighbor')." },
        { key: "B", text: "Topology Table (Link-State Database / LSDB — verified with 'show ip ospf database')." },
        { key: "C", text: "Routing Table (Forwarding Database — verified with 'show ip route')." },
        { key: "D", text: "MAC Address Table (CAM Table)." },
        { key: "E", text: "DHCP Snooping Binding Table." },
        { key: "F", text: "NAT Translation Table." }
      ],
      correct: ["A", "B", "C"],
      explanation: "OSPF maintains 3 core tables: Neighbor Table (adjacent routers), LSDB/Topology Table (identical map across all Area 0 routers), and Routing Table (best SPF paths)."
    },
    {
      id: "ENSA-02",
      sectionCode: "3.0",
      section: "3.0 IP Connectivity",
      subtopic: "CCNA v7 ENSA — OSPF Router-ID Election",
      ccnaV7Course: "ENSA",
      stem: "An OSPF router has NO manual 'router-id' configured, two active Loopbacks (Lo0 = 10.1.1.1/32, Lo1 = 172.16.5.5/32), and two active physical interfaces (Gi0/0 = 192.168.100.1/24, Gi0/1 = 203.0.113.1/30). Which IP becomes the OSPF Router-ID?",
      options: [
        { key: "A", text: "172.16.5.5 (highest active Loopback IP beats any physical interface IP)." },
        { key: "B", text: "203.0.113.1 (highest physical IP)." },
        { key: "C", text: "10.1.1.1 (lowest Loopback IP)." },
        { key: "D", text: "192.168.100.1 (LAN interface IP)." }
      ],
      correct: "A",
      explanation: "OSPF Router-ID priority: 1) Manual 'router-id' → 2) Highest active Loopback IP (172.16.5.5 beats 10.1.1.1 AND beats higher physical IPs!) → 3) Highest active physical interface IP."
    },
    {
      id: "ENSA-03",
      sectionCode: "3.0",
      section: "3.0 IP Connectivity",
      subtopic: "CCNA v7 ENSA — OSPF DR/BDR Election & Priority 0",
      ccnaV7Course: "ENSA",
      stem: "On a shared multi-access Ethernet segment running OSPFv2, what does configuring 'ip ospf priority 0' on Router R3's Gi0/0 interface accomplish?",
      options: [
        { key: "A", text: "Makes R3 permanently ineligible to become DR or BDR (it remains DROTHER)." },
        { key: "B", text: "Forces R3 to win DR election immediately." },
        { key: "C", text: "Disables OSPF on Gi0/0 completely." },
        { key: "D", text: "Changes OSPF Hello timers to 0 seconds." }
      ],
      correct: "A",
      explanation: "OSPF interface priority ranges 0–255 (default 1). Higher wins DR/BDR; priority 0 excludes the router from DR/BDR election altogether."
    },
    {
      id: "ENSA-04",
      sectionCode: "3.0",
      section: "3.0 IP Connectivity",
      subtopic: "CCNA v7 ENSA — OSPF Cost & Reference Bandwidth",
      ccnaV7Course: "ENSA",
      stem: "With Cisco's default OSPF reference bandwidth of 100 Mbps, what OSPF cost is assigned to BOTH a 1 Gbps GigabitEthernet link and a 10 Gbps TenGigabitEthernet link, and how do you fix this?",
      options: [
        { key: "A", text: "Both get Cost = 1 (unable to differentiate 1G vs 10G); fix by configuring 'auto-cost reference-bandwidth 10000' (10 Gbps) consistently on all OSPF routers." },
        { key: "B", text: "1G gets Cost 10 and 10G gets Cost 1 automatically by default." },
        { key: "C", text: "10G links get Cost 0 and are dropped from OSPF." },
        { key: "D", text: "Fix by setting 'ip ospf priority 10000' on every interface." }
      ],
      correct: "A",
      explanation: "Because Cost = Ref BW / Interface BW (minimum 1), default 100 Mbps gives 100M, 1G, and 10G links all Cost = 1. Raising reference bandwidth to 10000 Mbps gives 10G = 1, 1G = 10, 100M = 100."
    },
    {
      id: "ENSA-05",
      sectionCode: "3.0",
      section: "3.0 IP Connectivity",
      subtopic: "CCNA v7 ENSA — OSPF Passive Interface",
      ccnaV7Course: "ENSA",
      stem: "What is the effect of configuring 'passive-interface gigabitethernet 0/1' under 'router ospf 1' on a router's LAN-facing interface?",
      options: [
        { key: "A", text: "The Gi0/1 subnet is STILL advertised into OSPF, but the router stops sending OSPF Hello packets and prevents OSPF neighbor formation on Gi0/1." },
        { key: "B", text: "The Gi0/1 subnet is completely removed from OSPF advertisements." },
        { key: "C", text: "Gi0/1 is administratively shut down." },
        { key: "D", text: "Gi0/1 stops forwarding user LAN traffic." }
      ],
      correct: "A",
      explanation: "'passive-interface' suppresses OSPF Hello packets on stub user LANs (saving bandwidth and blocking rogue OSPF routers) while still advertising the connected LAN subnet to OSPF neighbors."
    },
    {
      id: "ENSA-06",
      sectionCode: "3.0",
      section: "3.0 IP Connectivity",
      subtopic: "CCNA v7 ENSA — OSPF Default Route Propagation",
      ccnaV7Course: "ENSA",
      stem: "Edge Router R1 has a working static default route to the ISP ('ip route 0.0.0.0 0.0.0.0 203.0.113.1'). Which command under 'router ospf 1' propagates this default route to all internal OSPF routers as an O*E2 route?",
      options: [
        { key: "A", text: "default-information originate" },
        { key: "B", text: "network 0.0.0.0 255.255.255.255 area 0" },
        { key: "C", text: "ip ospf default-route advertise" },
        { key: "D", text: "redistribute connected subnets" }
      ],
      correct: "A",
      explanation: "'default-information originate' inside OSPF router config advertises R1's existing default route to every OSPF neighbor as an External Type 2 default route ('O*E2')."
    },
    {
      id: "ENSA-07",
      sectionCode: "3.0",
      section: "3.0 IP Connectivity",
      subtopic: "CCNA v7 ENSA — OSPF Point-to-Point Network Type",
      ccnaV7Course: "ENSA",
      stem: "Why do engineers configure 'ip ospf network point-to-point' on a GigabitEthernet link connecting strictly TWO routers?",
      options: [
        { key: "A", text: "Eliminates the unnecessary DR/BDR election and 40-second Wait timer, enabling faster OSPF convergence." },
        { key: "B", text: "Changes the OSPF Administrative Distance from 110 to 90." },
        { key: "C", text: "Encrypts OSPF Hellos with AES-256." },
        { key: "D", text: "Disables OSPF Hello packets on the WAN link." }
      ],
      correct: "A",
      explanation: "Ethernet interfaces default to OSPF Broadcast type (which triggers DR/BDR election). Setting 'ip ospf network point-to-point' on 2-router links skips DR/BDR election for faster convergence."
    },
    {
      id: "ENSA-08",
      sectionCode: "3.0",
      section: "3.0 IP Connectivity",
      subtopic: "CCNA v7 ENSA — OSPF 2-Way State Normal Behavior",
      ccnaV7Course: "ENSA",
      stem: "On a 4-router broadcast Ethernet LAN running OSPF, two DROTHER routers (R3 and R4) show '2WAY/DROTHER' toward each other in 'show ip ospf neighbor', while showing 'FULL/DR' and 'FULL/BDR' toward R1 and R2. Is this a fault?",
      options: [
        { key: "A", text: "No — 2WAY/DROTHER is completely normal between two DROTHER routers because DROTHERs only form FULL adjacencies with the DR and BDR." },
        { key: "B", text: "Yes — R3 and R4 have an IP MTU mismatch." },
        { key: "C", text: "Yes — R3 and R4 have mismatched Hello timers." },
        { key: "D", text: "Yes — R3 and R4 are in different OSPF areas." }
      ],
      correct: "A",
      explanation: "To reduce LSA flooding on broadcast LANs, DROTHER routers form FULL adjacencies ONLY with the DR and BDR; DROTHER-to-DROTHER relationships stay permanently in 2-Way state."
    },
    {
      id: "ENSA-09",
      sectionCode: "3.0",
      section: "3.0 IP Connectivity",
      subtopic: "CCNA v7 ENSA — OSPF Multicast Addresses",
      ccnaV7Course: "ENSA",
      stem: "On an OSPF multi-access Ethernet segment, which multicast IPv4 address do DROTHER routers use to send LSUs to the DR/BDR, and which address does the DR use to flood LSUs to all OSPF routers?",
      options: [
        { key: "A", text: "DROTHERs send to 224.0.0.6 (AllDRouters); DR floods to 224.0.0.5 (AllSPFRouters)." },
        { key: "B", text: "DROTHERs send to 224.0.0.10; DR floods to 224.0.0.9." },
        { key: "C", text: "DROTHERs send to 224.0.0.2; DR floods to 224.0.0.18." },
        { key: "D", text: "Both use broadcast 255.255.255.255." }
      ],
      correct: "A",
      explanation: "OSPF uses 224.0.0.6 (AllDRouters) for DROTHER → DR/BDR updates, and 224.0.0.5 (AllSPFRouters) for Hellos and DR → All OSPF routers flooding."
    },
    {
      id: "ENSA-10",
      sectionCode: "5.0",
      section: "5.0 Security Fundamentals",
      subtopic: "CCNA v7 ENSA — CIA Security Triad",
      ccnaV7Course: "ENSA",
      stem: "Which security goal of the CIA Triad is guaranteed by hashing algorithms like SHA-256 and HMAC?",
      options: [
        { key: "A", text: "Integrity (verifying that data was not altered in transit)." },
        { key: "B", text: "Confidentiality (hiding data via encryption)." },
        { key: "C", text: "Availability (ensuring redundant uptime)." },
        { key: "D", text: "Accounting (logging session duration)." }
      ],
      correct: "A",
      explanation: "Confidentiality = Encryption (AES), Integrity = Hashing/HMAC (SHA-256), Availability = Redundancy/DDoS protection (HSRP, dual ISPs)."
    },
    {
      id: "ENSA-11",
      sectionCode: "5.0",
      section: "5.0 Security Fundamentals",
      subtopic: "CCNA v7 ENSA — Symmetric vs Asymmetric Encryption",
      ccnaV7Course: "ENSA",
      stem: "Why do IPsec and TLS use BOTH Asymmetric encryption (RSA/DH) and Symmetric encryption (AES)?",
      options: [
        { key: "A", text: "Asymmetric cryptography securely authenticates peers and exchanges session keys, while fast Symmetric cryptography (AES) encrypts the bulk user data." },
        { key: "B", text: "Symmetric encryption uses public/private key pairs while Asymmetric uses a single shared key." },
        { key: "C", text: "Asymmetric encryption is faster than AES for gigabit VPN tunnels." },
        { key: "D", text: "AES can only encrypt digital certificates." }
      ],
      correct: "A",
      explanation: "Asymmetric algorithms (RSA, ECDSA, Diffie-Hellman) solve key distribution & identity verification but are CPU-heavy; Symmetric AES encrypts bulk traffic at line speed."
    },
    {
      id: "ENSA-12",
      sectionCode: "5.0",
      section: "5.0 Security Fundamentals",
      subtopic: "CCNA v7 ENSA — Social Engineering & Phishing",
      ccnaV7Course: "ENSA",
      stem: "An attacker sends a highly customized email pretending to be the company CFO to a specific payroll manager requesting an urgent wire transfer. What attack is this?",
      options: [
        { key: "A", text: "Spear Phishing (or Whaling / Business Email Compromise)" },
        { key: "B", text: "SQL Injection" },
        { key: "C", text: "ARP Cache Poisoning" },
        { key: "D", text: "Smurf Amplification Attack" }
      ],
      correct: "A",
      explanation: "Spear phishing targets specific individuals or departments using tailored research (whaling specifically targets high-level executives)."
    },
    {
      id: "ENSA-13",
      sectionCode: "5.0",
      section: "5.0 Security Fundamentals",
      subtopic: "CCNA v7 ENSA — IPS vs IDS",
      ccnaV7Course: "ENSA",
      stem: "What is the key deployment and operational difference between an inline IPS (Intrusion Prevention System) and a passive IDS (Intrusion Detection System)?",
      options: [
        { key: "A", text: "An IPS sits INLINE in the traffic path and actively drops malicious packets in real time; an IDS inspects a SPAN/mirrored copy out-of-band and only generates alerts." },
        { key: "B", text: "An IDS drops malicious traffic inline while an IPS only logs alerts." },
        { key: "C", text: "An IPS operates strictly at Layer 1 while an IDS operates at Layer 7." },
        { key: "D", text: "An IDS replaces the enterprise router." }
      ],
      correct: "A",
      explanation: "IPS = Inline, active blocking/prevention. IDS = Passive (via switch SPAN port/tap), monitoring and alerting only."
    },
    {
      id: "ENSA-14",
      sectionCode: "5.0",
      section: "5.0 Security Fundamentals",
      subtopic: "CCNA v7 ENSA — Multi-Factor Authentication (MFA)",
      ccnaV7Course: "ENSA",
      stem: "Which login sequence genuinely satisfies Multi-Factor Authentication (MFA)?",
      options: [
        { key: "A", text: "Entering a username and password (something you know) plus approving a push notification on a registered smartphone app (something you have)." },
        { key: "B", text: "Entering a password and then answering a secret security question (both are 'something you know')." },
        { key: "C", text: "Entering a username/password twice on two screens." },
        { key: "D", text: "Swiping an ID badge and tapping a hardware key fob (both are 'something you have')." }
      ],
      correct: "A",
      explanation: "MFA requires at least TWO DIFFERENT factor categories: Something you know (password/PIN), Something you have (phone app/token), or Something you are (fingerprint/biometrics)."
    },
    {
      id: "ENSA-15",
      sectionCode: "5.0",
      section: "5.0 Security Fundamentals",
      subtopic: "CCNA v7 ENSA — Standard vs Extended ACL Placement",
      ccnaV7Course: "ENSA",
      stem: "According to Cisco ACL best practices, where should Standard IPv4 ACLs and Extended IPv4 ACLs be placed in a routed network?",
      options: [
        { key: "A", text: "Standard ACLs as close to the DESTINATION as possible; Extended ACLs as close to the SOURCE as possible." },
        { key: "B", text: "Standard ACLs close to the SOURCE; Extended ACLs close to the DESTINATION." },
        { key: "C", text: "Both Standard and Extended ACLs strictly on the Internet ISP router." },
        { key: "D", text: "Standard ACLs outbound only; Extended ACLs never inbound." }
      ],
      correct: "A",
      explanation: "Standard ACLs filter ONLY by source IP, so placing them near the source would block that host from reaching ALL destinations; place them near the destination. Extended ACLs match exact src/dst/port, so place them near the source to drop unwanted traffic immediately."
    },
    {
      id: "ENSA-16",
      sectionCode: "5.0",
      section: "5.0 Security Fundamentals",
      subtopic: "CCNA v7 ENSA — ACL Wildcard Mask Calculation",
      ccnaV7Course: "ENSA",
      stem: "Which ACL wildcard mask accurately matches the entire 192.168.32.0/22 subnet (192.168.32.0 – 192.168.35.255)?",
      options: [
        { key: "A", text: "0.0.3.255" },
        { key: "B", text: "0.0.0.255" },
        { key: "C", text: "0.0.7.255" },
        { key: "D", text: "255.255.252.0" }
      ],
      correct: "A",
      explanation: "Subnet mask /22 is 255.255.252.0. Subtracting from 255.255.255.255 yields wildcard mask 0.0.3.255."
    },
    {
      id: "ENSA-17",
      sectionCode: "5.0",
      section: "5.0 Security Fundamentals",
      subtopic: "CCNA v7 ENSA — ACL Top-Down Order & Implicit Deny",
      ccnaV7Course: "ENSA",
      stem: "An administrator writes Extended ACL 101 containing ONLY the line 'access-list 101 deny tcp 10.1.1.0 0.0.0.255 any eq 23' and applies it inbound on Gi0/0. What happens to HTTP, HTTPS, and DNS traffic from 10.1.1.0/24?",
      options: [
        { key: "A", text: "ALL traffic is dropped because of the invisible implicit 'deny ip any any' at the end of every ACL." },
        { key: "B", text: "HTTP, HTTPS, and DNS pass normally while only Telnet is blocked." },
        { key: "C", text: "Only UDP traffic is permitted." },
        { key: "D", text: "The router rejects applying an ACL with only deny entries." }
      ],
      correct: "A",
      explanation: "Every Cisco ACL ends with an implicit 'deny any'. An ACL must contain at least one 'permit' statement (e.g., 'access-list 101 permit ip any any') or ALL traffic will be blocked."
    },
    {
      id: "ENSA-18",
      sectionCode: "5.0",
      section: "5.0 Security Fundamentals",
      subtopic: "CCNA v7 ENSA — Named ACL Sequence Editing",
      ccnaV7Course: "ENSA",
      stem: "A named ACL 'WEB_FILTER' has sequence 10 ('permit tcp any host 10.1.1.10 eq 443') and sequence 20 ('permit ip any any'). How can you insert a rule denying host 192.168.5.50 BEFORE sequence 10 without deleting the whole ACL?",
      options: [
        { key: "A", text: "Enter 'ip access-list extended WEB_FILTER' and add '5 deny ip host 192.168.5.50 any'." },
        { key: "B", text: "Add '30 deny ip host 192.168.5.50 any' at the bottom." },
        { key: "C", text: "Run 'no ip access-list extended WEB_FILTER' first." },
        { key: "D", text: "Cisco IOS does not allow inserting lines by sequence number." }
      ],
      correct: "A",
      explanation: "Named (and modern numbered) ACLs increment sequence numbers by 10 (10, 20, 30...), allowing you to insert new entries like sequence 5 right at the top!"
    },
    {
      id: "ENSA-19",
      sectionCode: "5.0",
      section: "5.0 Security Fundamentals",
      subtopic: "CCNA v7 ENSA — Applying ACL to VTY Lines",
      ccnaV7Course: "ENSA",
      stem: "Which command applies Standard ACL 'ADMIN_ONLY' inbound to VTY lines 0 through 15 to restrict SSH management access?",
      options: [
        { key: "A", text: "access-class ADMIN_ONLY in" },
        { key: "B", text: "ip access-group ADMIN_ONLY in" },
        { key: "C", text: "transport input ADMIN_ONLY" },
        { key: "D", text: "login access-list ADMIN_ONLY" }
      ],
      correct: "A",
      explanation: "Physical/SVI interfaces use 'ip access-group <acl> in|out', whereas VTY lines ALWAYS use 'access-class <acl> in'."
    },
    {
      id: "ENSA-20",
      sectionCode: "4.0",
      section: "4.0 IP Services",
      subtopic: "CCNA v7 ENSA — NAT Inside Local vs Inside Global",
      ccnaV7Course: "ENSA",
      stem: "Internal workstation 192.168.10.25 accesses public web server 198.51.100.80 through an edge router performing PAT using public WAN IP 203.0.113.5. Which NAT term describes 192.168.10.25 and which describes 203.0.113.5?",
      options: [
        { key: "A", text: "192.168.10.25 = Inside Local; 203.0.113.5 = Inside Global." },
        { key: "B", text: "192.168.10.25 = Inside Global; 203.0.113.5 = Outside Global." },
        { key: "C", text: "192.168.10.25 = Outside Local; 203.0.113.5 = Inside Local." },
        { key: "D", text: "192.168.10.25 = Inside Local; 203.0.113.5 = Outside Local." }
      ],
      correct: "A",
      explanation: "Inside Local = private IP of internal host (192.168.10.25). Inside Global = translated public IP representing that internal host on the Internet (203.0.113.5). Outside Global = external server's public IP (198.51.100.80)."
    },
    {
      id: "ENSA-21",
      sectionCode: "4.0",
      section: "4.0 IP Services",
      subtopic: "CCNA v7 ENSA — PAT Overload Keyword",
      ccnaV7Course: "ENSA",
      stem: "An administrator configures 'ip nat inside source list 1 interface gigabitethernet 0/1' WITHOUT the 'overload' keyword. What happens when multiple internal hosts attempt to browse the Internet simultaneously?",
      options: [
        { key: "A", text: "Only ONE internal host can be translated at a time (or PAT fails to multiplex ports) until 'overload' is added." },
        { key: "B", text: "All internal hosts share Gi0/1 automatically without 'overload'." },
        { key: "C", text: "The router converts it into Static NAT automatically." },
        { key: "D", text: "Gi0/1 shuts down immediately." }
      ],
      correct: "A",
      explanation: "The 'overload' keyword enables Port Address Translation (PAT), tracking unique Layer 4 source ports so thousands of private hosts can share one public IP."
    },
    {
      id: "ENSA-22",
      sectionCode: "4.0",
      section: "4.0 IP Services",
      subtopic: "CCNA v7 ENSA — Static NAT for DMZ Servers",
      ccnaV7Course: "ENSA",
      stem: "Which type of NAT creates a permanent one-to-one mapping so external Internet users can initiate inbound HTTPS connections to an internal DMZ web server?",
      options: [
        { key: "A", text: "Static NAT ('ip nat inside source static <private-ip> <public-ip>')" },
        { key: "B", text: "Dynamic NAT pool" },
        { key: "C", text: "PAT Overload" },
        { key: "D", text: "NAT64" }
      ],
      correct: "A",
      explanation: "Static NAT provides a permanent, predictable 1-to-1 public-to-private mapping needed for externally reachable DMZ servers."
    },
    {
      id: "ENSA-23",
      sectionCode: "4.0",
      section: "4.0 IP Services",
      subtopic: "CCNA v7 ENSA — NAT Verification Commands",
      ccnaV7Course: "ENSA",
      stem: "Which command shows the active Inside Local ↔ Inside Global mappings currently translated by a Cisco NAT router?",
      options: [
        { key: "A", text: "show ip nat translations" },
        { key: "B", text: "show ip route nat" },
        { key: "C", text: "show ip arp nat" },
        { key: "D", text: "show access-lists nat" }
      ],
      correct: "A",
      explanation: "'show ip nat translations' displays every active Static, Dynamic, and PAT translation entry; 'show ip nat statistics' shows hit/miss counters and inside/outside interfaces."
    },
    {
      id: "ENSA-24",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ENSA — WAN Technologies (MPLS vs Broadband)",
      ccnaV7Course: "ENSA",
      stem: "Which private Service Provider WAN technology uses short fixed-length labels to forward enterprise IPv4, IPv6, and Layer 2 VPN traffic with guaranteed QoS SLAs across an ISP core?",
      options: [
        { key: "A", text: "MPLS (Multiprotocol Label Switching)" },
        { key: "B", text: "DOCSIS Cable Broadband" },
        { key: "C", text: "ADSL" },
        { key: "D", text: "Dial-up PSTN" }
      ],
      correct: "A",
      explanation: "MPLS is a private SP WAN technology that forwards packets based on MPLS labels, supporting any Layer 3 protocol and strict enterprise QoS/SLA commitments."
    },
    {
      id: "ENSA-25",
      sectionCode: "5.0",
      section: "5.0 Security Fundamentals",
      subtopic: "CCNA v7 ENSA — Site-to-Site IPsec vs Remote-Access SSL VPN",
      ccnaV7Course: "ENSA",
      stem: "A company has 50 traveling sales employees using laptops from hotels and airports who need encrypted access to HQ resources. Which VPN type is designed for this use case?",
      options: [
        { key: "A", text: "Remote-Access TLS/SSL VPN (using a client like Cisco Secure Client / AnyConnect or web browser over TCP 443)." },
        { key: "B", text: "Site-to-Site IPsec VPN configured on every hotel's router." },
        { key: "C", text: "Unencrypted GRE tunnel." },
        { key: "D", text: "Dedicated MPLS leased line to every hotel." }
      ],
      correct: "A",
      explanation: "Remote-Access SSL/TLS VPNs serve mobile/remote individual users dynamically over standard HTTPS (TCP 443). Site-to-Site IPsec connects fixed branch offices to HQ."
    },
    {
      id: "ENSA-26",
      sectionCode: "5.0",
      section: "5.0 Security Fundamentals",
      subtopic: "CCNA v7 ENSA — IPsec ESP vs AH",
      ccnaV7Course: "ENSA",
      stem: "Why is IPsec ESP (Encapsulating Security Payload — IP Protocol 50) preferred over AH (Authentication Header — IP Protocol 51) for modern enterprise VPNs?",
      options: [
        { key: "A", text: "ESP provides BOTH confidentiality (encryption) and integrity/authentication, whereas AH provides NO encryption at all." },
        { key: "B", text: "AH encrypts the entire IP packet while ESP only hashes headers." },
        { key: "C", text: "ESP uses UDP port 80 while AH uses TCP port 23." },
        { key: "D", text: "AH cannot work with IPv4." }
      ],
      correct: "A",
      explanation: "ESP (Protocol 50) provides encryption (confidentiality) + authentication + integrity + anti-replay. AH (Protocol 51) does NOT encrypt payload data and breaks across NAT."
    },
    {
      id: "ENSA-27",
      sectionCode: "3.0",
      section: "3.0 IP Connectivity",
      subtopic: "CCNA v7 ENSA — GRE Tunnel Characteristics",
      ccnaV7Course: "ENSA",
      stem: "Why is a GRE (Generic Routing Encapsulation) tunnel often paired WITH IPsec ('GRE over IPsec') between HQ and Branch routers?",
      options: [
        { key: "A", text: "GRE can encapsulate multicast routing protocols (like OSPF/EIGRP) and IPv6, while IPsec adds strong encryption that plain GRE lacks." },
        { key: "B", text: "GRE provides AES-256 encryption while IPsec carries multicast OSPF." },
        { key: "C", text: "GRE eliminates the need for IP addresses on WAN links." },
        { key: "D", text: "IPsec cannot traverse fiber-optic links without GRE." }
      ],
      correct: "A",
      explanation: "Plain GRE supports multicast/routing protocols (OSPF, EIGRP) but sends data in CLEAR TEXT; pairing GRE inside IPsec gives both dynamic routing support AND encrypted security."
    },
    {
      id: "ENSA-28",
      sectionCode: "4.0",
      section: "4.0 IP Services",
      subtopic: "CCNA v7 ENSA — QoS Voice Traffic Targets",
      ccnaV7Course: "ENSA",
      stem: "What are Cisco's recommended maximum QoS thresholds for enterprise VoIP (Voice) traffic to maintain crystal-clear call quality?",
      options: [
        { key: "A", text: "One-way Latency ≤ 150 ms, Jitter ≤ 30 ms, Packet Loss ≤ 1%" },
        { key: "B", text: "One-way Latency ≤ 500 ms, Jitter ≤ 150 ms, Packet Loss ≤ 5%" },
        { key: "C", text: "One-way Latency ≤ 1000 ms, Jitter ≤ 200 ms, Packet Loss ≤ 10%" },
        { key: "D", text: "Voice has no jitter or latency sensitivity because it uses TCP." }
      ],
      correct: "A",
      explanation: "Memorize Cisco's VoIP QoS targets: Latency ≤ 150 ms, Jitter (delay variation) ≤ 30 ms, Packet Loss ≤ 1%, marked with DSCP EF (46) / CoS 5."
    },
    {
      id: "ENSA-29",
      sectionCode: "4.0",
      section: "4.0 IP Services",
      subtopic: "CCNA v7 ENSA — QoS LLQ & CBWFQ",
      ccnaV7Course: "ENSA",
      stem: "Which Cisco QoS queuing mechanism adds a strict-priority queue (for delay-sensitive Voice) on top of Class-Based Weighted Fair Queuing (CBWFQ)?",
      options: [
        { key: "A", text: "LLQ (Low Latency Queuing)" },
        { key: "B", text: "FIFO (First-In, First-Out)" },
        { key: "C", text: "WRED (Weighted Random Early Detection)" },
        { key: "D", text: "Tail Drop" }
      ],
      correct: "A",
      explanation: "LLQ combines a strict-priority queue (ensuring Voice packets are always sent first with bounded bandwidth) with CBWFQ for other traffic classes."
    },
    {
      id: "ENSA-30",
      sectionCode: "4.0",
      section: "4.0 IP Services",
      subtopic: "CCNA v7 ENSA — QoS Policing vs Shaping",
      ccnaV7Course: "ENSA",
      stem: "How does Traffic Shaping handle packets that exceed a configured bandwidth rate compared to Traffic Policing?",
      options: [
        { key: "A", text: "Shaping buffers/queues excess packets and delays them to smooth outbound bursts; Policing immediately drops (or re-marks) excess packets." },
        { key: "B", text: "Policing queues excess packets while Shaping drops them immediately." },
        { key: "C", text: "Shaping can only be applied inbound while Policing is outbound only." },
        { key: "D", text: "Both Policing and Shaping discard 100% of UDP traffic." }
      ],
      correct: "A",
      explanation: "Shaping smooths bursts by buffering excess packets in a queue (applied outbound on WAN links). Policing enforces a hard limit by dropping or re-marking excess packets (commonly used by ISPs inbound)."
    },
    {
      id: "ENSA-31",
      sectionCode: "4.0",
      section: "4.0 IP Services",
      subtopic: "CCNA v7 ENSA — QoS Trust Boundary & DSCP EF",
      ccnaV7Course: "ENSA",
      stem: "Where should QoS classification and marking (the Trust Boundary) be established in an enterprise campus, and what DSCP Per-Hop Behavior (PHB) marks VoIP voice bearer packets?",
      options: [
        { key: "A", text: "As close to the traffic source as possible (IP phone or access switchport); VoIP uses DSCP EF (Expedited Forwarding, value 46)." },
        { key: "B", text: "Only on the Internet WAN router; VoIP uses DSCP CS0 (0)." },
        { key: "C", text: "At the core router only; VoIP uses DSCP AF11." },
        { key: "D", text: "Inside the user's web browser; VoIP uses DSCP BE." }
      ],
      correct: "A",
      explanation: "Mark traffic as close to the edge/source as possible (trusting Cisco IP phones or marking at the access switch) so QoS policies protect Voice (DSCP EF / 46) across the entire network."
    },
    {
      id: "ENSA-32",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "CCNA v7 ENSA — CDP vs LLDP",
      ccnaV7Course: "ENSA",
      stem: "A Cisco Catalyst switch connects directly to a non-Cisco Juniper switch on Gi0/2. Which Layer 2 neighbor discovery protocol should be enabled to exchange device identity and interface info, and what is its default state on Cisco IOS?",
      options: [
        { key: "A", text: "LLDP (IEEE 802.1AB — disabled by default on Cisco IOS; enable globally with 'lldp run')." },
        { key: "B", text: "CDP (open standard — disabled by default)." },
        { key: "C", text: "ARP (enabled only on trunks)." },
        { key: "D", text: "OSPF Hello (Layer 2 only)." }
      ],
      correct: "A",
      explanation: "CDP is Cisco-proprietary (enabled by default). LLDP (IEEE 802.1AB) is vendor-neutral and disabled by default on Cisco IOS ('lldp run' enables it globally)."
    },
    {
      id: "ENSA-33",
      sectionCode: "4.0",
      section: "4.0 IP Services",
      subtopic: "CCNA v7 ENSA — NTP Stratum Hierarchy",
      ccnaV7Course: "ENSA",
      stem: "Router R1 synchronizes its clock directly to a Stratum 1 GPS time server. Router R2 syncs to R1, and Switch SW1 syncs to R2. What NTP Stratum levels are R1, R2, and SW1?",
      options: [
        { key: "A", text: "R1 = Stratum 2, R2 = Stratum 3, SW1 = Stratum 4." },
        { key: "B", text: "R1 = Stratum 1, R2 = Stratum 1, SW1 = Stratum 1." },
        { key: "C", text: "R1 = Stratum 0, R2 = Stratum 1, SW1 = Stratum 2." },
        { key: "D", text: "R1 = Stratum 16, R2 = Stratum 15, SW1 = Stratum 14." }
      ],
      correct: "A",
      explanation: "Each hop away from the Stratum 0 authoritative clock increments the Stratum number by 1 (max valid = 15; Stratum 16 = unsynchronized)."
    },
    {
      id: "ENSA-34",
      sectionCode: "4.0",
      section: "4.0 IP Services",
      subtopic: "CCNA v7 ENSA — Syslog Severity Levels",
      ccnaV7Course: "ENSA",
      stem: "An administrator configures 'logging trap errors' (level 3) on Router R1. Which Syslog severity levels will be forwarded to the Syslog server?",
      options: [
        { key: "A", text: "Levels 0 (Emergencies), 1 (Alerts), 2 (Critical), and 3 (Errors)." },
        { key: "B", text: "Level 3 (Errors) ONLY." },
        { key: "C", text: "Levels 3, 4, 5, 6, and 7." },
        { key: "D", text: "Levels 5, 6, and 7 only." }
      ],
      correct: "A",
      explanation: "Syslog logs the configured severity level AND all lower-numbered (more severe) levels: 'logging trap errors' (3) sends levels 0, 1, 2, and 3."
    },
    {
      id: "ENSA-35",
      sectionCode: "4.0",
      section: "4.0 IP Services",
      subtopic: "CCNA v7 ENSA — SNMPv3 Security & MIB",
      ccnaV7Course: "ENSA",
      stem: "What is the role of the MIB (Management Information Base) in SNMP, and which SNMPv3 security level provides BOTH HMAC-SHA authentication AND AES encryption?",
      options: [
        { key: "A", text: "MIB organizes device variables hierarchically by OIDs; SNMPv3 'authPriv' provides both authentication and encryption." },
        { key: "B", text: "MIB stores Syslog alerts; SNMPv2c provides AES encryption." },
        { key: "C", text: "MIB holds OSPF LSAs; SNMPv3 'noAuthNoPriv' encrypts payloads." },
        { key: "D", text: "MIB translates private IPs; SNMPv3 'authNoPriv' encrypts passwords." }
      ],
      correct: "A",
      explanation: "The MIB is a tree-structured database of managed objects identified by OIDs. SNMPv3 'authPriv' is the highest security level (authentication + encryption)."
    },
    {
      id: "ENSA-36",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ENSA — 2-Tier vs 3-Tier & Spine-Leaf Design",
      ccnaV7Course: "ENSA",
      stem: "Why is a Spine-Leaf data center topology preferred over a traditional 3-Tier (Access/Distribution/Core) campus topology for high-volume east-west server traffic?",
      options: [
        { key: "A", text: "Every Leaf switch connects directly to every Spine switch, guaranteeing predictable low-latency 2-hop east-west paths with equal-cost Layer 3 load balancing and zero STP-blocked links." },
        { key: "B", text: "Spine switches connect directly to end-user laptops via Wi-Fi." },
        { key: "C", text: "Leaf switches connect directly to each other in a daisy-chain ring." },
        { key: "D", text: "Spine-Leaf topologies eliminate the need for IP addresses." }
      ],
      correct: "A",
      explanation: "In a Spine-Leaf fabric, every Leaf uplinks to every Spine (never Leaf-to-Leaf or Spine-to-Spine), giving uniform hop count, massive east-west bandwidth, and horizontal scalability."
    },
    {
      id: "ENSA-37",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ENSA — Collapsed Core (2-Tier)",
      ccnaV7Course: "ENSA",
      stem: "In a small-to-medium campus 2-Tier (Collapsed Core) design, which two layers of the traditional 3-Tier hierarchical model are combined onto the same high-performance multilayer switches?",
      options: [
        { key: "A", text: "Distribution and Core layers" },
        { key: "B", text: "Access and WAN layers" },
        { key: "C", text: "Physical and Application layers" },
        { key: "D", text: "Access and Core layers (skipping Distribution)" }
      ],
      correct: "A",
      explanation: "A 2-Tier Collapsed Core merges the Distribution and Core functions into one redundant pair of multilayer switches while keeping dedicated Access switches for endpoints."
    },
    {
      id: "ENSA-38",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ENSA — Troubleshooting Methodologies",
      ccnaV7Course: "ENSA",
      stem: "A technician starts troubleshooting a web browsing complaint by testing Layer 3 connectivity with 'ping 8.8.8.8'. When the ping succeeds, they move UP to DNS and HTTP; if it failed, they would move DOWN to Layer 1/2. Which troubleshooting methodology is this?",
      options: [
        { key: "A", text: "Divide-and-Conquer" },
        { key: "B", text: "Bottom-Up" },
        { key: "C", text: "Top-Down" },
        { key: "D", text: "Shoot-from-the-Hip" }
      ],
      correct: "A",
      explanation: "Divide-and-Conquer starts in the middle of the OSI stack (typically Layer 3 ping) to eliminate half the layers immediately, then moves up or down based on the test result."
    },
    {
      id: "ENSA-39",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ENSA — Type 1 vs Type 2 Hypervisors",
      ccnaV7Course: "ENSA",
      stem: "What distinguishes a Type 1 (Bare-Metal) hypervisor such as VMware ESXi or KVM from a Type 2 (Hosted) hypervisor such as VirtualBox?",
      options: [
        { key: "A", text: "A Type 1 hypervisor installs directly onto physical server hardware with direct hardware access for enterprise performance; Type 2 runs as an app on top of a host OS (Windows/macOS)." },
        { key: "B", text: "A Type 2 hypervisor is required for enterprise production data centers." },
        { key: "C", text: "A Type 1 hypervisor can only run ONE virtual machine at a time." },
        { key: "D", text: "Type 1 hypervisors do not support virtual switches (vSwitches)." }
      ],
      correct: "A",
      explanation: "Type 1 (Bare-Metal: ESXi, Hyper-V Server, KVM) runs directly on hardware for maximum performance and reliability; Type 2 (VirtualBox, VMware Workstation) runs on top of an existing desktop OS."
    },
    {
      id: "ENSA-40",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "CCNA v7 ENSA — Cloud Models (IaaS, PaaS, SaaS)",
      ccnaV7Course: "ENSA",
      stem: "Which cloud service model provides virtualized servers, storage, and virtual networking (VPCs) while leaving operating systems and applications for the customer to manage?",
      options: [
        { key: "A", text: "IaaS (Infrastructure as a Service — e.g., AWS EC2, Azure VMs)" },
        { key: "B", text: "SaaS (Software as a Service — e.g., Microsoft 365, Webex)" },
        { key: "C", text: "PaaS (Platform as a Service — e.g., Google App Engine)" },
        { key: "D", text: "FaaS (Function as a Service)" }
      ],
      correct: "A",
      explanation: "IaaS rents raw virtual infrastructure (compute/storage/network); PaaS manages the OS & runtime for developers; SaaS delivers ready-to-use software directly to end users."
    },
    {
      id: "ENSA-41",
      sectionCode: "6.0",
      section: "6.0 Automation & Programmability",
      subtopic: "CCNA v7 ENSA — JSON Syntax Validation",
      ccnaV7Course: "ENSA",
      stem: "Which snippet is syntactically VALID JSON representing a router interface object?",
      options: [
        { key: "A", text: "{\"name\": \"Gi0/0\", \"enabled\": true, \"mtu\": 1500}" },
        { key: "B", text: "{'name': 'Gi0/0', 'enabled': true, 'mtu': 1500}" },
        { key: "C", text: "{name: \"Gi0/0\", \"enabled\": true, \"mtu\": 1500,}" },
        { key: "D", text: "[\"name\" => \"Gi0/0\", \"mtu\" => 1500]" }
      ],
      correct: "A",
      explanation: "Strict JSON requires double quotes around ALL keys and strings, NO trailing commas, and unquoted booleans/numbers (true, false, 1500)."
    },
    {
      id: "ENSA-42",
      sectionCode: "6.0",
      section: "6.0 Automation & Programmability",
      subtopic: "CCNA v7 ENSA — YAML vs XML vs JSON",
      ccnaV7Course: "ENSA",
      stem: "Which data serialization format relies on whitespace indentation (spaces, never tabs) and hyphens ('-') for lists, and is used by Ansible Playbooks?",
      options: [
        { key: "A", text: "YAML" },
        { key: "B", text: "XML" },
        { key: "C", text: "JSON" },
        { key: "D", text: "CSV" }
      ],
      correct: "A",
      explanation: "YAML (Yet Another Markup Language) is human-readable, uses indentation for hierarchy and leading dashes for list items, and powers Ansible Playbooks. XML uses <tags>; JSON uses { } and [ ]."
    },
    {
      id: "ENSA-43",
      sectionCode: "6.0",
      section: "6.0 Automation & Programmability",
      subtopic: "CCNA v7 ENSA — REST API CRUD Mapping",
      ccnaV7Course: "ENSA",
      stem: "Which REST API HTTP method maps to each CRUD operation: Create, Read, Update/Replace, and Delete?",
      options: [
        { key: "A", text: "POST = Create, GET = Read, PUT/PATCH = Update, DELETE = Delete" },
        { key: "B", text: "GET = Create, POST = Read, DELETE = Update, PUT = Delete" },
        { key: "C", text: "PUT = Read, GET = Update, HEAD = Create, OPTIONS = Delete" },
        { key: "D", text: "POST = Delete, GET = Create, PATCH = Read, PUT = List" }
      ],
      correct: "A",
      explanation: "Standard REST CRUD mapping: Create = POST, Read = GET, Update = PUT (full replace) or PATCH (partial update), Delete = DELETE."
    },
    {
      id: "ENSA-44",
      sectionCode: "6.0",
      section: "6.0 Automation & Programmability",
      subtopic: "CCNA v7 ENSA — HTTP Status Codes",
      ccnaV7Course: "ENSA",
      stem: "A Python script sends a REST API GET request to Cisco Catalyst Center and receives HTTP status code 401 Unauthorized. What caused this error?",
      options: [
        { key: "A", text: "Missing, invalid, or expired authentication credentials / API token (X-Auth-Token)." },
        { key: "B", text: "The requested API endpoint URL path does not exist (404)." },
        { key: "C", text: "The request succeeded and created a new resource (201)." },
        { key: "D", text: "The Catalyst Center server crashed internally (500)." }
      ],
      correct: "A",
      explanation: "HTTP 401 Unauthorized = authentication failed (missing/expired token/password). 403 Forbidden = authenticated but lacks RBAC permission. 404 = Not Found. 200/201 = Success."
    },
    {
      id: "ENSA-45",
      sectionCode: "6.0",
      section: "6.0 Automation & Programmability",
      subtopic: "CCNA v7 ENSA — SDN Northbound vs Southbound APIs",
      ccnaV7Course: "ENSA",
      stem: "In a Software-Defined Networking (SDN) architecture, what is the difference between a Northbound API (NBI) and a Southbound API (SBI)?",
      options: [
        { key: "A", text: "Northbound APIs connect upper business apps/scripts to the SDN Controller (typically REST/JSON); Southbound APIs connect the SDN Controller down to network devices (NETCONF, RESTCONF, OpenFlow, SSH)." },
        { key: "B", text: "Southbound APIs connect end-user browsers to cloud apps; Northbound APIs configure switch ASICs." },
        { key: "C", text: "Northbound APIs only run over serial cables." },
        { key: "D", text: "Southbound APIs replace Layer 1 fiber cables." }
      ],
      correct: "A",
      explanation: "Think vertically: Apps sit ABOVE the controller (Northbound APIs like REST) and physical routers/switches sit BELOW the controller (Southbound APIs like NETCONF, RESTCONF, OpenFlow)."
    },
    {
      id: "ENSA-46",
      sectionCode: "6.0",
      section: "6.0 Automation & Programmability",
      subtopic: "CCNA v7 ENSA — Control Plane vs Data Plane",
      ccnaV7Course: "ENSA",
      stem: "Which two tasks belong strictly to a router's Control Plane rather than its Data Plane? (Choose two.)",
      type: "multi",
      chooseCount: 2,
      options: [
        { key: "A", text: "Exchanging OSPF LSAs and running Dijkstra's SPF algorithm to build the routing table." },
        { key: "B", text: "Running Spanning Tree Protocol (STP) to elect a Root Bridge and block loops." },
        { key: "C", text: "Looking up a packet's destination IP in hardware CEF and switching it to the egress port." },
        { key: "D", text: "Rewriting Layer 2 source/destination MAC headers on forwarded user packets." },
        { key: "E", text: "Decrementing IPv4 TTL on transit user traffic." }
      ],
      correct: ["A", "B"],
      explanation: "Control Plane = 'Brains' (OSPF, EIGRP, BGP, STP, ARP — builds routing/forwarding tables). Data Plane = 'Muscle' (CEF lookups, MAC rewrite, TTL decrement, forwarding transit packets)."
    },
    {
      id: "ENSA-47",
      sectionCode: "6.0",
      section: "6.0 Automation & Programmability",
      subtopic: "CCNA v7 ENSA — Ansible vs Puppet vs Chef",
      ccnaV7Course: "ENSA",
      stem: "Which configuration management tool is AGENTLESS, uses a PUSH model over SSH/NETCONF, is written in Python, and uses YAML Playbooks?",
      options: [
        { key: "A", text: "Ansible" },
        { key: "B", text: "Puppet (Agent-based, Pull, Ruby Manifests)" },
        { key: "C", text: "Chef (Agent-based, Pull, Ruby Cookbooks/Recipes)" },
        { key: "D", text: "Wireshark" }
      ],
      correct: "A",
      explanation: "Ansible is the signature agentless, push-based, Python/YAML network automation tool tested on CCNA 200-301 (ideal for Cisco IOS devices that cannot install Ruby agents)."
    },
    {
      id: "ENSA-48",
      sectionCode: "6.0",
      section: "6.0 Automation & Programmability",
      subtopic: "CCNA v7 ENSA — RESTCONF vs NETCONF",
      ccnaV7Course: "ENSA",
      stem: "Which transport protocol and data format are used by NETCONF versus RESTCONF?",
      options: [
        { key: "A", text: "NETCONF uses SSH (TCP 830) with XML; RESTCONF uses HTTPS (TCP 443) with JSON or XML." },
        { key: "B", text: "NETCONF uses UDP 161 with YAML; RESTCONF uses Telnet with CSV." },
        { key: "C", text: "NETCONF uses HTTP with JSON only; RESTCONF uses SSH with XML only." },
        { key: "D", text: "Both use ICMP over UDP port 514." }
      ],
      correct: "A",
      explanation: "NETCONF runs over SSH (TCP 830) encoding YANG data in XML. RESTCONF runs over HTTPS (TCP 443) using standard REST HTTP verbs with JSON or XML payloads."
    },
    {
      id: "ENSA-49",
      sectionCode: "6.0",
      section: "6.0 Automation & Programmability",
      subtopic: "CCNA v7 ENSA — Cisco Catalyst Center (DNA Center)",
      ccnaV7Course: "ENSA",
      stem: "Which Cisco Intent-Based Networking (IBN) controller automates campus SD-Access fabric provisioning, Plug-and-Play (PnP) device onboarding, software image management (SWIM), and AI-driven network assurance?",
      options: [
        { key: "A", text: "Cisco Catalyst Center (formerly Cisco DNA Center)" },
        { key: "B", text: "Cisco Packet Tracer" },
        { key: "C", text: "Cisco AnyConnect" },
        { key: "D", text: "Cisco TFTP Server" }
      ],
      correct: "A",
      explanation: "Cisco Catalyst Center (DNA Center) is Cisco's flagship enterprise campus controller providing Design, Policy, Provision (SD-Access/PnP/SWIM), and Assurance."
    },
    {
      id: "ENSA-50",
      sectionCode: "4.0",
      section: "4.0 IP Services",
      subtopic: "CCNA v7 ENSA — IOS Password Recovery Register",
      ccnaV7Course: "ENSA",
      stem: "During Cisco router password recovery in ROMMON mode, which configuration register value tells the router to bypass NVRAM startup-config on boot so the administrator can reset the enable secret?",
      options: [
        { key: "A", text: "0x2142 (then restore to normal 0x2102 before saving and reloading)" },
        { key: "B", text: "0x2102 (normal boot value)" },
        { key: "C", text: "0x0000 (stays in ROMMON)" },
        { key: "D", text: "0xFFFF" }
      ],
      correct: "A",
      explanation: "Setting 'confreg 0x2142' in ROMMON ignores startup-config on boot. After booting, copy startup-config to running-config, set a new enable secret, restore 'config-register 0x2102', and save!"
    }
  ];

  const existingIds = new Set(window.CCNA_QUESTION_POOL.map((q) => q.id));
  ENSA_QUESTIONS.forEach((q) => {
    if (!existingIds.has(q.id)) {
      window.CCNA_QUESTION_POOL.push(q);
      existingIds.add(q.id);
    }
  });
})();
