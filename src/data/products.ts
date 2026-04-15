export interface Product {
  id: string;
  name: string;
  category: string;
  tag?: string;
  desc: string;
  price: number;
  originalPrice?: number;
  image: string;
  variants: string[];
}

export const categories = [
  'All',
  'VooPoo',
  'Drag Series',
  'Argus Series',
  'Vinci Series',
  'V Series',
  'Doric Series',
  'Tanks & Pods',
  'Coils'
];

export const products: Product[] = [
  {
    id: "VOP-DRV10",
    name: "VooPoo Drag 5 Starter Kit with  U-Force X-Tank",
    category: "Drag Series",
    desc: "VooPoo Drag 5 is finally here! Featuring a durable zinc-alloy construction and leather exterior. Featuring a 0.96'' display screen and USB type-c charging port for faster charging capabilities the ...",
    price: 71.99,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-DRV10-2.jpg",
    variants: []
  },
  {
    id: "VOP-AGT20",
    name: "VooPoo Argus GT 2  200W Starter Kit",
    category: "Argus Series",
    desc: "Introducing the new Argus GT II Mod by VooPoo. The VooPoo Argus GT 2 Mod comes integrated with VooPoo's Gene TT 2.0 Chipset that can fire up to 200 Watts. With an IP68 rating the VooPoo Agus GT 2 i...",
    price: 79.99,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-AGT20-2.jpg",
    variants: []
  },
  {
    id: "VOP-AMT20",
    name: "VooPoo Argus MT 100W Starter Kit",
    category: "Argus Series",
    desc: "Introducing the new Argus MT by VooPoo. The VooPoo Argus MT Mod comes integrated with VooPoo's Gene TT 2.0 Chipset that can fire up to 100 Watts. With an IP68 rating the VooPoo Argus MT is construc...",
    price: 63.99,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-AMT20-2.jpg",
    variants: []
  },
  {
    id: "VOP-DRU10",
    name: "VooPoo DRAG 4 Starter Kit with UForce-L tank",
    category: "Drag Series",
    desc: "Introducing the all new Drag 4 Starter Kit by Voopoo. The VooPoo Drag 4 improves upon the  VooPoo Drag 3 Vape Kit. The VooPoo Drag 4 features an all new look with new powerful improvements. Requiri...",
    price: 71.99,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-DRU10-2.jpg",
    variants: []
  },
  {
    id: "VOP-DTX10",
    name: "VooPoo DRAG 3 with TPP-X Pod Tank Starter Kit",
    category: "Drag Series",
    desc: "The VooPoo Drag 3 improves upon the best selling VooPoo Drag series with new powerful upgrades and design improvements.The VooPoo Drag 3 is now powered by the upgraded Gene.Fan 2.0 chip which can f...",
    price: 63.99,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-DTX10-2.jpg",
    variants: []
  },
  {
    id: "VOP-AGT10",
    name: "VooPoo Argus GT 2 Mod",
    category: "Argus Series",
    desc: "Introducing the new Argus GT II Mod by VooPoo. The VooPoo Argus GT 2 Mod comes integrated with VooPoo's Gene TT 2.0 Chipset that can fire up to 200 Watts. With an IP68 rating the VooPoo Agus GT 2 i...",
    price: 63.99,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-AGT10-2.jpg",
    variants: []
  },
  {
    id: "VOP-DRE60",
    name: "VooPoo DRAG E60 60W Starter Kit",
    category: "Drag Series",
    desc: "VooPoo brings you a new addition to the VooPoo Drag Series the Drag E60. The new VooPoo Drag E60 is a compact and ultra portable Pod Mod Vape Kit that is constructed from durable metal alloy and fi...",
    price: 38.39,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-DRE60-2.jpg",
    variants: []
  },
  {
    id: "VOP-ARS30",
    name: "VooPoo Argus 2 Pro Pod System Vape Kit",
    category: "Argus Series",
    desc: "Discover the all new addition to VooPoo's Argus Series Vape Kits. The VooPoo Argus 2 Pro Pod System is a ultra-portable and compact vape kit that is constructed from durable metal alloy with a mech...",
    price: 39.99,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-ARS30-2.jpg",
    variants: []
  },
  {
    id: "VOP-H80S10",
    name: "VooPoo DRAG H80S 80W Starter Kit",
    category: "Drag Series",
    desc: "VooPoo brings you a new addition to the VooPoo Drag Series the Drag H80S. Paired with the all new PnP 2 Pod Tank the Drag H80S utilizes the PnP Replacement Atomizer head and capable of holding up t...",
    price: 43.99,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-H80S10-2.jpg",
    variants: []
  },
  {
    id: "VOP-DAG10",
    name: "VooPoo Drag S2 60W Vape Kit",
    category: "Drag Series",
    desc: "VooPoo brings you the newest addition to their Drag Series Vape Kits. The new Drag S2 is the latest pod mod vape kit that is designed based on their classic Drag Pod Mod design that comes equipped ...",
    price: 31.99,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-DAG10-2.jpg",
    variants: []
  },
  {
    id: "VOP-DAG20",
    name: "VooPoo Drag X2 80W Vape Kit",
    category: "Drag Series",
    desc: "VooPoo brings you the newest addition to their Drag Series Vape Kits. The new Drag X2 is the latest pod mod vape kit that is designed based on their classic Drag Pod Mod design that comes equipped ...",
    price: 31.19,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-DAG20-2.jpg",
    variants: []
  },
  {
    id: "VOP-ARS10",
    name: "VooPoo Argus Pod System Starter Kit",
    category: "Argus Series",
    desc: "Discover the all new addition to VooPoo's Argus Series Vape Kits. The VooPoo Argus Pod System is a ultra-portable and compact vape kit that is constructed from durable metal alloy and with a leathe...",
    price: 31.99,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-ARS10-2.jpg",
    variants: []
  },
  {
    id: "VOP-DRQ10",
    name: "VooPoo DRAG Q Pod System Starter Kit",
    category: "Drag Series",
    desc: "The VooPoo DRAG Q Pod System Vape Kit features a powerful and versatile pod system designed for the best Mouth-To-Lung Vape Experience. The DRAG Q is powered by a built-in battery capacity of 1250m...",
    price: 39.99,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-DRQ10-2.jpg",
    variants: []
  },
  {
    id: "VOP-DRN30",
    name: "VooPoo DRAG Nano 2 Pod System Starter Kit",
    category: "Drag Series",
    desc: "The All New VooPoo Drag Nano 2 is finally here. The Drag Nano 2 is a compact and portable all in one vape kit constructed from durable zinc-alloy metal. The Drag Nano 2 features a built-in 800mAh b...",
    price: 27.99,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-DRN30-2.jpg",
    variants: []
  },
  {
    id: "VOP-AGP10",
    name: "VooPoo Argus P1 Pod System Starter Kit",
    category: "Argus Series",
    desc: "Discover the all new addition to VooPoo's Argus Series Vape Kits. The VooPoo Argus P1 Pod System is a ultra-portable and compact vape kit that is constructed from durable metal alloy with a mechani...",
    price: 31.99,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-AGP10-2.jpg",
    variants: []
  },
  {
    id: "VOP-VNP10",
    name: "VooPoo Vinci 15W Pod System Starter Kit",
    category: "Vinci Series",
    desc: "The VooPoo Vinci Pod System is an incredibly compact pen-style vape starter kit that is easy to carry and use. The Vinci Pod features an incredibly lightweight design with a smooth aluminum alloy c...",
    price: 27.99,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-VNP10-2.jpg",
    variants: []
  },
  {
    id: "VOP-VRZ10",
    name: "VooPoo Vrizz 24W Vape Kit",
    category: "VooPoo",
    desc: "VooPoo brings you the VooPoo Vrizz 24W Vape Kit. Capable of firing up to 24 Watts the VooPoo Vrizz is designed to accommodate both freebase and salt based e-liquids. The Vrizz is also paired with t...",
    price: 23.19,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-VRZ10-2.jpg",
    variants: []
  },
  {
    id: "VOP-TPP10",
    name: "VooPoo TPP Pod Tank",
    category: "Tanks & Pods",
    desc: "The VooPoo TPP Pod Tank features a unique magnetic refill design allows you to refill and change coils with ease. The base is easily removed and secured magnetically without needing to twist or uns...",
    price: 15.99,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-TPP10-2.jpg",
    variants: []
  },
  {
    id: "VOP-FTO20",
    name: "VooPoo PnP Replacement Coil - Pack of 5",
    category: "Coils",
    desc: "Replacement coil atomizer heads for the VooPoo PnP Coils",
    price: 13.59,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-FTO20-2.jpg",
    variants: []
  },
  {
    id: "VOP-ITO20",
    name: "VooPoo ITO Replacement Coil - Pack of 5",
    category: "Coils",
    desc: "Replacement coil atomizer heads for the VooPoo Doric 20W Pod System Starter Kit & VooPoo ITO Pod Tank",
    price: 13.59,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-ITO20-2.jpg",
    variants: []
  },
  {
    id: "VOP-ARZ10",
    name: "VooPoo Argus Z Pod System Starter Kit",
    category: "Argus Series",
    desc: "Discover the all new addition to VooPoo's Argus Series Vape Kits. The VooPoo Argus Z Pod System is a ultra-portable and compact vape kit that is constructed from aluminum alloy. The VooPoo Argus Z ...",
    price: 20.79,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-ARZ10-2.jpg",
    variants: []
  },
  {
    id: "VOP-TPP20",
    name: "VooPoo TPP Replacement Coil - Pack of 3",
    category: "Coils",
    desc: "Replacement coil atomizer heads for the VooPoo TPP Coils",
    price: 13.59,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-TPP20-2.jpg",
    variants: []
  },
  {
    id: "VOP-VNP20",
    name: "VooPoo Vinci Pod Cartridge V2 - Pack of 3",
    category: "Vinci Series",
    desc: "Replacement empty cartridge and coil for the VooPoo Vinci Pod System Starter kit",
    price: 13.59,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-VNP20-2.jpg",
    variants: []
  },
  {
    id: "VOP-ARS20",
    name: "VooPoo Argus Pod Cartridge - Pack of 3",
    category: "Argus Series",
    desc: "VooPoo Argus Pod Cartridge - Pack of 3",
    price: 15.99,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-ARS20-2.jpg",
    variants: []
  },
  {
    id: "VOP-DAG30",
    name: "VooPoo PnP-X  Series Replacement Coil - Pack of 5",
    category: "Coils",
    desc: "The PnP-X series is a new platform for compatibility, but at present it is only compatible with DRAG S2 and DRAG X2 and is not compatible with products of the PnP platform.",
    price: 13.59,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-DAG30-2.jpg",
    variants: []
  },
  {
    id: "VOP-DOS10",
    name: "VooPoo Doric 20 SE Pod System Starter Kit",
    category: "Doric Series",
    desc: "Introducing the Doric 20 SE Pod System Starter kit from VooPoo. The VooPoo Doric SE Vape Kit is a portable buttonless pen-style pod system constructed from durable zinc-alloy metal. The VooPoo Dori...",
    price: 20.79,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-DOS10-2.jpg",
    variants: []
  },
  {
    id: "VOP-DAG40",
    name: "VooPoo PnP-X DTL Pod Tank",
    category: "Tanks & Pods",
    desc: "The VooPoo PnP-X Pod Tank features a unique magnetic refill design allows you to refill and change coils with ease. The base is easily removed and secured magnetically without needing to twist or u...",
    price: 15.99,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-DAG40-2.jpg",
    variants: []
  },
  {
    id: "VOP-TPP30",
    name: "VooPoo TPP Empty Pod Cartridge - Pack of 2",
    category: "Tanks & Pods",
    desc: "Replacement Empty Pod Cartridge for VooPoo Drag X Plus, VooPoo Drag 3 Starter Kit, VooPoo TPP Pod Tank",
    price: 15.99,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-TPP30-2.jpg",
    variants: []
  },
  {
    id: "VOP-PNT30",
    name: "VooPoo PnP Empty Pod Cartridge -  Pack of 2",
    category: "Tanks & Pods",
    desc: "VooPoo PnP Replacement Pod Tank",
    price: 10.39,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-PNT30-2.jpg",
    variants: []
  },
  {
    id: "VOP-TPX30",
    name: "VooPoo TPP-X Empty Replacement Pod",
    category: "Tanks & Pods",
    desc: "Replacement Empty Refillable Cartridge for: â€‹Voopoo Drag X Pro Starter Kit, â€‹Voopoo Drag S Pro Starter Kit, Voopoo TPP-X Pod Tank, tpp x",
    price: 15.99,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-TPX30-2.jpg",
    variants: []
  },
  {
    id: "VOP-ITO30",
    name: "VooPoo ITO Empty Pod Tank -  Pack of 2",
    category: "Tanks & Pods",
    desc: "VooPoo ITO Empty Pod Cartridge -  Pack of 2",
    price: 10.39,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-ITO30-2.jpg",
    variants: []
  },
  {
    id: "VOP-VNQ10",
    name: "VooPoo Vinci Q Pod System Starter Kit",
    category: "Vinci Series",
    desc: "The VooPoo Vinci Q Pod System is an incredibly compact pen-style vape starter kit that is easy to carry and use. The Vinci Q Pod features an incredibly lightweight and portable design constructed f...",
    price: 18.39,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-VNQ10-2.jpg",
    variants: []
  },
  {
    id: "VOP-VRZ20",
    name: "VooPoo Vrizz Cartridge - Pack of 2",
    category: "Tanks & Pods",
    desc: "Replacement Refillable Cartridge / Coil for â€‹VooPoo Vrizz 24W Starter Kitâ€‹",
    price: 13.59,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-VRZ20-2.jpg",
    variants: []
  },
  {
    id: "VOP-VNN30",
    name: "VooPoo VINCI 2 / X2 Empty Pod Cartridge - Pack of 2",
    category: "Vinci Series",
    desc: "Replacement Refillable Cartridge / Coil for â€‹VooPoo VINCI 2 Pod System Starter Kitâ€‹ & VooPoo Vinci X 2 Starter Kit",
    price: 10.39,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-VNN30-2.jpg",
    variants: []
  },
  {
    id: "VOP-NAV20",
    name: "VooPoo NAVI Cartridge - Pack of 2",
    category: "Tanks & Pods",
    desc: "Replacement empty pod cartridge for VooPoo NAVI Pod System Starter KIt",
    price: 10.39,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-NAV20-2.jpg",
    variants: []
  },
  {
    id: "VOP-IOX40",
    name: "VooPoo ITO-X Empty Pod Cartridge",
    category: "Tanks & Pods",
    desc: "VooPoo ITO-X Empty Pod Cartridge",
    price: 10.39,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-IOX40-2.jpg",
    variants: []
  },
  {
    id: "VOP-PNP90",
    name: "VooPoo PnP 2 Empty Pod Cartridge",
    category: "Tanks & Pods",
    desc: "VooPoo PnP 2 Empty Pod Cartridge",
    price: 10.39,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-PNP90-2.jpg",
    variants: []
  },
  {
    id: "VOP-DQR10",
    name: "VooPoo Doric Q Pod System Starter Kit",
    category: "Doric Series",
    desc: "Introducing the Doric Q Pod System Starter kit from VooPoo. The VooPoo Doric Q Vape Kit is a portable buttonless pen-style pod system constructed from durable lightweight material and finished off ...",
    price: 15.99,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-DQR10-2.jpg",
    variants: []
  },
  {
    id: "VOP-ITO60",
    name: "VooPoo ITO Pod Cartridge - Pack of 2",
    category: "Tanks & Pods",
    desc: "Replacement Pod Cartridge for VooPoo Doric 20W Starter Kit, â€‹VooPoo Doric 20 SE Starter Kit, â€‹VooPoo Doric Q Starter Kit",
    price: 10.39,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-ITO60-2.jpg",
    variants: []
  },
  {
    id: "VOP-FTO50",
    name: "VooPoo Find S Pod Cartridge - Pack of 4",
    category: "Tanks & Pods",
    desc: "Replacement Refillable Cartridge for â€‹VooPoo Find S Pod System",
    price: 15.99,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-FTO50-2.jpg",
    variants: []
  },
  {
    id: "VOP-FTO40",
    name: "VooPoo PnP RBA Prebuilt Coil - Pack of 10",
    category: "Coils",
    desc: "VooPoo PnP RBA Coil - Rebuildable Coil",
    price: 7.99,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-FTO40-2.jpg",
    variants: []
  },
  {
    id: "VOP-PAN20",
    name: "VooPoo Panda Cartridge",
    category: "Tanks & Pods",
    desc: "Replacement empty cartridge and coil for the VooPoo Panda Starter Kit",
    price: 4.79,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-PAN20-2.jpg",
    variants: []
  },
  {
    id: "VOP-VFL20",
    name: "VooPoo VFL Pod Cartridge - Pack of 2",
    category: "Tanks & Pods",
    desc: "Replacement empty cartridge and coil for the VooPoo VFL Pod System Starter Kit",
    price: 15.99,
    image: "https://www.myvaporstore.com/v/vspfiles/photos/VOP-VFL20-2.jpg",
    variants: []
  },
];
