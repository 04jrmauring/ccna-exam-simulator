// CCNA 200-301 Interface Status & Counters GUI Exhibit Questions (20 High-Yield Questions)
// Appended directly to window.CCNA_QUESTION_POOL (INTF-01 through INTF-20)
// Each question includes a visual Cisco Interface GUI status header + authentic 'show interface' output.

(function () {
  window.CCNA_QUESTION_POOL = window.CCNA_QUESTION_POOL || [];

  const INTERFACE_GUI_QUESTIONS = [
    {
      id: "INTF-01",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "Interface GUI — Duplex Incompatibility",
      intfGuiQuestion: true,
      stem: "Refer to the exhibit. Traffic that is flowing over interface TenGigabitEthernet0/0/0 experiences slow transfer speeds. What is the cause of this issue?",
      exhibit: {
        title: "Device Interface GUI & show interface TenGigabitEthernet0/0/0",
        intfGui: {
          iface: "TenGigabitEthernet0/0/0",
          desc: "Uplink",
          lineStatus: "up",
          protoStatus: "up",
          ip: "10.1.1.1/24",
          speed: "10000 Mbps",
          duplex: "Full Duplex",
          mtu: "1500 bytes",
          reliability: "255/255",
          txLoad: "1/255",
          rxLoad: "1/255",
          alerts: [
            { label: "Collisions", value: "8,662,416,065", severity: "danger" },
            { label: "Output Drops", value: "0", severity: "ok" },
            { label: "CRC Errors", value: "0", severity: "ok" }
          ]
        },
        code: `TenGigabitEthernet0/0/0 is up, line protocol is up
  Hardware is BUILT-IN-2T+6X1GE, address is 74a0.2f7a.0123 (bia 74a0.2f7a.0123)
  Description: Uplink
  Internet address is 10.1.1.1/24
  MTU 1500 bytes, BW 10000000 Kbit/sec, DLY 10 usec,
     reliability 255/255, txload 1/255, rxload 1/255
  Encapsulation ARPA, loopback not set
  Keepalive not supported
  Full Duplex, 10000Mbps, link type is force-up, media type is unknown media type
  output flow-control is on, input flow-control is on
  ARP type: ARPA, ARP Timeout 04:00:00
  Input queue: 0/375/0/0 (size/max/drops/flushes); Total output drops: 0
  Queueing strategy: fifo
  Output queue: 0/40 (size/max)
  5 minute input rate 6160000 bits/sec, 1113 packets/sec
  5 minute output rate 11213000 bits/sec, 1553 packets/sec
     12662416065 packets input, 12607032232894 bytes, 0 no buffer
     0 runts, 0 giants, 0 throttles
     0 input errors, 0 CRC, 0 frame, 0 overrun, 0 ignored
     7907779058 packets output, 5073750426832 bytes, 0 underruns
     0 output errors, 8662416065 collisions, 1 interface resets
     0 babbles, 0 late collision, 0 deferred`
      },
      options: [
        { key: "A", text: "queuing drops" },
        { key: "B", text: "speed conflict" },
        { key: "C", text: "duplex incompatibility" },
        { key: "D", text: "heavy traffic congestion" }
      ],
      correct: "C",
      explanation: "Collisions should NEVER increment on a Full Duplex Ethernet link. Seeing 8,662,416,065 collisions while output drops are 0 and txload/rxload are only 1/255 indicates a duplex incompatibility (duplex mismatch) with the remote peer."
    },
    {
      id: "INTF-02",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "Interface GUI — Late Collisions (Duplex Mismatch)",
      intfGuiQuestion: true,
      stem: "Refer to the exhibit. Users on access switch SW2 report sluggish file transfers on FastEthernet0/1. Based on the interface counters, what is the root cause?",
      exhibit: {
        title: "Switch Interface GUI & show interface FastEthernet0/1",
        intfGui: {
          iface: "FastEthernet0/1",
          desc: "Uplink to Core SW1",
          lineStatus: "up",
          protoStatus: "up",
          ip: "Switchport (L2)",
          speed: "100 Mbps",
          duplex: "Half-duplex",
          mtu: "1500 bytes",
          reliability: "242/255",
          txLoad: "12/255",
          rxLoad: "9/255",
          alerts: [
            { label: "Late Collisions", value: "48,219", severity: "danger" },
            { label: "Collisions", value: "91,402", severity: "danger" },
            { label: "Duplex", value: "Half-duplex", severity: "warn" }
          ]
        },
        code: `FastEthernet0/1 is up, line protocol is up (connected)
  Hardware is Fast Ethernet, address is 001e.49a1.0c01 (bia 001e.49a1.0c01)
  Description: Uplink to Core SW1
  MTU 1500 bytes, BW 100000 Kbit/sec, DLY 100 usec,
     reliability 242/255, txload 12/255, rxload 9/255
  Half-duplex, 100Mb/s, media type is 10/100BaseTX
  Input queue: 0/75/0/0 (size/max/drops/flushes); Total output drops: 0
     984210 packets input, 412098310 bytes, 0 no buffer
     0 runts, 0 giants, 0 throttles
     12 input errors, 8 CRC, 0 frame, 0 overrun, 0 ignored
     1104821 packets output, 829104120 bytes, 0 underruns
     0 output errors, 91402 collisions, 2 interface resets
     0 babbles, 48219 late collision, 14209 deferred`
      },
      options: [
        { key: "A", text: "Duplex mismatch — this port is Half-duplex while the remote switch is Full-duplex." },
        { key: "B", text: "Oversized jumbo frames exceeding the 1500-byte MTU." },
        { key: "C", text: "Input queue buffer exhaustion caused by a broadcast storm." },
        { key: "D", text: "Port Security err-disabled the interface." }
      ],
      correct: "A",
      explanation: "Rapidly incrementing late collisions (48,219) on a Half-duplex Ethernet interface is the textbook symptom of a duplex mismatch against a Full-duplex peer (or a cable exceeding 100m)."
    },
    {
      id: "INTF-03",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "Interface GUI — CRC & Input Errors",
      intfGuiQuestion: true,
      stem: "Refer to the exhibit. Interface GigabitEthernet0/1 is up/up, but VoIP calls over the link suffer heavy audio distortion. Which counter points to a physical cabling, EMI, or faulty SFP/duplex issue?",
      exhibit: {
        title: "Switch Interface GUI & show interface GigabitEthernet0/1",
        intfGui: {
          iface: "GigabitEthernet0/1",
          desc: "Floor-3 Distribution Uplink",
          lineStatus: "up",
          protoStatus: "up",
          ip: "Switchport (Trunk)",
          speed: "1000 Mbps",
          duplex: "Full-duplex",
          mtu: "1500 bytes",
          reliability: "198/255",
          txLoad: "18/255",
          rxLoad: "21/255",
          alerts: [
            { label: "Input Errors", value: "94,218", severity: "danger" },
            { label: "CRC Errors", value: "94,102", severity: "danger" },
            { label: "Reliability", value: "198/255", severity: "warn" }
          ]
        },
        code: `GigabitEthernet0/1 is up, line protocol is up (connected)
  Hardware is Gigabit Ethernet, address is 5000.0001.0001 (bia 5000.0001.0001)
  MTU 1500 bytes, BW 1000000 Kbit/sec, DLY 10 usec,
     reliability 198/255, txload 18/255, rxload 21/255
  Full-duplex, 1000Mb/s, media type is 10/100/1000BaseTX
  Input queue: 0/75/0/0 (size/max/drops/flushes); Total output drops: 0
     48120912 packets input, 31904812011 bytes, 0 no buffer
     0 runts, 0 giants, 0 throttles
     94218 input errors, 94102 CRC, 116 frame, 0 overrun, 0 ignored
     46901220 packets output, 29104910212 bytes, 0 underruns
     0 output errors, 0 collisions, 0 interface resets`
      },
      options: [
        { key: "A", text: "High CRC (94,102) and input errors (94,218) failing Ethernet FCS checksum validation." },
        { key: "B", text: "Zero collisions on a Full-duplex port." },
        { key: "C", text: "Output queue drops caused by link saturation." },
        { key: "D", text: "MTU mismatch dropping oversized frames." }
      ],
      correct: "A",
      explanation: "High CRC (Cyclic Redundancy Check) errors mean arriving frames failed the Ethernet FCS integrity check due to a damaged cable, electrical interference (EMI), dirty fiber/bad SFP, or a remote half-duplex mismatch."
    },
    {
      id: "INTF-04",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "Interface GUI — Administratively Down",
      intfGuiQuestion: true,
      stem: "Refer to the exhibit. An engineer assigned IP address 192.168.20.1/24 to router interface GigabitEthernet0/0, yet connected hosts cannot ping the gateway. Which command resolves the interface state shown?",
      exhibit: {
        title: "Router Interface GUI & show interface GigabitEthernet0/0",
        intfGui: {
          iface: "GigabitEthernet0/0",
          desc: "Finance LAN Gateway",
          lineStatus: "admin-down",
          protoStatus: "down",
          ip: "192.168.20.1/24",
          speed: "Auto",
          duplex: "Auto",
          mtu: "1500 bytes",
          reliability: "255/255",
          txLoad: "0/255",
          rxLoad: "0/255",
          alerts: [
            { label: "Line Status", value: "administratively down", severity: "danger" },
            { label: "Line Protocol", value: "down", severity: "danger" }
          ]
        },
        code: `GigabitEthernet0/0 is administratively down, line protocol is down
  Hardware is CN Gigabit Ethernet, address is 000c.29aa.1100 (bia 000c.29aa.1100)
  Description: Finance LAN Gateway
  Internet address is 192.168.20.1/24
  MTU 1500 bytes, BW 1000000 Kbit/sec, DLY 10 usec,
     reliability 255/255, txload 1/255, rxload 1/255
  Encapsulation ARPA, loopback not set
  Auto-duplex, Auto-speed, media type is RJ45`
      },
      options: [
        { key: "A", text: "Enter 'no shutdown' in GigabitEthernet0/0 interface configuration mode." },
        { key: "B", text: "Replace the Ethernet cable with a crossover cable." },
        { key: "C", text: "Configure 'ip routing' globally on the router." },
        { key: "D", text: "Change Encapsulation from ARPA to dot1Q." }
      ],
      correct: "A",
      explanation: "'administratively down, line protocol is down' means the router interface is shut down in software (default on Cisco routers). Executing 'no shutdown' under interface GigabitEthernet0/0 brings the port up."
    },
    {
      id: "INTF-05",
      sectionCode: "5.0",
      section: "5.0 Security Fundamentals",
      subtopic: "Interface GUI — Err-Disabled Port",
      intfGuiQuestion: true,
      stem: "Refer to the exhibit. A user unplugged their workstation and plugged an unauthorized personal switch into FastEthernet0/5, causing the port to stop working. How should the administrator recover the port after removing the rogue device?",
      exhibit: {
        title: "Switch Interface GUI & show interface FastEthernet0/5",
        intfGui: {
          iface: "FastEthernet0/5",
          desc: "User Desk #14 (VLAN 10)",
          lineStatus: "err-disabled",
          protoStatus: "down",
          ip: "Switchport (Access V10)",
          speed: "Auto",
          duplex: "Auto",
          mtu: "1500 bytes",
          reliability: "255/255",
          txLoad: "0/255",
          rxLoad: "0/255",
          alerts: [
            { label: "Status", value: "down (err-disabled)", severity: "danger" },
            { label: "Trigger", value: "bpduguard / psecure-violation", severity: "warn" }
          ]
        },
        code: `FastEthernet0/5 is down, line protocol is down (err-disabled)
  Hardware is Fast Ethernet, address is 001b.d511.2205 (bia 001b.d511.2205)
  Description: User Desk #14 (VLAN 10)
  MTU 1500 bytes, BW 100000 Kbit/sec, DLY 100 usec,
     reliability 255/255, txload 1/255, rxload 1/255
  Auto-duplex, Auto-speed, media type is 10/100BaseTX
%PM-4-ERR_DISABLE: bpduguard error detected on Fa0/5, putting Fa0/5 in err-disable state`
      },
      options: [
        { key: "A", text: "Issue 'shutdown' followed by 'no shutdown' on FastEthernet0/5 (or configure global 'errdisable recovery')." },
        { key: "B", text: "Issue 'no shutdown' only without shutting the port down first." },
        { key: "C", text: "Change the port speed from Auto to 100 Mbps." },
        { key: "D", text: "Clear the MAC address table with 'clear mac address-table dynamic'." }
      ],
      correct: "A",
      explanation: "An err-disabled port (triggered by BPDU Guard or Port Security shutdown violation) cannot be recovered with 'no shutdown' alone — you must bounce the port with 'shutdown' then 'no shutdown' (or enable 'errdisable recovery cause bpduguard')."
    },
    {
      id: "INTF-06",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "Interface GUI — Physical Down / Notconnect",
      intfGuiQuestion: true,
      stem: "Refer to the exhibit. Switchport GigabitEthernet0/2 shows 'down, line protocol is down (notconnect)'. Which OSI layer problem does this state indicate?",
      exhibit: {
        title: "Switch Interface GUI & show interface GigabitEthernet0/2",
        intfGui: {
          iface: "GigabitEthernet0/2",
          desc: "Conference Room Jack",
          lineStatus: "down",
          protoStatus: "down",
          ip: "Switchport (Access V20)",
          speed: "Auto",
          duplex: "Auto",
          mtu: "1500 bytes",
          reliability: "255/255",
          txLoad: "0/255",
          rxLoad: "0/255",
          alerts: [
            { label: "Line Status", value: "down (notconnect)", severity: "danger" },
            { label: "Input Packets", value: "0", severity: "warn" }
          ]
        },
        code: `GigabitEthernet0/2 is down, line protocol is down (notconnect)
  Hardware is Gigabit Ethernet, address is 001c.58a2.3302 (bia 001c.58a2.3302)
  Description: Conference Room Jack
  MTU 1500 bytes, BW 1000000 Kbit/sec, DLY 10 usec,
     reliability 255/255, txload 1/255, rxload 1/255
  Auto-duplex, Auto-speed, media type is 10/100/1000BaseTX
     0 packets input, 0 bytes, 0 no buffer
     0 packets output, 0 bytes, 0 underruns`
      },
      options: [
        { key: "A", text: "Layer 1 (Physical) — no cable connected, damaged patch cord, or remote device is powered off/shut down." },
        { key: "B", text: "Layer 3 (Network) — wrong IPv4 subnet mask configured on the SVI." },
        { key: "C", text: "Layer 4 (Transport) — TCP port 22 blocked by an ACL." },
        { key: "D", text: "The port was manually disabled with the 'shutdown' command." }
      ],
      correct: "A",
      explanation: "'down, line protocol is down (notconnect)' (without 'administratively') indicates a Layer 1 physical issue: unplugged cable, broken wire, wrong transceiver, or the connected peer device is powered off."
    },
    {
      id: "INTF-07",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "Interface GUI — Up / Line Protocol Down",
      intfGuiQuestion: true,
      stem: "Refer to the exhibit. WAN link Serial0/0/0 between HQ and Branch shows 'Serial0/0/0 is up, line protocol is down'. What does this combination indicate?",
      exhibit: {
        title: "Router Interface GUI & show interface Serial0/0/0",
        intfGui: {
          iface: "Serial0/0/0",
          desc: "WAN Link to Branch R2",
          lineStatus: "up",
          protoStatus: "down",
          ip: "10.0.12.1/30",
          speed: "1.544 Mbps",
          duplex: "Full (Serial)",
          mtu: "1500 bytes",
          reliability: "255/255",
          txLoad: "1/255",
          rxLoad: "1/255",
          alerts: [
            { label: "Layer 1 (Line)", value: "UP", severity: "ok" },
            { label: "Layer 2 (Protocol)", value: "DOWN", severity: "danger" },
            { label: "Encapsulation", value: "HDLC", severity: "warn" }
          ]
        },
        code: `Serial0/0/0 is up, line protocol is down
  Hardware is GT96K Serial
  Description: WAN Link to Branch R2
  Internet address is 10.0.12.1/30
  MTU 1500 bytes, BW 1544 Kbit/sec, DLY 20000 usec,
     reliability 255/255, txload 1/255, rxload 1/255
  Encapsulation HDLC, loopback not set
  Keepalive set (10 sec)`
      },
      options: [
        { key: "A", text: "Layer 1 physical connectivity is working, but Layer 2 failed (e.g., HDLC vs. PPP encapsulation mismatch, missing keepalives, or missing DCE clock rate)." },
        { key: "B", text: "The serial cable is unplugged from Serial0/0/0." },
        { key: "C", text: "The interface is administratively shut down." },
        { key: "D", text: "An OSPF Area ID mismatch brought down Layer 2." }
      ],
      correct: "A",
      explanation: "'is up, line protocol is down' ALWAYS means Layer 1 (Physical) is OK, while Layer 2 (Data Link) is down — commonly due to encapsulation mismatch (HDLC on one end vs. PPP on the other), failed PPP authentication, or missing keepalives/clock rate."
    },
    {
      id: "INTF-08",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "Interface GUI — Giants Counter (Oversized Frames)",
      intfGuiQuestion: true,
      stem: "Refer to the exhibit. An ESXi server connected to switchport GigabitEthernet0/1 experiences intermittent packet loss when transferring large storage backups. Looking at the interface counters, what is happening?",
      exhibit: {
        title: "Switch Interface GUI & show interface GigabitEthernet0/1",
        intfGui: {
          iface: "GigabitEthernet0/1",
          desc: "ESXi Storage NIC",
          lineStatus: "up",
          protoStatus: "up",
          ip: "Switchport (VLAN 100)",
          speed: "1000 Mbps",
          duplex: "Full-duplex",
          mtu: "1500 bytes",
          reliability: "238/255",
          txLoad: "44/255",
          rxLoad: "62/255",
          alerts: [
            { label: "Giants", value: "41,289", severity: "danger" },
            { label: "MTU", value: "1500 bytes", severity: "warn" },
            { label: "Collisions", value: "0", severity: "ok" }
          ]
        },
        code: `GigabitEthernet0/1 is up, line protocol is up (connected)
  Description: ESXi Storage NIC
  MTU 1500 bytes, BW 1000000 Kbit/sec, DLY 10 usec,
     reliability 238/255, txload 44/255, rxload 62/255
  Full-duplex, 1000Mb/s, media type is 10/100/1000BaseTX
     19842110 packets input, 28941204112 bytes, 0 no buffer
     0 runts, 41289 giants, 0 throttles
     41289 input errors, 0 CRC, 0 frame, 0 overrun, 0 ignored
     0 output errors, 0 collisions, 0 interface resets`
      },
      options: [
        { key: "A", text: "The server is sending jumbo/oversized Ethernet frames exceeding the switch's 1518-byte maximum frame size (1500-byte MTU)." },
        { key: "B", text: "The server NIC is sending undersized frames smaller than 64 bytes." },
        { key: "C", text: "A duplex mismatch is causing late collisions." },
        { key: "D", text: "The switch CPU is dropping packets due to overruns." }
      ],
      correct: "A",
      explanation: "The 'giants' counter (41,289) tracks Ethernet frames discarded because they exceed the maximum allowed frame size (1518 bytes / 1522 bytes with 802.1Q tag) — typically caused by jumbo frames (MTU 9000) configured on a server when the switch still uses MTU 1500."
    },
    {
      id: "INTF-09",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "Interface GUI — Runts Counter",
      intfGuiQuestion: true,
      stem: "Refer to the exhibit. Interface FastEthernet0/8 shows 18,452 runts along with 19,104 collisions. What does the 'runts' counter represent?",
      exhibit: {
        title: "Switch Interface GUI & show interface FastEthernet0/8",
        intfGui: {
          iface: "FastEthernet0/8",
          desc: "Legacy Lab PC",
          lineStatus: "up",
          protoStatus: "up",
          ip: "Switchport (Access V10)",
          speed: "100 Mbps",
          duplex: "Half-duplex",
          mtu: "1500 bytes",
          reliability: "212/255",
          txLoad: "8/255",
          rxLoad: "11/255",
          alerts: [
            { label: "Runts", value: "18,452", severity: "danger" },
            { label: "Collisions", value: "19,104", severity: "danger" },
            { label: "Giants", value: "0", severity: "ok" }
          ]
        },
        code: `FastEthernet0/8 is up, line protocol is up (connected)
  MTU 1500 bytes, BW 100000 Kbit/sec, DLY 100 usec,
     reliability 212/255, txload 8/255, rxload 11/255
  Half-duplex, 100Mb/s, media type is 10/100BaseTX
     612098 packets input, 198204112 bytes, 0 no buffer
     18452 runts, 0 giants, 0 throttles
     18452 input errors, 12904 CRC, 0 frame, 0 overrun, 0 ignored
     0 output errors, 19104 collisions, 0 interface resets`
      },
      options: [
        { key: "A", text: "Ethernet frames discarded because they are smaller than the 64-byte minimum frame size (commonly caused by collisions or a bad NIC)." },
        { key: "B", text: "Frames larger than 1518 bytes dropped for exceeding MTU." },
        { key: "C", text: "Broadcast packets dropped by Storm Control." },
        { key: "D", text: "Packets queued in the outbound FIFO buffer." }
      ],
      correct: "A",
      explanation: "Runts are Ethernet frames smaller than the minimum 64 bytes with a bad FCS, typically produced when collisions truncate frames on a half-duplex link or when a failing NIC transmits malformed frames."
    },
    {
      id: "INTF-10",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "Interface GUI — Input Queue Drops & Overruns",
      intfGuiQuestion: true,
      stem: "Refer to the exhibit. A router interface shows zero CRC errors and zero collisions, yet packets are being lost inbound. What is causing the packet drops?",
      exhibit: {
        title: "Router Interface GUI & show interface GigabitEthernet0/0",
        intfGui: {
          iface: "GigabitEthernet0/0",
          desc: "Core Aggregate Link",
          lineStatus: "up",
          protoStatus: "up",
          ip: "10.10.1.1/24",
          speed: "1000 Mbps",
          duplex: "Full-duplex",
          mtu: "1500 bytes",
          reliability: "255/255",
          txLoad: "14/255",
          rxLoad: "241/255",
          alerts: [
            { label: "Input Queue Drops", value: "14,820", severity: "danger" },
            { label: "Overruns", value: "14,820", severity: "danger" },
            { label: "Ignored", value: "8,412", severity: "warn" }
          ]
        },
        code: `GigabitEthernet0/0 is up, line protocol is up
  Internet address is 10.10.1.1/24
  MTU 1500 bytes, BW 1000000 Kbit/sec, DLY 10 usec,
     reliability 255/255, txload 14/255, rxload 241/255
  Full-duplex, 1000Mb/s, media type is RJ45
  Input queue: 75/75/14820/0 (size/max/drops/flushes); Total output drops: 0
     98210412 packets input, 84120984112 bytes, 8412 no buffer
     0 runts, 0 giants, 412 throttles
     14820 input errors, 0 CRC, 0 frame, 14820 overrun, 8412 ignored
     0 output errors, 0 collisions, 0 interface resets`
      },
      options: [
        { key: "A", text: "Inbound traffic bursts are arriving faster than the interface receive buffers/CPU can process them (input queue drops, overruns, and ignored buffers)." },
        { key: "B", text: "A damaged Ethernet cable is corrupting frame checksums." },
        { key: "C", text: "Outbound congestion is filling the output FIFO queue." },
        { key: "D", text: "A duplex mismatch is causing Ethernet collisions." }
      ],
      correct: "A",
      explanation: "Input queue 75/75/14820 (maxed out at 75 with 14,820 drops), high 'overrun' (14,820), and 'ignored' (8,412) counters mean incoming packets are arriving faster than the router hardware receive ring/buffers can empty them."
    },
    {
      id: "INTF-11",
      sectionCode: "4.0",
      section: "4.0 IP Services",
      subtopic: "Interface GUI — Output Queue Drops & Congestion",
      intfGuiQuestion: true,
      stem: "Refer to the exhibit. Remote branch users report slow application response and high latency over GigabitEthernet0/1 during business hours. What is the cause shown by the interface statistics?",
      exhibit: {
        title: "Router Interface GUI & show interface GigabitEthernet0/1",
        intfGui: {
          iface: "GigabitEthernet0/1",
          desc: "WAN Uplink to HQ",
          lineStatus: "up",
          protoStatus: "up",
          ip: "203.0.113.2/30",
          speed: "1000 Mbps",
          duplex: "Full-duplex",
          mtu: "1500 bytes",
          reliability: "255/255",
          txLoad: "252/255",
          rxLoad: "48/255",
          alerts: [
            { label: "Total Output Drops", value: "98,412", severity: "danger" },
            { label: "Tx Load", value: "252/255 (99%)", severity: "danger" },
            { label: "Output Queue", value: "40/40 (FULL)", severity: "danger" }
          ]
        },
        code: `GigabitEthernet0/1 is up, line protocol is up
  Description: WAN Uplink to HQ
  Internet address is 203.0.113.2/30
  MTU 1500 bytes, BW 1000000 Kbit/sec, DLY 10 usec,
     reliability 255/255, txload 252/255, rxload 48/255
  Full-duplex, 1000Mb/s, media type is SX
  Input queue: 0/75/0/0 (size/max/drops/flushes); Total output drops: 98412
  Queueing strategy: fifo
  Output queue: 40/40 (size/max)
  5 minute input rate 188200000 bits/sec, 24100 packets/sec
  5 minute output rate 984200000 bits/sec, 109420 packets/sec
     0 input errors, 0 CRC, 0 frame, 0 overrun, 0 ignored
     0 output errors, 0 collisions, 0 interface resets`
      },
      options: [
        { key: "A", text: "Heavy outbound traffic congestion saturating the link (txload 252/255) and causing FIFO output queuing drops (98,412)." },
        { key: "B", text: "Duplex incompatibility on the fiber SX transceiver." },
        { key: "C", text: "Faulty single-mode fiber causing CRC errors." },
        { key: "D", text: "Inbound buffer overruns." }
      ],
      correct: "A",
      explanation: "A txload of 252/255 (~99% utilization), output rate near 1 Gbps (984 Mbps), Output queue full at 40/40, and 98,412 Total output drops with ZERO CRC/collisions clearly indicate outbound traffic congestion (tail drops in FIFO queue)."
    },
    {
      id: "INTF-12",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "Interface GUI — Degraded Reliability",
      intfGuiQuestion: true,
      stem: "Refer to the exhibit comparing SiteA and SiteB over a new single-mode fiber link. Users at SiteA experience intermittent drops when accessing applications at SiteB. Which metric on SiteA immediately reveals the problem?",
      exhibit: {
        title: "Fiber Uplink GUI & show interface TenGigabitEthernet0/1/0",
        intfGui: {
          iface: "TenGigabitEthernet0/1/0",
          desc: "Connection to SiteB",
          lineStatus: "up",
          protoStatus: "up",
          ip: "10.10.10.1/30",
          speed: "10000 Mbps",
          duplex: "Full Duplex",
          mtu: "8146 bytes",
          reliability: "166/255",
          txLoad: "1/255",
          rxLoad: "1/255",
          alerts: [
            { label: "SiteA Reliability", value: "166/255 (DEGRADED)", severity: "danger" },
            { label: "SiteB Reliability", value: "255/255 (OK)", severity: "ok" },
            { label: "Media Type", value: "SFP-LR (Matched)", severity: "ok" }
          ]
        },
        code: `SiteA# show interface TenGigabitEthernet0/1/0
TenGigabitEthernet0/1/0 is up, line protocol is up
  Description: Connection to SiteB
  Internet address is 10.10.10.1/30
  MTU 8146 bytes, BW 10000000 Kbit/sec, DLY 10 usec,
     reliability 166/255, txload 1/255, rxload 1/255
  Full Duplex, 10000Mbps, link type is force-up, media type is SFP-LR

SiteB# show interface TenGigabitEthernet0/1/0
TenGigabitEthernet0/1/0 is up, line protocol is up
  Description: Connection to SiteA
  Internet address is 10.10.10.2/30
  MTU 8146 bytes, BW 10000000 Kbit/sec, DLY 10 usec,
     reliability 255/255, txload 1/255, rxload 1/255
  Full Duplex, 10000Mbps, link type is force-up, media type is SFP-LR`
      },
      options: [
        { key: "A", text: "Interface errors are incrementing on SiteA, lowering its reliability score to 166/255." },
        { key: "B", text: "High bandwidth usage is causing heavy congestion." },
        { key: "C", text: "An incorrect SFP media type was installed at SiteA (both are SFP-LR for single-mode fiber)." },
        { key: "D", text: "The MTU values do not match between SiteA and SiteB." }
      ],
      correct: "A",
      explanation: "Cisco calculates reliability on a scale of 1 to 255 (255/255 = 100% error-free). SiteA's reliability dropping to 166/255 (while txload/rxload are 1/255 and both ends use SFP-LR) proves interface errors are actively incrementing at SiteA."
    },
    {
      id: "INTF-13",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "Interface GUI — Negotiated Speed Bottleneck",
      intfGuiQuestion: true,
      stem: "Refer to the exhibit. Two Gigabit switches are connected via a Cat6 cable, but file transfers between them never exceed 100 Mbps despite zero errors and zero collisions. What does the interface output show?",
      exhibit: {
        title: "Switch Interface GUI & show interface GigabitEthernet0/1",
        intfGui: {
          iface: "GigabitEthernet0/1",
          desc: "Trunk to SW2",
          lineStatus: "up",
          protoStatus: "up",
          ip: "Switchport (Trunk)",
          speed: "100 Mbps",
          duplex: "Full-duplex",
          mtu: "1500 bytes",
          reliability: "255/255",
          txLoad: "240/255",
          rxLoad: "18/255",
          alerts: [
            { label: "BW / Speed", value: "100Mb/s (Expected 1000Mb/s)", severity: "warn" },
            { label: "Errors / Collisions", value: "0 / 0", severity: "ok" }
          ]
        },
        code: `GigabitEthernet0/1 is up, line protocol is up (connected)
  Hardware is Gigabit Ethernet, address is 001e.13aa.0001 (bia 001e.13aa.0001)
  MTU 1500 bytes, BW 100000 Kbit/sec, DLY 100 usec,
     reliability 255/255, txload 240/255, rxload 18/255
  Full-duplex, 100Mb/s, media type is 10/100/1000BaseTX
     0 input errors, 0 CRC, 0 frame, 0 overrun, 0 ignored
     0 output errors, 0 collisions, 0 interface resets`
      },
      options: [
        { key: "A", text: "The GigabitEthernet link is operating at 100 Mbps (BW 100000 Kbit/sec) instead of 1000 Mbps (e.g., hardcoded 'speed 100' or a 2-pair cable fault)." },
        { key: "B", text: "A duplex mismatch is causing collisions." },
        { key: "C", text: "The interface is err-disabled." },
        { key: "D", text: "The MTU is set too low for Gigabit Ethernet." }
      ],
      correct: "A",
      explanation: "GigabitEthernet0/1 shows 'Full-duplex, 100Mb/s' and 'BW 100000 Kbit/sec' (100 Mbps instead of 1,000,000 Kbit/sec). Either 'speed 100' was manually configured or a faulty wire pair prevented 1000BASE-T auto-negotiation."
    },
    {
      id: "INTF-14",
      sectionCode: "3.0",
      section: "3.0 IP Connectivity",
      subtopic: "Interface GUI — IP MTU Mismatch (OSPF EXSTART)",
      intfGuiQuestion: true,
      stem: "Refer to the exhibit. Router R3's OSPF adjacency with R2 on GigabitEthernet0/0 is stuck indefinitely in EXSTART/EXCHANGE state, even though pings succeed and there are zero Layer 1/2 errors. What interface setting explains this?",
      exhibit: {
        title: "Router Interface GUI & show interface GigabitEthernet0/0 (R3)",
        intfGui: {
          iface: "GigabitEthernet0/0",
          desc: "OSPF Area 0 to R2 (MTU 1500)",
          lineStatus: "up",
          protoStatus: "up",
          ip: "10.0.23.2/30",
          speed: "1000 Mbps",
          duplex: "Full-duplex",
          mtu: "1400 bytes",
          reliability: "255/255",
          txLoad: "1/255",
          rxLoad: "1/255",
          alerts: [
            { label: "R3 MTU", value: "1400 bytes (MISMATCH!)", severity: "danger" },
            { label: "R2 Peer MTU", value: "1500 bytes", severity: "warn" }
          ]
        },
        code: `R3# show interface GigabitEthernet0/0
GigabitEthernet0/0 is up, line protocol is up
  Description: OSPF Area 0 to R2 (MTU 1500)
  Internet address is 10.0.23.2/30
  MTU 1400 bytes, BW 1000000 Kbit/sec, DLY 10 usec,
     reliability 255/255, txload 1/255, rxload 1/255
  Full-duplex, 1000Mb/s, media type is RJ45
     0 input errors, 0 CRC, 0 collisions`
      },
      options: [
        { key: "A", text: "MTU is configured to 1400 bytes on R3 while R2 uses 1500 bytes, preventing OSPF DBD exchange (fix with 'ip mtu 1500' or 'ip ospf mtu-ignore')." },
        { key: "B", text: "Bandwidth 1000000 Kbit/sec is too high for OSPF Area 0." },
        { key: "C", text: "Full-duplex mode blocks OSPF multicast 224.0.0.5." },
        { key: "D", text: "Reliability 255/255 prevents DR election." }
      ],
      correct: "A",
      explanation: "OSPF verifies matching IP MTU values during the ExStart/Exchange DBD handshake. R3's MTU of 1400 bytes mismatches R2's 1500 bytes, stalling adjacency in EXSTART."
    },
    {
      id: "INTF-15",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "Interface GUI — Frame / Alignment Errors",
      intfGuiQuestion: true,
      stem: "Refer to the exhibit. Interface FastEthernet0/12 is accumulating thousands of 'frame' errors. What does the Cisco IOS 'frame' counter indicate?",
      exhibit: {
        title: "Switch Interface GUI & show interface FastEthernet0/12",
        intfGui: {
          iface: "FastEthernet0/12",
          desc: "Factory Floor Sensor",
          lineStatus: "up",
          protoStatus: "up",
          ip: "Switchport (Access V30)",
          speed: "100 Mbps",
          duplex: "Half-duplex",
          mtu: "1500 bytes",
          reliability: "184/255",
          txLoad: "4/255",
          rxLoad: "6/255",
          alerts: [
            { label: "Frame Errors", value: "62,410", severity: "danger" },
            { label: "CRC Errors", value: "62,410", severity: "danger" }
          ]
        },
        code: `FastEthernet0/12 is up, line protocol is up (connected)
  Description: Factory Floor Sensor
  MTU 1500 bytes, BW 100000 Kbit/sec, DLY 100 usec,
     reliability 184/255, txload 4/255, rxload 6/255
  Half-duplex, 100Mb/s, media type is 10/100BaseTX
     0 runts, 0 giants, 0 throttles
     62410 input errors, 62410 CRC, 62410 frame, 0 overrun, 0 ignored`
      },
      options: [
        { key: "A", text: "Received packets ended with an incomplete octet (non-integer number of bytes) and a bad FCS, typically caused by heavy EMI noise, bad cabling, or a failing NIC." },
        { key: "B", text: "VLAN 30 is missing from the switch VLAN database." },
        { key: "C", text: "STP blocked the port due to a Layer 2 loop." },
        { key: "D", text: "The remote device sent jumbo frames larger than 9000 bytes." }
      ],
      correct: "A",
      explanation: "Frame (alignment) errors increment when incoming frames do not end on an 8-bit byte boundary AND fail the CRC check — usually caused by electromagnetic interference (factory motors/fluorescent ballasts), damaged UTP cables, or a failing NIC."
    },
    {
      id: "INTF-16",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "Interface GUI — Link Flapping & Carrier Transitions",
      intfGuiQuestion: true,
      stem: "Refer to the exhibit. Users report that connectivity to Building B drops for a few seconds every minute before coming back up. Which counters confirm a flapping physical link?",
      exhibit: {
        title: "Switch Interface GUI & show interface GigabitEthernet0/24",
        intfGui: {
          iface: "GigabitEthernet0/24",
          desc: "Fiber Trunk to Building B",
          lineStatus: "up",
          protoStatus: "up",
          ip: "Switchport (Trunk)",
          speed: "1000 Mbps",
          duplex: "Full-duplex",
          mtu: "1500 bytes",
          reliability: "255/255",
          txLoad: "5/255",
          rxLoad: "4/255",
          alerts: [
            { label: "Carrier Transitions", value: "42,819", severity: "danger" },
            { label: "Interface Resets", value: "21,409", severity: "danger" },
            { label: "Lost Carrier", value: "21,409", severity: "danger" }
          ]
        },
        code: `GigabitEthernet0/24 is up, line protocol is up (connected)
  Description: Fiber Trunk to Building B
  MTU 1500 bytes, BW 1000000 Kbit/sec, DLY 10 usec,
     reliability 255/255, txload 5/255, rxload 4/255
  Full-duplex, 1000Mb/s, media type is 1000BaseLX SFP
     0 input errors, 0 CRC, 0 frame, 0 overrun, 0 ignored
     0 output errors, 0 collisions, 21409 interface resets
     21409 lost carrier, 0 no carrier, 0 pause output
     42819 carrier transitions`
      },
      options: [
        { key: "A", text: "Extremely high carrier transitions (42,819), lost carrier (21,409), and interface resets (21,409) indicating a loose/damaged fiber cable or failing SFP." },
        { key: "B", text: "Zero collisions proving a duplex mismatch." },
        { key: "C", text: "1000BaseLX SFP incompatibility with Gigabit Ethernet." },
        { key: "D", text: "Txload 5/255 showing link saturation." }
      ],
      correct: "A",
      explanation: "Carrier transitions count every time the physical carrier signal toggles up/down. Tens of thousands of carrier transitions, lost carrier events, and interface resets indicate physical link flapping (loose patch cord, damaged fiber, or failing SFP)."
    },
    {
      id: "INTF-17",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "Interface GUI — EtherChannel Bandwidth Check",
      intfGuiQuestion: true,
      stem: "Refer to the exhibit. Port-channel1 was designed to bundle TWO 1-Gbps GigabitEthernet trunks (Gi0/1 and Gi0/2) for 2 Gbps aggregate bandwidth, yet the Port-channel1 interface shows BW 1000000 Kbit/sec (1 Gbps). What does this indicate?",
      exhibit: {
        title: "Switch Interface GUI & show interface Port-channel1",
        intfGui: {
          iface: "Port-channel1",
          desc: "LACP Trunk to DSW2 (2x 1G)",
          lineStatus: "up",
          protoStatus: "up",
          ip: "Switchport (Trunk)",
          speed: "1000 Mbps",
          duplex: "Full-duplex",
          mtu: "1500 bytes",
          reliability: "255/255",
          txLoad: "35/255",
          rxLoad: "28/255",
          alerts: [
            { label: "Active BW", value: "1,000,000 Kbit/sec (1 Link Active)", severity: "warn" },
            { label: "Expected BW", value: "2,000,000 Kbit/sec (2 Links)", severity: "warn" }
          ]
        },
        code: `Port-channel1 is up, line protocol is up (connected)
  Hardware is EtherChannel, address is 001e.49a1.0c11 (bia 001e.49a1.0c11)
  Description: LACP Trunk to DSW2 (2x 1G)
  MTU 1500 bytes, BW 1000000 Kbit/sec, DLY 10 usec,
     reliability 255/255, txload 35/255, rxload 28/255
  Full-duplex, 1000Mb/s, link type is auto, media type is N/A
  Members in this channel: Gi0/1`
      },
      options: [
        { key: "A", text: "Only one member link (Gi0/1) is currently bundled in Port-channel1 — Gi0/2 is down, unplugged, or suspended due to a configuration mismatch." },
        { key: "B", text: "Cisco IOS always displays 1000000 Kbit/sec regardless of how many Gigabit ports are bundled." },
        { key: "C", text: "EtherChannel halves bandwidth to prevent STP loops." },
        { key: "D", text: "Port-channel1 is administratively shut down." }
      ],
      correct: "A",
      explanation: "An active 2x 1 Gbps EtherChannel displays BW 2000000 Kbit/sec and lists both member ports under 'Members in this channel'. Showing only 1000000 Kbit/sec and 'Members in this channel: Gi0/1' means Gi0/2 is not bundled."
    },
    {
      id: "INTF-18",
      sectionCode: "2.0",
      section: "2.0 Network Access",
      subtopic: "Interface GUI — SVI Up / Line Protocol Down",
      intfGuiQuestion: true,
      stem: "Refer to the exhibit from Layer 3 Switch SW1. An administrator configured SVI interface Vlan10 with IP 192.168.10.1/24 and executed 'no shutdown', yet 'Vlan10 is up, line protocol is down'. What is the most likely cause?",
      exhibit: {
        title: "L3 Switch Interface GUI & show interface Vlan10",
        intfGui: {
          iface: "Vlan10",
          desc: "Sales SVI Gateway",
          lineStatus: "up",
          protoStatus: "down",
          ip: "192.168.10.1/24",
          speed: "1000 Mbps (SVI)",
          duplex: "Virtual",
          mtu: "1500 bytes",
          reliability: "255/255",
          txLoad: "1/255",
          rxLoad: "1/255",
          alerts: [
            { label: "SVI Status", value: "up", severity: "ok" },
            { label: "Line Protocol", value: "down", severity: "danger" }
          ]
        },
        code: `Vlan10 is up, line protocol is down
  Hardware is EtherSVI, address is 001c.58a2.1010 (bia 001c.58a2.1010)
  Description: Sales SVI Gateway
  Internet address is 192.168.10.1/24
  MTU 1500 bytes, BW 1000000 Kbit/sec, DLY 10 usec,
     reliability 255/255, txload 1/255, rxload 1/255
  Encapsulation ARPA, loopback not set`
      },
      options: [
        { key: "A", text: "VLAN 10 does not exist in the VLAN database, or no active access/trunk port carrying VLAN 10 is currently up and STP-forwarding." },
        { key: "B", text: "The administrator forgot to type 'no shutdown' on interface Vlan10." },
        { key: "C", text: "An SVI requires 'encapsulation dot1q 10' to bring the line protocol up." },
        { key: "D", text: "Interface Vlan10 needs a physical fiber SFP plugged into it." }
      ],
      correct: "A",
      explanation: "For a Cisco Layer 3 Switch SVI (interface Vlan10) to be up/up, three rules must be met: 1) VLAN 10 exists in the VLAN database, 2) at least one active Layer 2 access or trunk port carrying VLAN 10 is up/up and STP-forwarding, and 3) 'no shutdown' is configured on the SVI."
    },
    {
      id: "INTF-19",
      sectionCode: "4.0",
      section: "4.0 IP Services",
      subtopic: "Interface GUI — Flow Control PAUSE Frames",
      intfGuiQuestion: true,
      stem: "Refer to the exhibit. Interface GigabitEthernet0/1 shows 54,120 'pause output' frames while rxload is 248/255. What is this switch interface doing?",
      exhibit: {
        title: "Switch Interface GUI & show interface GigabitEthernet0/1",
        intfGui: {
          iface: "GigabitEthernet0/1",
          desc: "Backup Server Port",
          lineStatus: "up",
          protoStatus: "up",
          ip: "Switchport (VLAN 50)",
          speed: "1000 Mbps",
          duplex: "Full-duplex",
          mtu: "1500 bytes",
          reliability: "255/255",
          txLoad: "12/255",
          rxLoad: "248/255",
          alerts: [
            { label: "Pause Output", value: "54,120 frames", severity: "warn" },
            { label: "Rx Load", value: "248/255 (97%)", severity: "danger" },
            { label: "Flow Control", value: "Output ON", severity: "warn" }
          ]
        },
        code: `GigabitEthernet0/1 is up, line protocol is up (connected)
  Description: Backup Server Port
  MTU 1500 bytes, BW 1000000 Kbit/sec, DLY 10 usec,
     reliability 255/255, txload 12/255, rxload 248/255
  Full-duplex, 1000Mb/s, media type is 10/100/1000BaseTX
  output flow-control is on, input flow-control is on
     0 input errors, 0 CRC, 0 frame, 0 overrun, 0 ignored
     0 output errors, 0 collisions, 0 interface resets
     0 lost carrier, 0 no carrier, 54120 pause output`
      },
      options: [
        { key: "A", text: "Sending IEEE 802.3x PAUSE frames to ask the connected backup server to temporarily slow down its inbound transmission because local receive buffers are nearly full." },
        { key: "B", text: "Shutting down the port permanently due to Port Security." },
        { key: "C", text: "Negotiating half-duplex CSMA/CD backoff timers." },
        { key: "D", text: "Dropping oversized jumbo frames." }
      ],
      correct: "A",
      explanation: "With IEEE 802.3x flow-control enabled, 'pause output' counts PAUSE control frames sent BY this interface to tell the remote sender to pause transmission briefly while receive buffers drain during heavy inbound bursts (rxload 248/255)."
    },
    {
      id: "INTF-20",
      sectionCode: "1.0",
      section: "1.0 Network Fundamentals",
      subtopic: "Interface GUI — Healthy Interface Verification",
      intfGuiQuestion: true,
      stem: "Refer to the exhibit. A helpdesk technician suspects a bad cable on Router R1's GigabitEthernet0/0 interface because users cannot reach an external web server. Based strictly on this interface output, what should the engineer conclude?",
      exhibit: {
        title: "Router Interface GUI & show interface GigabitEthernet0/0",
        intfGui: {
          iface: "GigabitEthernet0/0",
          desc: "LAN Gateway",
          lineStatus: "up",
          protoStatus: "up",
          ip: "192.168.10.1/24",
          speed: "1000 Mbps",
          duplex: "Full-duplex",
          mtu: "1500 bytes",
          reliability: "255/255",
          txLoad: "3/255",
          rxLoad: "2/255",
          alerts: [
            { label: "Errors / CRC", value: "0 / 0", severity: "ok" },
            { label: "Collisions / Drops", value: "0 / 0", severity: "ok" },
            { label: "Reliability", value: "255/255 (100%)", severity: "ok" }
          ]
        },
        code: `GigabitEthernet0/0 is up, line protocol is up
  Description: LAN Gateway
  Internet address is 192.168.10.1/24
  MTU 1500 bytes, BW 1000000 Kbit/sec, DLY 10 usec,
     reliability 255/255, txload 3/255, rxload 2/255
  Full-duplex, 1000Mb/s, media type is RJ45
  Input queue: 0/75/0/0 (size/max/drops/flushes); Total output drops: 0
  5 minute input rate 8420000 bits/sec, 1290 packets/sec
  5 minute output rate 11240000 bits/sec, 1640 packets/sec
     4829104 packets input, 3918204112 bytes, 0 no buffer
     0 runts, 0 giants, 0 throttles
     0 input errors, 0 CRC, 0 frame, 0 overrun, 0 ignored
     5190422 packets output, 4812098412 bytes, 0 underruns
     0 output errors, 0 collisions, 0 interface resets`
      },
      options: [
        { key: "A", text: "GigabitEthernet0/0 is healthy at Layer 1 and Layer 2 (up/up, 255/255 reliability, zero errors/drops/collisions) — troubleshoot Layer 3+ (routing, NAT, DNS, or ACLs)." },
        { key: "B", text: "The Ethernet cable must be replaced immediately due to CRC errors." },
        { key: "C", text: "The interface is suffering from duplex incompatibility." },
        { key: "D", text: "The link is saturated at 100% outbound utilization." }
      ],
      correct: "A",
      explanation: "With up/up status, Full-duplex 1000Mb/s, 255/255 reliability, low load (3/255 & 2/255), and ZERO errors, drops, or collisions across millions of packets, Layer 1/2 on Gi0/0 is completely healthy — focus troubleshooting on Layer 3+ (routing table, NAT, ACLs, DNS, or firewall)."
    }
  ];

  // Append cleanly without duplicating IDs
  const existingIds = new Set(window.CCNA_QUESTION_POOL.map((q) => q.id));
  INTERFACE_GUI_QUESTIONS.forEach((q) => {
    if (!existingIds.has(q.id)) {
      window.CCNA_QUESTION_POOL.push(q);
      existingIds.add(q.id);
    }
  });
})();
