const configs = {
  router: {
    "router-nat": {
      title: "NAT (Network Address Translation)",
      desc: `NAT ใช้แปลง Private IP ภายในองค์กรเป็น Public IP เมื่อออกอินเทอร์เน็ต
ช่วยให้เครือข่ายภายในสามารถใช้ IP ซ้ำกันได้และซ่อน IP ภายในจากภายนอก
เหมาะสำหรับองค์กรที่มีอินเทอร์เน็ตหลายเครื่องและต้องการประหยัด Public IP.`,
      config: `
interface g0/0
 ip address 192.168.1.1 255.255.255.0
 ip nat inside
 no shutdown
!
interface g0/1
 ip address 203.0.113.1 255.255.255.0
 ip nat outside
 no shutdown

!
ip nat inside source list 1 interface g0/1 overload
access-list 1 permit 192.168.1.0 0.0.0.255`
    },
    "router-dhcp": {
      title: "DHCP Server",
      desc: `Router สามารถทำหน้าที่เป็น DHCP Server แจก IP อัตโนมัติให้ Client
ช่วยลดงานการตั้งค่า IP ด้วยตัวเอง, ตั้ง Default Gateway, DNS
เหมาะกับเครือข่ายที่ต้องการความสะดวกและง่ายต่อการจัดการ.`,
      config: `
ip dhcp pool LAN_POOL
 network 192.168.1.0 255.255.255.0
 default-router 192.168.1.1
 dns-server 8.8.8.8
!
interface g0/0
 ip address 192.168.1.1 255.255.255.0
 no shutdown`
    },
    "router-hsrp": {
      title: "HSRP (Hot Standby Router Protocol)",
      desc: `HSRP ใช้สร้าง Default Gateway Redundant สำหรับ LAN
Router ตัวหนึ่งเป็น Active, อีกตัวเป็น Standby หาก Active ล่ม Standby จะรับหน้าที่แทน
ช่วยให้เครือข่ายไม่ล่มเมื่อ Gateway มีปัญหา.`,
      config: `
interface g0/0
 ip address 192.168.1.1 255.255.255.0
 no shutdown
 standby 1 ip 192.168.1.254
 standby 1 priority 110
 standby 1 preempt
!
interface g0/1
 ip address 192.168.2.1 255.255.255.0
 standby 1 ip 192.168.2.254
 no shutdown
`
    },
    "router-acl": {
      title: "ACL (Access Control List)",
      desc: `ACL ใช้ควบคุมการเข้าถึงเครือข่าย
สามารถกำหนดว่า IP, เครือข่าย, หรือ Protocol ใดสามารถเข้า-ออกได้
ช่วยเพิ่มความปลอดภัยและจัดการ Traffic ได้อย่างมีประสิทธิภาพ.`,
      config: `access-list 100 permit ip 192.168.1.0 0.0.0.255 any
access-list 100 deny ip any any
!
interface g0/0
 ip access-group 100 in
 no shutdown
`
    }
  },

  switch: {
    "switch-svi": {
      title: "SVI (Switched Virtual Interface)",
      desc: `SVI ใช้สร้าง Interface บน Switch Layer 3 เพื่อให้ VLAN สามารถ Routing ได้
เหมาะกับองค์กรที่ต้องการสื่อสารข้าม VLAN โดยไม่ต้องใช้ Router เพิ่ม.`,
      config: `
interface vlan 10
 ip address 192.168.10.1 255.255.255.0
 no shutdown`
    },
    "switch-spanning-tree": {
      title: "Spanning-Tree Protocol",
      desc: `Spanning-Tree ป้องกัน Loop ใน Layer 2 Network
เลือกเส้นทางที่ดีที่สุดและปิด Port ที่เป็น Loop อัตโนมัติ
ช่วยให้เครือข่ายไม่เกิด Broadcast Storm.`,
      config: `spanning-tree mode rapid-pvst
spanning-tree vlan 10 priority 24576`
    },
    "switch-etherchannel": {
      title: "EtherChannel",
      desc: `EtherChannel รวมหลาย Physical Link เป็น Logical Link
ช่วยเพิ่ม Bandwidth และ Redundancy ระหว่าง Switch
เหมาะกับการเชื่อมต่อ Switch หลายตัวและต้องการเสถียรภาพสูง.`,
      config: `
interface range g0/1 - 2
 channel-group 1 mode active
 no shutdown
!
interface port-channel 1
 switchport mode trunk`
    },
    "switch-vlan": {
      title: "VLAN Configuration",
      desc: `VLAN ใช้แบ่งเครือข่ายออกเป็น Logical Network
ช่วยเพิ่มความปลอดภัยและแยก Traffic ให้เป็นระเบียบ
เหมาะกับองค์กรที่มีหลายแผนก.`,
      config: `
vlan 10
 name SALES
vlan 20
 name HR
!
interface g0/1
 switchport mode access
 switchport access vlan 10
 no shutdown
!
interface g0/2
 switchport mode access
 switchport access vlan 20
 no shutdown
`
    }
  },

  ap: {
    "ap-ssid": {
      title: "Single SSID Setup",
      desc: `สร้าง SSID เพื่อให้ผู้ใช้งานเชื่อมต่อ Wireless Network
สามารถตั้ง Guest Mode, Security, และ Authentication
เหมาะกับองค์กรที่ต้องการ Wireless แบบพื้นฐาน.`,
      config: `
interface dot11radio 0
 ssid MyWiFi
 authentication open
 guest-mode
 no shutdown`
    },
    "ap-multi": {
      title: "Multi-SSID with VLAN and DHCP",
      desc: `AP สามารถสร้างหลาย SSID และแมปแต่ละ SSID ไปยัง VLAN ต่าง ๆ
แจก IP ผ่าน DHCP เพื่อแยกเครือข่ายของผู้ใช้งาน, อุปกรณ์ IoT หรือ Guest
ช่วยจัดการความปลอดภัยและ Traffic ได้ดีขึ้น.`,
      config: `
interface dot11radio 0
 ssid Staff_WiFi
 vlan 10
 no shutdown
!
interface dot11radio 1
 ssid Guest_WiFi
 vlan 20
 no shutdown`
    }
  }
};