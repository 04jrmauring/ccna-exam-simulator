// CCNA 200-301 IPv6 CIDR Subnetting (/120 to /128) — First & Last Usable Host Address Pool (25 Questions)
// Appended directly to window.CCNA_QUESTION_POOL (IPV6C-01 through IPV6C-25)
// Teaches RFC 4291 (No Broadcast; ::0 Subnet-Router Anycast), RFC 6164 (/127 P2P both usable), and /128 Host/Loopback.

(function () {
  window.CCNA_QUESTION_POOL = window.CCNA_QUESTION_POOL || [];

  const IPV6_CIDR_QUESTIONS = [
  {
    "id": "IPV6C-01",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 CIDR /120 — First & Last Usable Range",
    "ipv6CidrQuestion": true,
    "stem": "A network engineer assigns the subnet 2001:db8:10::/120 to a management segment. What are the first usable and last usable unicast host addresses in this /120 subnet?",
    "options": [
      {
        "key": "A",
        "text": "First: 2001:db8:10::1  |  Last: 2001:db8:10::fe"
      },
      {
        "key": "B",
        "text": "First: 2001:db8:10::1  |  Last: 2001:db8:10::ff"
      },
      {
        "key": "C",
        "text": "First: 2001:db8:10::0  |  Last: 2001:db8:10::fe"
      },
      {
        "key": "D",
        "text": "First: 2001:db8:10::1  |  Last: 2001:db8:10::ffff"
      }
    ],
    "correct": "B",
    "explanation": "A /120 leaves 128 - 120 = 8 host bits (2^8 = 256 addresses: ::00 through ::ff). Per RFC 4291, ::0 is reserved as the Subnet-Router Anycast address, so the first usable host is 2001:db8:10::1. Because IPv6 has NO broadcast address, the all-1s address 2001:db8:10::ff IS the last usable address (255 usable hosts)."
  },
  {
    "id": "IPV6C-02",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 CIDR /120 — Subnet Range from Host IP",
    "ipv6CidrQuestion": true,
    "stem": "A server is configured with IPv6 address 2001:db8:acad:1::9a/120. What are the subnet prefix, first usable address, and last usable address for this server's subnet?",
    "options": [
      {
        "key": "A",
        "text": "Subnet: 2001:db8:acad:1::80/120 | First: ::81 | Last: ::ff"
      },
      {
        "key": "B",
        "text": "Subnet: 2001:db8:acad:1::90/120 | First: ::91 | Last: ::9f"
      },
      {
        "key": "C",
        "text": "Subnet: 2001:db8:acad:1::/120   | First: ::1  | Last: ::ff"
      },
      {
        "key": "D",
        "text": "Subnet: 2001:db8:acad:1::/120   | First: ::1  | Last: ::fe"
      }
    ],
    "correct": "C",
    "explanation": "With /120, the final 8 bits (last two hex digits, 9a) are the host portion. Zeroing the last 8 bits yields subnet prefix 2001:db8:acad:1::/120. Adding 1 gives first usable 2001:db8:acad:1::1, and setting all 8 host bits to 1 (0xff) gives last usable 2001:db8:acad:1::ff."
  },
  {
    "id": "IPV6C-03",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 CIDR /121 — Last Usable Address",
    "ipv6CidrQuestion": true,
    "stem": "What is the last usable unicast host address in the IPv6 subnet 2001:db8:1::/121?",
    "options": [
      {
        "key": "A",
        "text": "2001:db8:1::7e"
      },
      {
        "key": "B",
        "text": "2001:db8:1::7f"
      },
      {
        "key": "C",
        "text": "2001:db8:1::80"
      },
      {
        "key": "D",
        "text": "2001:db8:1::ff"
      }
    ],
    "correct": "B",
    "explanation": "A /121 leaves 128 - 121 = 7 host bits (block size = 2^7 = 128 decimal = 0x80 hex). The first /121 subnet runs from ::00 through ::7f (0 to 127). Since IPv6 has no broadcast address, 2001:db8:1::7f is the last usable host address (usable range ::1 – ::7f, 127 hosts)."
  },
  {
    "id": "IPV6C-04",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 CIDR /121 — Upper Half Range",
    "ipv6CidrQuestion": true,
    "stem": "Which pair correctly identifies the first usable and last usable unicast addresses for the IPv6 subnet 2001:db8:1::80/121?",
    "options": [
      {
        "key": "A",
        "text": "First: 2001:db8:1::81  |  Last: 2001:db8:1::ff"
      },
      {
        "key": "B",
        "text": "First: 2001:db8:1::81  |  Last: 2001:db8:1::fe"
      },
      {
        "key": "C",
        "text": "First: 2001:db8:1::80  |  Last: 2001:db8:1::ff"
      },
      {
        "key": "D",
        "text": "First: 2001:db8:1::81  |  Last: 2001:db8:1::bf"
      }
    ],
    "correct": "A",
    "explanation": "For /121, the block size is 128 (0x80). Starting at 0x80, adding 0x7f (127) reaches 0xff (255). Reserving ::80 as the Subnet-Router Anycast address yields first usable 2001:db8:1::81 and last usable 2001:db8:1::ff (127 usable hosts)."
  },
  {
    "id": "IPV6C-05",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 CIDR /121 — Finding Range from Host IP",
    "ipv6CidrQuestion": true,
    "stem": "A host has IPv6 address 2001:db8:20::b4/121. What are the first and last usable addresses of the subnet to which this host belongs?",
    "options": [
      {
        "key": "A",
        "text": "First: 2001:db8:20::1   |  Last: 2001:db8:20::7f"
      },
      {
        "key": "B",
        "text": "First: 2001:db8:20::a1  |  Last: 2001:db8:20::bf"
      },
      {
        "key": "C",
        "text": "First: 2001:db8:20::81  |  Last: 2001:db8:20::ff"
      },
      {
        "key": "D",
        "text": "First: 2001:db8:20::b1  |  Last: 2001:db8:20::bf"
      }
    ],
    "correct": "C",
    "explanation": "For /121, the block size is 0x80 (128), creating two subnets inside ::/120: ::00–::7f and ::80–::ff. In decimal, 0xb4 = 180, which falls inside 128–255 (::80/121). Therefore, first usable = 2001:db8:20::81 and last usable = 2001:db8:20::ff."
  },
  {
    "id": "IPV6C-06",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 CIDR /122 — First & Last Usable Range",
    "ipv6CidrQuestion": true,
    "stem": "An administrator allocates 2001:db8:cafe::40/122 for a branch printer pool. What are the first usable and last usable IPv6 host addresses?",
    "options": [
      {
        "key": "A",
        "text": "First: 2001:db8:cafe::41  |  Last: 2001:db8:cafe::7e"
      },
      {
        "key": "B",
        "text": "First: 2001:db8:cafe::41  |  Last: 2001:db8:cafe::7f"
      },
      {
        "key": "C",
        "text": "First: 2001:db8:cafe::41  |  Last: 2001:db8:cafe::5f"
      },
      {
        "key": "D",
        "text": "First: 2001:db8:cafe::40  |  Last: 2001:db8:cafe::7f"
      }
    ],
    "correct": "B",
    "explanation": "A /122 leaves 128 - 122 = 6 host bits (block size = 2^6 = 64 decimal = 0x40 hex). The four /122 subnets are ::00–::3f, ::40–::7f, ::80–::bf, and ::c0–::ff. For ::40/122, first usable is ::41 and last usable is ::7f (63 usable hosts)."
  },
  {
    "id": "IPV6C-07",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 CIDR /122 — Range from Mid-Subnet Host",
    "ipv6CidrQuestion": true,
    "stem": "Which subnet prefix and usable host range correspond to the IPv6 address 2001:db8:5::9e/122?",
    "options": [
      {
        "key": "A",
        "text": "2001:db8:5::80/122  |  Usable: 2001:db8:5::81 – 2001:db8:5::bf"
      },
      {
        "key": "B",
        "text": "2001:db8:5::80/122  |  Usable: 2001:db8:5::81 – 2001:db8:5::be"
      },
      {
        "key": "C",
        "text": "2001:db8:5::90/122  |  Usable: 2001:db8:5::91 – 2001:db8:5::9f"
      },
      {
        "key": "D",
        "text": "2001:db8:5::80/122  |  Usable: 2001:db8:5::81 – 2001:db8:5::ff"
      }
    ],
    "correct": "A",
    "explanation": "/122 has 6 host bits (block size = 64 = 0x40). Multiples of 0x40 are 0x00, 0x40, 0x80, 0xc0. Since 0x9e (158) lies between 0x80 (128) and 0xbf (191), the subnet is 2001:db8:5::80/122, first usable is 2001:db8:5::81, and last usable is 2001:db8:5::bf."
  },
  {
    "id": "IPV6C-08",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 CIDR /122 — Last Usable Address",
    "ipv6CidrQuestion": true,
    "stem": "What is the last usable host address in the IPv6 subnet 2001:db8:5::c0/122?",
    "options": [
      {
        "key": "A",
        "text": "2001:db8:5::df"
      },
      {
        "key": "B",
        "text": "2001:db8:5::ef"
      },
      {
        "key": "C",
        "text": "2001:db8:5::fe"
      },
      {
        "key": "D",
        "text": "2001:db8:5::ff"
      }
    ],
    "correct": "D",
    "explanation": "With /122, the block size is 0x40 (64). Starting at 0xc0 (192), adding 63 (0x3f) yields 0xc0 + 0x3f = 0xff (255). Because IPv6 has no broadcast address, 2001:db8:5::ff is the last usable host address (usable range ::c1 – ::ff)."
  },
  {
    "id": "IPV6C-09",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 CIDR /123 — First & Last Usable Range",
    "ipv6CidrQuestion": true,
    "stem": "Calculate the first usable and last usable IPv6 host addresses for the subnet 2001:db8:30::20/123.",
    "options": [
      {
        "key": "A",
        "text": "First: 2001:db8:30::21  |  Last: 2001:db8:30::3e"
      },
      {
        "key": "B",
        "text": "First: 2001:db8:30::21  |  Last: 2001:db8:30::3f"
      },
      {
        "key": "C",
        "text": "First: 2001:db8:30::21  |  Last: 2001:db8:30::2f"
      },
      {
        "key": "D",
        "text": "First: 2001:db8:30::20  |  Last: 2001:db8:30::3f"
      }
    ],
    "correct": "B",
    "explanation": "A /123 leaves 128 - 123 = 5 host bits (block size = 2^5 = 32 decimal = 0x20 hex). Starting at 0x20, the subnet spans 0x20 through 0x3f (next subnet starts at 0x40). First usable = 2001:db8:30::21; last usable = 2001:db8:30::3f (31 usable hosts)."
  },
  {
    "id": "IPV6C-10",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 CIDR /123 — Range from Mid-Subnet Host",
    "ipv6CidrQuestion": true,
    "stem": "An interface is assigned 2001:db8:30::73/123. What are the first usable and last usable IPv6 addresses in this interface's subnet?",
    "options": [
      {
        "key": "A",
        "text": "First: 2001:db8:30::61  |  Last: 2001:db8:30::7f"
      },
      {
        "key": "B",
        "text": "First: 2001:db8:30::71  |  Last: 2001:db8:30::7f"
      },
      {
        "key": "C",
        "text": "First: 2001:db8:30::41  |  Last: 2001:db8:30::7f"
      },
      {
        "key": "D",
        "text": "First: 2001:db8:30::61  |  Last: 2001:db8:30::7e"
      }
    ],
    "correct": "A",
    "explanation": "For /123, the block size is 0x20 (32). Multiples of 0x20 are 0x00, 0x20, 0x40, 0x60, 0x80... Since 0x73 (115) is between 0x60 (96) and 0x7f (127), the subnet is 2001:db8:30::60/123, first usable is ::61, and last usable is ::7f."
  },
  {
    "id": "IPV6C-11",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 CIDR /123 — Last Usable Address",
    "ipv6CidrQuestion": true,
    "stem": "What is the last usable host address in the IPv6 subnet 2001:db8:88::a0/123?",
    "options": [
      {
        "key": "A",
        "text": "2001:db8:88::af"
      },
      {
        "key": "B",
        "text": "2001:db8:88::be"
      },
      {
        "key": "C",
        "text": "2001:db8:88::bf"
      },
      {
        "key": "D",
        "text": "2001:db8:88::df"
      }
    ],
    "correct": "C",
    "explanation": "With /123, block size is 0x20 (32). Adding 0x1f (31) to 0xa0 gives 0xbf (next subnet starts at 0xc0). Therefore, the last usable host address is 2001:db8:88::bf (usable range ::a1 – ::bf)."
  },
  {
    "id": "IPV6C-12",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 CIDR /124 — Single-Nibble Boundary",
    "ipv6CidrQuestion": true,
    "stem": "A DMZ segment uses 2001:db8:40::/124. How many usable unicast host addresses exist, and what are the first and last usable addresses?",
    "options": [
      {
        "key": "A",
        "text": "14 usable  |  First: 2001:db8:40::1  |  Last: 2001:db8:40::e"
      },
      {
        "key": "B",
        "text": "15 usable  |  First: 2001:db8:40::1  |  Last: 2001:db8:40::f"
      },
      {
        "key": "C",
        "text": "16 usable  |  First: 2001:db8:40::0  |  Last: 2001:db8:40::f"
      },
      {
        "key": "D",
        "text": "15 usable  |  First: 2001:db8:40::1  |  Last: 2001:db8:40::10"
      }
    ],
    "correct": "B",
    "explanation": "A /124 falls cleanly on a hex nibble boundary (128 - 124 = 4 host bits = 1 hex digit = 16 addresses: ::0 through ::f). Reserving ::0 for Subnet-Router Anycast leaves 15 usable unicast addresses: first usable 2001:db8:40::1 through last usable 2001:db8:40::f."
  },
  {
    "id": "IPV6C-13",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 CIDR /124 — Range from Mid-Subnet Host",
    "ipv6CidrQuestion": true,
    "stem": "A firewall inside interface has IPv6 address 2001:db8:40::3a/124. What are the first usable and last usable addresses in its /124 subnet?",
    "options": [
      {
        "key": "A",
        "text": "First: 2001:db8:40::31  |  Last: 2001:db8:40::3f"
      },
      {
        "key": "B",
        "text": "First: 2001:db8:40::31  |  Last: 2001:db8:40::3e"
      },
      {
        "key": "C",
        "text": "First: 2001:db8:40::21  |  Last: 2001:db8:40::3f"
      },
      {
        "key": "D",
        "text": "First: 2001:db8:40::30  |  Last: 2001:db8:40::3f"
      }
    ],
    "correct": "A",
    "explanation": "Because /124 leaves exactly the last 1 hex character (4 bits) for hosts, zeroing the last hex digit of 3a gives subnet 2001:db8:40::30/124. The host nibble ranges from 1 to f, giving first usable 2001:db8:40::31 and last usable 2001:db8:40::3f."
  },
  {
    "id": "IPV6C-14",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 CIDR /124 — Hex Nibble Subnet",
    "ipv6CidrQuestion": true,
    "stem": "What are the first usable and last usable host addresses for the IPv6 subnet 2001:db8:40::d0/124?",
    "options": [
      {
        "key": "A",
        "text": "First: 2001:db8:40::d1  |  Last: 2001:db8:40::de"
      },
      {
        "key": "B",
        "text": "First: 2001:db8:40::d1  |  Last: 2001:db8:40::df"
      },
      {
        "key": "C",
        "text": "First: 2001:db8:40::d1  |  Last: 2001:db8:40::ef"
      },
      {
        "key": "D",
        "text": "First: 2001:db8:40::c1  |  Last: 2001:db8:40::df"
      }
    ],
    "correct": "B",
    "explanation": "In a /124, only the final hex digit varies (0 through f). For prefix 2001:db8:40::d0/124, the addresses span ::d0 through ::df. Excluding ::d0 (Subnet-Router Anycast) leaves first usable ::d1 and last usable ::df."
  },
  {
    "id": "IPV6C-15",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 CIDR /125 — First & Last Usable Range",
    "ipv6CidrQuestion": true,
    "stem": "An engineer subnets a /124 into /125 blocks and assigns 2001:db8:50::8/125 to an interconnect cluster. What are the first usable and last usable IPv6 host addresses?",
    "options": [
      {
        "key": "A",
        "text": "First: 2001:db8:50::9  |  Last: 2001:db8:50::e"
      },
      {
        "key": "B",
        "text": "First: 2001:db8:50::9  |  Last: 2001:db8:50::f"
      },
      {
        "key": "C",
        "text": "First: 2001:db8:50::8  |  Last: 2001:db8:50::f"
      },
      {
        "key": "D",
        "text": "First: 2001:db8:50::9  |  Last: 2001:db8:50::10"
      }
    ],
    "correct": "B",
    "explanation": "A /125 leaves 128 - 125 = 3 host bits (block size = 2^3 = 8 addresses). The two /125 subnets inside ::/124 are ::0–::7 and ::8–::f. For ::8/125, ::8 is Subnet-Router Anycast, first usable is 2001:db8:50::9, and last usable is 2001:db8:50::f (7 usable hosts)."
  },
  {
    "id": "IPV6C-16",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 CIDR /125 — Range from Mid-Subnet Host",
    "ipv6CidrQuestion": true,
    "stem": "A router interface is configured with 2001:db8:50::1c/125. What are the subnet prefix, first usable address, and last usable address?",
    "options": [
      {
        "key": "A",
        "text": "Subnet: 2001:db8:50::10/125 | First: ::11 | Last: ::1f"
      },
      {
        "key": "B",
        "text": "Subnet: 2001:db8:50::18/125 | First: ::19 | Last: ::1e"
      },
      {
        "key": "C",
        "text": "Subnet: 2001:db8:50::18/125 | First: ::19 | Last: ::1f"
      },
      {
        "key": "D",
        "text": "Subnet: 2001:db8:50::1c/125 | First: ::1d | Last: ::1f"
      }
    ],
    "correct": "C",
    "explanation": "With /125, the block size is 8 (0x8). Inside 0x10–0x1f, the two /125 subnets are 0x10–0x17 and 0x18–0x1f. Since 0x1c (28) is between 0x18 (24) and 0x1f (31), the subnet is 2001:db8:50::18/125, first usable is ::19, and last usable is ::1f."
  },
  {
    "id": "IPV6C-17",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 CIDR /125 — Last Usable Address",
    "ipv6CidrQuestion": true,
    "stem": "What is the last usable host address in the IPv6 subnet 2001:db8:50::20/125?",
    "options": [
      {
        "key": "A",
        "text": "2001:db8:50::26"
      },
      {
        "key": "B",
        "text": "2001:db8:50::27"
      },
      {
        "key": "C",
        "text": "2001:db8:50::28"
      },
      {
        "key": "D",
        "text": "2001:db8:50::2f"
      }
    ],
    "correct": "B",
    "explanation": "For /125, block size = 8. Starting at 0x20, the 8 addresses are ::20, ::21, ::22, ::23, ::24, ::25, ::26, and ::27 (next subnet begins at ::28). Thus, first usable is ::21 and last usable is 2001:db8:50::27."
  },
  {
    "id": "IPV6C-18",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 CIDR /126 — First & Last Usable Range",
    "ipv6CidrQuestion": true,
    "stem": "A WAN link uses the IPv6 subnet 2001:db8:60::4/126. What are the first usable and last usable unicast host addresses, and how many total usable host addresses are available?",
    "options": [
      {
        "key": "A",
        "text": "First: 2001:db8:60::5 | Last: 2001:db8:60::6  (2 usable hosts)"
      },
      {
        "key": "B",
        "text": "First: 2001:db8:60::5 | Last: 2001:db8:60::7  (3 usable hosts)"
      },
      {
        "key": "C",
        "text": "First: 2001:db8:60::4 | Last: 2001:db8:60::7  (4 usable hosts)"
      },
      {
        "key": "D",
        "text": "First: 2001:db8:60::5 | Last: 2001:db8:60::8  (4 usable hosts)"
      }
    ],
    "correct": "B",
    "explanation": "A /126 leaves 128 - 126 = 2 host bits (block size = 4: ::4, ::5, ::6, ::7). Reserving ::4 as Subnet-Router Anycast leaves 3 usable host addresses: ::5, ::6, and ::7 (remember: IPv6 has NO broadcast address, so ::7 IS usable!)."
  },
  {
    "id": "IPV6C-19",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 CIDR /126 — Range from Mid-Subnet Host",
    "ipv6CidrQuestion": true,
    "stem": "Router R1 has WAN interface address 2001:db8:60::e/126. What are the subnet prefix, first usable address, and last usable address for this link?",
    "options": [
      {
        "key": "A",
        "text": "Subnet: 2001:db8:60::c/126 | First: ::d | Last: ::f"
      },
      {
        "key": "B",
        "text": "Subnet: 2001:db8:60::c/126 | First: ::d | Last: ::e"
      },
      {
        "key": "C",
        "text": "Subnet: 2001:db8:60::8/126 | First: ::9 | Last: ::f"
      },
      {
        "key": "D",
        "text": "Subnet: 2001:db8:60::e/126 | First: ::e | Last: ::f"
      }
    ],
    "correct": "A",
    "explanation": "For /126, block size = 4 (multiples of 4 in hex: 0, 4, 8, c). Because 0xe (14) falls in the block 12–15 (0xc–0xf), the subnet is 2001:db8:60::c/126, first usable is 2001:db8:60::d, and last usable is 2001:db8:60::f."
  },
  {
    "id": "IPV6C-20",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 CIDR /126 vs IPv4 /30 — No Broadcast Rule",
    "ipv6CidrQuestion": true,
    "stem": "Both an IPv4 /30 subnet and an IPv6 /126 subnet have 2 host bits (4 total addresses). Why does an IPv6 /126 provide 3 usable host addresses whereas an IPv4 /30 provides only 2?",
    "options": [
      {
        "key": "A",
        "text": "IPv6 does not reserve the all-0s subnet address for any function"
      },
      {
        "key": "B",
        "text": "IPv6 eliminates broadcast addresses, so the all-1s host address is usable for a host"
      },
      {
        "key": "C",
        "text": "IPv6 uses Link-Local addresses instead of subnet masks on /126 links"
      },
      {
        "key": "D",
        "text": "IPv6 automatically borrows an extra bit from the Interface ID"
      }
    ],
    "correct": "B",
    "explanation": "In IPv4 /30, both the all-0s network ID and all-1s broadcast address are unusable (4 - 2 = 2). In IPv6 /126, broadcast does not exist (replaced by multicast), so the all-1s address IS usable—only the all-0s Subnet-Router Anycast address is reserved (4 - 1 = 3 usable)."
  },
  {
    "id": "IPV6C-21",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 CIDR /127 (RFC 6164) — Point-to-Point Links",
    "ipv6CidrQuestion": true,
    "stem": "Per RFC 6164, a service provider configures a point-to-point router link using 2001:db8:70::a/127. What are the first usable and last usable IPv6 addresses on this link?",
    "options": [
      {
        "key": "A",
        "text": "First: 2001:db8:70::b  |  Last: 2001:db8:70::b  (only 1 usable)"
      },
      {
        "key": "B",
        "text": "First: 2001:db8:70::a  |  Last: 2001:db8:70::b  (both 2 usable)"
      },
      {
        "key": "C",
        "text": "First: 2001:db8:70::9  |  Last: 2001:db8:70::a  (both 2 usable)"
      },
      {
        "key": "D",
        "text": "First: 2001:db8:70::a  |  Last: 2001:db8:70::c  (2 usable)"
      }
    ],
    "correct": "B",
    "explanation": "A /127 leaves 1 host bit (block size = 2: pairs 0–1, 2–3, 4–5, 6–7, 8–9, a–b, c–d, e–f). Per RFC 6164 (analogous to IPv4 /31 RFC 3021), Subnet-Router Anycast is disabled on /127 point-to-point links, making BOTH 2001:db8:70::a (first) and 2001:db8:70::b (last) usable!"
  },
  {
    "id": "IPV6C-22",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 CIDR /127 (RFC 6164) — Peer Address Selection",
    "ipv6CidrQuestion": true,
    "stem": "Router R1's GigabitEthernet0/0 interface is configured with 2001:db8:70::1/127 on a point-to-point link to Router R2. Which IPv6 address must be configured on R2 to communicate directly within the same /127 subnet?",
    "options": [
      {
        "key": "A",
        "text": "2001:db8:70::2/127"
      },
      {
        "key": "B",
        "text": "2001:db8:70::0/127"
      },
      {
        "key": "C",
        "text": "2001:db8:70::3/127"
      },
      {
        "key": "D",
        "text": "2001:db8:70::ff/127"
      }
    ],
    "correct": "B",
    "explanation": "In a /127 (block size = 2), subnets always start on an EVEN number and end on the next ODD number: {0,1}, {2,3}, {4,5}, etc. Since R1 uses ::1, its subnet is 2001:db8:70::0/127 and the ONLY peer address in that /127 is 2001:db8:70::0/127 (::2 is in the next /127!)."
  },
  {
    "id": "IPV6C-23",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 CIDR /128 — Loopback & Host Route",
    "ipv6CidrQuestion": true,
    "stem": "An administrator configures Loopback0 on a router with 2001:db8:99::10/128. What are the first usable address, last usable address, and total host count for this prefix?",
    "options": [
      {
        "key": "A",
        "text": "First: 2001:db8:99::10 | Last: 2001:db8:99::10  (1 address — exact host/loopback)"
      },
      {
        "key": "B",
        "text": "First: 2001:db8:99::10 | Last: 2001:db8:99::11  (2 addresses)"
      },
      {
        "key": "C",
        "text": "First: 2001:db8:99::11 | Last: 2001:db8:99::1f  (15 addresses)"
      },
      {
        "key": "D",
        "text": "0 usable addresses because all 128 bits are network bits"
      }
    ],
    "correct": "A",
    "explanation": "A /128 has 128 - 128 = 0 host bits (2^0 = 1 address), analogous to an IPv4 /32. It identifies a single exact IPv6 address (first = last = 2001:db8:99::10) and is standard for router Loopback interfaces and IPv6 static host routes."
  },
  {
    "id": "IPV6C-24",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 CIDR /123 — Troubleshooting Out-of-Range Host",
    "ipv6CidrQuestion": true,
    "stem": "Refer to the exhibit. Four servers are supposed to be on the IPv6 subnet 2001:db8:100::40/123. Which server is configured with an IPv6 address OUTSIDE the valid usable range of this subnet?",
    "exhibit": {
      "title": "Server IPv6 Addressing Table (Target Subnet: 2001:db8:100::40/123)",
      "table": {
        "headers": [
          "Server",
          "Configured IPv6 Address",
          "Gateway"
        ],
        "rows": [
          [
            "APP-01",
            "2001:db8:100::41/123",
            "fe80::1"
          ],
          [
            "APP-02",
            "2001:db8:100::52/123",
            "fe80::1"
          ],
          [
            "APP-03",
            "2001:db8:100::5f/123",
            "fe80::1"
          ],
          [
            "APP-04",
            "2001:db8:100::60/123",
            "fe80::1"
          ]
        ]
      }
    },
    "options": [
      {
        "key": "A",
        "text": "APP-01 (2001:db8:100::41)"
      },
      {
        "key": "B",
        "text": "APP-02 (2001:db8:100::52)"
      },
      {
        "key": "C",
        "text": "APP-03 (2001:db8:100::5f)"
      },
      {
        "key": "D",
        "text": "APP-04 (2001:db8:100::60)"
      }
    ],
    "correct": "D",
    "explanation": "For /123, block size = 32 (0x20). Starting at 0x40, the subnet spans 0x40 through 0x5f (usable range: ::41 through ::5f — note ::5f IS valid because IPv6 has no broadcast!). Address 2001:db8:100::60 belongs to the NEXT /123 subnet (::60/123) and is even its Subnet-Router Anycast address."
  },
  {
    "id": "IPV6C-25",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 CIDR /125 — Valid Usable Host Selection",
    "ipv6CidrQuestion": true,
    "type": "multi",
    "chooseCount": 2,
    "stem": "A router interface is assigned 2001:db8:200::8c/125. Which TWO IPv6 addresses are valid usable unicast host addresses in the SAME /125 subnet? (Choose two.)",
    "options": [
      {
        "key": "A",
        "text": "2001:db8:200::87"
      },
      {
        "key": "B",
        "text": "2001:db8:200::88"
      },
      {
        "key": "C",
        "text": "2001:db8:200::89"
      },
      {
        "key": "D",
        "text": "2001:db8:200::8f"
      },
      {
        "key": "E",
        "text": "2001:db8:200::90"
      }
    ],
    "correct": [
      "C",
      "D"
    ],
    "explanation": "For /125, block size = 8 (0x8). Inside 0x80–0x8f, the two /125 blocks are 0x80–0x87 and 0x88–0x8f. Because 0x8c lies in 0x88–0x8f, the subnet prefix is 2001:db8:200::88/125 (::88 is Subnet-Router Anycast), first usable is 2001:db8:200::89 (C), and last usable is 2001:db8:200::8f (D). ::87 is in the previous subnet and ::90 is in the next subnet."
  },
  {
    "id": "IPV6C-26",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 Cheat Sheet — /122 Hex Offset (+3f)",
    "ipv6CidrQuestion": true,
    "stem": "Using the IPv6 /120–/128 last-byte hex offset method, you are assigned 2001:db8::/122. What are the host bits, total addresses, first usable host, last usable host, and last-byte hex offset?",
    "options": [
      { "key": "A", "text": "6 host bits | 64 total | First: 2001:db8::1 | Last: 2001:db8::3f | Offset: +3f (63)" },
      { "key": "B", "text": "6 host bits | 64 total | First: 2001:db8::1 | Last: 2001:db8::3e | Offset: +3e (62)" },
      { "key": "C", "text": "5 host bits | 32 total | First: 2001:db8::1 | Last: 2001:db8::1f | Offset: +1f (31)" },
      { "key": "D", "text": "7 host bits | 128 total | First: 2001:db8::1 | Last: 2001:db8::7f | Offset: +7f (127)" }
    ],
    "correct": "A",
    "explanation": "For /122: host bits = 128 - 122 = 6, total addresses = 2^6 = 64, last-byte hex offset = 64 - 1 = 63 = +3f. Starting at 2001:db8::0, first usable host is 2001:db8::1 and last usable host is 2001:db8::3f."
  },
  {
    "id": "IPV6C-27",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 Cheat Sheet — /123 Hex Offset (+1f)",
    "ipv6CidrQuestion": true,
    "stem": "An IPv6 subnet is allocated as 2001:db8::/123. What are the first usable host, last usable host, and last-byte hex offset for this prefix?",
    "options": [
      { "key": "A", "text": "First: 2001:db8::1 | Last: 2001:db8::1e | Offset: +1e (30)" },
      { "key": "B", "text": "First: 2001:db8::1 | Last: 2001:db8::1f | Offset: +1f (31)" },
      { "key": "C", "text": "First: 2001:db8::1 | Last: 2001:db8::f  | Offset: +f (15)" },
      { "key": "D", "text": "First: 2001:db8::0 | Last: 2001:db8::1f | Offset: +1f (31)" }
    ],
    "correct": "B",
    "explanation": "A /123 has 128 - 123 = 5 host bits (2^5 = 32 total addresses). The last-byte hex offset is 32 - 1 = 31 = +1f. Reserving ::0 for Subnet-Router Anycast leaves first usable 2001:db8::1 and last usable 2001:db8::1f."
  },
  {
    "id": "IPV6C-28",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 Cheat Sheet — /125 Hex Offset (+7)",
    "ipv6CidrQuestion": true,
    "stem": "What are the total addresses, first usable host, last usable host, and last-byte hex offset for 2001:db8::/125?",
    "options": [
      { "key": "A", "text": "8 total | First: 2001:db8::1 | Last: 2001:db8::6 | Offset: +6 (6)" },
      { "key": "B", "text": "8 total | First: 2001:db8::1 | Last: 2001:db8::7 | Offset: +7 (7)" },
      { "key": "C", "text": "4 total | First: 2001:db8::1 | Last: 2001:db8::3 | Offset: +3 (3)" },
      { "key": "D", "text": "16 total | First: 2001:db8::1 | Last: 2001:db8::f | Offset: +f (15)" }
    ],
    "correct": "B",
    "explanation": "A /125 leaves 3 host bits (2^3 = 8 total addresses). The last-byte hex offset is 8 - 1 = 7 (+7), giving first usable 2001:db8::1 and last usable 2001:db8::7."
  },
  {
    "id": "IPV6C-29",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 Cheat Sheet — /126 Hex Offset (+3)",
    "ipv6CidrQuestion": true,
    "stem": "For the IPv6 subnet 2001:db8::/126, what are the first usable host, last usable host, and last-byte hex offset?",
    "options": [
      { "key": "A", "text": "First: 2001:db8::1 | Last: 2001:db8::2 | Offset: +2 (2)" },
      { "key": "B", "text": "First: 2001:db8::1 | Last: 2001:db8::3 | Offset: +3 (3)" },
      { "key": "C", "text": "First: 2001:db8::0 | Last: 2001:db8::3 | Offset: +3 (3)" },
      { "key": "D", "text": "First: 2001:db8::1 | Last: 2001:db8::4 | Offset: +4 (4)" }
    ],
    "correct": "B",
    "explanation": "A /126 leaves 2 host bits (2^2 = 4 total addresses). The last-byte hex offset is +3 (3), giving first usable 2001:db8::1 and last usable 2001:db8::3 (all-1s is usable in IPv6 because there is no broadcast)."
  },
  {
    "id": "IPV6C-30",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 Cheat Sheet — /127 P2P Range",
    "ipv6CidrQuestion": true,
    "stem": "Based on the /120–/128 IPv6 Subnet Cheat Sheet (RFC 6164), what are the first usable host, last usable host, and last-byte hex offset for 2001:db8::/127?",
    "options": [
      { "key": "A", "text": "First: 2001:db8::1 | Last: 2001:db8::1 | Offset: +0 (0)" },
      { "key": "B", "text": "First: 2001:db8::0 | Last: 2001:db8::1 | Offset: +1 (1)" },
      { "key": "C", "text": "First: 2001:db8::1 | Last: 2001:db8::2 | Offset: +1 (1)" },
      { "key": "D", "text": "First: 2001:db8::0 | Last: 2001:db8::3 | Offset: +3 (3)" }
    ],
    "correct": "B",
    "explanation": "A /127 leaves 1 host bit (2 total addresses, hex offset +1). Per RFC 6164 for point-to-point router links, Subnet-Router Anycast is disabled so BOTH 2001:db8::0 (first) and 2001:db8::1 (last) are usable."
  },
  {
    "id": "IPV6C-31",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 Cheat Sheet — /128 Host Prefix",
    "ipv6CidrQuestion": true,
    "stem": "According to the IPv6 /120–/128 subnet table, what are the host bits, total addresses, first usable host, last usable host, and hex offset for 2001:db8::/128?",
    "options": [
      { "key": "A", "text": "0 host bits | 1 total | First: 2001:db8::0 | Last: 2001:db8::0 | Offset: +0 (0)" },
      { "key": "B", "text": "0 host bits | 0 total | First: None | Last: None | Offset: +0 (0)" },
      { "key": "C", "text": "1 host bit  | 2 total | First: 2001:db8::0 | Last: 2001:db8::1 | Offset: +1 (1)" },
      { "key": "D", "text": "0 host bits | 1 total | First: 2001:db8::1 | Last: 2001:db8::1 | Offset: +1 (1)" }
    ],
    "correct": "A",
    "explanation": "A /128 has 0 host bits (2^0 = 1 total address, offset +0). The single exact address 2001:db8::0 is both the first and last usable address, used for router Loopback interfaces and host routes."
  },
  {
    "id": "IPV6C-32",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 Cheat Sheet — Matching Hex Offset to Prefix",
    "ipv6CidrQuestion": true,
    "stem": "An engineer calculates the last usable address of an IPv6 subnet by adding hex offset +7f (127 decimal) to the subnet's starting address. Which CIDR prefix length is the engineer subnetting?",
    "options": [
      { "key": "A", "text": "/120" },
      { "key": "B", "text": "/121" },
      { "key": "C", "text": "/122" },
      { "key": "D", "text": "/124" }
    ],
    "correct": "B",
    "explanation": "An offset of +7f (127 decimal) corresponds to 128 total addresses (2^7 = 128), which is 7 host bits: 128 - 7 = /121."
  },
  {
    "id": "IPV6C-33",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 Cheat Sheet — Applying +1f Offset to Non-Zero Base",
    "ipv6CidrQuestion": true,
    "stem": "Using the /123 hex offset (+1f), what is the last usable IPv6 host address of the subnet 2001:db8:abcd::80/123?",
    "options": [
      { "key": "A", "text": "2001:db8:abcd::8f" },
      { "key": "B", "text": "2001:db8:abcd::9e" },
      { "key": "C", "text": "2001:db8:abcd::9f" },
      { "key": "D", "text": "2001:db8:abcd::bf" }
    ],
    "correct": "C",
    "explanation": "For /123, the last-byte hex offset is +1f (31 decimal). Adding 0x80 + 0x1f = 0x9f (128 + 31 = 159), so the last usable host address is 2001:db8:abcd::9f (first usable: ::81)."
  },
  {
    "id": "IPV6C-34",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 Cheat Sheet — Applying +3f Offset to Non-Zero Base",
    "ipv6CidrQuestion": true,
    "stem": "Using the /122 hex offset (+3f), what are the first usable and last usable IPv6 addresses of 2001:db8:abcd::80/122?",
    "options": [
      { "key": "A", "text": "First: 2001:db8:abcd::81 | Last: 2001:db8:abcd::bf" },
      { "key": "B", "text": "First: 2001:db8:abcd::81 | Last: 2001:db8:abcd::9f" },
      { "key": "C", "text": "First: 2001:db8:abcd::81 | Last: 2001:db8:abcd::ff" },
      { "key": "D", "text": "First: 2001:db8:abcd::80 | Last: 2001:db8:abcd::bf" }
    ],
    "correct": "A",
    "explanation": "For /122, the last-byte hex offset is +3f (63 decimal). Adding 0x80 + 0x3f = 0xbf (128 + 63 = 191). Therefore, first usable = 2001:db8:abcd::81 and last usable = 2001:db8:abcd::bf."
  },
  {
    "id": "IPV6C-35",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 Cheat Sheet — Applying +3 Offset to Non-Zero Base",
    "ipv6CidrQuestion": true,
    "stem": "Using the /126 hex offset (+3), what are the first usable and last usable IPv6 addresses of 2001:db8:abcd::10/126?",
    "options": [
      { "key": "A", "text": "First: 2001:db8:abcd::11 | Last: 2001:db8:abcd::12" },
      { "key": "B", "text": "First: 2001:db8:abcd::11 | Last: 2001:db8:abcd::13" },
      { "key": "C", "text": "First: 2001:db8:abcd::11 | Last: 2001:db8:abcd::14" },
      { "key": "D", "text": "First: 2001:db8:abcd::10 | Last: 2001:db8:abcd::13" }
    ],
    "correct": "B",
    "explanation": "For /126, the last-byte hex offset is +3 (4 total addresses, 3 usable). Adding 0x10 + 0x3 = 0x13, giving first usable 2001:db8:abcd::11 and last usable 2001:db8:abcd::13."
  },
  {
    "id": "IPV6C-36",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 Cheat Sheet — Prefix Sizing for 25 Hosts",
    "ipv6CidrQuestion": true,
    "stem": "Refer to the exhibit. A small out-of-band management network requires exactly 25 usable IPv6 unicast host addresses with minimal wasted space. Which prefix from the IPv6 /120–/128 table should you choose?",
    "exhibit": {
      "title": "IPv6 Subnet Cheat Sheet (/120 to /128)",
      "table": {
        "headers": ["Prefix", "Host Bits", "Total Addresses", "Hex Offset (Last Byte)"],
        "rows": [
          ["/121", "7", "128", "+ 7f (127)"],
          ["/122", "6", "64", "+ 3f (63)"],
          ["/123", "5", "32", "+ 1f (31)"],
          ["/124", "4", "16", "+ f (15)"],
          ["/125", "3", "8", "+ 7 (7)"]
        ]
      }
    },
    "options": [
      { "key": "A", "text": "/124 (16 total, 15 usable)" },
      { "key": "B", "text": "/123 (32 total, 31 usable)" },
      { "key": "C", "text": "/122 (64 total, 63 usable)" },
      { "key": "D", "text": "/125 (8 total, 7 usable)" }
    ],
    "correct": "B",
    "explanation": "A /124 provides only 15 usable hosts (too small), while a /123 has 5 host bits = 32 total addresses (31 usable, hex offset +1f), which satisfies 25 hosts with the least wasted address space."
  },
  {
    "id": "IPV6C-37",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 Cheat Sheet — Prefix Sizing for 50 Hosts",
    "ipv6CidrQuestion": true,
    "stem": "You need an IPv6 subnet that accommodates 50 management devices with the tightest possible prefix length between /120 and /128. Which prefix length and last-byte hex offset meet this requirement?",
    "options": [
      { "key": "A", "text": "/123 with hex offset +1f (32 total)" },
      { "key": "B", "text": "/122 with hex offset +3f (64 total)" },
      { "key": "C", "text": "/121 with hex offset +7f (128 total)" },
      { "key": "D", "text": "/120 with hex offset +ff (256 total)" }
    ],
    "correct": "B",
    "explanation": "To support 50 usable hosts, 5 host bits (/123 = 31 usable) is insufficient; 6 host bits (/122 = 64 total, 63 usable, hex offset +3f) is the tightest prefix that fits 50 hosts."
  },
  {
    "id": "IPV6C-38",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 Cheat Sheet — Prefix Sizing for 100 Hosts",
    "ipv6CidrQuestion": true,
    "stem": "A lab VLAN needs 100 IPv6 host addresses using the tightest prefix in the /120–/128 range. Which prefix should be chosen, and what is the last usable address if the subnet begins at 2001:db8::?",
    "options": [
      { "key": "A", "text": "/120  |  Last usable: 2001:db8::ff" },
      { "key": "B", "text": "/121  |  Last usable: 2001:db8::7f" },
      { "key": "C", "text": "/122  |  Last usable: 2001:db8::3f" },
      { "key": "D", "text": "/121  |  Last usable: 2001:db8::7e" }
    ],
    "correct": "B",
    "explanation": "A /122 holds only 63 usable hosts, whereas a /121 (7 host bits, 128 total, 127 usable, hex offset +7f) fits 100 hosts tightly. Starting at 2001:db8::0, the last usable address is 2001:db8::7f."
  },
  {
    "id": "IPV6C-39",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 Cheat Sheet — Next Subnet Boundary Math",
    "ipv6CidrQuestion": true,
    "stem": "An engineer assigns 2001:db8:5::/124 (offset +f, range ::0 through ::f) to Subnet 1. What is the subnet prefix and last usable address of the IMMEDIATELY NEXT contiguous /124 subnet (Subnet 2)?",
    "options": [
      { "key": "A", "text": "Subnet 2: 2001:db8:5::10/124  |  Last usable: 2001:db8:5::1f" },
      { "key": "B", "text": "Subnet 2: 2001:db8:5::10/124  |  Last usable: 2001:db8:5::1e" },
      { "key": "C", "text": "Subnet 2: 2001:db8:5::f/124   |  Last usable: 2001:db8:5::1f" },
      { "key": "D", "text": "Subnet 2: 2001:db8:5::20/124  |  Last usable: 2001:db8:5::2f" }
    ],
    "correct": "A",
    "explanation": "Adding 1 to the last address of Subnet 1 (::f + 1 = ::10) starts Subnet 2 at 2001:db8:5::10/124. Adding the /124 hex offset (+f) yields last usable address 2001:db8:5::1f (first usable ::11)."
  },
  {
    "id": "IPV6C-40",
    "sectionCode": "1.0",
    "section": "1.0 Network Fundamentals",
    "subtopic": "IPv6 Cheat Sheet — Comparing First Usable Rules (/120–/128)",
    "ipv6CidrQuestion": true,
    "type": "multi",
    "chooseCount": 2,
    "stem": "Refer to the IPv6 /120–/128 Subnet Cheat Sheet. For which TWO prefix lengths starting at 2001:db8:: is 2001:db8::0 itself considered a valid FIRST usable host address? (Choose two.)",
    "options": [
      { "key": "A", "text": "/124" },
      { "key": "B", "text": "/126" },
      { "key": "C", "text": "/127 (RFC 6164 Point-to-Point)" },
      { "key": "D", "text": "/128 (Single Host / Loopback)" },
      { "key": "E", "text": "/120" }
    ],
    "correct": ["C", "D"],
    "explanation": "For /120 through /126, the all-0s host address (2001:db8::0) is reserved as the Subnet-Router Anycast address, so first usable starts at ::1. Only /127 (RFC 6164 disables anycast on P2P links: ::0 and ::1 both usable) and /128 (single host/loopback address) use 2001:db8::0 as the first usable address."
  }
];

  window.CCNA_QUESTION_POOL.push(...IPV6_CIDR_QUESTIONS);
})();
