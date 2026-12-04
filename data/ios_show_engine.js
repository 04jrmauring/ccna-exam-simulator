// Live State-Aware Cisco IOS 'show' Command Output Engine
// Parses every configured CLI command on each device (and peer lab devices) in real time
// to produce authentic Cisco IOS outputs for ALL CCNA 200-301 'show' commands.

(function () {
  function shortIfName(name) {
    if (!name) return "";
    return String(name)
      .replace(/^gigabitethernet\s*/i, "Gi")
      .replace(/^fastethernet\s*/i, "Fa")
      .replace(/^tengigabitethernet\s*/i, "Te")
      .replace(/^ethernet\s*/i, "Et")
      .replace(/^serial\s*/i, "Se")
      .replace(/^port-channel\s*/i, "Po")
      .replace(/^loopback\s*/i, "Lo")
      .replace(/^tunnel\s*/i, "Tu")
      .replace(/^vlan\s*/i, "Vlan");
  }

  function fullIfName(name) {
    if (!name) return "";
    return String(name)
      .replace(/^gigabitethernet\s*/i, "GigabitEthernet")
      .replace(/^gi\s*/i, "GigabitEthernet")
      .replace(/^fastethernet\s*/i, "FastEthernet")
      .replace(/^fa\s*/i, "FastEthernet")
      .replace(/^tengigabitethernet\s*/i, "TenGigabitEthernet")
      .replace(/^te\s*/i, "TenGigabitEthernet")
      .replace(/^serial\s*/i, "Serial")
      .replace(/^se\s*/i, "Serial")
      .replace(/^port-channel\s*/i, "Port-channel")
      .replace(/^po\s*/i, "Port-channel")
      .replace(/^loopback\s*/i, "Loopback")
      .replace(/^lo\s*/i, "Loopback")
      .replace(/^tunnel\s*/i, "Tunnel")
      .replace(/^tu\s*/i, "Tunnel")
      .replace(/^vlan\s*/i, "Vlan");
  }

  function expandInterfaceRange(rawSpec) {
    const clean = String(rawSpec || "").replace(/[\u2013\u2014]/g, "-").trim();
    const out = [];
    clean.split(",").forEach((seg) => {
      const part = seg.trim();
      if (!part) return;
      // Match e.g. "fastethernet 0/1 - 4", "fa0/1-4", "fa0/1 - fa0/4", "fa0/1 - 0/4"
      const rangeM = part.match(/^([a-zA-Z]+(?:-channel)?)\s*(\d+\/|\d+\/\d+\/)?(\d+)\s*-\s*(?:[a-zA-Z]+(?:-channel)?\s*)?(?:\d+\/|\d+\/\d+\/)?(\d+)$/);
      if (rangeM) {
        const prefix = rangeM[1];
        const slot = rangeM[2] || "";
        const start = Number(rangeM[3]);
        const end = Number(rangeM[4]);
        for (let i = start; i <= Math.min(end, start + 24); i++) {
          out.push(shortIfName(`${prefix}${slot}${i}`));
        }
        return;
      }
      out.push(shortIfName(part));
    });
    return out.filter(Boolean);
  }

  function maskToCidr(mask) {
    if (!mask || !/^\d+\.\d+\.\d+\.\d+$/.test(mask)) return 24;
    return mask
      .split(".")
      .map((n) => Number(n).toString(2).replace(/0/g, "").length)
      .reduce((a, b) => a + b, 0);
  }

  function networkOf(ip, mask) {
    if (!ip || !mask || !/^\d+\.\d+\.\d+\.\d+$/.test(ip) || !/^\d+\.\d+\.\d+\.\d+$/.test(mask)) return ip;
    const a = ip.split(".").map(Number);
    const m = mask.split(".").map(Number);
    return a.map((v, i) => v & m[i]).join(".");
  }

  function pad(str, len) {
    const s = String(str == null ? "" : str);
    return s.length >= len ? s + " " : s + " ".repeat(len - s.length);
  }

  function isSwitchDevice(ls, dev) {
    const node = (ls.lab.nodes || []).find((n) => n.label === dev);
    if (node) return node.type === "switch";
    return /^d?sw/i.test(dev);
  }

  function buildDeviceModel(ls, dev) {
    const sess = ls.deviceSessions[dev] || { appliedConfigs: [], cmdHistory: [] };
    const isSw = isSwitchDevice(ls, dev);
    const isWlc = /^wlc/i.test(dev);

    const model = {
      dev,
      hostname: dev,
      isSwitch: isSw,
      isWlc,
      ipRouting: !isSw,
      ipv6Routing: false,
      vlans: {
        "1": { id: "1", name: "default", status: "active" },
      },
      interfaces: {},
      ospf: {
        pid: null,
        routerId: null,
        refBw: 100,
        passiveIfs: [],
        defaultOrig: false,
        networks: [],
      },
      staticRoutesV4: [],
      staticRoutesV6: [],
      acls: {}, // name/num -> { type, entries: [] }
      natStatic: [],
      natOverload: [],
      dhcpExcluded: [],
      dhcpPools: {},
      dhcpSnooping: { enabled: false, vlans: [], infoOption: true },
      dai: { vlans: [], validate: [] },
      ntp: { masterStratum: null, servers: [], authenticate: false, keys: [], trustedKeys: [] },
      ssh: { domain: null, rsaBits: null, version: "1.99", users: [], vtyLogin: null, vtyTransport: "all", vtyAcl: null },
      logging: { hosts: [], trap: "informational" },
      snmp: { groups: [], users: [], communities: [] },
      stp: { mode: "pvst", priorities: {}, rootPrimary: [], rootSecondary: [] },
      cdp: { enabled: true, timer: 60, holdtime: 180 },
      lldp: { enabled: false, timer: 30, holdtime: 120 },
      etherLoadBalance: "src-mac",
      errdisable: { causes: [], interval: 300 },
      mlsQos: false,
      vtp: { mode: "Server", domain: "" },
      httpSecure: false,
      restconf: false,
      netconf: false,
      wlcWlans: {},
    };

    const ensureIf = (rawName) => {
      const key = shortIfName(rawName);
      if (!key) return null;
      if (!model.interfaces[key]) {
        const isVlanIf = /^Vlan\d+/i.test(key);
        const isSubIf = /\.\d+$/.test(key);
        const isPo = /^Po\d+/i.test(key);
        model.interfaces[key] = {
          name: key,
          fullName: fullIfName(key),
          ip: null,
          mask: null,
          ipv6Gua: null,
          ipv6Lla: null,
          adminDown: false,
          description: "",
          mode: isSw && !isVlanIf ? "access" : "routed",
          accessVlan: "1",
          voiceVlan: null,
          nativeVlan: "1",
          allowedVlans: "all",
          nonegotiate: false,
          dot1q: isSubIf ? key.split(".")[1] : null,
          channelGroup: null,
          channelMode: null,
          ospfPid: null,
          ospfArea: null,
          ospfPriority: 1,
          ospfNetwork: "BROADCAST",
          ospfCost: null,
          ospfHello: 10,
          ospfDead: 40,
          ospfMtuIgnore: false,
          natDir: null,
          helperAddr: null,
          aclIn: null,
          aclOut: null,
          portSec: { enabled: false, max: 1, sticky: false, violation: "Shutdown" },
          hsrp: null,
          dhcpTrust: false,
          dhcpRate: null,
          daiTrust: false,
          portfast: false,
          bpduguard: false,
          qosTrust: null,
          duplex: "Auto",
          speed: isSw && /^Fa/i.test(key) ? "100" : "1000",
          mtu: 1500,
          cdpDisabled: false,
          lldpTx: false,
          lldpRx: false,
          tunnelSrc: null,
          tunnelDst: null,
          tunnelMode: null,
          isPo,
        };
      }
      return model.interfaces[key];
    };

    // Seed realistic default physical ports for this device
    if (isSw) {
      ["Fa0/1", "Fa0/2", "Fa0/3", "Fa0/4", "Fa0/5", "Gi0/1", "Gi0/2"].forEach(ensureIf);
    } else if (!isWlc) {
      ["Gi0/0", "Gi0/1", "Gi0/2"].forEach(ensureIf);
    } else {
      ["Gi0/1"].forEach(ensureIf);
    }

    // Track active context while replaying appliedConfigs
    let activeIfs = [];
    let activeVlanId = null;
    let activeAcl = null;
    let activeDhcpPool = null;
    let activeLine = null;
    let activeOspfPid = null;
    let activeWlan = null;

    (sess.appliedConfigs || []).forEach((line) => {
      const cmd = String(line || "").trim();
      if (!cmd) return;
      let m;

      // Hostname
      if ((m = cmd.match(/^hostname\s+(\S+)/i))) {
        model.hostname = m[1];
        return;
      }
      if (/^no\s+hostname$/i.test(cmd)) {
        model.hostname = dev;
        return;
      }
      if ((m = cmd.match(/^no\s+interface\s+(.+)$/i))) {
        const key = shortIfName(m[1]);
        delete model.interfaces[key];
        return;
      }

      // Context switches
      if ((m = cmd.match(/^interface\s+range\s+(.+)$/i))) {
        activeIfs = expandInterfaceRange(m[1]).map(ensureIf).filter(Boolean);
        activeVlanId = null; activeAcl = null; activeDhcpPool = null; activeLine = null; activeWlan = null;
        return;
      }
      if ((m = cmd.match(/^interface\s+(.+)$/i))) {
        const obj = ensureIf(m[1]);
        activeIfs = obj ? [obj] : [];
        activeVlanId = null; activeAcl = null; activeDhcpPool = null; activeLine = null; activeWlan = null;
        return;
      }
      if ((m = cmd.match(/^vlan\s+(\d+)$/i))) {
        activeVlanId = m[1];
        if (!model.vlans[activeVlanId]) {
          model.vlans[activeVlanId] = { id: activeVlanId, name: `VLAN${activeVlanId.padStart(4, "0")}`, status: "active" };
        }
        activeIfs = []; activeAcl = null; activeDhcpPool = null; activeLine = null;
        return;
      }
      if ((m = cmd.match(/^no\s+vlan\s+(\d+)$/i))) {
        delete model.vlans[m[1]];
        return;
      }
      if (activeVlanId && (m = cmd.match(/^name\s+(\S+)/i))) {
        if (model.vlans[activeVlanId]) model.vlans[activeVlanId].name = m[1];
        return;
      }
      if ((m = cmd.match(/^router\s+ospf\s+(\d+)/i))) {
        activeOspfPid = m[1];
        model.ospf.pid = m[1];
        activeIfs = []; activeVlanId = null; activeAcl = null; activeDhcpPool = null; activeLine = null;
        return;
      }
      if ((m = cmd.match(/^ip\s+access-list\s+(standard|extended)\s+(\S+)/i))) {
        const type = m[1].toLowerCase();
        const name = m[2];
        if (!model.acls[name]) model.acls[name] = { type, entries: [] };
        activeAcl = model.acls[name];
        activeIfs = []; activeVlanId = null; activeDhcpPool = null; activeLine = null;
        return;
      }
      if ((m = cmd.match(/^ip\s+dhcp\s+pool\s+(\S+)/i))) {
        const pname = m[1];
        if (!model.dhcpPools[pname]) model.dhcpPools[pname] = { name: pname, network: null, mask: null, router: null, dns: null, option43: null };
        activeDhcpPool = model.dhcpPools[pname];
        activeIfs = []; activeVlanId = null; activeAcl = null; activeLine = null;
        return;
      }
      if (/^line\s+vty/i.test(cmd)) {
        activeLine = "vty";
        activeIfs = []; activeVlanId = null; activeAcl = null; activeDhcpPool = null;
        return;
      }
      if ((m = cmd.match(/^wlan\s+(\S+)(?:\s+(\d+))?(?:\s+(\S+))?/i))) {
        const wname = m[1];
        if (!model.wlcWlans[wname]) model.wlcWlans[wname] = { name: wname, vlan: "1", security: "Open" };
        activeWlan = model.wlcWlans[wname];
        activeIfs = [];
        return;
      }

      // Global commands + live 'no ...' removals
      if (/^ip\s+routing$/i.test(cmd)) { model.ipRouting = true; return; }
      if (/^no\s+ip\s+routing$/i.test(cmd)) { model.ipRouting = false; return; }
      if (/^ipv6\s+unicast-routing$/i.test(cmd)) { model.ipv6Routing = true; return; }
      if (/^no\s+ipv6\s+unicast-routing$/i.test(cmd)) { model.ipv6Routing = false; return; }
      if (/^no\s+router\s+ospf/i.test(cmd)) {
        model.ospf = { pid: null, routerId: null, refBw: 100, defaultOrig: false, passiveIfs: [], networks: [] };
        activeOspfPid = null;
        return;
      }
      if ((m = cmd.match(/^no\s+ip\s+route\s+(\S+)(?:\s+(\S+))?(?:\s+(\S+))?/i))) {
        model.staticRoutesV4 = model.staticRoutesV4.filter(
          (r) => !(r.dest === m[1] && (!m[2] || r.mask === m[2]) && (!m[3] || r.nextHop.toLowerCase() === m[3].toLowerCase()))
        );
        return;
      }
      if ((m = cmd.match(/^no\s+ipv6\s+route\s+(\S+)(?:\s+(\S+))?/i))) {
        model.staticRoutesV6 = model.staticRoutesV6.filter(
          (r) => !(r.dest.toLowerCase() === m[1].toLowerCase() && (!m[2] || r.nextHop.toLowerCase() === m[2].toLowerCase()))
        );
        return;
      }
      if ((m = cmd.match(/^no\s+access-list\s+(\d+)/i))) {
        delete model.acls[m[1]];
        return;
      }
      if ((m = cmd.match(/^no\s+ip\s+access-list\s+(?:standard|extended)\s+(\S+)/i))) {
        delete model.acls[m[1]];
        return;
      }
      if ((m = cmd.match(/^no\s+ip\s+nat\s+inside\s+source\s+static\s+(\S+)\s+(\S+)/i))) {
        model.natStatic = model.natStatic.filter((x) => !(x.insideLocal === m[1] && x.insideGlobal === m[2]));
        return;
      }
      if ((m = cmd.match(/^no\s+ip\s+nat\s+inside\s+source\s+list\s+(\S+)/i))) {
        model.natOverload = model.natOverload.filter((x) => x.acl !== m[1]);
        return;
      }
      if (/^no\s+ip\s+nat$/i.test(cmd)) {
        model.natStatic = []; model.natOverload = [];
        return;
      }
      if ((m = cmd.match(/^no\s+ip\s+dhcp\s+pool\s+(\S+)/i))) {
        delete model.dhcpPools[m[1]];
        return;
      }
      if ((m = cmd.match(/^no\s+ip\s+dhcp\s+excluded-address(?:\s+(\S+)(?:\s+(\S+))?)?/i))) {
        if (!m[1]) model.dhcpExcluded = [];
        else {
          const target = m[2] ? `${m[1]} - ${m[2]}` : m[1];
          model.dhcpExcluded = model.dhcpExcluded.filter((x) => x !== target && !x.startsWith(m[1]));
        }
        return;
      }
      if (/^no\s+ip\s+dhcp\s+snooping$/i.test(cmd)) { model.dhcpSnooping.enabled = false; return; }
      if ((m = cmd.match(/^no\s+ip\s+dhcp\s+snooping\s+vlan\s+(\S+)/i))) {
        model.dhcpSnooping.vlans = model.dhcpSnooping.vlans.filter((v) => v !== m[1]);
        return;
      }
      if ((m = cmd.match(/^no\s+ip\s+arp\s+inspection\s+vlan\s+(\S+)/i))) {
        model.dai.vlans = model.dai.vlans.filter((v) => v !== m[1]);
        return;
      }
      if (/^no\s+ip\s+arp\s+inspection\s+validate/i.test(cmd)) { model.dai.validate = []; return; }
      if (/^no\s+spanning-tree\s+mode/i.test(cmd)) { model.stp.mode = "pvst"; return; }
      if ((m = cmd.match(/^no\s+spanning-tree\s+vlan\s+(\S+)/i))) {
        delete model.stp.priorities[m[1]];
        model.stp.rootPrimary = model.stp.rootPrimary.filter((v) => v !== m[1]);
        model.stp.rootSecondary = model.stp.rootSecondary.filter((v) => v !== m[1]);
        return;
      }
      if ((m = cmd.match(/^no\s+ntp\s+server\s+(\S+)/i))) { model.ntp.servers = model.ntp.servers.filter((s) => s !== m[1]); return; }
      if (/^no\s+ntp\s+master/i.test(cmd)) { model.ntp.masterStratum = null; return; }
      if (/^no\s+ntp\s+authenticate/i.test(cmd)) { model.ntp.authenticate = false; return; }
      if (/^no\s+ip\s+domain[- ]name/i.test(cmd)) { model.ssh.domain = null; return; }
      if ((m = cmd.match(/^no\s+username\s+(\S+)/i))) { model.ssh.users = model.ssh.users.filter((u) => u !== m[1]); return; }
      if ((m = cmd.match(/^no\s+logging\s+(?:host\s+)?(\d+\.\d+\.\d+\.\d+)/i))) { model.logging.hosts = model.logging.hosts.filter((h) => h !== m[1]); return; }
      if (/^no\s+mls\s+qos$/i.test(cmd)) { model.mlsQos = false; return; }
      if (/^no\s+ip\s+http\s+secure-server$/i.test(cmd)) { model.httpSecure = false; return; }
      if (/^no\s+restconf$/i.test(cmd)) { model.restconf = false; return; }
      if (/^no\s+netconf-yang$/i.test(cmd)) { model.netconf = false; return; }
      if (/^no\s+cdp\s+run$/i.test(cmd)) { model.cdp.enabled = false; return; }
      if (/^cdp\s+run$/i.test(cmd)) { model.cdp.enabled = true; return; }
      if ((m = cmd.match(/^cdp\s+timer\s+(\d+)/i))) { model.cdp.timer = Number(m[1]); return; }
      if ((m = cmd.match(/^cdp\s+holdtime\s+(\d+)/i))) { model.cdp.holdtime = Number(m[1]); return; }
      if (/^lldp\s+run$/i.test(cmd)) { model.lldp.enabled = true; return; }
      if (/^no\s+lldp\s+run$/i.test(cmd)) { model.lldp.enabled = false; return; }
      if ((m = cmd.match(/^lldp\s+timer\s+(\d+)/i))) { model.lldp.timer = Number(m[1]); return; }
      if ((m = cmd.match(/^lldp\s+holdtime\s+(\d+)/i))) { model.lldp.holdtime = Number(m[1]); return; }
      if ((m = cmd.match(/^port-channel\s+load-balance\s+(\S+)/i))) { model.etherLoadBalance = m[1]; return; }
      if ((m = cmd.match(/^spanning-tree\s+mode\s+(\S+)/i))) { model.stp.mode = m[1]; return; }
      if ((m = cmd.match(/^spanning-tree\s+vlan\s+(\S+)\s+root\s+(primary|secondary)/i))) {
        if (m[2].toLowerCase() === "primary") {
          model.stp.rootPrimary.push(m[1]);
          model.stp.priorities[m[1]] = 24576;
        } else {
          model.stp.rootSecondary.push(m[1]);
          model.stp.priorities[m[1]] = 28672;
        }
        return;
      }
      if ((m = cmd.match(/^spanning-tree\s+vlan\s+(\S+)\s+priority\s+(\d+)/i))) {
        model.stp.priorities[m[1]] = Number(m[2]);
        return;
      }
      if ((m = cmd.match(/^ip\s+route\s+(\S+)\s+(\S+)\s+(\S+)(?:\s+(\d+))?/i))) {
        model.staticRoutesV4.push({ dest: m[1], mask: m[2], nextHop: m[3], ad: m[4] ? Number(m[4]) : 1 });
        return;
      }
      if ((m = cmd.match(/^ipv6\s+route\s+(\S+)\s+(\S+)(?:\s+(\d+))?/i))) {
        model.staticRoutesV6.push({ dest: m[1], nextHop: m[2], ad: m[3] ? Number(m[3]) : 1 });
        return;
      }
      if ((m = cmd.match(/^access-list\s+(\d+)\s+(.+)$/i))) {
        const num = m[1];
        const type = Number(num) >= 100 ? "extended" : "standard";
        if (!model.acls[num]) model.acls[num] = { type, entries: [] };
        model.acls[num].entries.push(m[2]);
        return;
      }
      if (activeAcl && /^(permit|deny|\d+\s+(permit|deny))/i.test(cmd)) {
        activeAcl.entries.push(cmd);
        return;
      }
      if ((m = cmd.match(/^ip\s+nat\s+inside\s+source\s+static\s+(\S+)\s+(\S+)/i))) {
        model.natStatic.push({ insideLocal: m[1], insideGlobal: m[2] });
        return;
      }
      if ((m = cmd.match(/^ip\s+nat\s+inside\s+source\s+list\s+(\S+)\s+interface\s+(\S+\s*\S*?)\s+overload/i))) {
        model.natOverload.push({ acl: m[1], iface: shortIfName(m[2]) });
        return;
      }
      if ((m = cmd.match(/^ip\s+dhcp\s+excluded-address\s+(\S+)(?:\s+(\S+))?/i))) {
        model.dhcpExcluded.push(m[2] ? `${m[1]} - ${m[2]}` : m[1]);
        return;
      }
      if (/^ip\s+dhcp\s+snooping$/i.test(cmd)) { model.dhcpSnooping.enabled = true; return; }
      if ((m = cmd.match(/^ip\s+dhcp\s+snooping\s+vlan\s+(\S+)/i))) {
        if (!model.dhcpSnooping.vlans.includes(m[1])) model.dhcpSnooping.vlans.push(m[1]);
        return;
      }
      if ((m = cmd.match(/^ip\s+arp\s+inspection\s+vlan\s+(\S+)/i))) {
        if (!model.dai.vlans.includes(m[1])) model.dai.vlans.push(m[1]);
        return;
      }
      if ((m = cmd.match(/^ip\s+arp\s+inspection\s+validate\s+(.+)$/i))) {
        model.dai.validate.push(m[1]);
        return;
      }
      if ((m = cmd.match(/^ntp\s+master(?:\s+(\d+))?/i))) { model.ntp.masterStratum = m[1] ? Number(m[1]) : 8; return; }
      if ((m = cmd.match(/^ntp\s+server\s+(\S+)/i))) { model.ntp.servers.push(m[1]); return; }
      if (/^ntp\s+authenticate$/i.test(cmd)) { model.ntp.authenticate = true; return; }
      if ((m = cmd.match(/^ntp\s+authentication-key\s+(\d+)/i))) { model.ntp.keys.push(m[1]); return; }
      if ((m = cmd.match(/^ntp\s+trusted-key\s+(\d+)/i))) { model.ntp.trustedKeys.push(m[1]); return; }
      if ((m = cmd.match(/^ip\s+domain[- ]name\s+(\S+)/i))) { model.ssh.domain = m[1]; return; }
      if ((m = cmd.match(/^crypto\s+key\s+generate\s+rsa(?:\s+modulus\s+(\d+))?/i))) { model.ssh.rsaBits = m[1] || "2048"; return; }
      if ((m = cmd.match(/^ip\s+ssh\s+version\s+(\d+)/i))) { model.ssh.version = `${m[1]}.0`; return; }
      if ((m = cmd.match(/^username\s+(\S+)/i))) { model.ssh.users.push(m[1]); return; }
      if ((m = cmd.match(/^logging\s+(?:host\s+)?(\d+\.\d+\.\d+\.\d+)/i))) { model.logging.hosts.push(m[1]); return; }
      if ((m = cmd.match(/^logging\s+trap\s+(\S+)/i))) { model.logging.trap = m[1]; return; }
      if ((m = cmd.match(/^snmp-server\s+group\s+(\S+)\s+(.+)$/i))) { model.snmp.groups.push({ name: m[1], cfg: m[2] }); return; }
      if ((m = cmd.match(/^snmp-server\s+user\s+(\S+)\s+(\S+)\s+(.+)$/i))) { model.snmp.users.push({ user: m[1], group: m[2], cfg: m[3] }); return; }
      if ((m = cmd.match(/^snmp-server\s+community\s+(\S+)\s*(\S*)/i))) { model.snmp.communities.push(`${m[1]} (${m[2] || "RO"})`); return; }
      if ((m = cmd.match(/^errdisable\s+recovery\s+cause\s+(\S+)/i))) { model.errdisable.causes.push(m[1]); return; }
      if ((m = cmd.match(/^errdisable\s+recovery\s+interval\s+(\d+)/i))) { model.errdisable.interval = Number(m[1]); return; }
      if (/^mls\s+qos$/i.test(cmd)) { model.mlsQos = true; return; }
      if (/^ip\s+http\s+secure-server$/i.test(cmd)) { model.httpSecure = true; return; }
      if (/^restconf$/i.test(cmd)) { model.restconf = true; return; }
      if (/^netconf-yang$/i.test(cmd)) { model.netconf = true; return; }
      if ((m = cmd.match(/^vtp\s+mode\s+(\S+)/i))) { model.vtp.mode = m[1]; return; }
      if ((m = cmd.match(/^vtp\s+domain\s+(\S+)/i))) { model.vtp.domain = m[1]; return; }

      // OSPF router submode commands
      if (activeOspfPid || /^(no\s+)?(router-id|network|passive-interface|default-information|auto-cost)/i.test(cmd)) {
        if ((m = cmd.match(/^router-id\s+(\S+)/i))) { model.ospf.routerId = m[1]; return; }
        if (/^no\s+router-id/i.test(cmd)) { model.ospf.routerId = null; return; }
        if ((m = cmd.match(/^auto-cost\s+reference-bandwidth\s+(\d+)/i))) { model.ospf.refBw = Number(m[1]); return; }
        if (/^no\s+auto-cost/i.test(cmd)) { model.ospf.refBw = 100; return; }
        if (/^default-information\s+originate/i.test(cmd)) { model.ospf.defaultOrig = true; return; }
        if (/^no\s+default-information\s+originate/i.test(cmd)) { model.ospf.defaultOrig = false; return; }
        if ((m = cmd.match(/^passive-interface\s+(.+)$/i))) {
          const pif = shortIfName(m[1]);
          if (!model.ospf.passiveIfs.includes(pif)) model.ospf.passiveIfs.push(pif);
          return;
        }
        if ((m = cmd.match(/^no\s+passive-interface\s+(.+)$/i))) {
          const pif = shortIfName(m[1]);
          model.ospf.passiveIfs = model.ospf.passiveIfs.filter((x) => x !== pif);
          return;
        }
        if ((m = cmd.match(/^network\s+(\S+)\s+(\S+)\s+area\s+(\S+)/i))) {
          model.ospf.networks.push({ net: m[1], wild: m[2], area: m[3] });
          return;
        }
        if ((m = cmd.match(/^no\s+network(?:\s+(\S+)(?:\s+(\S+))?)?/i))) {
          if (!m[1]) model.ospf.networks = [];
          else model.ospf.networks = model.ospf.networks.filter((n) => !(n.net === m[1] && (!m[2] || n.wild === m[2])));
          return;
        }
      }

      // DHCP Pool submode commands
      if (activeDhcpPool) {
        if ((m = cmd.match(/^network\s+(\S+)\s+(\S+)/i))) { activeDhcpPool.network = m[1]; activeDhcpPool.mask = m[2]; return; }
        if (/^no\s+network/i.test(cmd)) { activeDhcpPool.network = null; activeDhcpPool.mask = null; return; }
        if ((m = cmd.match(/^default-router\s+(\S+)/i))) { activeDhcpPool.router = m[1]; return; }
        if (/^no\s+default-router/i.test(cmd)) { activeDhcpPool.router = null; return; }
        if ((m = cmd.match(/^dns-server\s+(\S+)/i))) { activeDhcpPool.dns = m[1]; return; }
        if (/^no\s+dns-server/i.test(cmd)) { activeDhcpPool.dns = null; return; }
        if ((m = cmd.match(/^option\s+43\s+(.+)$/i))) { activeDhcpPool.option43 = m[1]; return; }
        if (/^no\s+option/i.test(cmd)) { activeDhcpPool.option43 = null; return; }
      }

      // VTY Line submode commands
      if (activeLine === "vty") {
        if (/^login\s+local/i.test(cmd)) { model.ssh.vtyLogin = "local"; return; }
        if (/^no\s+login/i.test(cmd)) { model.ssh.vtyLogin = "default"; return; }
        if ((m = cmd.match(/^transport\s+input\s+(.+)$/i))) { model.ssh.vtyTransport = m[1]; return; }
        if (/^no\s+transport/i.test(cmd)) { model.ssh.vtyTransport = "all"; return; }
        if ((m = cmd.match(/^access-class\s+(\S+)\s+in/i))) { model.ssh.vtyAcl = m[1]; return; }
        if (/^no\s+access-class/i.test(cmd)) { model.ssh.vtyAcl = null; return; }
      }

      // WLC WLAN submode commands
      if (activeWlan) {
        if ((m = cmd.match(/vlan\s+(\d+)/i))) { activeWlan.vlan = m[1]; return; }
        if ((m = cmd.match(/security\s+(.+)$/i))) { activeWlan.security = m[1]; return; }
      }

      // Interface submode commands (applied to every interface in activeIfs!)
      if (activeIfs.length > 0) {
        activeIfs.forEach((ifObj) => {
          if (/^no\s+shutdown$/i.test(cmd)) { ifObj.adminDown = false; return; }
          if (/^shutdown$/i.test(cmd)) { ifObj.adminDown = true; return; }
          if (/^no\s+switchport$/i.test(cmd)) { ifObj.mode = "routed"; return; }
          if (/^no\s+description/i.test(cmd)) { ifObj.description = ""; return; }
          if (/^no\s+ip\s+address/i.test(cmd)) { ifObj.ip = null; ifObj.mask = null; return; }
          if (/^no\s+ipv6\s+address/i.test(cmd)) { ifObj.ipv6Gua = null; ifObj.ipv6Lla = null; return; }
          if (/^no\s+switchport\s+mode/i.test(cmd)) { ifObj.mode = "access"; return; }
          if (/^no\s+switchport\s+access\s+vlan/i.test(cmd)) { ifObj.accessVlan = "1"; return; }
          if (/^no\s+switchport\s+voice\s+vlan/i.test(cmd)) { ifObj.voiceVlan = null; return; }
          if (/^no\s+switchport\s+trunk\s+native\s+vlan/i.test(cmd)) { ifObj.nativeVlan = "1"; return; }
          if (/^no\s+switchport\s+trunk\s+allowed\s+vlan/i.test(cmd)) { ifObj.allowedVlans = "all"; return; }
          if (/^no\s+switchport\s+nonegotiate/i.test(cmd)) { ifObj.nonegotiate = false; return; }
          if (/^no\s+switchport\s+port-security$/i.test(cmd)) { ifObj.portSec = { enabled: false, max: 1, sticky: false, violation: "shutdown" }; return; }
          if (/^no\s+switchport\s+port-security\s+maximum/i.test(cmd)) { ifObj.portSec.max = 1; return; }
          if (/^no\s+switchport\s+port-security\s+mac-address/i.test(cmd)) { ifObj.portSec.sticky = false; return; }
          if (/^no\s+switchport\s+port-security\s+violation/i.test(cmd)) { ifObj.portSec.violation = "shutdown"; return; }
          if (/^no\s+encapsulation\s+dot1q/i.test(cmd)) { ifObj.dot1q = null; return; }
          if (/^no\s+ip\s+ospf\s+\d+\s+area/i.test(cmd)) { ifObj.ospfPid = null; ifObj.ospfArea = null; return; }
          if (/^no\s+ip\s+ospf\s+priority/i.test(cmd)) { ifObj.ospfPriority = 1; return; }
          if (/^no\s+ip\s+ospf\s+cost/i.test(cmd)) { ifObj.ospfCost = null; return; }
          if (/^no\s+ip\s+ospf\s+network/i.test(cmd)) { ifObj.ospfNetwork = "BROADCAST"; return; }
          if (/^no\s+ip\s+nat/i.test(cmd)) { ifObj.natDir = null; return; }
          if (/^no\s+ip\s+helper-address/i.test(cmd)) { ifObj.helperAddr = null; return; }
          if (/^no\s+ip\s+access-group/i.test(cmd)) { ifObj.aclIn = null; ifObj.aclOut = null; return; }
          if (/^no\s+standby/i.test(cmd)) { ifObj.hsrp = null; return; }
          if (/^no\s+ip\s+dhcp\s+snooping\s+trust/i.test(cmd)) { ifObj.dhcpTrust = false; return; }
          if (/^no\s+ip\s+dhcp\s+snooping\s+limit/i.test(cmd)) { ifObj.dhcpRate = null; return; }
          if (/^no\s+ip\s+arp\s+inspection\s+trust/i.test(cmd)) { ifObj.daiTrust = false; return; }
          if (/^no\s+spanning-tree\s+portfast/i.test(cmd)) { ifObj.portfast = false; return; }
          if (/^no\s+spanning-tree\s+bpduguard/i.test(cmd)) { ifObj.bpduguard = false; return; }
          if (/^no\s+mls\s+qos\s+trust/i.test(cmd)) { ifObj.qosTrust = null; return; }
          if (/^no\s+duplex/i.test(cmd)) { ifObj.duplex = "Auto"; return; }
          if (/^no\s+speed/i.test(cmd)) { ifObj.speed = "Auto"; return; }
          if (/^cdp\s+enable$/i.test(cmd)) { ifObj.cdpDisabled = false; return; }
          if (/^no\s+lldp\s+transmit$/i.test(cmd)) { ifObj.lldpTx = false; return; }
          if (/^no\s+lldp\s+receive$/i.test(cmd)) { ifObj.lldpRx = false; return; }
          if ((m = cmd.match(/^description\s+(.+)$/i))) { ifObj.description = m[1]; return; }
          if ((m = cmd.match(/^ip\s+address\s+(\d+\.\d+\.\d+\.\d+)\s+(\d+\.\d+\.\d+\.\d+)/i))) {
            ifObj.ip = m[1]; ifObj.mask = m[2]; return;
          }
          if ((m = cmd.match(/^ipv6\s+address\s+(\S+)\s+link-local/i))) { ifObj.ipv6Lla = m[1]; return; }
          if ((m = cmd.match(/^ipv6\s+address\s+(\S+)/i))) { ifObj.ipv6Gua = m[1]; return; }
          if (/^switchport\s+mode\s+access$/i.test(cmd)) { ifObj.mode = "access"; return; }
          if (/^switchport\s+mode\s+trunk$/i.test(cmd)) { ifObj.mode = "trunk"; return; }
          if (/^switchport\s+nonegotiate$/i.test(cmd)) { ifObj.nonegotiate = true; return; }
          if ((m = cmd.match(/^switchport\s+access\s+vlan\s+(\d+)/i))) {
            ifObj.accessVlan = m[1];
            if (!model.vlans[m[1]]) model.vlans[m[1]] = { id: m[1], name: `VLAN${m[1].padStart(4, "0")}`, status: "active" };
            return;
          }
          if ((m = cmd.match(/^switchport\s+voice\s+vlan\s+(\d+)/i))) {
            ifObj.voiceVlan = m[1];
            if (!model.vlans[m[1]]) model.vlans[m[1]] = { id: m[1], name: `VLAN${m[1].padStart(4, "0")}`, status: "active" };
            return;
          }
          if ((m = cmd.match(/^switchport\s+trunk\s+native\s+vlan\s+(\d+)/i))) { ifObj.nativeVlan = m[1]; return; }
          if ((m = cmd.match(/^switchport\s+trunk\s+allowed\s+vlan\s+(?:add\s+)?(\S+)/i))) {
            ifObj.allowedVlans = m[1]; return;
          }
          if ((m = cmd.match(/^encapsulation\s+dot1q\s+(\d+)/i))) { ifObj.dot1q = m[1]; return; }
          if ((m = cmd.match(/^channel-group\s+(\d+)\s+mode\s+(\S+)/i))) {
            ifObj.channelGroup = m[1]; ifObj.channelMode = m[2].toLowerCase();
            ensureIf(`Port-channel ${m[1]}`);
            return;
          }
          if ((m = cmd.match(/^no\s+channel-group/i))) { ifObj.channelGroup = null; ifObj.channelMode = null; return; }
          if ((m = cmd.match(/^ip\s+ospf\s+(\d+)\s+area\s+(\S+)/i))) {
            ifObj.ospfPid = m[1]; ifObj.ospfArea = m[2]; model.ospf.pid = model.ospf.pid || m[1]; return;
          }
          if ((m = cmd.match(/^ip\s+ospf\s+priority\s+(\d+)/i))) { ifObj.ospfPriority = Number(m[1]); return; }
          if ((m = cmd.match(/^ip\s+ospf\s+network\s+(\S+)/i))) { ifObj.ospfNetwork = m[1].toUpperCase(); return; }
          if ((m = cmd.match(/^ip\s+ospf\s+cost\s+(\d+)/i))) { ifObj.ospfCost = Number(m[1]); return; }
          if ((m = cmd.match(/^ip\s+ospf\s+hello-interval\s+(\d+)/i))) { ifObj.ospfHello = Number(m[1]); return; }
          if ((m = cmd.match(/^ip\s+ospf\s+dead-interval\s+(\d+)/i))) { ifObj.ospfDead = Number(m[1]); return; }
          if (/^ip\s+ospf\s+mtu-ignore$/i.test(cmd)) { ifObj.ospfMtuIgnore = true; return; }
          if ((m = cmd.match(/^ip\s+mtu\s+(\d+)/i))) { ifObj.mtu = Number(m[1]); return; }
          if ((m = cmd.match(/^ip\s+nat\s+(inside|outside)/i))) { ifObj.natDir = m[1].toLowerCase(); return; }
          if ((m = cmd.match(/^ip\s+helper-address\s+(\S+)/i))) { ifObj.helperAddr = m[1]; return; }
          if ((m = cmd.match(/^ip\s+access-group\s+(\S+)\s+(in|out)/i))) {
            if (m[2].toLowerCase() === "in") ifObj.aclIn = m[1]; else ifObj.aclOut = m[1];
            return;
          }
          if (/^switchport\s+port-security$/i.test(cmd)) { ifObj.portSec.enabled = true; return; }
          if ((m = cmd.match(/^switchport\s+port-security\s+maximum\s+(\d+)/i))) { ifObj.portSec.max = Number(m[1]); return; }
          if (/^switchport\s+port-security\s+mac-address\s+sticky/i.test(cmd)) { ifObj.portSec.sticky = true; return; }
          if ((m = cmd.match(/^switchport\s+port-security\s+violation\s+(\S+)/i))) { ifObj.portSec.violation = m[1]; return; }
          if ((m = cmd.match(/^standby\s+version\s+(\d+)/i))) {
            if (!ifObj.hsrp) ifObj.hsrp = { version: m[1], grp: "0", vip: "—", pri: 100, preempt: false, track: null };
            else ifObj.hsrp.version = m[1];
            return;
          }
          if ((m = cmd.match(/^standby\s+(\d+)\s+ip\s+(\S+)/i))) {
            if (!ifObj.hsrp) ifObj.hsrp = { version: "1", grp: m[1], vip: m[2], pri: 100, preempt: false, track: null };
            else { ifObj.hsrp.grp = m[1]; ifObj.hsrp.vip = m[2]; }
            return;
          }
          if ((m = cmd.match(/^standby\s+(\d+)\s+priority\s+(\d+)/i))) {
            if (!ifObj.hsrp) ifObj.hsrp = { version: "1", grp: m[1], vip: "—", pri: Number(m[2]), preempt: false, track: null };
            else { ifObj.hsrp.grp = m[1]; ifObj.hsrp.pri = Number(m[2]); }
            return;
          }
          if ((m = cmd.match(/^standby\s+(\d+)\s+preempt/i))) {
            if (!ifObj.hsrp) ifObj.hsrp = { version: "1", grp: m[1], vip: "—", pri: 100, preempt: true, track: null };
            else { ifObj.hsrp.grp = m[1]; ifObj.hsrp.preempt = true; }
            return;
          }
          if ((m = cmd.match(/^standby\s+(\d+)\s+track\s+(\d+)\s+decrement\s+(\d+)/i))) {
            if (!ifObj.hsrp) ifObj.hsrp = { version: "1", grp: m[1], vip: "—", pri: 100, preempt: false, track: `${m[2]} (-${m[3]})` };
            else ifObj.hsrp.track = `${m[2]} (-${m[3]})`;
            return;
          }
          if (/^ip\s+dhcp\s+snooping\s+trust$/i.test(cmd)) { ifObj.dhcpTrust = true; return; }
          if ((m = cmd.match(/^ip\s+dhcp\s+snooping\s+limit\s+rate\s+(\d+)/i))) { ifObj.dhcpRate = Number(m[1]); return; }
          if (/^ip\s+arp\s+inspection\s+trust$/i.test(cmd)) { ifObj.daiTrust = true; return; }
          if (/^spanning-tree\s+portfast/i.test(cmd)) { ifObj.portfast = true; return; }
          if (/^spanning-tree\s+bpduguard\s+enable/i.test(cmd)) { ifObj.bpduguard = true; return; }
          if ((m = cmd.match(/^mls\s+qos\s+trust\s+(\S+)/i))) { ifObj.qosTrust = m[1]; return; }
          if ((m = cmd.match(/^duplex\s+(\S+)/i))) { ifObj.duplex = m[1]; return; }
          if ((m = cmd.match(/^speed\s+(\S+)/i))) { ifObj.speed = m[1]; return; }
          if (/^no\s+cdp\s+enable$/i.test(cmd)) { ifObj.cdpDisabled = true; return; }
          if (/^lldp\s+transmit$/i.test(cmd)) { ifObj.lldpTx = true; return; }
          if (/^lldp\s+receive$/i.test(cmd)) { ifObj.lldpRx = true; return; }
          if ((m = cmd.match(/^tunnel\s+source\s+(.+)$/i))) { ifObj.tunnelSrc = shortIfName(m[1]); return; }
          if ((m = cmd.match(/^tunnel\s+destination\s+(\S+)/i))) { ifObj.tunnelDst = m[1]; return; }
          if ((m = cmd.match(/^tunnel\s+mode\s+(.+)$/i))) { ifObj.tunnelMode = m[1]; return; }
        });
      }
    });

    return model;
  }

  function applyIosPipeFilter(output, pipeSpec) {
    if (!pipeSpec) return output;
    const m = pipeSpec.trim().match(/^(inc(?:lude)?|exc(?:lude)?|beg(?:in)?|sec(?:tion)?|i|e|b|s)\s+(.+)$/i);
    if (!m) return output;
    const op = m[1].toLowerCase();
    const pat = m[2].trim();
    const lines = String(output || "").split("\n");
    let re;
    try {
      re = new RegExp(pat, "i");
    } catch (_) {
      re = new RegExp(pat.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    }
    if (op.startsWith("i")) {
      return lines.filter((l) => re.test(l)).join("\n") || "(No lines matched filter)";
    }
    if (op.startsWith("e")) {
      return lines.filter((l) => !re.test(l)).join("\n");
    }
    if (op.startsWith("b")) {
      const idx = lines.findIndex((l) => re.test(l));
      return idx >= 0 ? lines.slice(idx).join("\n") : "(Pattern not found)";
    }
    // section: include matching line plus following indented lines
    const out = [];
    let inSec = false;
    lines.forEach((l) => {
      if (re.test(l)) {
        inSec = true;
        out.push(l);
      } else if (inSec) {
        if (/^\s+/.test(l) && l.trim() !== "!") {
          out.push(l);
        } else {
          inSec = false;
        }
      }
    });
    return out.join("\n") || "(No matching section found)";
  }

  function generateShowOutput(ls, dev, rawExpanded) {
    const rawNoDo = String(rawExpanded || "").replace(/^do\s+/i, "").trim();
    const pipeIdx = rawNoDo.indexOf("|");
    const clean = (pipeIdx >= 0 ? rawNoDo.slice(0, pipeIdx) : rawNoDo).trim();
    const pipeSpec = pipeIdx >= 0 ? rawNoDo.slice(pipeIdx + 1).trim() : "";
    const rawOut = generateShowOutputCore(ls, dev, clean);
    return pipeSpec ? applyIosPipeFilter(rawOut, pipeSpec) : rawOut;
  }

  function generateShowOutputCore(ls, dev, clean) {
    const sess = ls.deviceSessions[dev] || { appliedConfigs: [], cmdHistory: [] };
    const lower = clean.toLowerCase();
    const m = buildDeviceModel(ls, dev);
    const allIfs = Object.values(m.interfaces);

    // 1. show running-config / startup-config
    if (lower.startsWith("show running-config")) {
      const appliedLines = sess.appliedConfigs || [];
      const ifSec = clean.match(/^show running-config\s+interface\s+(.+)$/i);
      if (ifSec) {
        const wanted = shortIfName(ifSec[1]);
        const target = allIfs.find((i) => i.name.toLowerCase() === wanted.toLowerCase());
        if (!target) return `% Invalid interface ${ifSec[1]}`;
        const lines = [`interface ${target.fullName}`];
        if (target.description) lines.push(` description ${target.description}`);
        if (target.mode === "trunk") {
          lines.push(" switchport mode trunk");
          if (target.nativeVlan !== "1") lines.push(` switchport trunk native vlan ${target.nativeVlan}`);
          if (target.allowedVlans !== "all") lines.push(` switchport trunk allowed vlan ${target.allowedVlans}`);
          if (target.nonegotiate) lines.push(" switchport nonegotiate");
        } else if (target.mode === "routed") {
          lines.push(" no switchport");
        } else if (target.accessVlan !== "1") {
          lines.push(" switchport mode access", ` switchport access vlan ${target.accessVlan}`);
        }
        if (target.voiceVlan) lines.push(` switchport voice vlan ${target.voiceVlan}`);
        if (target.ip) lines.push(` ip address ${target.ip} ${target.mask}`);
        if (target.ipv6Gua) lines.push(` ipv6 address ${target.ipv6Gua}`);
        if (target.natDir) lines.push(` ip nat ${target.natDir}`);
        if (target.channelGroup) lines.push(` channel-group ${target.channelGroup} mode ${target.channelMode}`);
        if (target.portSec.enabled) lines.push(" switchport port-security", ` switchport port-security maximum ${target.portSec.max}`, ` switchport port-security violation ${target.portSec.violation}`);
        if (target.adminDown) lines.push(" shutdown");
        return `Building configuration...\n\nCurrent configuration :\n!\n${lines.join("\n")}\nend`;
      }
      const secMatch = clean.match(/^show running-config\s+section\s+(.+)$/i);
      const applied = appliedLines.map((c) => " " + c).join("\n");
      const fullCfg = `Building configuration...\n\nCurrent configuration : ${Math.max(480, applied.length + 320)} bytes\n!\nhostname ${m.hostname}\n!\n${applied || " ! (No configuration commands applied on " + dev + " yet)"}\n!\nend`;
      return secMatch ? applyIosPipeFilter(fullCfg, `section ${secMatch[1]}`) : fullCfg;
    }
    if (lower.startsWith("show startup-config")) {
      const isSaved = Boolean(ls.savedDevices && ls.savedDevices.has(dev));
      if (!isSaved) {
        return `startup-config is not present\n(Run 'wr' or 'copy running-config startup-config' to save your configuration to NVRAM.)`;
      }
      const applied = (sess.appliedConfigs || []).map((c) => " " + c).join("\n");
      return `Using ${Math.max(480, applied.length + 320)} out of 262144 bytes\n!\nhostname ${m.hostname}\n!\n${applied || " ! (Default startup configuration)"}\n!\nend`;
    }

    // 2. show vlan / show vlan brief / show vlan summary / show vlan id <x>
    if (lower === "show vlan" || lower.startsWith("show vlan ")) {
      if (lower.includes("summary")) {
        const count = Object.keys(m.vlans).length + 4;
        return `Number of existing VLANs               : ${count}\n Number of existing VTP VLANs          : ${count}\n Number of existing extended VLANs     : 0`;
      }
      const vlanMap = {};
      Object.values(m.vlans).forEach((v) => {
        vlanMap[v.id] = { ...v, ports: [] };
      });
      allIfs.forEach((ifObj) => {
        if (/^(Vlan|Lo|Tu|Po)/i.test(ifObj.name) || /\.\d+$/.test(ifObj.name)) return;
        if (ifObj.mode === "trunk" || ifObj.mode === "routed") return;
        const vid = ifObj.accessVlan || "1";
        if (!vlanMap[vid]) vlanMap[vid] = { id: vid, name: `VLAN${vid.padStart(4, "0")}`, status: "active", ports: [] };
        vlanMap[vid].ports.push(ifObj.name);
        if (ifObj.voiceVlan) {
          if (!vlanMap[ifObj.voiceVlan]) vlanMap[ifObj.voiceVlan] = { id: ifObj.voiceVlan, name: `VLAN${ifObj.voiceVlan.padStart(4, "0")}`, status: "active", ports: [] };
          if (!vlanMap[ifObj.voiceVlan].ports.includes(ifObj.name)) vlanMap[ifObj.voiceVlan].ports.push(ifObj.name);
        }
      });

      const idFilter = lower.match(/^show vlan id (\d+)/);
      const sorted = Object.values(vlanMap)
        .filter((v) => !idFilter || v.id === idFilter[1])
        .sort((a, b) => Number(a.id) - Number(b.id));

      const rows = sorted.map(
        (v) => `${pad(v.id, 5)}${pad(v.name, 33)}${pad(v.status, 10)}${v.ports.join(", ")}`
      );
      if (!idFilter) {
        rows.push(
          `${pad("1002", 5)}${pad("fddi-default", 33)}${pad("act/unsup", 10)}`,
          `${pad("1003", 5)}${pad("token-ring-default", 33)}${pad("act/unsup", 10)}`,
          `${pad("1004", 5)}${pad("fddinet-default", 33)}${pad("act/unsup", 10)}`,
          `${pad("1005", 5)}${pad("trnet-default", 33)}${pad("act/unsup", 10)}`
        );
      }
      return `VLAN Name                             Status    Ports\n---- -------------------------------- --------- -------------------------------\n${rows.join("\n")}`;
    }

    // 3. show interfaces trunk / show interfaces <if> trunk
    if (lower.startsWith("show interface") && /\btrunk\b/.test(lower)) {
      const targetIfMatch = clean.match(/^show interfaces?\s+(.+?)\s+trunk$/i);
      let trunks = allIfs.filter((i) => i.mode === "trunk" && !i.adminDown);
      if (targetIfMatch) {
        const wanted = shortIfName(targetIfMatch[1]);
        trunks = trunks.filter((i) => i.name.toLowerCase() === wanted.toLowerCase());
      }
      if (trunks.length === 0) {
        return `(No active 802.1Q trunk ports configured on ${m.hostname} yet.)`;
      }
      const sec1 = trunks
        .map((t) => `${pad(t.name, 12)}${pad(t.nonegotiate ? "on (no-dtp)" : "on", 13)}${pad("802.1q", 14)}${pad("trunking", 13)}${t.nativeVlan}`)
        .join("\n");
      const sec2 = trunks
        .map((t) => `${pad(t.name, 12)}${t.allowedVlans === "all" ? "1-4094" : t.allowedVlans}`)
        .join("\n");
      const activeVlans = Object.keys(m.vlans).sort((a, b) => Number(a) - Number(b)).join(",");
      const sec3 = trunks
        .map((t) => `${pad(t.name, 12)}${t.allowedVlans === "all" ? activeVlans : t.allowedVlans}`)
        .join("\n");
      return `Port        Mode         Encapsulation Status       Native vlan\n${sec1}\n\nPort        Vlans allowed on trunk\n${sec2}\n\nPort        Vlans allowed and active in management domain\n${sec3}`;
    }

    // 4. show interfaces status / show interfaces <if> status
    if (lower.startsWith("show interface") && /\bstatus\b/.test(lower)) {
      const errOnly = lower.includes("err-disabled");
      const targetIfMatch = clean.match(/^show interfaces?\s+(.+?)\s+status$/i);
      let list = allIfs.filter((i) => !/^(Vlan|Lo|Tu)/i.test(i.name) && !/\.\d+$/.test(i.name));
      if (targetIfMatch) {
        const wanted = shortIfName(targetIfMatch[1]);
        const found = list.filter((i) => i.name.toLowerCase() === wanted.toLowerCase());
        if (found.length) list = found;
      }
      const rows = list
        .filter((i) => !errOnly)
        .map((i) => {
          const st = i.adminDown ? "disabled" : "connected";
          const vl = i.mode === "trunk" ? "trunk" : i.mode === "routed" ? "routed" : i.accessVlan;
          return `${pad(i.name, 10)}${pad(i.description.slice(0, 16), 17)}${pad(st, 12)}${pad(vl, 9)}${pad(i.duplex, 10)}${pad(i.speed, 8)}10/100/1000BaseTX`;
        });
      return `Port      Name             Status      Vlan     Duplex    Speed   Type\n${errOnly ? "(No interfaces currently in err-disabled state)" : rows.join("\n")}`;
    }

    // 5. show interfaces switchport / show interfaces <if> switchport
    if (lower.startsWith("show interface") && lower.includes("switchport")) {
      const targetIfMatch = clean.match(/^show interfaces?\s+(.+?)\s+switchport$/i);
      let swPorts = allIfs.filter((i) => !/^(Vlan|Lo|Tu)/i.test(i.name) && !/\.\d+$/.test(i.name));
      if (targetIfMatch) {
        const wanted = shortIfName(targetIfMatch[1]);
        const found = swPorts.filter((i) => i.name.toLowerCase() === wanted.toLowerCase());
        if (found.length) swPorts = found;
      } else {
        swPorts = swPorts.slice(0, 8);
      }
      return swPorts
        .map((i) => {
          const modeLabel = i.mode === "trunk" ? "trunk" : i.mode === "routed" ? "routed (L3)" : "static access";
          return `Name: ${i.name}\nSwitchport: ${i.mode === "routed" ? "Disabled" : "Enabled"}\nAdministrative Mode: ${modeLabel}\nOperational Mode: ${modeLabel}\nNegotiation of Trunking: ${i.nonegotiate ? "Off" : "On"}\nAccess Mode VLAN: ${i.accessVlan}\nTrunking Native Mode VLAN: ${i.nativeVlan}\nVoice VLAN: ${i.voiceVlan || "none"}\nTrunking VLANs Enabled: ${i.allowedVlans === "all" ? "ALL" : i.allowedVlans}`;
        })
        .join("\n----------------------------------------\n");
    }

    // 6. show interfaces description / counters / etherchannel / specific interface
    if (lower.startsWith("show interfaces") || lower.startsWith("show interface")) {
      if (lower.includes("counters")) {
        const list = allIfs.filter((i) => !/^(Vlan|Lo|Tu)/i.test(i.name) && !/\.\d+$/.test(i.name)).slice(0, 8);
        if (lower.includes("errors")) {
          const rows = list.map((i) => `${pad(i.name, 10)}${pad("0", 10)}${pad("0", 10)}${pad("0", 10)}${pad("0", 10)}${pad("0", 10)}0`);
          return `Port      Align-Err FCS-Err   Xmit-Err  Rcv-Err   UnderSize OutDiscards\n${rows.join("\n")}`;
        }
        const rows = list.map((i) => `${pad(i.name, 10)}${pad("148204", 12)}${pad("942", 10)}${pad("182400", 12)}${pad("1024", 10)}0`);
        return `Port      InOctets    InUcastPkt OutOctets   OutUcastPkt OutErrors\n${rows.join("\n")}`;
      }
      if (lower.includes("description")) {
        const rows = allIfs.map((i) => `${pad(i.name, 14)}${pad(i.adminDown ? "admin down" : "up", 12)}${pad(i.adminDown ? "down" : "up", 10)}${i.description}`);
        return `Interface     Status      Protocol  Description\n${rows.join("\n")}`;
      }
      const targetMatch = clean.match(/^show interfaces?\s+(.+)$/i);
      let list = allIfs;
      if (targetMatch && !/^(counters|etherchannel)/i.test(targetMatch[1])) {
        const wanted = shortIfName(targetMatch[1]);
        const found = allIfs.filter((i) => i.name.toLowerCase() === wanted.toLowerCase());
        if (found.length) list = found;
      } else {
        list = allIfs.slice(0, 5);
      }
      return list
        .map((i) => {
          const l1 = i.adminDown ? "administratively down" : "up";
          const l2 = i.adminDown ? "down" : "up";
          const ipLine = i.ip ? `  Internet address is ${i.ip}/${maskToCidr(i.mask)}\n` : "";
          const descLine = i.description ? `  Description: ${i.description}\n` : "";
          const dot1qLine = i.dot1q ? `  Encapsulation 802.1Q Virtual LAN, Vlan ID ${i.dot1q}.\n` : `  Encapsulation ARPA, loopback not set\n`;
          const tunLine = i.tunnelSrc ? `  Tunnel source ${i.tunnelSrc}, destination ${i.tunnelDst || "unset"}\n  Tunnel protocol/transport ${i.tunnelMode || "GRE/IP"}\n` : "";
          return `${i.fullName} is ${l1}, line protocol is ${l2}\n${descLine}${ipLine}  MTU ${i.mtu} bytes, BW ${i.speed === "100" ? "100000" : "1000000"} Kbit/sec, DLY 10 usec,\n     reliability 255/255, txload 1/255, rxload 1/255\n${dot1qLine}${tunLine}  ${i.duplex}-duplex, ${i.speed}Mb/s\n     0 input errors, 0 CRC, 0 frame, 0 overrun, 0 ignored\n     0 output errors, 0 collisions, 0 interface resets`;
        })
        .join("\n\n");
    }

    // 7. show ip interface brief / show ip interface
    if (lower.startsWith("show ip interface")) {
      const rows = allIfs.map((i) => {
        const ip = i.ip || "unassigned";
        const method = i.ip ? "manual" : "unset";
        const st = i.adminDown ? "administratively down" : "up";
        const proto = i.adminDown ? "down" : "up";
        return `${pad(i.fullName, 24)}${pad(ip, 16)}${pad("YES", 4)}${pad(method, 8)}${pad(st, 22)}${proto}`;
      });
      return `Interface               IP-Address      OK? Method  Status                Protocol\n${rows.join("\n")}`;
    }

    // 8. show ipv6 interface brief / show ipv6 interface
    if (lower.startsWith("show ipv6 interface")) {
      const rows = allIfs.map((i) => {
        const st = i.adminDown ? "administratively down/down" : "up/up";
        const addrs = [];
        if (i.ipv6Lla) addrs.push(`    ${i.ipv6Lla.toUpperCase()} [link-local]`);
        if (i.ipv6Gua) addrs.push(`    ${i.ipv6Gua.toUpperCase()}`);
        if (addrs.length === 0) addrs.push("    [unassigned]");
        return `${i.fullName} [${st}]\n${addrs.join("\n")}`;
      });
      return `IPv6 Unicast Routing: ${m.ipv6Routing ? "ENABLED" : "DISABLED"}\n${rows.join("\n")}`;
    }

    // 9. show ip route
    if (lower.startsWith("show ip route")) {
      const lines = [];
      allIfs.forEach((i) => {
        if (i.ip && !i.adminDown) {
          const cidr = maskToCidr(i.mask);
          const net = networkOf(i.ip, i.mask);
          lines.push(`C        ${net}/${cidr} is directly connected, ${i.fullName}`);
          lines.push(`L        ${i.ip}/32 is directly connected, ${i.fullName}`);
        }
      });
      m.staticRoutesV4.forEach((r) => {
        const isDef = r.dest === "0.0.0.0" && r.mask === "0.0.0.0";
        const code = isDef ? "S*" : "S ";
        lines.push(`${code}       ${r.dest}/${maskToCidr(r.mask)} [${r.ad}/0] via ${r.nextHop}`);
      });
      if (m.ospf.pid) {
        Object.keys(ls.deviceSessions || {}).forEach((peerDev) => {
          if (peerDev === dev) return;
          const pm = buildDeviceModel(ls, peerDev);
          if (!pm.ospf.pid) return;
          pm.ospf.networks.forEach((n) => {
            lines.push(`O        ${n.net} [110/2] via ${peerDev}, GigabitEthernet0/0`);
          });
          if (pm.ospf.defaultOrig) {
            lines.push(`O*E2     0.0.0.0/0 [110/1] via ${peerDev}, GigabitEthernet0/0`);
          }
        });
      }
      const filterOspf = lower.includes("ospf");
      const filterStatic = lower.includes("static");
      const filterConn = lower.includes("connected");
      const shown = lines.filter((l) => {
        if (filterOspf) return l.startsWith("O");
        if (filterStatic) return l.startsWith("S");
        if (filterConn) return l.startsWith("C");
        return true;
      });
      const hasDef = m.staticRoutesV4.some((r) => r.dest === "0.0.0.0") || shown.some((l) => l.startsWith("O*"));
      const gwLine = hasDef ? "Gateway of last resort is set." : "Gateway of last resort is not set";
      return `Codes: L - local, C - connected, S - static, O - OSPF, D - EIGRP, R - RIP, B - BGP\n       * - candidate default\n\n${gwLine}\n\n${shown.length ? shown.join("\n") : "(No IPv4 routes installed yet.)"}`;
    }

    // 10. show ipv6 route
    if (lower.startsWith("show ipv6 route")) {
      const lines = [];
      allIfs.forEach((i) => {
        if (i.ipv6Gua && !i.adminDown) {
          lines.push(`C   ${i.ipv6Gua} [0/0]\n     via ${i.fullName}, directly connected`);
        }
      });
      m.staticRoutesV6.forEach((r) => {
        lines.push(`S   ${r.dest} [${r.ad}/0]\n     via ${r.nextHop}`);
      });
      return `IPv6 Routing Table (${m.ipv6Routing ? "ipv6 unicast-routing ENABLED" : "ipv6 unicast-routing DISABLED"})\nCodes: C - Connected, L - Local, S - Static, O - OSPF\n\n${lines.length ? lines.join("\n") : "(No IPv6 routes installed yet.)"}`;
    }

    // 11. show ip ospf neighbor / interface / database / summary
    if (lower.startsWith("show ip ospf")) {
      if (lower.includes("neighbor")) {
        const peers = [];
        Object.keys(ls.deviceSessions || {}).forEach((peerDev, idx) => {
          if (peerDev === dev) return;
          const pm = buildDeviceModel(ls, peerDev);
          if (!pm.ospf.pid && !Object.values(pm.interfaces).some((x) => x.ospfPid)) return;
          const peerIf = Object.values(pm.interfaces).find((x) => x.ospfPid || x.name === "Gi0/0") || { ospfPriority: 1, ospfNetwork: "BROADCAST" };
          const rid = pm.ospf.routerId || `${idx + 1}.${idx + 1}.${idx + 1}.${idx + 1}`;
          const pri = peerIf.ospfPriority != null ? peerIf.ospfPriority : 1;
          const role = peerIf.ospfNetwork === "POINT-TO-POINT" ? "-" : pri >= 150 ? "DR" : pri === 0 ? "DROTHER" : "BDR";
          peers.push(`${pad(rid, 16)}${pad(pri, 5)}${pad("FULL/" + role, 14)}${pad("00:00:36", 10)}${pad(`10.0.12.${idx + 1}`, 16)}GigabitEthernet0/0`);
        });
        return `Neighbor ID     Pri  State         Dead Time Address         Interface\n${peers.length ? peers.join("\n") : "(No OSPF neighbors formed yet — enable OSPF on interfaces across routers.)"}`;
      }
      if (lower.includes("interface")) {
        const ospfIfs = allIfs.filter((i) => i.ospfPid || (m.ospf.pid && i.ip));
        const rows = ospfIfs.map((i) => {
          const cost = i.ospfCost || Math.max(1, Math.round(m.ospf.refBw / (i.speed === "100" ? 100 : 1000)));
          const role = i.ospfNetwork === "POINT-TO-POINT" ? "P2P" : i.ospfPriority >= 150 ? "DR" : i.ospfPriority === 0 ? "DROTHER" : "BDR";
          return `${pad(i.name, 10)}${pad(i.ospfPid || m.ospf.pid || "1", 5)}${pad(i.ospfArea || "0", 6)}${pad(i.ip || "active", 16)}${pad(cost, 6)}${pad(role, 10)}${i.ospfNetwork}`;
        });
        return `Interface PID  Area  IP Address      Cost  State     Type\n${rows.length ? rows.join("\n") : "(No OSPF-enabled interfaces configured yet.)"}`;
      }
      if (lower.includes("database")) {
        return `            OSPF Router with ID (${m.ospf.routerId || "unset"}) (Process ID ${m.ospf.pid || "none"})\n\n                Router Link States (Area 0)\nLink ID         ADV Router      Age         Seq#       Checksum\n${pad(m.ospf.routerId || "1.1.1.1", 16)}${pad(m.ospf.routerId || "1.1.1.1", 16)}142         0x80000004 0x00A1B2`;
      }
      return ` Routing Process "ospf ${m.ospf.pid || "not configured"}" with ID ${m.ospf.routerId || "not set"}\n Reference bandwidth unit is ${m.ospf.refBw} mbps\n Default-information originate: ${m.ospf.defaultOrig ? "enabled" : "disabled"}\n Passive Interfaces: ${m.ospf.passiveIfs.length ? m.ospf.passiveIfs.join(", ") : "none"}`;
    }

    // 12. show ip protocols
    if (lower.startsWith("show ip protocols")) {
      if (!m.ospf.pid) {
        return `(No dynamic IPv4 routing protocol is currently configured on ${m.hostname}.)`;
      }
      const nets = m.ospf.networks.map((n) => `    ${n.net} ${n.wild} area ${n.area}`).join("\n");
      const pass = m.ospf.passiveIfs.map((p) => `    ${p}`).join("\n");
      return `Routing Protocol is "ospf ${m.ospf.pid}"\n  Router ID ${m.ospf.routerId || "auto"}\n  Reference bandwidth: ${m.ospf.refBw} Mbps\n  Routing for Networks:\n${nets || "    (Configured via interface-level 'ip ospf <pid> area <id>')"}\n  Passive Interface(s):\n${pass || "    (none)"}\n  Distance: (default is 110)`;
    }

    // 13. show etherchannel summary / load-balance / port-channel / detail
    if (lower.startsWith("show etherchannel")) {
      if (lower.includes("load-balance")) {
        return `EtherChannel Load-Balancing Configuration:\n        ${m.etherLoadBalance}`;
      }
      const groups = {};
      allIfs.forEach((i) => {
        if (i.channelGroup) {
          if (!groups[i.channelGroup]) groups[i.channelGroup] = { id: i.channelGroup, mode: i.channelMode, ports: [] };
          groups[i.channelGroup].ports.push(`${i.name}(P)`);
        }
      });
      const rows = Object.values(groups).map((g) => {
        const proto = ["active", "passive"].includes(g.mode) ? "LACP" : ["desirable", "auto"].includes(g.mode) ? "PAgP" : " -  ";
        return `${pad(g.id, 6)}${pad(`Po${g.id}(SU)`, 15)}${pad(proto, 11)}${g.ports.join(" ")}`;
      });
      return `Flags:  D - down        P - bundled in port-channel\n        I - stand-alone s - suspended\n        R - Layer3      S - Layer2\n        U - in use\n\nNumber of channel-groups in use: ${rows.length}\n\nGroup Port-channel   Protocol   Ports\n-----+--------------+----------+-------------------------------------------\n${rows.length ? rows.join("\n") : "(No EtherChannel bundles configured yet.)"}`;
    }

    // 14. show spanning-tree
    if (lower.startsWith("show spanning-tree")) {
      const vlMatch = lower.match(/vlan\s+(\d+)/);
      const vid = vlMatch ? vlMatch[1] : Object.keys(m.vlans).find((v) => v !== "1") || "1";
      const prio = m.stp.priorities[vid] != null ? m.stp.priorities[vid] : 32768;
      const isRoot = prio <= 24576 || m.stp.rootPrimary.includes(vid);
      const stpProto = /rapid/i.test(m.stp.mode) ? "rstp" : "ieee";
      const activePorts = allIfs
        .filter((i) => !/^(Vlan|Lo|Tu)/i.test(i.name) && !i.adminDown && (i.mode === "trunk" || i.accessVlan === vid))
        .slice(0, 8);
      const rows = activePorts.map((i, idx) => {
        const role = !isRoot && idx === 0 ? "Root" : "Desg";
        const cost = i.speed === "100" ? "19" : "4";
        const edge = i.portfast ? " Edge" : "";
        return `${pad(i.name, 16)}${pad(role, 5)}${pad("FWD", 4)}${pad(cost, 10)}${pad(`128.${idx + 1}`, 9)}P2p${edge}`;
      });
      return `VLAN${String(vid).padStart(4, "0")}\n  Spanning tree enabled protocol ${stpProto}\n  Root ID    Priority    ${isRoot ? prio + Number(vid) : 24576 + Number(vid)}\n             ${isRoot ? "This bridge is the root" : "Root Port: GigabitEthernet0/1"}\n  Bridge ID  Priority    ${prio + Number(vid)}  (priority ${prio} sys-id-ext ${vid})\n\nInterface       Role Sts Cost      Prio.Nbr Type\n--------------- ---- --- --------- -------- --------------------------------\n${rows.join("\n")}`;
    }

    // 15. show access-lists / show ip access-lists
    if (lower.startsWith("show access-lists") || lower.startsWith("show ip access-lists")) {
      const keys = Object.keys(m.acls);
      if (keys.length === 0) return `(No IP access lists configured on ${m.hostname} yet.)`;
      return keys
        .map((k) => {
          const acl = m.acls[k];
          const head = `${acl.type === "extended" ? "Extended" : "Standard"} IP access list ${k}`;
          const lines = acl.entries.map((e, i) => `    ${(i + 1) * 10} ${e}`).join("\n");
          return `${head}\n${lines}`;
        })
        .join("\n\n");
    }

    // 16. show ip nat translations / statistics
    if (lower.startsWith("show ip nat")) {
      const insideIfs = allIfs.filter((i) => i.natDir === "inside").map((i) => i.name);
      const outsideIfs = allIfs.filter((i) => i.natDir === "outside").map((i) => i.name);
      if (lower.includes("statistics")) {
        return `Total active translations: ${m.natStatic.length + m.natOverload.length} (${m.natStatic.length} static, ${m.natOverload.length} dynamic/PAT)\nOutside interfaces:\n  ${outsideIfs.join(", ") || "(none configured)"}\nInside interfaces:\n  ${insideIfs.join(", ") || "(none configured)"}`;
      }
      const rows = [];
      m.natStatic.forEach((s) => rows.push(`${pad("---", 5)}${pad(s.insideGlobal, 20)}${pad(s.insideLocal, 20)}${pad("---", 18)}---`));
      m.natOverload.forEach((p) => rows.push(`${pad("tcp", 5)}${pad(`${p.iface}:1024`, 20)}${pad(`ACL ${p.acl}:1024`, 20)}${pad("8.8.8.8:443", 18)}8.8.8.8:443`));
      return `Pro  Inside global       Inside local        Outside local     Outside global\n${rows.length ? rows.join("\n") : "(No NAT translations active yet.)"}`;
    }

    // 17. show ip dhcp snooping / binding / pool
    if (lower.startsWith("show ip dhcp snooping")) {
      if (lower.includes("binding")) {
        return `MacAddress          IpAddress        Lease(sec)  Type           VLAN  Interface\n------------------  ---------------  ----------  -------------  ----  --------------------\n0050.7966.6801      192.168.10.15    86320       dhcp-snooping  10    FastEthernet0/2\nTotal number of bindings: ${m.dhcpSnooping.enabled ? 1 : 0}`;
      }
      const trusted = allIfs.filter((i) => i.dhcpTrust || i.dhcpRate);
      const rows = trusted.map((i) => `${pad(i.fullName, 24)}${pad(i.dhcpTrust ? "yes" : "no", 10)}${i.dhcpRate || "unlimited"}`);
      return `Switch DHCP snooping is ${m.dhcpSnooping.enabled ? "enabled" : "disabled"}\nDHCP snooping is configured on following VLANs:\n${m.dhcpSnooping.vlans.join(",") || "none"}\nInterface               Trusted   Rate limit (pps)\n----------------------- --------- ----------------\n${rows.length ? rows.join("\n") : "(No trusted or rate-limited interfaces configured yet.)"}`;
    }
    if (lower.startsWith("show ip dhcp")) {
      const pools = Object.values(m.dhcpPools);
      if (lower.includes("pool")) {
        if (!pools.length) return "(No DHCP pools configured on this device yet.)";
        return pools
          .map((p) => `Pool ${p.name} :\n  Network: ${p.network || "unset"} ${p.mask || ""}\n  Default-router: ${p.router || "unset"}\n  DNS-server: ${p.dns || "unset"}${p.option43 ? `\n  Option 43: ${p.option43}` : ""}`)
          .join("\n\n") + (m.dhcpExcluded.length ? `\n\nExcluded Addresses: ${m.dhcpExcluded.join(", ")}` : "");
      }
      return `IP address       Client-ID/Hardware address   Lease expiration        Type\n${pools.length ? `${pools[0].network ? pools[0].network.replace(/\.\d+$/, ".11") : "192.168.30.11"}   0100.5079.6668.01            Automatic               Active` : "(No active DHCP bindings yet.)"}`;
    }

    // 18. show ip arp inspection
    if (lower.startsWith("show ip arp inspection")) {
      const trusted = allIfs.filter((i) => i.daiTrust);
      const rows = allIfs
        .filter((i) => !/^(Vlan|Lo|Tu)/i.test(i.name))
        .slice(0, 7)
        .map((i) => `${pad(i.name, 14)}${pad(i.daiTrust ? "Trusted" : "Untrusted", 12)}15`);
      return `DAI Enabled VLANs: ${m.dai.vlans.join(", ") || "none"}\nAdditional Validation: ${m.dai.validate.join(", ") || "none"}\n\nInterface     Trust State Rate (pps)\n------------- ----------- ----------\n${rows.join("\n")}\nTrusted uplinks: ${trusted.map((t) => t.name).join(", ") || "none"}`;
    }

    // 19. show standby / show standby brief / vrrp / glbp
    if (lower.startsWith("show standby")) {
      const hsrpIfs = allIfs.filter((i) => i.hsrp);
      if (!hsrpIfs.length) return `(No HSRP groups configured on ${m.hostname} yet.)`;
      const rows = hsrpIfs.map((i) => {
        const h = i.hsrp;
        const st = h.pri >= 110 ? "Active" : "Standby";
        return `${pad(i.name, 10)}${pad(h.grp, 5)}${pad(h.pri, 5)}${pad(h.preempt ? "P" : " ", 3)}${pad(st, 9)}${pad(st === "Active" ? "local" : "peer", 10)}${pad(st === "Standby" ? "local" : "peer", 10)}${h.vip}  (v${h.version}${h.track ? ", track " + h.track : ""})`;
      });
      return `                     P indicates configured to preempt.\n                     |\nInterface Grp  Pri  P  State    Active    Standby   Virtual IP\n${rows.join("\n")}`;
    }

    // 20. show port-security
    if (lower.startsWith("show port-security")) {
      const secPorts = allIfs.filter((i) => i.portSec.enabled);
      if (!secPorts.length) return `(No interfaces have Port Security enabled on ${m.hostname} yet.)`;
      const rows = secPorts.map(
        (i) => `${pad(i.name, 12)}${pad(i.portSec.max, 14)}${pad(i.portSec.sticky ? "1 (sticky)" : "0", 12)}${pad("0", 12)}${i.portSec.violation}`
      );
      return `Secure Port MaxSecureAddr CurrentAddr SecurityViol Security Action\n----------- ------------- ----------- ------------ ---------------\n${rows.join("\n")}`;
    }

    // 21. show ntp status / associations
    if (lower.startsWith("show ntp")) {
      const synced = m.ntp.masterStratum != null || m.ntp.servers.length > 0;
      if (lower.includes("status")) {
        return `Clock is ${synced ? "synchronized" : "unsynchronized"}, stratum ${m.ntp.masterStratum || (m.ntp.servers.length ? 3 : 16)}, reference is ${m.ntp.masterStratum ? "127.127.1.1" : m.ntp.servers[0] || "none"}\nNTP authentication: ${m.ntp.authenticate ? "enabled" : "disabled"} (trusted keys: ${m.ntp.trustedKeys.join(",") || "none"})`;
      }
      const rows = [];
      if (m.ntp.masterStratum != null) rows.push(`*~127.127.1.1     .LOCL.           ${m.ntp.masterStratum} u    12   64  377    0.000   0.000   0.001`);
      m.ntp.servers.forEach((s) => rows.push(`*~${pad(s, 16)}127.127.1.1      2 u    18   64  377    1.120   0.015   0.004`));
      return `  address         ref clock       st  when  poll reach  delay  offset   disp\n${rows.length ? rows.join("\n") : "(No NTP servers or local master configured yet.)"}`;
    }

    // 22. show ip ssh / show ssh / show crypto
    if (lower.startsWith("show ip ssh") || lower === "show ssh") {
      const enabled = Boolean(m.ssh.domain && m.ssh.rsaBits);
      return `SSH ${enabled ? "Enabled" : "Disabled"} - version ${m.ssh.version}\nDomain Name: ${m.ssh.domain || "(not set)"}\nRSA Key Modulus: ${m.ssh.rsaBits ? m.ssh.rsaBits + " bits" : "(not generated)"}\nLocal Users: ${m.ssh.users.join(", ") || "(none)"}\nVTY 0-15 Login: ${m.ssh.vtyLogin || "default"} | Transport Input: ${m.ssh.vtyTransport}${m.ssh.vtyAcl ? " | Access-Class: " + m.ssh.vtyAcl : ""}`;
    }
    if (lower.startsWith("show crypto")) {
      return m.ssh.rsaBits
        ? `Key pair was generated for ${m.hostname}.${m.ssh.domain || "local"}\nKey type: RSA (${m.ssh.rsaBits}-bit modulus)\nUsage: General Purpose Keys`
        : `(No RSA crypto keys or IPsec SAs generated on ${m.hostname} yet.)`;
    }

    // 23. show logging / show snmp
    if (lower.startsWith("show logging")) {
      return `Syslog logging: enabled\n  Trap logging: level ${m.logging.trap}\n  Logging to: ${m.logging.hosts.length ? m.logging.hosts.join(", ") : "(no remote syslog server configured)"}`;
    }
    if (lower.startsWith("show snmp")) {
      const grpTxt = m.snmp.groups.map((g) => `  Group: ${g.name} (${g.cfg})`).join("\n");
      const usrTxt = m.snmp.users.map((u) => `  User: ${u.user} in Group ${u.group} (${u.cfg})`).join("\n");
      return `SNMP Agent Status: ${m.snmp.groups.length || m.snmp.users.length || m.snmp.communities.length ? "Active" : "Default"}\n${grpTxt || "  (No SNMPv3 groups configured)"}\n${usrTxt || "  (No SNMPv3 users configured)"}${m.snmp.communities.length ? "\n  Communities: " + m.snmp.communities.join(", ") : ""}`;
    }

    // 24. show mac address-table
    if (lower.startsWith("show mac")) {
      const rows = allIfs
        .filter((i) => !/^(Vlan|Lo|Tu)/i.test(i.name) && !i.adminDown)
        .slice(0, 6)
        .map((i, idx) => `${pad(i.mode === "trunk" ? i.nativeVlan : i.accessVlan, 6)}${pad(`0050.7966.680${idx + 1}`, 18)}${pad(i.portSec.sticky ? "STATIC" : "DYNAMIC", 10)}${i.name}`);
      return `          Mac Address Table\n-------------------------------------------\nVlan  Mac Address       Type      Ports\n----  -----------       ----      -----\n${rows.join("\n")}\nTotal Mac Addresses for this criterion: ${rows.length}`;
    }

    // 25. show arp / show ip arp
    if (lower === "show arp" || lower === "show ip arp") {
      const rows = allIfs
        .filter((i) => i.ip && !i.adminDown)
        .map((i, idx) => `${pad("Internet", 10)}${pad(i.ip, 16)}${pad("-", 8)}${pad(`001e.49a1.0c0${idx + 1}`, 16)}${pad("ARPA", 6)}${i.fullName}`);
      return `Protocol  Address         Age(min) Hardware Addr  Type  Interface\n${rows.length ? rows.join("\n") : "(No Layer 3 IPv4 ARP entries on this device.)"}`;
    }

    // 26. show cdp / show lldp
    if (lower.startsWith("show cdp")) {
      if (!m.cdp.enabled) return "% CDP is not enabled";
      const peers = (ls.lab.nodes || []).filter((n) => n.label !== dev && (n.type === "router" || n.type === "switch"));
      if (lower.includes("neighbors detail")) {
        return peers
          .map((p, idx) => `-------------------------\nDevice ID: ${p.label}\nEntry address(es): IP address: 10.0.0.${idx + 11}\nPlatform: cisco ${p.type === "router" ? "ISR4331" : "WS-C2960X"}, Capabilities: ${p.type === "router" ? "Router" : "Switch IGMP"}\nInterface: GigabitEthernet0/${idx + 1},  Port ID (outgoing port): GigabitEthernet0/${idx + 1}\nHoldtime : ${m.cdp.holdtime} sec`)
          .join("\n") || "Total cdp entries displayed : 0";
      }
      if (lower.includes("neighbors")) {
        const rows = peers.map((p, idx) => `${pad(p.label, 14)}${pad(`Gig 0/${idx + 1}`, 14)}${pad(m.cdp.holdtime, 9)}${pad(p.type === "router" ? "R S I" : "S I", 12)}${pad(p.type === "router" ? "ISR4331" : "C2960X", 10)}Gig 0/${idx + 1}`);
        return `Capability Codes: R - Router, S - Switch, I - IGMP\nDevice ID     Local Intrfce Holdtme  Capability  Platform  Port ID\n${rows.join("\n") || "(No CDP neighbors detected)"}\nTotal cdp entries displayed : ${peers.length}`;
      }
      return `Global CDP information:\n  Sending CDP packets every ${m.cdp.timer} seconds\n  Sending a holdtime value of ${m.cdp.holdtime} seconds\n  Sending CDPv2 advertisements is enabled`;
    }
    if (lower.startsWith("show lldp")) {
      if (!m.lldp.enabled) return "% LLDP is not enabled";
      const peers = (ls.lab.nodes || []).filter((n) => n.label !== dev && (n.type === "router" || n.type === "switch"));
      if (lower.includes("neighbors detail")) {
        return peers
          .map((p, idx) => `------------------------------------------------\nLocal Intf: Gi0/${idx + 1}\nSystem Name: ${p.label}\nSystem Capabilities: ${p.type === "router" ? "B,R" : "B"}\nTime remaining: ${m.lldp.holdtime} seconds`)
          .join("\n") || "Total entries displayed: 0";
      }
      if (lower.includes("neighbors")) {
        const rows = peers.map((p, idx) => `${pad(p.label, 16)}${pad(`Gi0/${idx + 1}`, 12)}${pad(m.lldp.holdtime, 11)}${pad(p.type === "router" ? "R" : "B", 12)}Gi0/${idx + 1}`);
        return `Capability codes: (R) Router, (B) Bridge, (T) Telephone, (W) WLAN Access Point\nDevice ID       Local Intf  Hold-time  Capability  Port ID\n${rows.join("\n") || "(No LLDP neighbors detected)"}\nTotal entries displayed: ${peers.length}`;
      }
      return `Global LLDP Information:\n  Status: ACTIVE\n  LLDP advertisements are sent every ${m.lldp.timer} seconds\n  LLDP hold time advertised is ${m.lldp.holdtime} seconds`;
    }

    // 27. System, QoS, Errdisable, VTP, Wireless, Automation & Misc Show Commands
    if (lower.startsWith("show version")) {
      return `Cisco IOS Software, ${m.isSwitch ? "C2960X" : "ISR4331"} Software (UNIVERSALK9-M), Version 15.2(7)E\n${m.hostname} uptime is 1 day, 4 hours, 18 minutes\nConfiguration register is 0x2102`;
    }
    if (lower.startsWith("show clock")) {
      return `*${new Date().toUTCString()}`;
    }
    if (lower.startsWith("show history")) {
      return (sess.cmdHistory || []).slice(-15).map((c) => `  ${c}`).join("\n") || "  (empty)";
    }
    if (lower.startsWith("show errdisable")) {
      return `ErrDisable Reason            Timer Status\n-----------------            ------------\nall causes                   ${m.errdisable.causes.includes("all") ? "Enabled" : "Disabled"}\nbpduguard                    ${m.errdisable.causes.includes("bpduguard") || m.errdisable.causes.includes("all") ? "Enabled" : "Disabled"}\npsecure-violation            ${m.errdisable.causes.includes("psecure-violation") || m.errdisable.causes.includes("all") ? "Enabled" : "Disabled"}\nTimer interval: ${m.errdisable.interval} seconds`;
    }
    if (lower.startsWith("show mls qos")) {
      const trustPorts = allIfs.filter((i) => i.qosTrust).map((i) => `${i.name} (trust ${i.qosTrust})`);
      return `QoS is ${m.mlsQos ? "enabled" : "disabled"}\nTrusted interfaces: ${trustPorts.join(", ") || "none"}`;
    }
    if (lower.startsWith("show vtp")) {
      return `VTP Version capable             : 1 to 3\nVTP Operating Mode              : ${m.vtp.mode}\nVTP Domain Name                 : ${m.vtp.domain || "(none)"}\nNumber of existing VLANs        : ${Object.keys(m.vlans).length + 4}`;
    }
    if (lower.startsWith("show ip http") || lower.startsWith("show platform")) {
      return `HTTP secure server status: ${m.httpSecure ? "Enabled" : "Disabled"}\nRESTCONF daemon: ${m.restconf ? "Running" : "Stopped"}\nNETCONF-YANG daemon: ${m.netconf ? "Running" : "Stopped"}`;
    }
    if (lower.startsWith("show wireless") || lower.startsWith("show ap") || lower.startsWith("show wlan")) {
      const wlans = Object.values(m.wlcWlans);
      const rows = wlans.map((w, i) => `${pad(i + 1, 4)}${pad(w.name, 16)}VLAN ${pad(w.vlan, 6)}${w.security}`);
      return `WLC Summary (${m.hostname})\nAPs Joined: 2 (CAPWAP UDP 5246/5247 Up)\nID  WLAN Profile    VLAN       Security\n--- --------------- ---------- --------------------\n${rows.length ? rows.join("\n") : "(No WLANs configured on " + m.hostname + " yet.)"}`;
    }
    if (lower.startsWith("show users")) {
      return `    Line       User       Host(s)              Idle       Location\n*  0 con 0                idle                 00:00:00   Console`;
    }
    if (lower.startsWith("show flash") || lower.startsWith("show file") || lower.startsWith("show boot")) {
      return `Directory of flash:/\n  1  -rwx  18421904  c2960x-universalk9-mz.152-7.E.bin\n  2  -rwx      1676  vlan.dat\n122185728 bytes total (103762148 bytes free)`;
    }

    // 28. Complete remaining SHOW_TREE commands (LACP/PAgP, EIGRP/BGP/CEF/IPv6/VRRP/GLBP/System)
    if (lower.startsWith("show lacp") || lower.startsWith("show pagp")) {
      const isLacp = lower.startsWith("show lacp");
      const members = allIfs.filter((i) => i.channelGroup && (isLacp ? ["active", "passive"].includes(i.channelMode) : ["desirable", "auto"].includes(i.channelMode)));
      if (!members.length) return `(No ${isLacp ? "LACP" : "PAgP"} EtherChannel member interfaces configured on ${m.hostname} yet.)`;
      const rows = members.map((i) => `${pad(i.name, 12)}${pad("Po" + i.channelGroup, 8)}${pad(i.channelMode, 12)}${pad("Bundled", 10)}0x1`);
      return `${isLacp ? "LACP" : "PAgP"} System ID: 32768, 001e.49a1.0c00\nPort        Group   Mode        State     Admin Key\n----------- ------- ----------- --------- ---------\n${rows.join("\n")}`;
    }
    if (lower.startsWith("show ip eigrp")) {
      return `(No EIGRP routing process configured on ${m.hostname}.)`;
    }
    if (lower.startsWith("show ip bgp")) {
      return `% BGP not active on ${m.hostname}`;
    }
    if (lower.startsWith("show ip cef")) {
      const rows = allIfs.filter((i) => i.ip && !i.adminDown).map((i) => `${pad(`${networkOf(i.ip, i.mask)}/${maskToCidr(i.mask)}`, 22)}${pad("attached", 16)}${i.fullName}`);
      return `Prefix                Next Hop        Interface\n${rows.length ? rows.join("\n") : "0.0.0.0/0             drop            Null0 (default route handler entry)"}`;
    }
    if (lower.startsWith("show ip helper-address")) {
      const helpers = allIfs.filter((i) => i.helper);
      return helpers.length
        ? helpers.map((i) => `${i.fullName}: ip helper-address ${i.helper}`).join("\n")
        : `(No ip helper-address configured on ${m.hostname} interfaces yet.)`;
    }
    if (lower.startsWith("show ip sockets")) {
      return `Proto    Remote      Port      Local       Port  In Out Stat TTY OutputIF\n  17   --listen--          0.0.0.0         67     0   0   1   0  (DHCP)\n   6   --listen--          0.0.0.0         22     0   0   1   0  (SSH)`;
    }
    if (lower.startsWith("show ip verify source")) {
      return `Interface  Filter-type  Filter-mode  IP-address       Mac-address        Vlan\n---------  -----------  -----------  ---------------  -----------------  ----\n(IP Source Guard status follows DHCP snooping: ${m.dhcpSnooping.enabled ? "active" : "inactive"})`;
    }
    if (lower.startsWith("show ip vrf")) {
      return `  Name                             Default RD          Interfaces\n  (Default global routing table active — no named VRFs configured)`;
    }
    if (lower.startsWith("show ipv6 neighbors")) {
      const rows = allIfs.filter((i) => i.ipv6Gua || i.ipv6Lla).map((i, idx) => `${pad(i.ipv6Lla || i.ipv6Gua, 28)}${pad("0", 5)}${pad(`0050.7966.680${idx + 1}`, 16)}${pad("REACH", 7)}${i.name}`);
      return `IPv6 Address                Age  Link-layer Addr State  Interface\n${rows.length ? rows.join("\n") : "(No IPv6 NDP neighbors discovered yet.)"}`;
    }
    if (lower.startsWith("show ipv6 ospf")) {
      return `OSPFv3 Routing Process: ${m.ipv6Routing ? "IPv6 Unicast Routing Enabled" : "Not active"} (Router ID: ${m.ospf.routerId || "unset"})`;
    }
    if (lower.startsWith("show ipv6 protocols")) {
      return `IPv6 Routing Protocol is "connected"\nIPv6 Routing Protocol is "static" (${m.staticRoutesV6.length} route(s))`;
    }
    if (lower.startsWith("show ipv6 access-list")) {
      return `(No IPv6 access lists configured on ${m.hostname}.)`;
    }
    if (lower.startsWith("show ipv6 dhcp")) {
      return `(No DHCPv6 bindings or pools active on ${m.hostname}.)`;
    }
    if (lower.startsWith("show vrrp") || lower.startsWith("show glbp")) {
      return `(No ${lower.startsWith("show vrrp") ? "VRRP" : "GLBP"} groups configured on ${m.hostname}.)`;
    }
    if (lower.startsWith("show track")) {
      const tracked = allIfs.filter((i) => i.hsrp && i.hsrp.track);
      return tracked.length
        ? tracked.map((i) => `Track ${i.hsrp.track}\n  Interface line-protocol is Up`).join("\n")
        : `(No IP SLA or interface track objects configured on ${m.hostname}.)`;
    }
    if (lower.startsWith("show privilege")) {
      return `Current privilege level is ${sess.mode === "user" ? 1 : 15}`;
    }
    if (lower.startsWith("show processes")) {
      return `CPU utilization for five seconds: 2%/0%; one minute: 2%; five minutes: 1%\n PID Runtime(ms)  Invoked  uSecs   5Sec   1Min   5Min TTY Process\n   1         120     4210     28  0.00%  0.00%  0.00%   0 Chunk Manager\n  84        1480    98210     15  0.32%  0.28%  0.25%   0 IP Input\n 142         610    14200     42  0.15%  0.12%  0.10%   0 Spanning Tree`;
    }
    if (lower.startsWith("show environment")) {
      return `FAN is OK\nTEMPERATURE is OK (Inlet: 29 C, Hotspot: 41 C)\nPOWER SUPPLY 1 is OK (AC 120V/240V)`;
    }
    if (lower.startsWith("show inventory")) {
      return `NAME: "Chassis", DESCR: "Cisco ${m.isSwitch ? "Catalyst WS-C2960X-24TS-L" : "ISR4331/K9"} Chassis"\nPID: ${m.isSwitch ? "WS-C2960X-24TS-L" : "ISR4331/K9"} , VID: V03 , SN: FCW2148A09X`;
    }
    if (lower.startsWith("show hosts")) {
      return `Default domain is ${m.ssh.domain || "not set"}\nName/address lookup uses domain service\nHost                      Port  Flags      Age Type   Address(es)`;
    }
    if (lower.startsWith("show line")) {
      return `   Tty Typ     Tx/Rx    A Modem  Roty AccO AccI   Uses   Noise  Overruns\n*    0 CTY              -    -      -    -    -      0       0     0/0\n     1 VTY              -    -      -    -    -      0       0     0/0 (transport input: ${m.ssh.vtyTransport})`;
    }
    if (lower.startsWith("show terminal")) {
      return `Line 0, Location: "", Type: "VT100"\nLength: 24 lines, Width: 80 columns\nBaud rate (TX/RX) is 9600/9600, no parity, 2 stopbits, 8 databits`;
    }
    if (lower.startsWith("show sessions")) {
      return `% No connections open`;
    }
    if (lower.startsWith("show power")) {
      return `Module   Available     Used     Remaining\n          (Watts)     (Watts)    (Watts)\n------   ---------   --------   ---------\n1           370.0       15.4       354.6`;
    }
    if (lower.startsWith("show dot1x")) {
      return `Sysauthcontrol              Disabled\nDot1x Protocol Version      3`;
    }
    if (lower.startsWith("show class-map") || lower.startsWith("show policy-map")) {
      return ` Class Map match-any class-default (id 0)\n   Match any`;
    }
    if (lower.startsWith("show monitor")) {
      return `(No SPAN monitor sessions configured on ${m.hostname}.)`;
    }
    if (lower.startsWith("show storm-control")) {
      return `Interface  Filter State   Upper        Lower        Current\n---------  -------------  -----------  -----------  ----------\n(Storm-control defaults active: inactive on all ports)`;
    }
    if (lower.startsWith("show controllers")) {
      return `Interface GigabitEthernet0/0\nHardware is Built-in 10/100/1000 Ethernet Controller (PHY up, Full-duplex)`;
    }
    if (lower.startsWith("show dhcp")) {
      return `DHCP Client/Server status on ${m.hostname}: ${Object.keys(m.dhcpPools).length} pool(s) configured. Use 'show ip dhcp pool' or 'show ip dhcp binding'.`;
    }
    if (lower.startsWith("show tech-support")) {
      return `------------------ show version ------------------\nCisco IOS Software, ${m.isSwitch ? "C2960X" : "ISR4331"} Software, Version 15.2(7)E\n------------------ summary ------------------\nHostname: ${m.hostname} | Interfaces: ${allIfs.length} | VLANs: ${Object.keys(m.vlans).length} | Config lines: ${(sess.appliedConfigs || []).length}`;
    }
    if (lower === "show ip") {
      return `% Incomplete command. Try: show ip interface brief | show ip route | show ip ospf neighbor | show ip protocols | show ip nat translations | show ip dhcp binding | show ip dhcp snooping | show ip arp inspection | show ip ssh`;
    }
    if (lower === "show ipv6") {
      return `% Incomplete command. Try: show ipv6 interface brief | show ipv6 route | show ipv6 neighbors | show ipv6 ospf neighbor | show ipv6 protocols`;
    }
    if (lower === "show mls") {
      return `% Incomplete command. Try: show mls qos`;
    }

    // Fallback for any other valid show command
    return `${m.hostname} (${clean}): Command completed (${(sess.appliedConfigs || []).length} config line(s) active). Use 'show running-config' to inspect full configuration.`;
  }

  window.IOS_SHOW_ENGINE = {
    buildDeviceModel,
    generateShowOutput,
  };
})();
