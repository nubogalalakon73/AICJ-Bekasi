// Central constants
export const WHATSAPP_NUMBER = "628123456789"; // placeholder, update later

export const buildWaLink = (text) => {
  const encoded = encodeURIComponent(text);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
};

export const DEFAULT_WA_MESSAGE =
  "Assalamualaikum Admin PPDB AICJ, saya ingin konsultasi pendaftaran siswa baru.";

export const jenjangWaMessage = (jenjang) =>
  `Assalamualaikum Admin PPDB AICJ, saya ingin bertanya tentang program ${jenjang}.`;

export const SCHOOL = {
  name: "Al Azhar Insan Cendekia Jatibening Bekasi",
  shortName: "AICJ",
  tagline: "The Integrative Future School",
  address: "[ISI_ALAMAT_LENGKAP_SEKOLAH]",
  email: "[ISI_EMAIL_PPDB]",
  instagram: "[ISI_LINK_INSTAGRAM]",
  maps: "[ISI_LINK_GOOGLE_MAPS]",
};

export const MEDIA = {
  hero: "https://images.unsplash.com/photo-1603958956194-cf9718dba4b1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzZ8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzY2hvb2wlMjBidWlsZGluZ3xlbnwwfHx8fDE3Nzg1OTY2NzN8MA&ixlib=rb-4.1.0&q=85",
  student1: "https://images.unsplash.com/photo-1638040895680-59de2786b189?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODd8MHwxfHNlYXJjaHwyfHxtdXNsaW0lMjBzdHVkZW50c3xlbnwwfHx8fDE3Nzg1OTY2NzN8MA&ixlib=rb-4.1.0&q=85",
  student2: "https://images.unsplash.com/photo-1608453162650-cba45689c284?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODd8MHwxfHNlYXJjaHwxfHxtdXNsaW0lMjBzdHVkZW50c3xlbnwwfHx8fDE3Nzg1OTY2NzN8MA&ixlib=rb-4.1.0&q=85",
  family: "https://images.unsplash.com/photo-1577897113292-3b95936e5206?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNzl8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGFzaWFuJTIwZmFtaWx5fGVufDB8fHx8MTc3ODU5NjY3M3ww&ixlib=rb-4.1.0&q=85",
  aiBg: "https://images.unsplash.com/photo-1770198451881-fe5a4ed592a8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzZ8MHwxfHNlYXJjaHwyfHxtb2Rlcm4lMjBzY2hvb2wlMjBidWlsZGluZ3xlbnwwfHx8fDE3Nzg1OTY2NzN8MA&ixlib=rb-4.1.0&q=85",
};
