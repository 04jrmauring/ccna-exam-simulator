// Complete Cisco IOS / Packet Tracer Command Tree, Context-Sensitive '?' Helper,
// Tab Auto-Completion, and Unambiguous Abbreviation Expander (e.g., ex -> exit, conf t -> configure terminal,
// int g0/0 -> interface gigabitethernet 0/0, sw tr na vl 99 -> switchport trunk native vlan 99).

(function () {
  const IFACE_TYPE_SUB = {
    ethernet: { desc: "Ethernet IEEE 802.3 (e.g. 0/0, 0/1)", sub: { "<slot/port>": { desc: "Interface number (e.g. 0/0, 0/1)", cr: true } } },
    fastethernet: { desc: "FastEthernet IEEE 802.3 (e.g. 0/1, 0/2, 0/3, 0/5)", sub: { "<slot/port>": { desc: "Interface number (e.g. 0/1, 0/2, 0/5)", cr: true } } },
    gigabitethernet: { desc: "GigabitEthernet IEEE 802.3z (e.g. 0/0, 0/1, 0/0.10)", sub: { "<slot/port>": { desc: "Interface number (e.g. 0/0, 0/1, 0/0.10)", cr: true } } },
    loopback: { desc: "Loopback interface", sub: { "<0-2147483647>": { desc: "Loopback interface number (e.g. 0)", cr: true } } },
    "port-channel": { desc: "Ethernet Channel of interfaces", sub: { "<1-64>": { desc: "Port-channel interface number (e.g. 1)", cr: true } } },
    serial: { desc: "Serial WAN interface (e.g. 0/0/0, 0/1/0)", sub: { "<slot/port>": { desc: "Serial interface number (e.g. 0/0/0)", cr: true } } },
    tengigabitethernet: { desc: "TenGigabitEthernet IEEE 802.3ae (e.g. 0/1/0)", sub: { "<slot/port>": { desc: "TenGig interface number (e.g. 0/1/0)", cr: true } } },
    tunnel: { desc: "Tunnel interface (GRE/IPsec)", sub: { "<0-2147483647>": { desc: "Tunnel interface number (e.g. 0)", cr: true } } },
    vlan: { desc: "Catalyst Vlans (SVI)", sub: { "<1-4094>": { desc: "VLAN interface number (e.g. 10)", cr: true } } },
  };

  const SHOW_IFACE_SUFFIX = {
    counters: { desc: "Show interface counters", sub: { errors: { desc: "Show interface error counters", cr: true } }, cr: true },
    description: { desc: "Show interface description", cr: true },
    etherchannel: { desc: "Show interface EtherChannel information", cr: true },
    status: { desc: "Show interface line status", cr: true },
    switchport: { desc: "Show interface switchport information", cr: true },
    trunk: { desc: "Show interface trunking information", cr: true },
  };
  const SHOW_IFACE_TYPE_SUB = Object.fromEntries(
    Object.entries(IFACE_TYPE_SUB).map(([k, v]) => [
      k,
      {
        ...v,
        sub: Object.fromEntries(
          Object.entries(v.sub || {}).map(([sk, sv]) => [sk, { ...sv, sub: SHOW_IFACE_SUFFIX }])
        ),
      },
    ])
  );

  const SHOW_TREE = {
    "access-lists": { desc: "List access lists", sub: { "<acl>": { desc: "Specific ACL number or name", cr: true } }, cr: true },
    ap: { desc: "Access Point status (WLC/IOS-XE)", sub: { summary: { desc: "Summary of joined lightweight APs", cr: true } } },
    arp: { desc: "ARP table", cr: true },
    boot: { desc: "Boot and startup parameters", cr: true },
    cdp: {
      desc: "CDP information",
      sub: {
        entry: { desc: "Information for specific neighbor entry", sub: { "*": { desc: "All CDP entries", cr: true }, "<device>": { desc: "Neighbor device ID", cr: true } } },
        interface: { desc: "CDP interface status and configuration", sub: IFACE_TYPE_SUB, cr: true },
        neighbors: { desc: "CDP neighbor entries", sub: { detail: { desc: "Show detailed neighbor info", cr: true } }, cr: true },
        traffic: { desc: "CDP statistics", cr: true },
      },
      cr: true,
    },
    "class-map": { desc: "Show QoS Class Map", sub: { "<name>": { desc: "Class map name", cr: true } }, cr: true },
    clock: { desc: "Display the system clock", sub: { detail: { desc: "Display detail clock source info", cr: true } }, cr: true },
    controllers: {
      desc: "Interface controller & transceiver status",
      sub: {
        serial: { desc: "Serial controller DCE/DTE status", sub: { "<slot/port>": { desc: "Serial port (e.g. 0/0/0)", cr: true } }, cr: true },
        ethernet: { desc: "Ethernet controller statistics", cr: true },
      },
      cr: true,
    },
    crypto: {
      desc: "Encryption module status",
      sub: {
        ipsec: { desc: "IPsec status", sub: { sa: { desc: "Show IPsec Security Associations", cr: true }, "transform-set": { desc: "Show IPsec transform sets", cr: true } } },
        isakmp: { desc: "IKE/ISAKMP status", sub: { sa: { desc: "Show all current IKE SAs", cr: true }, policy: { desc: "Show IKE/ISAKMP policies", cr: true } } },
        key: { desc: "Long term key operations", sub: { mypubkey: { desc: "Show public keys", sub: { rsa: { desc: "Show RSA public keys", cr: true } } } } },
      },
    },
    dhcp: { desc: "Dynamic Host Configuration Protocol status", sub: { lease: { desc: "Show DHCP addresses leased from a server", cr: true }, server: { desc: "Show DHCP servers we know about", cr: true } } },
    dot1x: { desc: "Dot1x (IEEE 802.1X) information", sub: { all: { desc: "Show all 802.1X details", cr: true }, interface: { desc: "Show 802.1X interface status", sub: IFACE_TYPE_SUB, cr: true } }, cr: true },
    environment: { desc: "Environmental monitor statistics", cr: true },
    errdisable: { desc: "Error disable status and recovery", sub: { recovery: { desc: "Error disable recovery timer information", cr: true }, detect: { desc: "Error disable detection status", cr: true } }, cr: true },
    etherchannel: {
      desc: "EtherChannel information",
      sub: {
        detail: { desc: "Detailed EtherChannel information", cr: true },
        "load-balance": { desc: "Load-balance/frame-distribution scheme", cr: true },
        "port-channel": { desc: "Port-channel details", cr: true },
        summary: { desc: "One-line summary per channel-group", cr: true },
      },
      cr: true,
    },
    file: { desc: "Show filesystem information", sub: { systems: { desc: "List available file systems", cr: true } } },
    "flash:": { desc: "Display information about flash: file system", cr: true },
    glbp: { desc: "GLBP information", sub: { brief: { desc: "Brief GLBP status", cr: true } }, cr: true },
    history: { desc: "Display the session command history", cr: true },
    hosts: { desc: "IP domain-name, lookup style, nameservers, and host table", cr: true },
    interfaces: {
      desc: "Interface status and configuration",
      sub: {
        ...SHOW_IFACE_TYPE_SUB,
        counters: { desc: "Show interface counters", sub: { errors: { desc: "Show interface error counters", cr: true } }, cr: true },
        description: { desc: "Show interface description", cr: true },
        etherchannel: { desc: "Show interface EtherChannel information", cr: true },
        status: { desc: "Show interface line status", sub: { "err-disabled": { desc: "Show interfaces in err-disabled state", cr: true } }, cr: true },
        switchport: { desc: "Show interface switchport information", cr: true },
        trunk: { desc: "Show interface trunking information", cr: true },
      },
      cr: true,
    },
    inventory: { desc: "Show the physical inventory (chassis, modules, SFPs)", cr: true },
    ip: {
      desc: "IP information",
      sub: {
        "access-lists": { desc: "List IP access lists", sub: { "<acl>": { desc: "Specific ACL number or name", cr: true } }, cr: true },
        arp: {
          desc: "IP ARP table / inspection",
          sub: {
            inspection: {
              desc: "Dynamic ARP Inspection status",
              sub: {
                interfaces: { desc: "DAI interface trust states", cr: true },
                statistics: { desc: "DAI packet drop/forward statistics", cr: true },
                vlan: { desc: "DAI VLAN status", sub: { "<vlan-id>": { desc: "VLAN number", cr: true } }, cr: true },
              },
              cr: true,
            },
          },
          cr: true,
        },
        bgp: { desc: "BGP information", sub: { summary: { desc: "Summary of BGP neighbor status", cr: true } }, cr: true },
        cef: { desc: "Cisco Express Forwarding", cr: true },
        dhcp: {
          desc: "DHCP information",
          sub: {
            binding: { desc: "DHCP server address bindings", cr: true },
            conflict: { desc: "DHCP address conflicts", cr: true },
            pool: { desc: "DHCP pool information", cr: true },
            server: { desc: "DHCP server statistics", sub: { statistics: { desc: "Display DHCP server statistics", cr: true } }, cr: true },
            snooping: {
              desc: "DHCP snooping status",
              sub: {
                binding: { desc: "DHCP snooping bindings", cr: true },
                statistics: { desc: "DHCP snooping statistics", cr: true },
              },
              cr: true,
            },
          },
        },
        eigrp: {
          desc: "IP-EIGRP show commands",
          sub: {
            interfaces: { desc: "IP-EIGRP interfaces", cr: true },
            neighbors: { desc: "IP-EIGRP neighbors", cr: true },
            topology: { desc: "IP-EIGRP Topology Table", cr: true },
          },
        },
        "helper-address": { desc: "IP helper-address configuration", cr: true },
        http: { desc: "HTTP information", sub: { server: { desc: "HTTP server status", sub: { status: { desc: "Display HTTP server status", cr: true } }, cr: true } } },
        interface: {
          desc: "IP interface status and configuration",
          sub: {
            ...IFACE_TYPE_SUB,
            brief: { desc: "Brief summary of IP status and configuration", cr: true },
          },
          cr: true,
        },
        nat: { desc: "IP NAT information", sub: { statistics: { desc: "Translation statistics", cr: true }, translations: { desc: "Translation entries", cr: true } } },
        ospf: {
          desc: "OSPF information",
          sub: {
            "border-routers": { desc: "Border and Boundary Router Information", cr: true },
            database: { desc: "Database summary (LSDB)", cr: true },
            interface: { desc: "OSPF interface info", sub: { ...IFACE_TYPE_SUB, brief: { desc: "Brief OSPF interface summary", cr: true } }, cr: true },
            neighbor: { desc: "OSPF neighbor list", sub: { detail: { desc: "Detailed OSPF neighbor info", cr: true } }, cr: true },
            "virtual-links": { desc: "Virtual link information", cr: true },
          },
          cr: true,
        },
        protocols: { desc: "IP routing protocol process parameters", cr: true },
        route: {
          desc: "IP routing table",
          sub: {
            bgp: { desc: "BGP routes", cr: true },
            connected: { desc: "Connected routes", cr: true },
            eigrp: { desc: "EIGRP routes", cr: true },
            local: { desc: "Local /32 host routes", cr: true },
            ospf: { desc: "OSPF routes", cr: true },
            rip: { desc: "RIP routes", cr: true },
            static: { desc: "Static routes", cr: true },
            summary: { desc: "Summary of all routes", cr: true },
            "<prefix>": { desc: "Specific destination IP/network lookup", cr: true },
          },
          cr: true,
        },
        sockets: { desc: "Open IP sockets (TCP/UDP listening ports)", cr: true },
        ssh: { desc: "Information on SSH", cr: true },
        verify: { desc: "IP Source Guard verification bindings", sub: { source: { desc: "Show IP source guard bindings", cr: true } }, cr: true },
        vrf: { desc: "VPN Routing/Forwarding instance information", cr: true },
      },
    },
    ipv6: {
      desc: "IPv6 information",
      sub: {
        "access-list": { desc: "Show IPv6 access lists", cr: true },
        dhcp: { desc: "IPv6 DHCP status", sub: { binding: { desc: "DHCPv6 bindings", cr: true }, pool: { desc: "DHCPv6 pool info", cr: true } }, cr: true },
        interface: { desc: "IPv6 interface status", sub: { ...IFACE_TYPE_SUB, brief: { desc: "Brief summary of IPv6 addresses", cr: true } }, cr: true },
        neighbors: { desc: "Show IPv6 Neighbor Discovery (NDP) cache", cr: true },
        ospf: { desc: "OSPFv3 information", sub: { database: { desc: "OSPFv3 LSDB", cr: true }, interface: { desc: "OSPFv3 interfaces", cr: true }, neighbor: { desc: "OSPFv3 neighbors", cr: true } }, cr: true },
        protocols: { desc: "Show IPv6 routing protocol process parameters", cr: true },
        route: { desc: "IPv6 routing table", sub: { connected: { desc: "Connected IPv6 routes", cr: true }, local: { desc: "Local /128 routes", cr: true }, ospf: { desc: "OSPFv3 routes", cr: true }, static: { desc: "Static IPv6 routes", cr: true } }, cr: true },
      },
    },
    lacp: {
      desc: "LACP (IEEE 802.3ad) information",
      sub: {
        counters: { desc: "Traffic information", cr: true },
        internal: { desc: "Internal information", cr: true },
        neighbor: { desc: "Neighbor information", sub: { detail: { desc: "Detailed neighbor info", cr: true } }, cr: true },
        "sys-id": { desc: "LACP System ID", cr: true },
      },
    },
    line: { desc: "TTY line information", sub: { console: { desc: "Console line", cr: true }, vty: { desc: "Virtual terminal lines", cr: true } }, cr: true },
    lldp: {
      desc: "LLDP information",
      sub: {
        entry: { desc: "Information for specific LLDP neighbor entry", sub: { "*": { desc: "All LLDP entries", cr: true } } },
        interface: { desc: "LLDP interface status and configuration", sub: IFACE_TYPE_SUB, cr: true },
        neighbors: { desc: "LLDP neighbor entries", sub: { detail: { desc: "Show detailed LLDP neighbor info", cr: true } }, cr: true },
        traffic: { desc: "LLDP statistics", cr: true },
      },
      cr: true,
    },
    logging: { desc: "Show the contents of logging buffers", cr: true },
    mac: {
      desc: "MAC configuration",
      sub: {
        "address-table": {
          desc: "MAC forwarding table",
          sub: {
            count: { desc: "MAC address count", cr: true },
            dynamic: { desc: "Dynamic MAC entries", cr: true },
            interface: { desc: "MAC entries for an interface", sub: IFACE_TYPE_SUB, cr: true },
            secure: { desc: "Port-security MAC entries", cr: true },
            static: { desc: "Static MAC entries", cr: true },
            vlan: { desc: "MAC entries for a VLAN", sub: { "<1-4094>": { desc: "VLAN ID", cr: true } } },
          },
          cr: true,
        },
      },
    },
    mls: { desc: "Show Multi-Layer Switching (QoS) information", sub: { qos: { desc: "QoS information", sub: { interface: { desc: "Interface QoS stats", sub: IFACE_TYPE_SUB, cr: true }, maps: { desc: "QoS DSCP/CoS maps", cr: true } }, cr: true } } },
    monitor: { desc: "Monitoring (SPAN) different system events", sub: { session: { desc: "Show SPAN session info", sub: { all: { desc: "All SPAN sessions", cr: true }, "<1-66>": { desc: "SPAN session ID", cr: true } } } } },
    ntp: { desc: "Network time protocol", sub: { associations: { desc: "NTP associations", sub: { detail: { desc: "Detailed NTP peer info", cr: true } }, cr: true }, status: { desc: "NTP status", cr: true } } },
    pagp: {
      desc: "PAgP (Cisco EtherChannel) information",
      sub: {
        counters: { desc: "Traffic information", cr: true },
        internal: { desc: "Internal information", cr: true },
        neighbor: { desc: "Neighbor information", cr: true },
      },
    },
    "policy-map": { desc: "Show QoS Policy Map", sub: { interface: { desc: "Show service-policy statistics on interface", sub: IFACE_TYPE_SUB, cr: true }, "<name>": { desc: "Policy map name", cr: true } }, cr: true },
    "port-security": {
      desc: "Show secure port information",
      sub: {
        address: { desc: "Show secure MAC addresses", cr: true },
        interface: { desc: "Show port-security for an interface", sub: IFACE_TYPE_SUB, cr: true },
      },
      cr: true,
    },
    power: { desc: "Switch Power / PoE status", sub: { inline: { desc: "Show PoE (Power over Ethernet) status", sub: IFACE_TYPE_SUB, cr: true } } },
    privilege: { desc: "Show current privilege level", cr: true },
    processes: { desc: "Active process statistics", sub: { cpu: { desc: "Show CPU use per process", cr: true }, memory: { desc: "Show memory use per process", cr: true } }, cr: true },
    "running-config": { desc: "Current operating configuration", sub: { interface: { desc: "Show interface section of running-config", sub: IFACE_TYPE_SUB }, section: { desc: "Filter output by section", sub: { "<pattern>": { desc: "Regex/section keyword", cr: true } } } }, cr: true },
    sessions: { desc: "Information about Telnet/SSH connections", cr: true },
    snmp: { desc: "Snmp statistics", sub: { community: { desc: "SNMP community info", cr: true }, group: { desc: "SNMPv3 group info", cr: true }, host: { desc: "SNMP notification hosts", cr: true }, user: { desc: "SNMPv3 users", cr: true } }, cr: true },
    "spanning-tree": {
      desc: "Spanning tree topology",
      sub: {
        active: { desc: "Report on active interfaces only", cr: true },
        blockedports: { desc: "Show blocked ports", cr: true },
        detail: { desc: "Detailed spanning-tree statistics", cr: true },
        inconsistentports: { desc: "Show inconsistent ports", cr: true },
        interface: { desc: "Spanning tree interface status", sub: IFACE_TYPE_SUB, cr: true },
        root: { desc: "Root bridge status and information", cr: true },
        summary: { desc: "Summary of port states", cr: true },
        vlan: { desc: "VLAN Switch Spanning Tree", sub: { "<1-4094>": { desc: "VLAN ID", cr: true } }, cr: true },
      },
      cr: true,
    },
    ssh: { desc: "Status of SSH server connections", cr: true },
    standby: { desc: "HSRP information", sub: { brief: { desc: "Brief HSRP status", cr: true }, neighbors: { desc: "HSRP neighbors", cr: true } }, cr: true },
    "startup-config": { desc: "Contents of startup configuration", cr: true },
    "storm-control": { desc: "Show storm control configuration", cr: true },
    "tech-support": { desc: "Show system information for Tech-Support", cr: true },
    terminal: { desc: "Display terminal configuration parameters", cr: true },
    track: { desc: "Tracking information (HSRP/VRRP/IP SLA)", sub: { brief: { desc: "Brief tracking summary", cr: true }, "<1-1000>": { desc: "Track object ID", cr: true } }, cr: true },
    users: { desc: "Display information about terminal lines (active logins)", cr: true },
    version: { desc: "System hardware and software status", cr: true },
    vlan: { desc: "VTP VLAN status", sub: { brief: { desc: "VTP all VLAN status in brief", cr: true }, id: { desc: "VTP VLAN status by VLAN id", sub: { "<1-4094>": { desc: "VLAN ID", cr: true } } }, summary: { desc: "VLAN summary information", cr: true } }, cr: true },
    vrrp: { desc: "VRRP information", sub: { brief: { desc: "Brief VRRP status", cr: true } }, cr: true },
    vtp: { desc: "VTP information", sub: { password: { desc: "VTP password", cr: true }, status: { desc: "VTP domain status", cr: true } } },
    wireless: { desc: "Wireless LAN controller info", sub: { client: { desc: "Wireless client info", sub: { summary: { desc: "Summary of wireless clients", cr: true } } } } },
    wlan: { desc: "WLAN configuration info", sub: { all: { desc: "Show all WLANs", cr: true }, summary: { desc: "Show WLAN summary", cr: true } }, cr: true },
  };

  const ACL_PORT_VALUES = {
    "20": { desc: "FTP data (20)", cr: true },
    "21": { desc: "FTP control (21)", cr: true },
    "22": { desc: "SSH (22)", cr: true },
    "23": { desc: "Telnet (23)", cr: true },
    "25": { desc: "SMTP (25)", cr: true },
    "53": { desc: "DNS (53)", cr: true },
    "67": { desc: "DHCP Server / BOOTP (67)", cr: true },
    "68": { desc: "DHCP Client / BOOTP (68)", cr: true },
    "69": { desc: "TFTP (69)", cr: true },
    "80": { desc: "HTTP / WWW (80)", cr: true },
    "110": { desc: "POP3 (110)", cr: true },
    "123": { desc: "NTP (123)", cr: true },
    "161": { desc: "SNMP (161)", cr: true },
    "443": { desc: "HTTPS / SSL (443)", cr: true },
    domain: { desc: "Domain Name Service (53)", cr: true },
    ftp: { desc: "File Transfer Protocol (21)", cr: true },
    "ftp-data": { desc: "FTP data connections (20)", cr: true },
    pop3: { desc: "Post Office Protocol v3 (110)", cr: true },
    smtp: { desc: "Simple Mail Transport Protocol (25)", cr: true },
    snmp: { desc: "Simple Network Management Protocol (161)", cr: true },
    ssh: { desc: "Secure Shell (22)", cr: true },
    telnet: { desc: "Telnet (23)", cr: true },
    tftp: { desc: "Trivial File Transfer Protocol (69)", cr: true },
    www: { desc: "World Wide Web HTTP (80)", cr: true },
    "<port>": { desc: "Port number (0-65535)", cr: true },
  };

  const ACL_PORT_SUB = {
    echo: { desc: "ICMP Echo Request (ping)", sub: { log: { desc: "Log matches against this entry", cr: true } }, cr: true },
    "echo-reply": { desc: "ICMP Echo Reply", sub: { log: { desc: "Log matches against this entry", cr: true } }, cr: true },
    eq: { desc: "Match only packets on a given port number", sub: ACL_PORT_VALUES },
    established: { desc: "Match established TCP connections (ACK or RST set)", sub: { log: { desc: "Log matches against this entry", cr: true } }, cr: true },
    gt: { desc: "Match only packets with a greater port number", sub: ACL_PORT_VALUES },
    log: { desc: "Log matches against this entry", cr: true },
    lt: { desc: "Match only packets with a lower port number", sub: ACL_PORT_VALUES },
    neq: { desc: "Match only packets not on a given port", sub: ACL_PORT_VALUES },
    range: { desc: "Match packets in a range of ports", sub: { "<start-port>": { desc: "Starting port number", sub: { "<end-port>": { desc: "Ending port number", cr: true } } } } },
  };

  const ACL_DST_SUB = {
    any: { desc: "Any destination host", sub: ACL_PORT_SUB, cr: true },
    host: { desc: "A single destination host", sub: { "<dst-ip>": { desc: "Destination host IP address", sub: ACL_PORT_SUB, cr: true } } },
    "<dst-ip>": { desc: "Destination network address", sub: { "<dst-wildcard>": { desc: "Destination wildcard bits", sub: ACL_PORT_SUB, cr: true } } },
  };

  const ACL_SRC_SUB = {
    any: { desc: "Any source host", sub: ACL_DST_SUB },
    host: { desc: "A single source host", sub: { "<src-ip>": { desc: "Source host IP address", sub: ACL_DST_SUB } } },
    "<src-ip>": { desc: "Source network address", sub: { "<src-wildcard>": { desc: "Source wildcard bits (e.g. 0.0.0.255)", sub: ACL_DST_SUB } } },
  };

  const ACL_PROTO_SUB = {
    eigrp: { desc: "Cisco's EIGRP routing protocol", sub: ACL_SRC_SUB },
    gre: { desc: "Cisco's GRE tunneling", sub: ACL_SRC_SUB },
    icmp: { desc: "Internet Control Message Protocol", sub: ACL_SRC_SUB },
    ip: { desc: "Any Internet Protocol", sub: ACL_SRC_SUB },
    ospf: { desc: "OSPF routing protocol", sub: ACL_SRC_SUB },
    tcp: { desc: "Transmission Control Protocol", sub: ACL_SRC_SUB },
    udp: { desc: "User Datagram Protocol", sub: ACL_SRC_SUB },
  };

  const STD_ACL_ACTION_SUB = {
    any: { desc: "Any source host", sub: { log: { desc: "Log matches against this entry", cr: true } }, cr: true },
    host: { desc: "A single host address", sub: { "<ip>": { desc: "Host IP address", sub: { log: { desc: "Log matches", cr: true } }, cr: true } } },
    "<ip>": { desc: "Address to match", sub: { "<wildcard>": { desc: "Wildcard bits (e.g. 0.0.0.255)", sub: { log: { desc: "Log matches", cr: true } }, cr: true } }, cr: true },
  };

  const DO_SUB = {
    clear: { desc: "Reset functions (counters, ip ospf process, etc.)", sub: { counters: { desc: "Clear interface counters", cr: true }, ip: { desc: "Clear IP tables/processes", sub: { ospf: { desc: "Clear OSPF", sub: { process: { desc: "Reset OSPF process", cr: true } } }, nat: { desc: "Clear NAT translations", sub: { translation: { desc: "Clear translations (*)", cr: true } } } } } } },
    copy: { desc: "Copy configuration", sub: { "running-config": { desc: "Current configuration", sub: { "startup-config": { desc: "Startup configuration", cr: true } } } } },
    ping: { desc: "Send echo messages", sub: { "<ip>": { desc: "Destination IP address", cr: true } } },
    show: { desc: "Show running system information", sub: SHOW_TREE },
    traceroute: { desc: "Trace route to destination", sub: { "<ip>": { desc: "Destination IP address", cr: true } } },
    verify: { desc: "Check lab verification status", cr: true },
    write: { desc: "Save running configuration to startup-config", sub: { memory: { desc: "Write to NV memory", cr: true } }, cr: true },
  };

  const ACL_COMBINED_SUB = {
    ...ACL_PROTO_SUB,
    any: { desc: "Any source host (standard ACL)", sub: { log: { desc: "Log matches", cr: true } }, cr: true },
    host: { desc: "A single host address (standard ACL)", sub: { "<ip>": { desc: "Host IP address", sub: { log: { desc: "Log matches", cr: true } }, cr: true } } },
    "<ip>": { desc: "Source IP network address", sub: { "<wildcard>": { desc: "Wildcard bits (e.g. 0.0.0.255)", sub: { log: { desc: "Log matches", cr: true } }, cr: true } }, cr: true },
  };

  const IOS_TREES = {
    user: {
      clear: { desc: "Clear terminal screen", cr: true },
      connect: { desc: "Open a terminal connection", sub: { "<host>": { desc: "Hostname or IP address", cr: true } } },
      disable: { desc: "Turn off privileged commands", cr: true },
      disconnect: { desc: "Disconnect an existing network connection", cr: true },
      enable: { desc: "Turn on privileged commands", cr: true },
      exit: { desc: "Exit from the EXEC", cr: true },
      help: { desc: "Description of the interactive help system", cr: true },
      logout: { desc: "Exit from the EXEC", cr: true },
      ping: { desc: "Send echo messages", sub: { "<ip>": { desc: "Destination IPv4 or IPv6 address", cr: true } } },
      resume: { desc: "Resume an active network connection", cr: true },
      show: { desc: "Show running system information", sub: SHOW_TREE },
      ssh: { desc: "Open a secure shell client connection", sub: { "-l": { desc: "Log in using this user name", sub: { "<user>": { desc: "Username", sub: { "<ip>": { desc: "Target host IP", cr: true } } } } }, "<ip>": { desc: "Target host IP", cr: true } } },
      telnet: { desc: "Open a telnet connection", sub: { "<ip>": { desc: "Target host IP", cr: true } } },
      terminal: { desc: "Set terminal line parameters", sub: { length: { desc: "Set number of lines on a screen", sub: { "<0-512>": { desc: "Lines (0=no pause)", cr: true } } }, width: { desc: "Set width of the display terminal", sub: { "<0-512>": { desc: "Columns", cr: true } } } } },
      traceroute: { desc: "Trace route to destination", sub: { "<ip>": { desc: "Destination IP address", cr: true } } },
    },
    priv: {
      archive: { desc: "Manage archive files", sub: { "download-sw": { desc: "Download a new IOS image", cr: true } } },
      clear: {
        desc: "Reset functions",
        sub: {
          "arp-cache": { desc: "Clear the entire ARP cache", cr: true },
          counters: { desc: "Clear interface counters", sub: IFACE_TYPE_SUB, cr: true },
          ip: {
            desc: "IP clear commands",
            sub: {
              dhcp: { desc: "Clear DHCP server state", sub: { binding: { desc: "Clear DHCP lease bindings (*)", sub: { "*": { desc: "All bindings", cr: true }, "<ip>": { desc: "Specific IP binding", cr: true } }, cr: true }, conflict: { desc: "Clear DHCP conflicts (*)", cr: true } } },
              nat: { desc: "Clear NAT", sub: { translation: { desc: "Clear dynamic NAT translations", sub: { "*": { desc: "Delete all dynamic translations", cr: true } }, cr: true } } },
              ospf: { desc: "Clear OSPF", sub: { process: { desc: "Reset OSPF process", cr: true } } },
              route: { desc: "Delete route table entries", sub: { "*": { desc: "Clear all routes", cr: true } }, cr: true },
            },
          },
          line: { desc: "Reset a terminal line", sub: { vty: { desc: "VTY line number", sub: { "<0-15>": { desc: "Line number", cr: true } } } } },
          logging: { desc: "Clear logging buffer", cr: true },
          mac: { desc: "Clear MAC address table", sub: { "address-table": { desc: "Clear MAC table entries", sub: { dynamic: { desc: "Clear dynamic MAC entries", cr: true } }, cr: true } } },
          "port-security": { desc: "Clear port-security entries", sub: { all: { desc: "Clear all secure MACs", cr: true }, dynamic: { desc: "Clear dynamic secure MACs", cr: true }, sticky: { desc: "Clear sticky secure MACs", cr: true } } },
        },
        cr: true,
      },
      clock: { desc: "Manage the system clock", sub: { set: { desc: "Set the time and date", sub: { "<hh:mm:ss>": { desc: "Current time (24h)", sub: { "<day>": { desc: "Day of month", sub: { "<month>": { desc: "Month name", sub: { "<year>": { desc: "4-digit year", cr: true } } } } } } } } } } },
      configure: { desc: "Enter configuration mode", sub: { terminal: { desc: "Configure from the terminal", cr: true } }, cr: true },
      copy: {
        desc: "Copy from one file to another",
        sub: {
          "flash:": { desc: "Copy from flash: file system", sub: { "tftp:": { desc: "Copy to TFTP server", cr: true } } },
          "running-config": { desc: "Copy from current system configuration", sub: { "startup-config": { desc: "Copy to startup configuration", cr: true }, "tftp:": { desc: "Copy to TFTP server", cr: true } } },
          "startup-config": { desc: "Copy from startup configuration", sub: { "running-config": { desc: "Merge into running configuration", cr: true }, "tftp:": { desc: "Copy to TFTP server", cr: true } } },
          "tftp:": { desc: "Copy from TFTP server", sub: { "flash:": { desc: "Copy to flash:", cr: true }, "running-config": { desc: "Copy to running-config", cr: true } } },
        },
      },
      debug: {
        desc: "Debugging functions (see also 'undebug')",
        sub: {
          all: { desc: "Enable all debugging", cr: true },
          ip: {
            desc: "IP information debugging",
            sub: {
              dhcp: { desc: "DHCP debugging", sub: { server: { desc: "DHCP server debugging", sub: { packet: { desc: "DHCP packet decoding", cr: true } }, cr: true } } },
              icmp: { desc: "ICMP transactions", cr: true },
              nat: { desc: "NAT events", cr: true },
              ospf: { desc: "OSPF debugging", sub: { adj: { desc: "OSPF adjacency events", cr: true }, events: { desc: "OSPF events", cr: true }, hello: { desc: "OSPF hello events", cr: true }, packet: { desc: "OSPF packets", cr: true } } },
            },
          },
          "spanning-tree": { desc: "Spanning Tree debugging", sub: { events: { desc: "Spanning Tree topology events", cr: true } } },
          standby: { desc: "HSRP debugging", sub: { events: { desc: "HSRP events", cr: true } }, cr: true },
        },
      },
      delete: { desc: "Delete a file", sub: { "flash:": { desc: "Delete file from flash (e.g. vlan.dat)", cr: true }, "nvram:startup-config": { desc: "Delete startup config", cr: true } } },
      dir: { desc: "List files on a filesystem", sub: { "flash:": { desc: "List flash: files", cr: true }, "nvram:": { desc: "List nvram: files", cr: true } }, cr: true },
      disable: { desc: "Turn off privileged commands (return to User EXEC >)", cr: true },
      erase: { desc: "Erase a filesystem", sub: { "nvram:": { desc: "Erase NVRAM", cr: true }, "startup-config": { desc: "Erase contents of configuration memory", cr: true } } },
      exit: { desc: "Exit from the EXEC", cr: true },
      help: { desc: "Description of the interactive help system", cr: true },
      logout: { desc: "Exit from the EXEC", cr: true },
      more: { desc: "Display the contents of a file", sub: { "nvram:startup-config": { desc: "View startup-config", cr: true }, "system:running-config": { desc: "View running-config", cr: true } } },
      ping: { desc: "Send echo messages", sub: { ip: { desc: "IPv4 echo", sub: { "<ip>": { desc: "Target IPv4 address", cr: true } } }, ipv6: { desc: "IPv6 echo", sub: { "<ipv6>": { desc: "Target IPv6 address", cr: true } } }, "<ip>": { desc: "Target IPv4 or IPv6 address", cr: true } } },
      reload: { desc: "Halt and perform a cold restart", cr: true },
      setup: { desc: "Run the SETUP command facility", cr: true },
      show: { desc: "Show running system information", sub: SHOW_TREE },
      ssh: { desc: "Open a secure shell client connection", sub: { "-l": { desc: "Log in using this user name", sub: { "<user>": { desc: "Username", sub: { "<ip>": { desc: "Target IP", cr: true } } } } }, "-v": { desc: "Specify SSH version", sub: { "2": { desc: "SSHv2", sub: { "-l": { desc: "Username flag", sub: { "<user>": { desc: "Username", sub: { "<ip>": { desc: "Target IP", cr: true } } } } } } } } }, "<ip>": { desc: "Target host IP", cr: true } } },
      telnet: { desc: "Open a telnet connection", sub: { "<ip>": { desc: "Target IP address", cr: true } } },
      terminal: { desc: "Set terminal line parameters", sub: { length: { desc: "Set screen lines", sub: { "<0-512>": { desc: "Lines (0=no pause)", cr: true } } }, monitor: { desc: "Copy debug/syslog output to current terminal", cr: true }, no: { desc: "Negate terminal parameter", sub: { monitor: { desc: "Disable terminal monitor", cr: true } } } } },
      traceroute: { desc: "Trace route to destination", sub: { "<ip>": { desc: "Target IP address", cr: true } } },
      undebug: { desc: "Disable debugging functions (see also 'debug')", sub: { all: { desc: "Turn off all debugging", cr: true } } },
      verify: { desc: "Run Packet Tracer lab check", cr: true },
      write: { desc: "Write running configuration to memory, network, or terminal", sub: { erase: { desc: "Erase NV memory", cr: true }, memory: { desc: "Write to NV memory", cr: true }, terminal: { desc: "Write to terminal", cr: true } }, cr: true },
    },
    config: {
      aaa: {
        desc: "Authentication, Authorization and Accounting",
        sub: {
          accounting: { desc: "Accounting configurations parameters", sub: { exec: { desc: "For starting an exec (shell)", sub: { default: { desc: "Default method list", cr: true } } } } },
          authentication: { desc: "Authentication configurations parameters", sub: { login: { desc: "Set authentication lists for logins", sub: { default: { desc: "Default method list", sub: { group: { desc: "Use Server-group", sub: { radius: { desc: "RADIUS group", sub: { local: { desc: "Fallback to local DB", cr: true } }, cr: true }, "tacacs+": { desc: "TACACS+ group", sub: { local: { desc: "Fallback to local DB", cr: true } }, cr: true } } }, local: { desc: "Use local username database", cr: true } } } } } } },
          authorization: { desc: "Authorization configurations parameters", sub: { exec: { desc: "For starting an exec (shell)", sub: { default: { desc: "Default method list", sub: { group: { desc: "Use Server-group", cr: true }, local: { desc: "Use local DB", cr: true } } } } } } },
          "new-model": { desc: "Enable Access Control (AAA)", cr: true },
        },
      },
      "access-list": {
        desc: "Add an access list entry",
        sub: {
          "<1-99>": { desc: "IP standard access list", sub: { deny: { desc: "Specify packets to reject", sub: STD_ACL_ACTION_SUB }, permit: { desc: "Specify packets to forward", sub: STD_ACL_ACTION_SUB }, remark: { desc: "Access list entry comment", sub: { "<text>": { desc: "Comment", cr: true } } } } },
          "<100-199>": { desc: "IP extended access list", sub: { deny: { desc: "Specify packets to reject", sub: ACL_PROTO_SUB }, permit: { desc: "Specify packets to forward", sub: ACL_PROTO_SUB }, remark: { desc: "Access list entry comment", sub: { "<text>": { desc: "Comment", cr: true } } } } },
        },
      },
      banner: { desc: "Define a login banner", sub: { exec: { desc: "Set EXEC process creation banner", sub: { "<text>": { desc: "Delimited banner message", cr: true } } }, login: { desc: "Set login banner", sub: { "<text>": { desc: "Delimited banner message", cr: true } } }, motd: { desc: "Set Message of the Day banner", sub: { "<text>": { desc: "Delimited banner message", cr: true } } } } },
      boot: { desc: "Modify system boot parameters", sub: { system: { desc: "Set system image to boot", sub: { "flash:": { desc: "Boot from flash image", cr: true } } } } },
      cdp: { desc: "Global CDP configuration subcommands", sub: { holdtime: { desc: "Specify holdtime sent in CDP packets", sub: { "<10-255>": { desc: "Seconds (default 180)", cr: true } } }, run: { desc: "Enable CDP globally", cr: true }, timer: { desc: "Specify rate at which CDP packets are sent", sub: { "<5-254>": { desc: "Seconds (default 60)", cr: true } } } } },
      "class-map": { desc: "Configure QoS Class Map", sub: { "match-all": { desc: "Logical-AND all matching statements", sub: { "<name>": { desc: "Class map name", cr: true } } }, "match-any": { desc: "Logical-OR all matching statements", sub: { "<name>": { desc: "Class map name", cr: true } } }, "<name>": { desc: "Class map name", cr: true } } },
      clock: { desc: "Configure time-of-day clock", sub: { "summer-time": { desc: "Configure summer (daylight savings) time", cr: true }, timezone: { desc: "Configure time zone", sub: { "<zone>": { desc: "Zone name (e.g. UTC, EST)", sub: { "<offset>": { desc: "Hours offset from UTC", cr: true } }, cr: true } } } } },
      crypto: {
        desc: "Encryption module",
        sub: {
          ipsec: { desc: "Configure IPsec policy", sub: { "transform-set": { desc: "Define transform and settings", sub: { "<name>": { desc: "Transform set name", cr: true } } } } },
          isakmp: { desc: "Configure ISAKMP/IKE policy", sub: { key: { desc: "Set pre-shared key for remote peer", sub: { "<key>": { desc: "Shared secret", cr: true } } }, policy: { desc: "Set policy for an ISAKMP protection suite", sub: { "<1-10000>": { desc: "Policy priority", cr: true } } } } },
          key: {
            desc: "Long term key operations",
            sub: {
              generate: {
                desc: "Generate new keys",
                sub: {
                  rsa: {
                    desc: "Generate RSA keys",
                    sub: {
                      "general-keys": { desc: "Generate a general purpose RSA key pair", sub: { modulus: { desc: "Provide number of modulus bits", sub: { "<512-4096>": { desc: "RSA key modulus size (e.g. 2048)", cr: true } } } }, cr: true },
                      modulus: { desc: "Provide number of modulus bits", sub: { "<512-4096>": { desc: "RSA key modulus size (e.g. 1024 or 2048)", cr: true } } },
                    },
                    cr: true,
                  },
                },
              },
              zeroize: { desc: "Remove keys", sub: { rsa: { desc: "Remove RSA keys", cr: true } } },
            },
          },
          map: { desc: "Enter a crypto map", sub: { "<name>": { desc: "Crypto map tag", cr: true } } },
        },
      },
      default: { desc: "Set a command to its defaults", sub: { interface: { desc: "Reset interface to factory defaults", sub: IFACE_TYPE_SUB } } },
      do: { desc: "To run exec commands in config mode", sub: DO_SUB },
      dot1x: { desc: "IEEE 802.1X Global Configuration Commands", sub: { "system-auth-control": { desc: "Enable or Disable SysAuthControl (802.1X globally)", cr: true } } },
      enable: {
        desc: "Modify enable password parameters",
        sub: {
          "algorithm-type": { desc: "Select hashing algorithm for secret", sub: { scrypt: { desc: "Use scrypt (Type 9)", sub: { secret: { desc: "Secret password", sub: { "<password>": { desc: "Password", cr: true } } } } } } },
          password: { desc: "Assign the privileged level password", sub: { "<password>": { desc: "Cleartext password", cr: true } } },
          secret: { desc: "Assign the secret password (hashed)", sub: { "<password>": { desc: "Cleartext secret", cr: true } } },
        },
      },
      end: { desc: "Exit from configure mode to Privileged EXEC", cr: true },
      errdisable: { desc: "Error disable", sub: { recovery: { desc: "Error disable recovery", sub: { cause: { desc: "Enable recovery for specific cause", sub: { all: { desc: "Enable recovery for all causes", cr: true }, bpduguard: { desc: "BPDU Guard violation", cr: true }, "gbic-invalid": { desc: "Invalid SFP/GBIC transceiver", cr: true }, "psecure-violation": { desc: "Port security violation", cr: true } } }, interval: { desc: "Recovery timer interval (sec)", sub: { "<30-86400>": { desc: "Seconds (default 300)", cr: true } } } } } } },
      exit: { desc: "Exit from configure mode", cr: true },
      hostname: { desc: "Set system's network name", sub: { "<name>": { desc: "System host name", cr: true } } },
      interface: {
        desc: "Select an interface to configure",
        sub: {
          ...IFACE_TYPE_SUB,
          range: {
            desc: "Interface range command",
            sub: {
              ethernet: { desc: "Ethernet range", sub: { "<range>": { desc: "Port range", sub: { "-": { desc: "End of range", sub: { "<end-port>": { desc: "Ending port number", cr: true } } } }, cr: true } } },
              fastethernet: { desc: "FastEthernet range (e.g. 0/1 - 4 or 0/1-4)", sub: { "<range>": { desc: "Port range", sub: { "-": { desc: "End of range", sub: { "<end-port>": { desc: "Ending port number", cr: true } } } }, cr: true } } },
              gigabitethernet: { desc: "GigabitEthernet range (e.g. 0/1 - 2 or 0/1-2)", sub: { "<range>": { desc: "Port range", sub: { "-": { desc: "End of range", sub: { "<end-port>": { desc: "Ending port number", cr: true } } } }, cr: true } } },
              loopback: { desc: "Loopback interface range", sub: { "<range>": { desc: "Loopback range", sub: { "-": { desc: "End of range", sub: { "<end-port>": { desc: "Ending loopback number", cr: true } } } }, cr: true } } },
              "port-channel": { desc: "Port-channel range", sub: { "<range>": { desc: "Port-channel range", sub: { "-": { desc: "End of range", sub: { "<end-port>": { desc: "Ending port-channel number", cr: true } } } }, cr: true } } },
              serial: { desc: "Serial interface range", sub: { "<range>": { desc: "Serial port range", sub: { "-": { desc: "End of range", sub: { "<end-port>": { desc: "Ending port number", cr: true } } } }, cr: true } } },
              tengigabitethernet: { desc: "TenGigabitEthernet range", sub: { "<range>": { desc: "Port range", sub: { "-": { desc: "End of range", sub: { "<end-port>": { desc: "Ending port number", cr: true } } } }, cr: true } } },
              tunnel: { desc: "Tunnel interface range", sub: { "<range>": { desc: "Tunnel range", sub: { "-": { desc: "End of range", sub: { "<end-port>": { desc: "Ending tunnel number", cr: true } } } }, cr: true } } },
              vlan: { desc: "VLAN SVI range", sub: { "<range>": { desc: "VLAN range", sub: { "-": { desc: "End of range", sub: { "<end-port>": { desc: "Ending VLAN number", cr: true } } } }, cr: true } } },
            },
          },
        },
      },
      ip: {
        desc: "Global IP configuration subcommands",
        sub: {
          "access-list": {
            desc: "Named access-list",
            sub: {
              extended: { desc: "Extended Access List", sub: { "<name>": { desc: "Access-list name", cr: true } } },
              resequence: { desc: "Resequence Access List", sub: { "<acl>": { desc: "ACL name or number", cr: true } } },
              standard: { desc: "Standard Access List", sub: { "<name>": { desc: "Access-list name", cr: true } } },
            },
          },
          arp: {
            desc: "Global ARP configuration",
            sub: {
              inspection: {
                desc: "Dynamic ARP Inspection (DAI)",
                sub: {
                  validate: {
                    desc: "Validate addresses in ARP packets",
                    sub: {
                      "dst-mac": { desc: "Validate destination MAC address", sub: { "src-mac": { desc: "Validate source MAC", cr: true } }, cr: true },
                      ip: { desc: "Validate IP addresses", cr: true },
                      "src-mac": { desc: "Validate source MAC address", sub: { "dst-mac": { desc: "Validate destination MAC address", sub: { ip: { desc: "Validate IP addresses", cr: true } }, cr: true } }, cr: true },
                    },
                  },
                  vlan: { desc: "Enable/Disable ARP Inspection on VLANs", sub: { "<vlan-list>": { desc: "VLAN ID or range (e.g. 10)", cr: true } } },
                },
              },
            },
          },
          cef: { desc: "Cisco Express Forwarding", cr: true },
          "default-gateway": { desc: "Specify default gateway (L2 switch)", sub: { "<ip>": { desc: "Gateway IP address", cr: true } } },
          dhcp: {
            desc: "Configure DHCP server, relay, and snooping",
            sub: {
              "excluded-address": { desc: "Prevent DHCP from assigning certain addresses", sub: { "<low-ip>": { desc: "Low IP address", sub: { "<high-ip>": { desc: "High IP address (optional)", cr: true } }, cr: true } } },
              pool: { desc: "Configure DHCP address pool", sub: { "<name>": { desc: "Pool name", cr: true } } },
              relay: { desc: "DHCP relay agent parameters", sub: { information: { desc: "Option 82 relay info", cr: true } } },
              snooping: {
                desc: "DHCP Snooping",
                sub: {
                  information: { desc: "DHCP Snooping information option", sub: { option: { desc: "Option 82 insertion", cr: true } } },
                  vlan: { desc: "DHCP Snooping VLAN", sub: { "<vlan-list>": { desc: "VLAN ID (e.g. 10)", cr: true } } },
                },
                cr: true,
              },
            },
          },
          "domain-lookup": { desc: "Enable IP DNS hostname translation", cr: true },
          "domain-name": { desc: "Define the default domain name", sub: { "<domain>": { desc: "Domain name (e.g. corp.local)", cr: true } } },
          host: { desc: "Add an entry to the ip hostname table", sub: { "<name>": { desc: "Hostname", sub: { "<ip>": { desc: "IP address", cr: true } } } } },
          http: { desc: "HTTP server configuration", sub: { "secure-server": { desc: "Enable HTTP secure server (HTTPS/RESTCONF)", cr: true }, server: { desc: "Enable HTTP server", cr: true } } },
          "name-server": { desc: "Specify address of name server to use", sub: { "<ip>": { desc: "DNS server IP address", cr: true } } },
          nat: {
            desc: "NAT configuration commands",
            sub: {
              inside: {
                desc: "Inside address translation",
                sub: {
                  source: {
                    desc: "Source address translation",
                    sub: {
                      list: {
                        desc: "Specify access list describing local addresses",
                        sub: {
                          "<acl>": {
                            desc: "Access list number or name",
                            sub: {
                              interface: {
                                desc: "Specify interface for global address",
                                sub: {
                                  fastethernet: { desc: "FastEthernet interface", sub: { "<slot/port>": { desc: "Port number", sub: { overload: { desc: "Overload (PAT)", cr: true } }, cr: true } } },
                                  gigabitethernet: { desc: "GigabitEthernet interface", sub: { "<slot/port>": { desc: "Port number (e.g. 0/1)", sub: { overload: { desc: "Overload an address translation (PAT)", cr: true } }, cr: true } } },
                                  serial: { desc: "Serial interface", sub: { "<slot/port>": { desc: "Port number", sub: { overload: { desc: "Overload (PAT)", cr: true } }, cr: true } } },
                                },
                              },
                              pool: { desc: "Name pool of global addresses", sub: { "<pool-name>": { desc: "Pool name", sub: { overload: { desc: "Overload (PAT)", cr: true } }, cr: true } } },
                            },
                          },
                        },
                      },
                      static: {
                        desc: "Specify static local->global mapping",
                        sub: {
                          tcp: { desc: "Static TCP port forwarding", sub: { "<local-ip>": { desc: "Inside local IP", sub: { "<local-port>": { desc: "Local port", sub: { "<global-ip>": { desc: "Inside global IP", sub: { "<global-port>": { desc: "Global port", cr: true } } } } } } } } },
                          udp: { desc: "Static UDP port forwarding", sub: { "<local-ip>": { desc: "Inside local IP", sub: { "<local-port>": { desc: "Local port", sub: { "<global-ip>": { desc: "Inside global IP", sub: { "<global-port>": { desc: "Global port", cr: true } } } } } } } } },
                          "<local-ip>": { desc: "Inside local IP address", sub: { "<global-ip>": { desc: "Inside global IP address", cr: true } } },
                        },
                      },
                    },
                  },
                },
              },
              pool: { desc: "Define pool of addresses", sub: { "<name>": { desc: "Pool name", sub: { "<start-ip>": { desc: "Start IP", sub: { "<end-ip>": { desc: "End IP", sub: { netmask: { desc: "Specify network mask", sub: { "<mask>": { desc: "Subnet mask", cr: true } } }, "prefix-length": { desc: "Specify prefix length", sub: { "<1-32>": { desc: "Prefix length", cr: true } } } } } } } } } } },
            },
          },
          route: {
            desc: "Establish static routes",
            sub: {
              "<prefix>": {
                desc: "Destination prefix (e.g. 0.0.0.0 or 192.168.10.0)",
                sub: {
                  "<mask>": {
                    desc: "Destination subnet mask (e.g. 0.0.0.0 or 255.255.255.0)",
                    sub: {
                      ...IFACE_TYPE_SUB,
                      "<next-hop>": { desc: "Forwarding router's IP address", sub: { "<1-255>": { desc: "Administrative Distance (e.g. 5 for floating static)", cr: true }, name: { desc: "Specify name of the next hop", sub: { "<name>": { desc: "Route description", cr: true } } } }, cr: true },
                    },
                  },
                },
              },
            },
          },
          routing: { desc: "Enable IP routing (Layer 3 switch)", cr: true },
          sla: { desc: "IP Service Level Agreements", sub: { "<1-2147483647>": { desc: "Entry number", cr: true }, schedule: { desc: "Schedule IP SLA probe", cr: true } } },
          ssh: {
            desc: "Configure SSH options",
            sub: {
              "authentication-retries": { desc: "Specify number of authentication retries", sub: { "<0-5>": { desc: "Retry count", cr: true } } },
              "source-interface": { desc: "Specify interface for source address in SSH connections", sub: IFACE_TYPE_SUB },
              "time-out": { desc: "Specify SSH time-out interval", sub: { "<1-120>": { desc: "Seconds", cr: true } } },
              version: { desc: "Specify protocol version", sub: { "1": { desc: "SSH version 1", cr: true }, "2": { desc: "SSH version 2", cr: true } } },
            },
          },
          vrf: { desc: "Configure an IP VPN Routing/Forwarding instance", sub: { "<name>": { desc: "VRF name", cr: true } } },
        },
      },
      ipv6: {
        desc: "Global IPv6 configuration commands",
        sub: {
          "access-list": { desc: "Configure IPv6 access-list", sub: { "<name>": { desc: "ACL name", cr: true } } },
          dhcp: { desc: "Configure IPv6 DHCP", sub: { pool: { desc: "Configure DHCPv6 pool", sub: { "<name>": { desc: "Pool name", cr: true } } } } },
          host: { desc: "Configure static IPv6 hostnames", sub: { "<name>": { desc: "Hostname", sub: { "<ipv6>": { desc: "IPv6 address", cr: true } } } } },
          route: { desc: "Configure static IPv6 route", sub: { "<prefix/len>": { desc: "IPv6 prefix (e.g. ::/0)", sub: { ...IFACE_TYPE_SUB, "<ipv6-next-hop>": { desc: "Next-hop IPv6 address", sub: { "<1-255>": { desc: "Administrative Distance", cr: true } }, cr: true } } } } },
          router: { desc: "Configure IPv6 routing protocol", sub: { ospf: { desc: "OSPFv3", sub: { "<1-65535>": { desc: "Process ID", cr: true } } } } },
          "unicast-routing": { desc: "Enable unicast IPv6 routing", cr: true },
        },
      },
      line: {
        desc: "Configure a terminal line",
        sub: {
          aux: { desc: "Auxiliary line", sub: { "0": { desc: "Aux line 0", cr: true } } },
          console: { desc: "Primary terminal line", sub: { "0": { desc: "Console line 0", cr: true } } },
          vty: { desc: "Virtual terminal", sub: { "<first>": { desc: "First line number (e.g. 0)", sub: { "<last>": { desc: "Last line number (e.g. 15 or 4)", cr: true } }, cr: true } } },
        },
      },
      lldp: { desc: "Global LLDP configuration subcommands", sub: { holdtime: { desc: "Specify LLDP holdtime", sub: { "<0-65535>": { desc: "Seconds", cr: true } } }, reinit: { desc: "Delay before LLDP re-initialization", sub: { "<2-5>": { desc: "Seconds", cr: true } } }, run: { desc: "Enable LLDP globally", cr: true }, timer: { desc: "Specify LLDP transmit timer", sub: { "<5-65534>": { desc: "Seconds", cr: true } } } } },
      logging: {
        desc: "Modify message logging facilities",
        sub: {
          buffered: { desc: "Set buffered logging parameters", sub: { "<size|level>": { desc: "Buffer size or severity level", cr: true } }, cr: true },
          console: { desc: "Set console logging level", sub: { "<level>": { desc: "Severity 0-7 or keyword", cr: true } }, cr: true },
          facility: { desc: "Facility parameter for syslog messages", sub: { local7: { desc: "Local use 7 (default)", cr: true }, "<facility>": { desc: "Syslog facility", cr: true } } },
          host: { desc: "Set syslog server IP address", sub: { "<ip>": { desc: "Syslog server IP", cr: true } } },
          monitor: { desc: "Set terminal line (monitor) logging level", sub: { "<level>": { desc: "Severity 0-7 or keyword", cr: true } }, cr: true },
          on: { desc: "Enable logging to all enabled destinations", cr: true },
          "source-interface": { desc: "Specify interface for source address in logging transactions", sub: IFACE_TYPE_SUB },
          trap: { desc: "Set syslog server logging level", sub: { alerts: { desc: "Severity 1", cr: true }, critical: { desc: "Severity 2", cr: true }, debugging: { desc: "Severity 7", cr: true }, emergencies: { desc: "Severity 0", cr: true }, errors: { desc: "Severity 3", cr: true }, informational: { desc: "Severity 6", cr: true }, notifications: { desc: "Severity 5", cr: true }, warnings: { desc: "Severity 4", cr: true }, "<0-7>": { desc: "Numeric severity level", cr: true } } },
        },
      },
      login: { desc: "Enable secure login checking", sub: { "block-for": { desc: "Set quiet-mode time period", sub: { "<sec>": { desc: "Seconds", cr: true } } }, delay: { desc: "Set delay between successive login failures", sub: { "<1-10>": { desc: "Seconds", cr: true } } }, "on-failure": { desc: "Generate syslogs on login failure", sub: { log: { desc: "Log failed logins", cr: true } } }, "on-success": { desc: "Generate syslogs on login success", sub: { log: { desc: "Log successful logins", cr: true } } } } },
      mac: { desc: "Global MAC configuration subcommands", sub: { "address-table": { desc: "Configure the MAC address table", sub: { "aging-time": { desc: "Set MAC aging time", sub: { "<0-1000000>": { desc: "Seconds (default 300)", cr: true } } }, static: { desc: "Add static MAC entry", sub: { "<H.H.H>": { desc: "48-bit MAC address", sub: { vlan: { desc: "VLAN ID", sub: { "<1-4094>": { desc: "VLAN number", sub: { interface: { desc: "Target interface", sub: IFACE_TYPE_SUB } } } } } } } } } } } } },
      mls: { desc: "Multi-Layer Switching (QoS)", sub: { qos: { desc: "Enable QoS globally on Catalyst switch", cr: true } } },
      monitor: { desc: "SPAN / RSPAN port mirroring", sub: { session: { desc: "Configure a SPAN session", sub: { "<1-66>": { desc: "SPAN session number", sub: { destination: { desc: "SPAN destination interface", sub: { interface: { desc: "Destination port", sub: IFACE_TYPE_SUB } } }, source: { desc: "SPAN source interface or VLAN", sub: { interface: { desc: "Source port", sub: IFACE_TYPE_SUB }, vlan: { desc: "Source VLAN", sub: { "<1-4094>": { desc: "VLAN ID", cr: true } } } } } } } } } } },
      "netconf-yang": { desc: "Enable NETCONF YANG server over SSH port 830", cr: true },
      no: {
        desc: "Negate a command or set its defaults",
        sub: {
          aaa: { desc: "Disable AAA", sub: { "new-model": { desc: "Disable AAA new-model", cr: true } } },
          "access-list": { desc: "Remove an access list", sub: { "<1-199>": { desc: "ACL number", cr: true } } },
          banner: { desc: "Remove login banner", sub: { motd: { desc: "Remove MOTD banner", cr: true } } },
          cdp: { desc: "Disable CDP", sub: { run: { desc: "Disable CDP globally", cr: true } } },
          enable: { desc: "Remove enable password/secret", sub: { password: { desc: "Remove enable password", cr: true }, secret: { desc: "Remove enable secret", cr: true } } },
          hostname: { desc: "Reset hostname to default", cr: true },
          interface: { desc: "Remove a logical interface (SVI, Loopback, Tunnel, Port-channel)", sub: IFACE_TYPE_SUB },
          ip: {
            desc: "Negate global IP settings",
            sub: {
              "access-list": { desc: "Remove named ACL", sub: { extended: { desc: "Extended ACL", sub: { "<name>": { desc: "ACL name", cr: true } } }, standard: { desc: "Standard ACL", sub: { "<name>": { desc: "ACL name", cr: true } } } } },
              arp: { desc: "Negate ARP inspection", sub: { inspection: { desc: "Disable DAI", sub: { vlan: { desc: "VLAN list", sub: { "<vlan>": { desc: "VLAN ID", cr: true } } } } } } },
              "default-gateway": { desc: "Remove L2 switch default gateway", cr: true },
              dhcp: { desc: "Negate DHCP", sub: { "excluded-address": { desc: "Remove excluded range", cr: true }, pool: { desc: "Delete DHCP pool", sub: { "<name>": { desc: "Pool name", cr: true } } }, snooping: { desc: "Disable DHCP snooping", sub: { information: { desc: "Disable Option 82", sub: { option: { desc: "Disable Option 82 insertion", cr: true } } }, vlan: { desc: "Disable snooping on VLAN", sub: { "<vlan>": { desc: "VLAN ID", cr: true } } } }, cr: true } } },
              "domain-lookup": { desc: "Disable DNS lookup on typos", cr: true },
              "domain-name": { desc: "Remove default domain name", cr: true },
              http: { desc: "Disable HTTP/HTTPS server", sub: { "secure-server": { desc: "Disable HTTPS server", cr: true }, server: { desc: "Disable HTTP server", cr: true } } },
              nat: { desc: "Remove NAT rule", sub: { inside: { desc: "Remove inside NAT rule", cr: true } }, cr: true },
              route: { desc: "Remove static route", sub: { "<dest>": { desc: "Destination network", sub: { "<mask>": { desc: "Subnet mask", sub: { "<next-hop>": { desc: "Next-hop IP or exit interface", sub: { "<1-255>": { desc: "Administrative distance", cr: true } }, cr: true }, ...IFACE_TYPE_SUB }, cr: true } } } } },
              routing: { desc: "Disable IP routing", cr: true },
            },
          },
          ipv6: { desc: "Negate global IPv6 settings", sub: { route: { desc: "Remove static IPv6 route", cr: true }, "unicast-routing": { desc: "Disable IPv6 unicast routing", cr: true } } },
          lldp: { desc: "Disable LLDP", sub: { run: { desc: "Disable LLDP globally", cr: true } } },
          logging: { desc: "Disable logging option", sub: { console: { desc: "Disable console logging", cr: true }, host: { desc: "Remove syslog server", sub: { "<ip>": { desc: "IP", cr: true } } } } },
          ntp: { desc: "Negate NTP configuration", sub: { authenticate: { desc: "Disable NTP auth", cr: true }, master: { desc: "Disable NTP master", cr: true }, server: { desc: "Remove NTP server", sub: { "<ip>": { desc: "IP", cr: true } } } } },
          router: { desc: "Remove routing process", sub: { bgp: { desc: "BGP AS", sub: { "<as>": { desc: "AS number", cr: true } } }, eigrp: { desc: "EIGRP AS", sub: { "<as>": { desc: "AS number", cr: true } } }, ospf: { desc: "OSPF process", sub: { "<1-65535>": { desc: "Process ID", cr: true } } }, rip: { desc: "RIP process", cr: true } } },
          service: { desc: "Disable service option", sub: { "password-encryption": { desc: "Disable password encryption", cr: true } } },
          "snmp-server": { desc: "Remove SNMP configuration", sub: { community: { desc: "Remove community", sub: { "<string>": { desc: "Community string", cr: true } } } }, cr: true },
          "spanning-tree": { desc: "Negate spanning-tree setting", sub: { vlan: { desc: "VLAN ID", sub: { "<1-4094>": { desc: "VLAN", cr: true } } } } },
          username: { desc: "Remove local user", sub: { "<name>": { desc: "Username", cr: true } } },
          vlan: { desc: "Delete a VLAN", sub: { "<1-4094>": { desc: "VLAN ID", cr: true } } },
        },
      },
      ntp: {
        desc: "Configure Network Time Protocol (NTP)",
        sub: {
          "access-group": { desc: "Control NTP access", cr: true },
          authenticate: { desc: "Authenticate time sources", cr: true },
          "authentication-key": { desc: "Authentication key for trusted time sources", sub: { "<1-65535>": { desc: "Key number", sub: { md5: { desc: "MD5 authentication", sub: { "<secret>": { desc: "Authentication key string", cr: true } } } } } } },
          master: { desc: "Act as NTP master clock", sub: { "<1-15>": { desc: "Stratum number (e.g. 2)", cr: true } }, cr: true },
          server: { desc: "Configure NTP server", sub: { "<ip>": { desc: "NTP server IP address", sub: { key: { desc: "Configure peer authentication key", sub: { "<1-65535>": { desc: "Key number", cr: true } } }, prefer: { desc: "Prefer this peer when possible", cr: true } }, cr: true } } },
          source: { desc: "Configure interface for source address", sub: IFACE_TYPE_SUB },
          "trusted-key": { desc: "Key numbers for trusted time sources", sub: { "<1-65535>": { desc: "Key number", cr: true } } },
          "update-calendar": { desc: "Periodically update hardware calendar with NTP time", cr: true },
        },
      },
      "policy-map": { desc: "Configure QoS Policy Map", sub: { "<name>": { desc: "Policy map name", cr: true } } },
      "port-channel": {
        desc: "EtherChannel global configuration",
        sub: {
          "load-balance": {
            desc: "Load Balancing method",
            sub: {
              "dst-ip": { desc: "Destination IP address", cr: true },
              "dst-mac": { desc: "Destination MAC address", cr: true },
              "src-dst-ip": { desc: "Source and destination IP", cr: true },
              "src-dst-mac": { desc: "Source and destination MAC", cr: true },
              "src-dst-port": { desc: "Source and destination TCP/UDP port", cr: true },
              "src-ip": { desc: "Source IP address", cr: true },
              "src-mac": { desc: "Source MAC address", cr: true },
            },
          },
        },
      },
      radius: { desc: "Configure RADIUS server", sub: { server: { desc: "Define a RADIUS server", sub: { "<name>": { desc: "Server name", cr: true } } } } },
      restconf: { desc: "Enable RESTCONF HTTPS API server", cr: true },
      router: {
        desc: "Enable a routing process",
        sub: {
          bgp: { desc: "Border Gateway Protocol (BGP)", sub: { "<1-65535>": { desc: "Autonomous System number", cr: true } } },
          eigrp: { desc: "Enhanced Interior Gateway Routing Protocol (EIGRP)", sub: { "<1-65535>": { desc: "Autonomous System number", cr: true } } },
          ospf: { desc: "Open Shortest Path First (OSPF)", sub: { "<1-65535>": { desc: "Process ID (e.g. 1)", cr: true } } },
          rip: { desc: "Routing Information Protocol (RIP)", cr: true },
        },
      },
      sdm: { desc: "Switch Database Management", sub: { prefer: { desc: "Select SDM template (lanbase-routing, dual-ipv4-and-ipv6)", cr: true } } },
      security: { desc: "Infra Security CLIs", sub: { passwords: { desc: "Password hardening", sub: { "min-length": { desc: "Minimum password length", sub: { "<0-16>": { desc: "Minimum characters", cr: true } } } } } } },
      service: { desc: "Modify use of network based services", sub: { dhcp: { desc: "Enable Cisco IOS DHCP server and relay agent", cr: true }, "password-encryption": { desc: "Encrypt system passwords", cr: true }, timestamps: { desc: "Timestamp debug/log messages", sub: { debug: { desc: "Timestamp debug messages", sub: { datetime: { desc: "Timestamp with date and time", cr: true } } }, log: { desc: "Timestamp log messages", sub: { datetime: { desc: "Timestamp with date and time", sub: { msec: { desc: "Include milliseconds", cr: true } }, cr: true } } } } } } },
      "snmp-server": {
        desc: "Modify SNMP engine parameters",
        sub: {
          community: { desc: "Enable SNMPv1/v2c community string", sub: { "<string>": { desc: "Community string", sub: { ro: { desc: "Read-only", cr: true }, rw: { desc: "Read-write", cr: true } }, cr: true } } },
          contact: { desc: "Text for mib object sysContact", sub: { "<text>": { desc: "Contact info", cr: true } } },
          enable: { desc: "Enable SNMP Traps or Informs", sub: { traps: { desc: "Enable SNMP Traps", cr: true } } },
          group: { desc: "Define a User Security Model group", sub: { "<group>": { desc: "Group name", sub: { v3: { desc: "SNMPv3", sub: { auth: { desc: "Authentication only (authNoPriv)", cr: true }, noauth: { desc: "No auth/priv", cr: true }, priv: { desc: "Authentication and encryption (authPriv)", cr: true } } } } } } },
          host: { desc: "Specify hosts to receive SNMP notifications", sub: { "<ip>": { desc: "NMS IP address", cr: true } } },
          location: { desc: "Text for mib object sysLocation", sub: { "<text>": { desc: "Location text", cr: true } } },
          user: {
            desc: "Define a user who can access the SNMP engine",
            sub: {
              "<user>": {
                desc: "Username",
                sub: {
                  "<group>": {
                    desc: "Group name",
                    sub: {
                      v3: {
                        desc: "SNMPv3",
                        sub: {
                          auth: {
                            desc: "Authentication parameters",
                            sub: {
                              md5: { desc: "HMAC-MD5", sub: { "<auth-pass>": { desc: "Auth password", cr: true } } },
                              sha: {
                                desc: "HMAC-SHA",
                                sub: {
                                  "<auth-pass>": {
                                    desc: "Auth password",
                                    sub: {
                                      priv: {
                                        desc: "Encryption parameters",
                                        sub: {
                                          aes: { desc: "AES encryption", sub: { "128": { desc: "128-bit AES", sub: { "<priv-pass>": { desc: "Privacy key", cr: true } } } } },
                                        },
                                      },
                                    },
                                    cr: true,
                                  },
                                },
                              },
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
      "spanning-tree": {
        desc: "Spanning Tree Subsystem",
        sub: {
          "extend": { desc: "Spanning Tree 802.1t extensions", sub: { "system-id": { desc: "Extend system-id into priority field", cr: true } } },
          loopguard: { desc: "Spanning tree loopguard options", sub: { default: { desc: "Enable loopguard by default on all ports", cr: true } } },
          mode: { desc: "Spanning tree operating mode", sub: { mst: { desc: "Multiple spanning tree mode (802.1s)", cr: true }, pvst: { desc: "Per-Vlan spanning tree mode", cr: true }, "rapid-pvst": { desc: "Per-Vlan rapid spanning tree mode (802.1w)", cr: true } } },
          "pathcost": { desc: "Spanning tree pathcost options", sub: { method: { desc: "Method to calculate default port path cost", sub: { long: { desc: "32-bit path costs", cr: true }, short: { desc: "16-bit path costs", cr: true } } } } },
          portfast: { desc: "Spanning tree portfast options", sub: { bpdufilter: { desc: "BPDU filter default", sub: { default: { desc: "Enable bpdufilter by default", cr: true } } }, bpduguard: { desc: "BPDU guard", sub: { default: { desc: "Enable bpduguard by default on all portfast ports", cr: true } } }, default: { desc: "Enable portfast by default on all access ports", cr: true } } },
          vlan: {
            desc: "VLAN Switch Spanning Tree",
            sub: {
              "<1-4094>": {
                desc: "VLAN ID (e.g. 10)",
                sub: {
                  "forward-time": { desc: "Set forward delay timer", sub: { "<4-30>": { desc: "Seconds", cr: true } } },
                  "hello-time": { desc: "Set hello interval", sub: { "<1-10>": { desc: "Seconds", cr: true } } },
                  "max-age": { desc: "Set max-age interval", sub: { "<6-40>": { desc: "Seconds", cr: true } } },
                  priority: { desc: "Set the bridge priority", sub: { "<0-61440>": { desc: "Priority in increments of 4096", cr: true } } },
                  root: { desc: "Configure switch as root", sub: { primary: { desc: "Configure this switch as primary root", cr: true }, secondary: { desc: "Configure switch as secondary root", cr: true } } },
                },
              },
            },
          },
        },
      },
      tacacs: { desc: "Configure TACACS+ server", sub: { server: { desc: "Define a TACACS+ server", sub: { "<name>": { desc: "Server name", cr: true } } } } },
      track: {
        desc: "Object tracking configuration (for HSRP/VRRP/static routes)",
        sub: {
          "<1-1000>": {
            desc: "Tracked object number (e.g. 1)",
            sub: {
              interface: { desc: "Select an interface to track", sub: { ...IFACE_TYPE_SUB } },
              ip: { desc: "Track IP route or SLA", sub: { route: { desc: "Track IP route reachability", cr: true }, sla: { desc: "Track IP SLA probe", cr: true } } },
            },
          },
        },
      },
      username: {
        desc: "Establish User Name Authentication",
        sub: {
          "<name>": {
            desc: "Username",
            sub: {
              password: { desc: "Specify the password for the user", sub: { "<password>": { desc: "Password", cr: true } } },
              privilege: { desc: "Set user privilege level", sub: { "<0-15>": { desc: "Privilege level", sub: { password: { desc: "Specify password", sub: { "<password>": { desc: "Password", cr: true } } }, secret: { desc: "Specify the secret password", sub: { "<password>": { desc: "Password", cr: true } } } }, cr: true } } },
              secret: { desc: "Specify the secret password", sub: { "<password>": { desc: "Password", cr: true } } },
            },
          },
        },
      },
      vlan: { desc: "Vlan commands", sub: { dot1q: { desc: "dot1q parameters", sub: { tag: { desc: "Tag native VLAN", sub: { native: { desc: "Tag native VLAN frames", cr: true } } } } }, "<1-4094>": { desc: "ISL/802.1Q VLAN ID (e.g. 10)", cr: true } } },
      vtp: {
        desc: "Configure global VTP state",
        sub: {
          domain: { desc: "Set the name of the VTP administrative domain", sub: { "<name>": { desc: "VTP domain name", cr: true } } },
          mode: { desc: "Configure VTP device mode", sub: { client: { desc: "Set the device to client mode", cr: true }, off: { desc: "Set the device to off mode", cr: true }, server: { desc: "Set the device to server mode", cr: true }, transparent: { desc: "Set the device to transparent mode", cr: true } } },
          password: { desc: "Set the password for the VTP administrative domain", sub: { "<pass>": { desc: "VTP password", cr: true } } },
          pruning: { desc: "Set the administrative domain to permit pruning", cr: true },
          version: { desc: "Set the administrative domain to VTP version", sub: { "1": { desc: "VTPv1", cr: true }, "2": { desc: "VTPv2", cr: true }, "3": { desc: "VTPv3", cr: true } } },
        },
      },
      wlan: {
        desc: "Configure Wireless LAN (WLC/IOS-XE)",
        sub: {
          "<ssid>": {
            desc: "WLAN profile name",
            sub: {
              security: { desc: "WLAN security policy", sub: { "wpa2-enterprise": { desc: "WPA2-Enterprise (802.1X RADIUS)", cr: true }, "wpa2-psk": { desc: "WPA2-Personal PSK", sub: { "<passphrase>": { desc: "Pre-shared key", cr: true } }, cr: true } } },
              vlan: { desc: "Map WLAN to wired VLAN", sub: { "<1-4094>": { desc: "VLAN ID", cr: true } } },
              "<id>": { desc: "WLAN ID (1-512)", sub: { "<ssid-name>": { desc: "Broadcast SSID", cr: true } }, cr: true },
            },
          },
        },
      },
    },
    "config-if": {
      auto: { desc: "Configure Automation (AutoQoS)", sub: { qos: { desc: "Configure AutoQoS", sub: { voip: { desc: "AutoQoS for VoIP", sub: { "cisco-phone": { desc: "Cisco IP Phone connected", cr: true }, trust: { desc: "Trust CoS/DSCP from uplink", cr: true } }, cr: true } } } } },
      bandwidth: { desc: "Set bandwidth informational parameter (used by OSPF/EIGRP)", sub: { "<1-10000000>": { desc: "Bandwidth in kilobits per second", cr: true } } },
      cdp: { desc: "CDP interface subcommands", sub: { enable: { desc: "Enable CDP on interface", cr: true } } },
      "channel-group": {
        desc: "EtherChannel/port bundling configuration",
        sub: {
          "<1-64>": {
            desc: "Channel group number",
            sub: {
              mode: {
                desc: "EtherChannel Mode of the interface",
                sub: {
                  active: { desc: "Enable LACP unconditionally", cr: true },
                  auto: { desc: "Enable PAgP only if a PAgP device is detected", cr: true },
                  desirable: { desc: "Enable PAgP unconditionally", cr: true },
                  on: { desc: "Enable EtherChannel only (static)", cr: true },
                  passive: { desc: "Enable LACP only if a LACP device is detected", cr: true },
                },
              },
            },
          },
        },
      },
      "channel-protocol": { desc: "Select the channel protocol (LACP, PAgP)", sub: { lacp: { desc: "Prepare interface for LACP protocol", cr: true }, pagp: { desc: "Prepare interface for PAgP protocol", cr: true } } },
      clock: { desc: "Configure serial interface clock", sub: { rate: { desc: "Configure serial interface clock speed (DCE)", sub: { "64000": { desc: "64 kbps", cr: true }, "128000": { desc: "128 kbps", cr: true }, "<bps>": { desc: "Clock rate in bps", cr: true } } } } },
      delay: { desc: "Specify interface throughput delay", sub: { "<1-16777215>": { desc: "Delay in tens of microseconds", cr: true } } },
      description: { desc: "Interface specific description", sub: { "<text>": { desc: "Description string", cr: true } } },
      do: { desc: "To run exec commands in config mode", sub: DO_SUB },
      dot1x: { desc: "Interface Config Commands for IEEE 802.1X", sub: { "port-control": { desc: "Set the port-control value", sub: { auto: { desc: "Enable 802.1X authentication on port", cr: true }, "force-authorized": { desc: "Always authorized", cr: true }, "force-unauthorized": { desc: "Always unauthorized", cr: true } } } } },
      duplex: { desc: "Configure duplex operation", sub: { auto: { desc: "Enable AUTO duplex", cr: true }, full: { desc: "Force full duplex", cr: true }, half: { desc: "Force half-duplex", cr: true } } },
      encapsulation: {
        desc: "Set encapsulation type for an interface",
        sub: {
          dot1q: { desc: "IEEE 802.1Q Virtual LAN", sub: { "<1-4094>": { desc: "IEEE 802.1Q VLAN ID", sub: { native: { desc: "Make this as native vlan", cr: true } }, cr: true } } },
          "frame-relay": { desc: "Frame Relay networks", cr: true },
          hdlc: { desc: "Serial HDLC synchronous", cr: true },
          isl: { desc: "Inter Switch Link - Virtual LAN encapsulation", sub: { "<1-4094>": { desc: "VLAN ID", cr: true } } },
          ppp: { desc: "Point-to-Point protocol", cr: true },
        },
      },
      end: { desc: "Exit from configure mode to Privileged EXEC", cr: true },
      exit: { desc: "Exit from interface configuration mode", cr: true },
      glbp: { desc: "Gateway Load Balancing Protocol commands", sub: { "<0-1023>": { desc: "Group number", sub: { ip: { desc: "Enable GLBP and set virtual IP", sub: { "<vip>": { desc: "Virtual IP", cr: true } } }, "load-balancing": { desc: "Load balancing method", sub: { "host-dependent": { desc: "Host-dependent", cr: true }, "round-robin": { desc: "Round robin", cr: true }, weighted: { desc: "Weighted", cr: true } } }, preempt: { desc: "Overthrow lower priority AVG", cr: true }, priority: { desc: "Priority level", sub: { "<1-255>": { desc: "Priority", cr: true } } } } } } },
      interface: { desc: "Switch directly to another interface", sub: IFACE_TYPE_SUB },
      ip: {
        desc: "Interface Internet Protocol config commands",
        sub: {
          "access-group": { desc: "Specify access control for packets", sub: { "<acl>": { desc: "ACL number or name", sub: { in: { desc: "Inbound packets", cr: true }, out: { desc: "Outbound packets", cr: true } } } } },
          address: { desc: "Set the IP address of an interface", sub: { dhcp: { desc: "IP Address negotiated via DHCP", cr: true }, "<ip>": { desc: "IPv4 address", sub: { "<mask>": { desc: "IPv4 subnet mask", sub: { secondary: { desc: "Make this IP address a secondary address", cr: true } }, cr: true } } } } },
          arp: { desc: "Configure ARP features", sub: { inspection: { desc: "Arp Inspection configuration", sub: { limit: { desc: "Configure Rate limit", sub: { rate: { desc: "Packets per second", sub: { "<pps>": { desc: "Rate limit pps", cr: true } } } } }, trust: { desc: "Configure Trust state (DAI)", cr: true } } } } },
          dhcp: {
            desc: "Configure DHCP parameters for this interface",
            sub: {
              snooping: {
                desc: "DHCP Snooping",
                sub: {
                  limit: { desc: "DHCP Snooping limit", sub: { rate: { desc: "DHCP Snooping rate limit", sub: { "<1-2048>": { desc: "Packets per second (e.g. 15)", cr: true } } } } },
                  trust: { desc: "DHCP Snooping trust config", cr: true },
                },
              },
            },
          },
          "helper-address": { desc: "Specify a destination address for UDP broadcasts (DHCP relay)", sub: { "<ip>": { desc: "DHCP server IP address", cr: true } } },
          mtu: { desc: "Set IP Maximum Transmission Unit", sub: { "<68-9216>": { desc: "MTU size in bytes (e.g. 1500)", cr: true } } },
          nat: { desc: "NAT interface commands", sub: { inside: { desc: "Inside interface for address translation", cr: true }, outside: { desc: "Outside interface for address translation", cr: true } } },
          ospf: {
            desc: "OSPF interface commands",
            sub: {
              authentication: { desc: "Enable OSPF authentication", sub: { "message-digest": { desc: "Use MD5 authentication", cr: true } }, cr: true },
              cost: { desc: "Interface cost", sub: { "<1-65535>": { desc: "Cost value", cr: true } } },
              "dead-interval": { desc: "Interval after which a neighbor is declared dead", sub: { "<1-65535>": { desc: "Seconds (default 40)", cr: true } } },
              "hello-interval": { desc: "Time between HELLO packets", sub: { "<1-65535>": { desc: "Seconds (default 10)", cr: true } } },
              "message-digest-key": { desc: "Message digest authentication password (key)", sub: { "<1-255>": { desc: "Key ID", sub: { md5: { desc: "Use MD5", sub: { "<key>": { desc: "Key string", cr: true } } } } } } },
              "mtu-ignore": { desc: "Ignores the MTU in DBD packets", cr: true },
              network: { desc: "Network type", sub: { broadcast: { desc: "Specify OSPF broadcast multi-access", cr: true }, "non-broadcast": { desc: "Specify OSPF NBMA network", cr: true }, "point-to-multipoint": { desc: "Specify OSPF point-to-multipoint", cr: true }, "point-to-point": { desc: "Specify OSPF point-to-point network", cr: true } } },
              priority: { desc: "Router priority for DR/BDR election", sub: { "<0-255>": { desc: "Priority (0=ineligible, 1-255)", cr: true } } },
              "<1-65535>": { desc: "Process ID", sub: { area: { desc: "Set the OSPF area ID", sub: { "<area-id>": { desc: "Area ID (e.g. 0)", cr: true } } } } },
            },
          },
          "proxy-arp": { desc: "Enable proxy ARP", cr: true },
          verify: { desc: "IP Source Guard verification", sub: { source: { desc: "Enable IP Source Guard on untrusted port", sub: { "port-security": { desc: "Also verify source MAC address", cr: true } }, cr: true } } },
          vrf: { desc: "VPN Routing/Forwarding parameters", sub: { forwarding: { desc: "Configure forwarding table", sub: { "<vrf-name>": { desc: "VRF name", cr: true } } } } },
        },
      },
      ipv6: {
        desc: "IPv6 interface subcommands",
        sub: {
          address: { desc: "Configure IPv6 address on interface", sub: { autoconfig: { desc: "Obtain address using SLAAC", cr: true }, dhcp: { desc: "Obtain address via DHCPv6", cr: true }, "<prefix/len>": { desc: "IPv6 address/prefix (e.g. 2001:db8:12::1/64 or fe80::1)", sub: { "eui-64": { desc: "Use EUI-64 interface ID", cr: true }, "link-local": { desc: "Use link-local address", cr: true } }, cr: true } } },
          enable: { desc: "Enable IPv6 on interface", cr: true },
          nd: { desc: "IPv6 interface Neighbor Discovery subcommands", sub: { ra: { desc: "Router Advertisement options", sub: { suppress: { desc: "Suppress IPv6 Router Advertisements", cr: true } } } } },
          ospf: { desc: "OSPFv3 interface commands", sub: { "<1-65535>": { desc: "Process ID", sub: { area: { desc: "Area ID", sub: { "<area>": { desc: "Area number", cr: true } } } } } } },
          "traffic-filter": { desc: "Access control list for IPv6 packets", sub: { "<acl>": { desc: "IPv6 ACL name", sub: { in: { desc: "Inbound", cr: true }, out: { desc: "Outbound", cr: true } } } } },
        },
      },
      keepalive: { desc: "Enable keepalive", sub: { "<0-32767>": { desc: "Keepalive period in seconds (default 10)", cr: true } }, cr: true },
      lldp: { desc: "LLDP interface subcommands", sub: { receive: { desc: "Enable LLDP reception on interface", cr: true }, transmit: { desc: "Enable LLDP transmission on interface", cr: true } } },
      "load-interval": { desc: "Specify interval for load calculation for an interface", sub: { "<30-600>": { desc: "Seconds (multiple of 30)", cr: true } } },
      logging: { desc: "Configure logging for interface", sub: { event: { desc: "Interface events", sub: { "link-status": { desc: "UPDOWN and CHANGE messages", cr: true } } } } },
      mdix: { desc: "Set Media Dependent Interface with Crossover", sub: { auto: { desc: "Enable automatic MDIX detection", cr: true } } },
      mls: { desc: "Multi-Layer Switching interface QoS", sub: { qos: { desc: "QoS interface commands", sub: { trust: { desc: "Trust state for incoming packets", sub: { cos: { desc: "Trust CoS markings", cr: true }, device: { desc: "Trusted device class", sub: { "cisco-phone": { desc: "Cisco IP Phone", cr: true } } }, dscp: { desc: "Trust DSCP markings", cr: true } } } } } } },
      mtu: { desc: "Set the interface Maximum Transmission Unit (MTU)", sub: { "<64-9216>": { desc: "MTU size in bytes", cr: true } } },
      no: {
        desc: "Negate a command or set its defaults",
        sub: {
          bandwidth: { desc: "Reset interface bandwidth to default", cr: true },
          cdp: { desc: "Disable CDP on interface", sub: { enable: { desc: "Disable CDP on this interface", cr: true } } },
          "channel-group": { desc: "Remove interface from EtherChannel", cr: true },
          "channel-protocol": { desc: "Remove channel protocol", cr: true },
          description: { desc: "Remove interface description", cr: true },
          duplex: { desc: "Reset duplex to auto", cr: true },
          encapsulation: { desc: "Remove encapsulation", cr: true },
          ip: { desc: "Negate interface IP setting", sub: { "access-group": { desc: "Remove ACL binding", cr: true }, address: { desc: "Remove IP address", cr: true }, arp: { desc: "Negate DAI on port", cr: true }, dhcp: { desc: "Negate DHCP snooping on port", cr: true }, "helper-address": { desc: "Remove DHCP relay", cr: true }, nat: { desc: "Remove NAT role", cr: true }, ospf: { desc: "Negate OSPF interface option", cr: true }, "proxy-arp": { desc: "Disable proxy ARP", cr: true } } },
          ipv6: { desc: "Negate IPv6 interface setting", sub: { address: { desc: "Remove IPv6 address", cr: true }, enable: { desc: "Disable IPv6", cr: true } } },
          keepalive: { desc: "Disable keepalives", cr: true },
          lldp: { desc: "Disable LLDP on interface", sub: { receive: { desc: "Disable LLDP receive", cr: true }, transmit: { desc: "Disable LLDP transmit", cr: true } } },
          power: { desc: "Negate PoE setting", sub: { inline: { desc: "Reset PoE inline mode", cr: true } } },
          shutdown: { desc: "Restart / enable the selected interface", cr: true },
          "spanning-tree": { desc: "Negate STP port option", sub: { bpduguard: { desc: "Disable BPDU Guard", cr: true }, guard: { desc: "Disable Root/Loop Guard", cr: true }, portfast: { desc: "Disable PortFast", cr: true } } },
          speed: { desc: "Reset speed to auto", cr: true },
          standby: { desc: "Remove HSRP setting", cr: true },
          switchport: { desc: "Put interface into Layer 3 routed mode", sub: { "port-security": { desc: "Disable port security", cr: true }, trunk: { desc: "Negate trunk option", cr: true }, voice: { desc: "Remove voice VLAN", cr: true } }, cr: true },
          vrrp: { desc: "Remove VRRP setting", cr: true },
        },
      },
      power: {
        desc: "Power configuration (PoE)",
        sub: {
          inline: {
            desc: "Inline Power (PoE) configuration",
            sub: {
              auto: { desc: "Automatically detect and power inline devices", cr: true },
              never: { desc: "Never apply inline power", cr: true },
              police: { desc: "Police inline power usage", cr: true },
              static: { desc: "High priority inline power interface (pre-allocate)", sub: { max: { desc: "Max milliwatts", sub: { "<4000-30000>": { desc: "Milliwatts", cr: true } } } }, cr: true },
            },
          },
        },
      },
      "service-policy": { desc: "Configure QoS Service Policy", sub: { input: { desc: "Assign policy-map to the input of an interface", sub: { "<policy-map>": { desc: "Policy map name", cr: true } } }, output: { desc: "Assign policy-map to the output of an interface", sub: { "<policy-map>": { desc: "Policy map name", cr: true } } } } },
      shutdown: { desc: "Shutdown the selected interface", cr: true },
      "spanning-tree": {
        desc: "Spanning Tree Subsystem",
        sub: {
          bpdufilter: { desc: "Don't send or receive BPDUs on this interface", sub: { disable: { desc: "Disable BPDU filter", cr: true }, enable: { desc: "Enable BPDU filter", cr: true } } },
          bpduguard: { desc: "Don't accept BPDUs on this interface", sub: { disable: { desc: "Disable BPDU guard", cr: true }, enable: { desc: "Enable BPDU guard", cr: true } } },
          cost: { desc: "Change an interface's spanning tree path cost", sub: { "<1-200000000>": { desc: "Path cost", cr: true } } },
          guard: { desc: "Change an interface's spanning tree guard mode", sub: { loop: { desc: "Enable Loop Guard", cr: true }, none: { desc: "Disable guards", cr: true }, root: { desc: "Enable Root Guard", cr: true } } },
          "link-type": { desc: "Specify a link type for spanning tree protocol use", sub: { "point-to-point": { desc: "Consider interface as point-to-point", cr: true }, shared: { desc: "Consider interface as shared", cr: true } } },
          "port-priority": { desc: "Change an interface's spanning tree port priority", sub: { "<0-240>": { desc: "Priority in increments of 16 (default 128)", cr: true } } },
          portfast: { desc: "Allow a change from blocking to forwarding immediately", sub: { disable: { desc: "Disable portfast on this interface", cr: true }, edge: { desc: "Enable edge portfast", cr: true }, trunk: { desc: "Enable portfast on a trunk port", cr: true } }, cr: true },
          vlan: { desc: "VLAN Switch Spanning Tree", sub: { "<1-4094>": { desc: "VLAN ID", sub: { cost: { desc: "Per-VLAN path cost", sub: { "<cost>": { desc: "Cost value", cr: true } } }, "port-priority": { desc: "Per-VLAN port priority", sub: { "<0-240>": { desc: "Priority (inc. 16)", cr: true } } } } } } },
        },
      },
      speed: { desc: "Configure speed operation", sub: { "10": { desc: "Force 10 Mbps", cr: true }, "100": { desc: "Force 100 Mbps", cr: true }, "1000": { desc: "Force 1000 Mbps", cr: true }, "10000": { desc: "Force 10000 Mbps", cr: true }, auto: { desc: "Enable AUTO speed", cr: true } } },
      standby: {
        desc: "HSRP interface configuration commands",
        sub: {
          version: { desc: "HSRP version", sub: { "1": { desc: "HSRP version 1", cr: true }, "2": { desc: "HSRP version 2", cr: true } } },
          "<0-4095>": {
            desc: "Group number (e.g. 10)",
            sub: {
              authentication: { desc: "Authentication string", sub: { md5: { desc: "Use MD5 authentication", sub: { "key-string": { desc: "Key string", sub: { "<key>": { desc: "Secret", cr: true } } } } }, "<string>": { desc: "Plaintext string", cr: true } } },
              ip: { desc: "Enable HSRP and set the virtual IP address", sub: { "<vip>": { desc: "Virtual IP address", cr: true } } },
              name: { desc: "Redundancy name string", sub: { "<name>": { desc: "Group name", cr: true } } },
              preempt: { desc: "Overthrow lower priority Active routers", cr: true },
              priority: { desc: "Priority level", sub: { "<0-255>": { desc: "Priority value (default 100)", cr: true } } },
              timers: { desc: "Hello and hold timers", sub: { "<hello>": { desc: "Hello interval (sec)", sub: { "<hold>": { desc: "Holdtime (sec)", cr: true } } } } },
              track: { desc: "Priority tracking", sub: { "<1-1000>": { desc: "Tracked object or interface", sub: { decrement: { desc: "Priority decrement", sub: { "<1-255>": { desc: "Decrement value (e.g. 60)", cr: true } } } }, cr: true } } },
            },
          },
        },
      },
      "storm-control": { desc: "Storm configuration", sub: { action: { desc: "Action to take for storm-control", sub: { shutdown: { desc: "Shutdown port on storm", cr: true }, trap: { desc: "Send SNMP trap", cr: true } } }, broadcast: { desc: "Broadcast address storm control", sub: { level: { desc: "Set storm suppression level", sub: { "<0-100>": { desc: "Threshold percent", cr: true } } } } }, multicast: { desc: "Multicast storm control", sub: { level: { desc: "Set threshold", sub: { "<0-100>": { desc: "Percent", cr: true } } } } }, unicast: { desc: "Unicast storm control", sub: { level: { desc: "Set threshold", sub: { "<0-100>": { desc: "Percent", cr: true } } } } } } },
      switchport: {
        desc: "Set switching mode characteristics",
        sub: {
          access: { desc: "Set access mode characteristics of the interface", sub: { vlan: { desc: "Set VLAN when interface is in access mode", sub: { "<1-4094>": { desc: "VLAN ID (e.g. 10)", cr: true } } } } },
          mode: {
            desc: "Set trunking mode of the interface",
            sub: {
              access: { desc: "Set trunking mode to ACCESS unconditionally", cr: true },
              dynamic: { desc: "Set trunking mode to dynamically negotiate", sub: { auto: { desc: "Dynamic auto", cr: true }, desirable: { desc: "Dynamic desirable", cr: true } } },
              trunk: { desc: "Set trunking mode to TRUNK unconditionally", cr: true },
            },
          },
          nonegotiate: { desc: "Device will not engage in negotiation protocol (DTP)", cr: true },
          "port-security": {
            desc: "Security related command",
            sub: {
              aging: { desc: "Port-security aging commands", sub: { time: { desc: "Aging time in minutes", sub: { "<1-1440>": { desc: "Minutes", cr: true } } }, type: { desc: "Aging type", sub: { absolute: { desc: "Absolute aging", cr: true }, inactivity: { desc: "Inactivity aging", cr: true } } } } },
              "mac-address": { desc: "Secure mac address", sub: { sticky: { desc: "Configure dynamic secure addresses as sticky", cr: true }, "<H.H.H>": { desc: "48-bit MAC address", cr: true } } },
              maximum: { desc: "Max secure addresses", sub: { "<1-132>": { desc: "Maximum number of MAC addresses", cr: true } } },
              violation: { desc: "Security violation mode", sub: { protect: { desc: "Drop silently", cr: true }, restrict: { desc: "Drop and send Syslog/SNMP alert", cr: true }, shutdown: { desc: "Put interface into err-disabled state", cr: true } } },
            },
            cr: true,
          },
          protected: { desc: "Configure an interface to be a protected port (PVLAN edge)", cr: true },
          trunk: {
            desc: "Set trunking characteristics of the interface",
            sub: {
              allowed: {
                desc: "Set allowed VLAN characteristics",
                sub: {
                  vlan: {
                    desc: "Set allowed VLANs when interface is in trunking mode",
                    sub: {
                      add: { desc: "VLANs to add to the current list", sub: { "<vlan-list>": { desc: "VLAN list", cr: true } } },
                      all: { desc: "All VLANs (1-4094)", cr: true },
                      except: { desc: "All VLANs except the following", sub: { "<vlan-list>": { desc: "VLAN list", cr: true } } },
                      none: { desc: "No VLANs", cr: true },
                      remove: { desc: "VLANs to remove from the current list", sub: { "<vlan-list>": { desc: "VLAN list", cr: true } } },
                      "<vlan-list>": { desc: "Allowed VLANs (e.g. 10,20)", cr: true },
                    },
                  },
                },
              },
              encapsulation: { desc: "Set trunking encapsulation", sub: { dot1q: { desc: "IEEE 802.1Q encapsulation", cr: true }, isl: { desc: "Cisco ISL encapsulation", cr: true }, negotiate: { desc: "Negotiate trunking encapsulation", cr: true } } },
              native: { desc: "Set trunking native characteristics", sub: { vlan: { desc: "Set native VLAN", sub: { "<1-4094>": { desc: "Native VLAN ID (e.g. 99)", cr: true } } } } },
            },
          },
          voice: { desc: "Voice appliance attributes", sub: { vlan: { desc: "Vlan for voice traffic", sub: { "<1-4094>": { desc: "Voice VLAN ID (e.g. 20)", cr: true } } } } },
        },
        cr: true,
      },
      tunnel: {
        desc: "Protocol-over-protocol tunneling",
        sub: {
          destination: { desc: "Destination of tunnel", sub: { "<ip>": { desc: "Destination public IP address", cr: true } } },
          mode: { desc: "Tunnel encapsulation method", sub: { gre: { desc: "Generic Route Encapsulation protocol", sub: { ip: { desc: "Over IPv4", cr: true }, ipv6: { desc: "Over IPv6", cr: true } } }, ipsec: { desc: "IPsec VTI", sub: { ipv4: { desc: "Over IPv4", cr: true } } } } },
          source: { desc: "Source of tunnel packets", sub: { ...IFACE_TYPE_SUB, "<ip>": { desc: "Source IP address", cr: true } } },
        },
      },
      vrrp: {
        desc: "VRRP Interface configuration commands",
        sub: {
          "<1-255>": {
            desc: "VRRP group number",
            sub: {
              ip: { desc: "Enable VRRP and set virtual IP address", sub: { "<vip>": { desc: "Virtual IP address", cr: true } } },
              preempt: { desc: "Enable preemption (enabled by default in VRRP)", cr: true },
              priority: { desc: "Priority of this VRRP router", sub: { "<1-254>": { desc: "Priority (default 100)", cr: true } } },
              timers: { desc: "Set VRRP advertise timers", cr: true },
            },
          },
        },
      },
    },
    "config-vlan": {
      do: { desc: "To run exec commands in config mode", sub: DO_SUB },
      end: { desc: "Exit from configure mode", cr: true },
      exit: { desc: "Apply changes and exit from VLAN configuration mode", cr: true },
      name: { desc: "Ascii name of the VLAN", sub: { "<name>": { desc: "VLAN name (e.g. SALES)", cr: true } } },
      no: { desc: "Negate a VLAN command", sub: { name: { desc: "Reset VLAN name to default", cr: true }, shutdown: { desc: "Re-enable VLAN switching", cr: true } } },
      "remote-span": { desc: "Configure as Remote SPAN (RSPAN) VLAN", cr: true },
      shutdown: { desc: "Shutdown VLAN switching", cr: true },
      state: { desc: "Operational state of the VLAN", sub: { active: { desc: "VLAN Active State", cr: true }, suspend: { desc: "VLAN Suspended State", cr: true } } },
    },
    "config-router": {
      area: {
        desc: "OSPF area parameters",
        sub: {
          "<area-id>": {
            desc: "OSPF area ID (e.g. 0)",
            sub: {
              authentication: { desc: "Enable area authentication", sub: { "message-digest": { desc: "Use MD5", cr: true } }, cr: true },
              nssa: { desc: "Specify a NSSA area", cr: true },
              range: { desc: "Summarize routes matching address/mask (ABR)", cr: true },
              stub: { desc: "Specify a stub area", sub: { "no-summary": { desc: "Totally stubby area", cr: true } }, cr: true },
            },
          },
        },
      },
      "auto-cost": { desc: "Calculate OSPF interface cost according to bandwidth", sub: { "reference-bandwidth": { desc: "Use reference bandwidth method", sub: { "<1-4294967>": { desc: "Reference bandwidth in Mbps (e.g. 10000)", cr: true } } } } },
      "auto-summary": { desc: "Enable automatic network number summarization (RIP/EIGRP)", cr: true },
      "default-information": { desc: "Control distribution of default information", sub: { originate: { desc: "Distribute a default route", sub: { always: { desc: "Always advertise default route", cr: true } }, cr: true } } },
      distance: { desc: "Define an administrative distance", sub: { "<1-255>": { desc: "Administrative distance", cr: true } } },
      do: { desc: "To run exec commands in config mode", sub: DO_SUB },
      eigrp: { desc: "EIGRP specific commands", sub: { "router-id": { desc: "Router ID for this EIGRP process", sub: { "<A.B.C.D>": { desc: "EIGRP router ID", cr: true } } } } },
      end: { desc: "Exit from configure mode", cr: true },
      exit: { desc: "Exit from routing protocol configuration mode", cr: true },
      "log-adjacency-changes": { desc: "Log changes in adjacency state", sub: { detail: { desc: "Log all state changes", cr: true } }, cr: true },
      "maximum-paths": { desc: "Forward packets over multiple equal-cost paths", sub: { "<1-32>": { desc: "Number of paths", cr: true } } },
      neighbor: { desc: "Specify a neighbor router", sub: { "<ip>": { desc: "Neighbor IP address", cr: true } } },
      network: {
        desc: "Enable routing on an IP network",
        sub: {
          "<network>": {
            desc: "Network number (e.g. 10.0.0.0)",
            sub: {
              "<wildcard>": { desc: "OSPF/EIGRP wildcard bits (e.g. 0.0.255.255)", sub: { area: { desc: "Set the OSPF area ID", sub: { "<area-id>": { desc: "Area ID (e.g. 0)", cr: true } } } }, cr: true },
            },
            cr: true,
          },
        },
      },
      no: {
        desc: "Negate a routing process command",
        sub: {
          "auto-cost": { desc: "Reset reference bandwidth to default (100 Mbps)", cr: true },
          "auto-summary": { desc: "Disable automatic classful summarization (RIP/EIGRP)", cr: true },
          "default-information": { desc: "Stop advertising default route", sub: { originate: { desc: "Remove default-information originate", cr: true } } },
          network: { desc: "Remove a network statement", cr: true },
          "passive-interface": { desc: "Re-enable routing Hellos on an interface", sub: { default: { desc: "Allow Hellos on all interfaces", cr: true }, ...IFACE_TYPE_SUB } },
          "router-id": { desc: "Remove manual router-id", cr: true },
        },
      },
      "passive-interface": {
        desc: "Suppress routing updates on an interface",
        sub: {
          default: { desc: "Suppress routing updates on all interfaces", cr: true },
          ...IFACE_TYPE_SUB,
        },
      },
      redistribute: { desc: "Redistribute information from another routing protocol", sub: { connected: { desc: "Connected routes", sub: { subnets: { desc: "Consider subnets for redistribution into OSPF", cr: true } }, cr: true }, eigrp: { desc: "EIGRP routes", cr: true }, ospf: { desc: "OSPF routes", cr: true }, rip: { desc: "RIP routes", cr: true }, static: { desc: "Static routes", sub: { subnets: { desc: "Include subnets", cr: true } }, cr: true } } },
      "router-id": { desc: "router-id for this OSPF process", sub: { "<A.B.C.D>": { desc: "OSPF router-id in IP address format (e.g. 1.1.1.1)", cr: true } } },
      timers: { desc: "Adjust routing timers", cr: true },
      variance: { desc: "Control load balancing variance (EIGRP unequal-cost)", sub: { "<1-128>": { desc: "Metric variance multiplier", cr: true } } },
      version: { desc: "Set routing protocol version (RIP)", sub: { "1": { desc: "RIPv1", cr: true }, "2": { desc: "RIPv2 (classless)", cr: true } } },
    },
    "config-acl": {
      deny: { desc: "Specify packets to reject", sub: ACL_COMBINED_SUB },
      do: { desc: "To run exec commands in config mode", sub: DO_SUB },
      end: { desc: "Exit from configure mode", cr: true },
      exit: { desc: "Exit from access-list configuration mode", cr: true },
      no: { desc: "Negate an ACL entry or sequence number", sub: { deny: { desc: "Remove deny rule", sub: ACL_COMBINED_SUB }, permit: { desc: "Remove permit rule", sub: ACL_COMBINED_SUB }, "<1-2147483647>": { desc: "Sequence number to delete", cr: true } } },
      permit: { desc: "Specify packets to forward", sub: ACL_COMBINED_SUB },
      remark: { desc: "Access list entry comment", sub: { "<text>": { desc: "Comment text", cr: true } } },
      "<1-2147483647>": { desc: "Sequence number for this ACL entry", sub: { deny: { desc: "Specify packets to reject", sub: ACL_COMBINED_SUB }, permit: { desc: "Specify packets to forward", sub: ACL_COMBINED_SUB } } },
    },
    "config-line": {
      "access-class": { desc: "Filter connections based on an IP access list", sub: { "<acl>": { desc: "ACL name or number", sub: { in: { desc: "Filter incoming connections", cr: true }, out: { desc: "Filter outgoing connections", cr: true } } } } },
      do: { desc: "To run exec commands in config mode", sub: DO_SUB },
      end: { desc: "Exit from configure mode", cr: true },
      "exec-timeout": { desc: "Set the EXEC timeout", sub: { "<min>": { desc: "Timeout in minutes", sub: { "<sec>": { desc: "Timeout in seconds", cr: true } }, cr: true } } },
      exit: { desc: "Exit from line configuration mode", cr: true },
      history: { desc: "Enable and control the command history function", sub: { size: { desc: "Set history buffer size", sub: { "<0-256>": { desc: "Lines", cr: true } } } } },
      length: { desc: "Set number of lines on a screen", sub: { "<0-512>": { desc: "Lines (0=no pause)", cr: true } } },
      logging: { desc: "Modify message logging facilities", sub: { synchronous: { desc: "Synchronized message output (prevents logs interrupting typing)", cr: true } } },
      login: { desc: "Enable password checking", sub: { authentication: { desc: "Use AAA authentication method list", sub: { default: { desc: "Default AAA list", cr: true }, "<list>": { desc: "Named AAA list", cr: true } } }, local: { desc: "Local password checking (username/secret DB)", cr: true } }, cr: true },
      no: { desc: "Negate a line command", sub: { "access-class": { desc: "Remove VTY ACL", cr: true }, "exec-timeout": { desc: "Reset exec-timeout", cr: true }, logging: { desc: "Disable logging synchronous", sub: { synchronous: { desc: "Disable synchronous logging", cr: true } } }, login: { desc: "Disable login password checking", cr: true }, password: { desc: "Remove line password", cr: true }, transport: { desc: "Reset transport input/output", cr: true } } },
      password: { desc: "Set a line password", sub: { "<password>": { desc: "Cleartext line password", cr: true } } },
      privilege: { desc: "Change privilege level for line", sub: { level: { desc: "Set default privilege level", sub: { "<0-15>": { desc: "Privilege level", cr: true } } } } },
      transport: {
        desc: "Define transport protocols for line",
        sub: {
          input: { desc: "Define which protocols to use when connecting", sub: { all: { desc: "All protocols", cr: true }, none: { desc: "No protocols", cr: true }, ssh: { desc: "TCP/IP SSH protocol", cr: true }, telnet: { desc: "TCP/IP Telnet protocol", cr: true } } },
          output: { desc: "Define which protocols to use for outgoing connections", sub: { all: { desc: "All protocols", cr: true }, none: { desc: "No protocols", cr: true }, ssh: { desc: "SSH", cr: true }, telnet: { desc: "Telnet", cr: true } } },
        },
      },
    },
    "config-dhcp": {
      "client-identifier": { desc: "Client identifier (for manual DHCP reservation)", sub: { "<id>": { desc: "Hex client ID (01 + MAC)", cr: true } } },
      "default-router": { desc: "Default routers", sub: { "<ip>": { desc: "Gateway IP address", cr: true } } },
      "dns-server": { desc: "DNS servers", sub: { "<ip>": { desc: "DNS server IP address", cr: true } } },
      do: { desc: "To run exec commands in config mode", sub: DO_SUB },
      "domain-name": { desc: "Domain name", sub: { "<domain>": { desc: "Domain name", cr: true } } },
      end: { desc: "Exit from configure mode", cr: true },
      exit: { desc: "Exit from DHCP pool configuration mode", cr: true },
      "hardware-address": { desc: "Client hardware MAC address (for manual binding)", sub: { "<H.H.H>": { desc: "MAC address", cr: true } } },
      host: { desc: "Client IP address and mask (manual reservation)", sub: { "<ip>": { desc: "Client IP", sub: { "<mask>": { desc: "Subnet mask", cr: true } }, cr: true } } },
      lease: { desc: "Address lease time", sub: { infinite: { desc: "Infinite lease", cr: true }, "<days>": { desc: "Days (optional hours minutes)", sub: { "<hours>": { desc: "Hours", sub: { "<minutes>": { desc: "Minutes", cr: true } }, cr: true } }, cr: true } } },
      "netbios-name-server": { desc: "NetBIOS (WINS) name servers", sub: { "<ip>": { desc: "Server IP", cr: true } } },
      network: { desc: "Network number and mask", sub: { "<net>": { desc: "Network IP", sub: { "<mask>": { desc: "Subnet mask or /prefix", cr: true } } } } },
      "next-server": { desc: "Next server in boot process (TFTP/PXE)", sub: { "<ip>": { desc: "Server IP", cr: true } } },
      no: { desc: "Negate a DHCP pool command", sub: { "default-router": { desc: "Remove default-router", cr: true }, "dns-server": { desc: "Remove DNS server", cr: true }, "domain-name": { desc: "Remove domain name", cr: true }, lease: { desc: "Reset lease to default (1 day)", cr: true }, network: { desc: "Remove pool network", cr: true }, option: { desc: "Remove DHCP option", cr: true } } },
      option: { desc: "Raw DHCP options (e.g. Option 43 for Cisco WLC, Option 150 for VoIP TFTP)", sub: { "<1-254>": { desc: "DHCP option code (e.g. 43, 150)", sub: { ascii: { desc: "ASCII string", sub: { "<text>": { desc: "String value", cr: true } } }, hex: { desc: "Hexadecimal string", sub: { "<hex>": { desc: "Hex payload", cr: true } } }, ip: { desc: "IP address", sub: { "<ip>": { desc: "Server IP", cr: true } } } } } } },
    },
  };

  // Pre-split attached Cisco interface shorthand like "g0/0" -> ["g", "0/0"], "fa0/1" -> ["fa", "0/1"], "s0/0/0" -> ["s", "0/0/0"], "po1" -> ["po", "1"]
  function tokenizeIos(raw) {
    const rough = raw.trim().split(/\s+/).filter(Boolean);
    const out = [];
    for (const tok of rough) {
      const m = tok.match(/^(tengigabitethernet|gigabitethernet|fastethernet|port-channel|ethernet|loopback|serial|tunnel|te|gig|gi|g|fa|f|eth|et|e|po|lo|se|s|tu|vl|vlan)(\d[\d/.-]*)$/i);
      if (m) {
        out.push(m[1], m[2]);
      } else {
        out.push(tok);
      }
    }
    return out;
  }

  function isValidIpv4(tok) {
    const parts = tok.split(".");
    if (parts.length !== 4) return false;
    return parts.every((p) => /^\d{1,3}$/.test(p) && Number(p) >= 0 && Number(p) <= 255);
  }

  function isValidIpv6(tok) {
    return tok.includes(":") && /^[0-9a-f:]+(\/\d{1,3})?$/i.test(tok);
  }

  function validatePlaceholderValue(phKey, token, opts) {
    const low = token.toLowerCase();
    const allowHostOrV6 = Boolean(opts && opts.allowHostOrV6);

    // Numeric range: <min-max>
    const rm = phKey.match(/^<(\d+)-(\d+)>$/);
    if (rm) {
      if (!/^\d+$/.test(token)) return false;
      const n = Number(token);
      return n >= Number(rm[1]) && n <= Number(rm[2]);
    }

    // Strict IPv4 addresses
    if (/^<(ip|A\.B\.C\.D|src-ip|dst-ip|low-ip|high-ip|vip|next-hop|net|network|dest|inside-local|inside-global|local-ip|global-ip|ip-addr)>$/i.test(phKey)) {
      if (isValidIpv4(token)) return true;
      if (allowHostOrV6 && (isValidIpv6(token) || /^[a-z0-9][a-z0-9.-]*[a-z0-9]$/i.test(token))) return true;
      return false;
    }

    // IPv4 prefix (IP or IP/cidr)
    if (phKey === "<prefix>") {
      const [ipPart, cidr] = token.split("/");
      if (!isValidIpv4(ipPart)) return false;
      if (cidr !== undefined && (!/^\d{1,2}$/.test(cidr) || Number(cidr) > 32)) return false;
      return true;
    }

    // Subnet mask or wildcard
    if (/^<(mask|wildcard|src-wildcard|dst-wildcard)>$/i.test(phKey)) {
      if (isValidIpv4(token)) return true;
      if (phKey === "<mask>" && /^\/\d{1,2}$/.test(token) && Number(token.slice(1)) <= 32) return true;
      return false;
    }

    // IPv6 addresses / prefixes
    if (/^<(ipv6|ipv6\/prefix|ipv6-prefix|ipv6-addr|ipv6-next-hop|link-local|prefix\/len)>$/i.test(phKey)) {
      return isValidIpv6(token);
    }

    // Interface slot/port (e.g. 0/0, 0/1, 0/0.10, 0/0/0)
    if (phKey === "<slot/port>") {
      return /^\d+(?:\/\d+)*(?:\.\d+)?$/.test(token);
    }

    // Interface range (e.g. 0/1 or 0/1-2) and ending port (e.g. 2 or 0/2)
    if (phKey === "<range>") {
      return /^\d+(?:\/\d+)*(?:-\d+(?:\/\d+)*)?$/.test(token);
    }
    if (phKey === "<end-port>") {
      return /^\d+(?:\/\d+)*$/.test(token);
    }

    // VLAN list (e.g. 10 or 10,20,30-40)
    if (phKey === "<vlan-list>") {
      if (!/^\d+(?:[,-]\d+)*$/.test(token)) return false;
      return token.split(/[,-]/).every((v) => {
        const n = Number(v);
        return n >= 1 && n <= 4094;
      });
    }

    // MAC address
    if (phKey === "<H.H.H>") {
      return /^([0-9a-f]{4}\.[0-9a-f]{4}\.[0-9a-f]{4}|([0-9a-f]{2}[:-]){5}[0-9a-f]{2})$/i.test(token);
    }

    // Port numbers
    if (/^<(port|start-port)>$/i.test(phKey)) {
      return /^\d+$/.test(token) && Number(token) >= 0 && Number(token) <= 65535;
    }

    // OSPF Area ID (numeric or dotted-decimal)
    if (phKey === "<area-id>") {
      return (/^\d+$/.test(token) && Number(token) <= 4294967295) || isValidIpv4(token);
    }

    // Pure numeric time/rate fields
    if (/^<(min|sec|days|hours|minutes|bps)>$/i.test(phKey)) {
      return /^\d+$/.test(token);
    }

    // General identifier/string placeholders (<name>, <text>, <acl>, <password>, etc.)
    return low.length > 0;
  }

  function matchKeyInNode(node, token, opts) {
    const low = token.toLowerCase();
    const keys = Object.keys(node);
    const literalKeys = keys.filter((k) => !k.startsWith("<"));

    // 1. Exact literal match
    const exact = literalKeys.find((k) => k.toLowerCase() === low);
    if (exact) return { kind: "literal", key: exact, entry: node[exact] };

    // 2. Unambiguous prefix match (supports ex -> exit, sw -> switchport, tr -> trunk, vl -> vlan, en -> enable, etc.)
    const pref = literalKeys.filter((k) => k.toLowerCase().startsWith(low));
    if (pref.length === 1) return { kind: "literal", key: pref[0], entry: node[pref[0]] };
    if (pref.length > 1) return { kind: "ambiguous", matches: pref };

    // 3. Validated placeholder match (<ip>, <1-99>, <100-199>, <name>, etc.)
    const placeholders = keys.filter((k) => k.startsWith("<"));
    if (placeholders.length > 0) {
      const strict = Boolean(opts && opts.strict);
      // Prefer numeric range match when token is digits
      if (/^\d+$/.test(low)) {
        const num = Number(low);
        const rangeMatch = placeholders.find((p) => {
          const rm = p.match(/^<(\d+)-(\d+)>$/);
          return rm && num >= Number(rm[1]) && num <= Number(rm[2]);
        });
        if (rangeMatch) return { kind: "placeholder", key: rangeMatch, entry: node[rangeMatch] };
      }
      const validPh = placeholders.find((p) => validatePlaceholderValue(p, token, opts));
      if (validPh) return { kind: "placeholder", key: validPh, entry: node[validPh] };
      if (!strict) {
        return { kind: "placeholder", key: placeholders[0], entry: node[placeholders[0]] };
      }
    }
    return { kind: "none" };
  }

  function formatCaretError(rawInput, badToken, tokenIdx) {
    const line = rawInput.trim();
    let col = -1;
    if (badToken) {
      // Find approximate character offset of the offending token
      const escaped = badToken.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const re = new RegExp(`(?:^|\\s)(${escaped})(?=\\s|$|[0-9/.-])`, "i");
      const m = re.exec(line);
      if (m) {
        col = m.index + (m[0].length - m[1].length);
      } else {
        col = line.toLowerCase().indexOf(badToken.toLowerCase());
      }
    }
    if (col < 0) col = tokenIdx === 0 ? 0 : line.length;
    const pointer = " ".repeat(Math.max(0, col)) + "^";
    return `${line}\n${pointer}\n% Invalid input detected at '^' marker.`;
  }

  const SUBMODE_JUMP_KEYS = new Set(["interface", "line", "router", "vlan"]);

  function sortHelpEntries(entries) {
    return entries.slice().sort(([a], [b]) => {
      const aPh = a.startsWith("<") ? 1 : 0;
      const bPh = b.startsWith("<") ? 1 : 0;
      if (aPh !== bPh) return aPh - bPh;
      return a.localeCompare(b);
    });
  }

  // Context-sensitive '?' resolver (works at EVERY depth in EVERY mode, including submode jumps & alphabetical output!)
  function resolveContext(mode, rawInput) {
    let root = IOS_TREES[mode] || IOS_TREES.config;
    const hasTrailingSpace = /\s$/.test(rawInput);
    const trimmed = rawInput.trim();
    if (!trimmed) {
      return { entries: sortHelpEntries(Object.entries(root)), cr: false, completedTokens: [] };
    }
    const tokens = tokenizeIos(trimmed);

    // Support authentic IOS submode-jump help (e.g., typing "int ?" or "line ?" from config-router / config-vlan / config-acl)
    if (mode.startsWith("config-") && tokens.length > 0) {
      const firstTest = matchKeyInNode(root, tokens[0]);
      if (firstTest.kind === "none") {
        const globalTest = matchKeyInNode(IOS_TREES.config, tokens[0]);
        if (globalTest.kind === "literal" && SUBMODE_JUMP_KEYS.has(globalTest.key)) {
          root = IOS_TREES.config;
        }
      }
    }

    const walkTokens = hasTrailingSpace ? tokens : tokens.slice(0, -1);
    const partial = hasTrailingSpace ? "" : tokens[tokens.length - 1].toLowerCase();

    let node = root;
    let currentCr = false;
    const completedTokens = [];

    for (let i = 0; i < walkTokens.length; i++) {
      const tok = walkTokens[i];
      let m = matchKeyInNode(node, tok);
      if (m.kind === "ambiguous" && i + 1 < tokens.length) {
        const nextTok = tokens[i + 1];
        const viable = m.matches.filter((cand) => {
          const sub = node[cand] && node[cand].sub;
          if (!sub) return false;
          return matchKeyInNode(sub, nextTok).kind !== "none";
        });
        if (viable.length === 1) {
          m = { kind: "literal", key: viable[0], entry: node[viable[0]] };
        }
      }
      if (m.kind === "none" || m.kind === "ambiguous") {
        return { entries: [], cr: false, ambiguous: m.kind === "ambiguous" ? m.matches : null, completedTokens };
      }
      completedTokens.push(m.kind === "literal" ? m.key : tok);
      currentCr = Boolean(m.entry.cr);
      if (!m.entry.sub) {
        return { entries: [], cr: currentCr, leafDesc: m.entry.desc, completedTokens };
      }
      node = m.entry.sub;
    }

    const entries = Object.entries(node).filter(([k]) => {
      if (!partial) return true;
      return !k.startsWith("<") && k.toLowerCase().startsWith(partial);
    });
    return { entries: sortHelpEntries(entries), cr: hasTrailingSpace && currentCr, completedTokens };
  }

  function expandInterfaceRangeCommand(rawInput) {
    // Supports all Cisco IOS / Packet Tracer interface range variants:
    //   int range fa0/1-4 | int range fa0/1 - 4 | int range fa0/1 -4 | int range fa0/1- 4
    //   int range fa0/1-0/4 | int range fa0/1-fa0/4 | int range fa0/1 - fa0/4
    //   int range fa0/1, fa0/2 | int range fa0/1-2, fa0/4, gi0/1-2
    const trimmed = rawInput.replace(/[\u2013\u2014]/g, "-").trim();
    const headM = trimmed.match(/^(int(?:e(?:r(?:f(?:a(?:c(?:e)?)?)?)?)?)?)\s+(r(?:a(?:n(?:g(?:e)?)?)?)?)(?:\s+(.*))?$/i);
    if (!headM) return null;
    const body = (headM[3] || "").trim();
    if (!body) {
      return { ok: false, rootMatched: true, error: "% Incomplete command." };
    }

    const IF_TYPES = [
      "ethernet",
      "fastethernet",
      "gigabitethernet",
      "loopback",
      "port-channel",
      "serial",
      "tengigabitethernet",
      "tunnel",
      "vlan",
    ];
    const resolveIfType = (abbr) => {
      const low = String(abbr || "").toLowerCase();
      if (!low) return null;
      const exact = IF_TYPES.find((t) => t === low);
      if (exact) return exact;
      const pref = IF_TYPES.filter((t) => t.startsWith(low));
      return pref.length === 1 ? pref[0] : null;
    };

    const segments = body.split(",").map((s) => s.trim());
    if (segments.some((s) => !s)) {
      return { ok: false, rootMatched: true, error: formatCaretError(trimmed, ",", 2) };
    }

    const normalizedSegs = [];
    for (const seg of segments) {
      // Split into start and optional end on '-' (while preserving 'port-channel')
      const m = seg.match(/^([a-zA-Z]+(?:-channel)?)\s*(\d+(?:\/\d+)*)(?:\s*-\s*(?:([a-zA-Z]+(?:-channel)?)\s*)?(\d+(?:\/\d+)*))?$/i);
      if (!m) {
        const badTok = seg.split(/\s+/)[0] || seg;
        return { ok: false, rootMatched: true, error: formatCaretError(trimmed, badTok, 2) };
      }
      const startType = resolveIfType(m[1]);
      if (!startType) {
        return { ok: false, rootMatched: true, error: formatCaretError(trimmed, m[1], 2) };
      }
      const startNum = m[2];
      const endTypeRaw = m[3];
      const endNumRaw = m[4];

      if (endNumRaw !== undefined) {
        if (endTypeRaw) {
          const endType = resolveIfType(endTypeRaw);
          if (!endType || endType !== startType) {
            return { ok: false, rootMatched: true, error: formatCaretError(trimmed, endTypeRaw, 3) };
          }
        }
        const sParts = startNum.split("/");
        const eParts = endNumRaw.split("/");
        // If end includes slot (e.g. 0/4), slot prefix must match start slot (0/)
        if (eParts.length > 1) {
          if (eParts.length !== sParts.length || eParts.slice(0, -1).join("/") !== sParts.slice(0, -1).join("/")) {
            return { ok: false, rootMatched: true, error: formatCaretError(trimmed, endNumRaw, 4) };
          }
        }
        const sLast = Number(sParts[sParts.length - 1]);
        const eLast = Number(eParts[eParts.length - 1]);
        if (!Number.isFinite(sLast) || !Number.isFinite(eLast) || eLast < sLast) {
          return { ok: false, rootMatched: true, error: formatCaretError(trimmed, endNumRaw, 4) };
        }
        normalizedSegs.push(`${startType} ${startNum} - ${eLast}`);
      } else {
        normalizedSegs.push(`${startType} ${startNum}`);
      }
    }

    const expandedStr = `interface range ${normalizedSegs.join(", ")}`;
    return { ok: true, expanded: expandedStr, tokens: expandedStr.split(/\s+/), rootMatched: true };
  }

  // Expand shortened Cisco IOS command with strict Cisco IOS syntax & typo validation
  function expandCommand(mode, rawInput) {
    const trimmed = rawInput.replace(/[\u2013\u2014]/g, "-").trim();
    if (!trimmed) return { ok: true, expanded: "", tokens: [], rootMatched: true };

    if (/^ex(i(t)?)?$/i.test(trimmed)) {
      return { ok: true, expanded: "exit", tokens: ["exit"], rootMatched: true };
    }
    if (/^wr(\s+mem(ory)?)?$/i.test(trimmed)) {
      if (mode === "user") {
        return { ok: false, error: formatCaretError(trimmed, "wr", 0) };
      }
      return { ok: true, expanded: "write memory", tokens: ["write", "memory"], rootMatched: true };
    }
    if (/^do\s+wr(\s+mem(ory)?)?$/i.test(trimmed) && mode.startsWith("config")) {
      return { ok: true, expanded: "do write memory", tokens: ["do", "write", "memory"], rootMatched: true };
    }
    if (mode.startsWith("config") && /^int(?:e(?:r(?:f(?:a(?:c(?:e)?)?)?)?)?)?\s+r(?:a(?:n(?:g(?:e)?)?)?)?(?:\s|$)/i.test(trimmed)) {
      return expandInterfaceRangeCommand(trimmed);
    }

    // Handle Cisco IOS output pipe modifier ('| include', '| exclude', '| begin', '| section') on show commands
    let mainPart = trimmed;
    let pipeSuffix = "";
    const pipePos = trimmed.indexOf("|");
    if (pipePos >= 0) {
      mainPart = trimmed.slice(0, pipePos).trim();
      const rawPipe = trimmed.slice(pipePos + 1).trim();
      const pipeTokens = rawPipe.split(/\s+/).filter(Boolean);
      const PIPE_OPS = ["begin", "exclude", "include", "section"];
      if (pipeTokens.length === 0) {
        return { ok: false, error: "% Incomplete command." };
      }
      const opLow = pipeTokens[0].toLowerCase();
      const opMatches = PIPE_OPS.filter((op) => op.startsWith(opLow));
      if (opMatches.length === 0) {
        return { ok: false, error: formatCaretError(trimmed, pipeTokens[0], 99) };
      }
      if (opMatches.length > 1) {
        return { ok: false, error: `% Ambiguous command: "${trimmed}" (matches: ${opMatches.join(", ")})` };
      }
      if (pipeTokens.length < 2) {
        return { ok: false, error: "% Incomplete command." };
      }
      pipeSuffix = ` | ${opMatches[0]} ${pipeTokens.slice(1).join(" ")}`;
    }

    // Authentic Cisco IOS 'no <command>' support across all configuration modes:
    // 1) Try mode's explicit 'no.sub' (handles short negations like 'no shutdown', 'no ip address', 'no access-list 100')
    // 2) Fallback to strictly validating the negated full command against the mode's command tree (e.g. 'no ip route ...', 'no switchport trunk native vlan 99', 'no network ...')
    if (mode.startsWith("config") && !pipeSuffix && /^no(?:\s|$)/i.test(trimmed)) {
      const restRaw = trimmed.replace(/^no\s*/i, "").trim();
      if (!restRaw) {
        return { ok: false, rootMatched: true, error: "% Incomplete command." };
      }
      const noRes = expandAgainstRoot(IOS_TREES[mode] || IOS_TREES.config, trimmed, mode, true);
      if (noRes.ok) return noRes;

      const restFirst = tokenizeIos(restRaw)[0] || "";
      if (!/^(do|end|exit|no)$/i.test(restFirst)) {
        const innerRes = expandAgainstRoot(IOS_TREES[mode] || IOS_TREES.config, restRaw, mode, false);
        if (innerRes.ok) {
          return {
            ok: true,
            expanded: `no ${innerRes.expanded}`,
            tokens: ["no", ...innerRes.tokens],
            rootMatched: true,
          };
        }
        if (innerRes.error && innerRes.error.includes("Incomplete")) {
          return { ok: false, rootMatched: true, error: "% Incomplete command." };
        }
        if (innerRes.badToken) {
          return { ok: false, rootMatched: true, error: formatCaretError(trimmed, innerRes.badToken, 1) };
        }
      }
      return noRes;
    }

    const baseRes = expandAgainstRoot(IOS_TREES[mode] || IOS_TREES.config, mainPart, mode, true);
    if (!baseRes.ok) return baseRes;

    // Verify pipe only used on show / do show commands
    if (pipeSuffix && !(baseRes.tokens[0] === "show" || (baseRes.tokens[0] === "do" && baseRes.tokens[1] === "show"))) {
      return { ok: false, rootMatched: baseRes.rootMatched, error: formatCaretError(trimmed, "|", baseRes.tokens.length) };
    }

    return { ok: true, expanded: baseRes.expanded + pipeSuffix, tokens: baseRes.tokens, rootMatched: baseRes.rootMatched };
  }

  function expandAgainstRoot(initialRoot, mainPart, mode, allowSubmodeJump) {
    let root = initialRoot;
    const tokens = tokenizeIos(mainPart);
    if (!tokens.length) {
      return { ok: false, rootMatched: false, error: formatCaretError(mainPart, "|", 0) };
    }

    const strictOpts = { strict: true };

    // Authentic IOS submode-jump: e.g., typing "int g0/0" or "line vty 0 15" from config-router / config-vlan / config-acl
    if (allowSubmodeJump) {
      const firstTest = matchKeyInNode(root, tokens[0], strictOpts);
      if (firstTest.kind === "none" && mode.startsWith("config-")) {
        const globalTest = matchKeyInNode(IOS_TREES.config, tokens[0], strictOpts);
        if (globalTest.kind === "literal" && SUBMODE_JUMP_KEYS.has(globalTest.key)) {
          root = IOS_TREES.config;
        }
      }
    }

    let node = root;
    let rootMatched = false;
    let lastCr = false;
    let allowRestOfLine = false;
    let allowHostOrV6 = false;
    const expanded = [];

    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      if (allowRestOfLine) {
        expanded.push(tok);
        continue;
      }
      if (!node) {
        return { ok: false, rootMatched, badToken: tok, error: formatCaretError(mainPart, tok, i) };
      }
      const stepOpts = { strict: true, allowHostOrV6 };
      let m = matchKeyInNode(node, tok, stepOpts);
      if (m.kind === "ambiguous" && i + 1 < tokens.length) {
        const nextTok = tokens[i + 1];
        const viable = m.matches.filter((cand) => {
          const sub = node[cand] && node[cand].sub;
          if (!sub) return false;
          const nm = matchKeyInNode(sub, nextTok, stepOpts);
          return nm.kind !== "none";
        });
        if (viable.length === 1) {
          m = { kind: "literal", key: viable[0], entry: node[viable[0]] };
        }
      }
      if (m.kind === "ambiguous") {
        return { ok: false, rootMatched, error: `% Ambiguous command: "${mainPart}" (matches: ${m.matches.join(", ")})` };
      }
      if (m.kind === "literal") {
        if (i === 0) rootMatched = true;
        if (/^(ping|traceroute|telnet|ssh|connect)$/i.test(m.key)) allowHostOrV6 = true;
        expanded.push(m.key);
        lastCr = Boolean(m.entry.cr);
        node = m.entry.sub || null;
      } else if (m.kind === "placeholder") {
        if (i === 0) rootMatched = true;
        expanded.push(tok);
        lastCr = Boolean(m.entry.cr);
        if (m.key === "<text>") allowRestOfLine = true;
        node = m.entry.sub || null;
      } else {
        return { ok: false, rootMatched, badToken: tok, error: formatCaretError(mainPart, tok, i) };
      }
    }

    if (!lastCr) {
      return { ok: false, rootMatched, error: "% Incomplete command." };
    }

    return { ok: true, expanded: expanded.join(" "), tokens: expanded, rootMatched };
  }

  window.CISCO_IOS_CLI = {
    trees: IOS_TREES,
    resolveContext,
    expandCommand,
    tokenizeIos,
  };
})();
