export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  file: string;
  verifyUrl: string;
  featured?: boolean;
  selectionTag: string;
}

const BASE = import.meta.env.BASE_URL;

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'oracle-java-se-17',
    title: 'Oracle Certified Professional: Java SE 17 Developer',
    issuer: 'Oracle',
    year: '2026',
    file: `${BASE}certificates/oracle-java-se-17.pdf`,
    // TODO: Add official Oracle verification URL when available
    verifyUrl: '',
    featured: true,
    selectionTag: 'GRAND JURY FEATURED SELECTION',
  },
  {
    id: 'nptel-hci',
    title: 'Design & Implementation of Human Computer Interfaces (HCI)',
    issuer: 'NPTEL',
    year: '2024',
    file: `${BASE}certificates/nptel-hci.pdf`,
    // TODO: Add NPTEL verification URL if desired
    verifyUrl: '',
    selectionTag: 'OFFICIAL SELECTION · ELITE',
  },
  {
    id: 'nptel-industry-4-iiot',
    title: 'Introduction to Industry 4.0 & Industrial IoT',
    issuer: 'NPTEL',
    year: '2025',
    file: `${BASE}certificates/nptel-industry-4-iiot.pdf`,
    // TODO: Add NPTEL verification URL if desired
    verifyUrl: '',
    selectionTag: 'OFFICIAL SELECTION · ELITE',
  },
  {
    id: 'nptel-privacy-security-social-media',
    title: 'Privacy and Security in Online Social Media',
    issuer: 'NPTEL',
    year: '2025',
    file: `${BASE}certificates/nptel-privacy-security-social-media.pdf`,
    // TODO: Add NPTEL verification URL if desired
    verifyUrl: '',
    selectionTag: 'OFFICIAL SELECTION · ELITE',
  },
];
